// ---------------------------------------------------------------------------
// MOCK resume (ATS) service.
//
// The real ATS evaluation will come from the backend / AI service, and its
// request and response shapes are not agreed yet. When Nikhitha defines them,
// replace analyzeResume() with an axios call (see authService.js for the
// pattern) and keep the return shape below:
//   { score, sections: [{ name, found }], matched: [], missing: [], tips: [] }
// ---------------------------------------------------------------------------

const MOCK_DELAY_MS = 800

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const SECTIONS = [
  { name: 'Contact details', test: (t) => /@/.test(t) && /\d{8,}|\+\d/.test(t.replace(/[\s()-]/g, '')) },
  { name: 'Education', test: (t) => /education|b\.?tech|degree|university|college/i.test(t) },
  { name: 'Skills', test: (t) => /skills|technologies|tools/i.test(t) },
  { name: 'Projects', test: (t) => /projects?\b/i.test(t) },
  { name: 'Experience', test: (t) => /experience|internship|work history/i.test(t) },
]

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'you', 'our', 'are', 'will', 'have', 'has',
  'this', 'that', 'from', 'your', 'who', 'all', 'any', 'can', 'not', 'but',
  'about', 'into', 'their', 'they', 'them', 'work', 'team', 'role', 'looking',
  'years', 'year', 'strong', 'good', 'able', 'etc', 'using', 'such', 'more',
  'must', 'should', 'also', 'other', 'which', 'what', 'when', 'where', 'been',
  'being', 'were', 'than', 'then', 'its', 'job', 'candidate', 'candidates',
  'need', 'needs', 'needed', 'essential', 'experience', 'knowledge', 'skills',
  'skill', 'ability', 'including', 'understanding', 'familiarity', 'required',
  'preferred', 'plus', 'join', 'company', 'responsibilities', 'requirements',
])

// Picks the most frequent meaningful words from the job description.
function extractKeywords(jobDescription) {
  const counts = {}
  jobDescription
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .map((word) => word.replace(/^\.+|\.+$/g, ''))
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word) && !/^\d+$/.test(word))
    .forEach((word) => {
      counts[word] = (counts[word] || 0) + 1
    })
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([word]) => word)
}

// Score out of 100:
//   50 points: which standard sections are present
//   20 points: sensible length (150 to 700 words)
//   30 points: keyword match with the job description (or a 20 point baseline
//              when no job description was given)
export async function analyzeResume({ resumeText, jobDescription }) {
  await wait(MOCK_DELAY_MS)

  const text = resumeText.trim()
  const lower = text.toLowerCase()
  const words = text ? text.split(/\s+/).length : 0

  const sections = SECTIONS.map((section) => ({
    name: section.name,
    found: section.test(text),
  }))
  const sectionScore = (sections.filter((s) => s.found).length / SECTIONS.length) * 50

  let lengthScore = 0
  if (words >= 150 && words <= 700) lengthScore = 20
  else if (words >= 80) lengthScore = 10

  const keywords = jobDescription.trim() ? extractKeywords(jobDescription) : []
  const matched = keywords.filter((k) => lower.includes(k))
  const missing = keywords.filter((k) => !lower.includes(k))
  const keywordScore = keywords.length
    ? (matched.length / keywords.length) * 30
    : 20

  const score = Math.round(sectionScore + lengthScore + keywordScore)

  const tips = []
  sections
    .filter((s) => !s.found)
    .forEach((s) => tips.push(`Add a clear "${s.name}" section.`))
  if (words < 150) tips.push('Your resume looks short. Add more detail about projects and results.')
  if (words > 700) tips.push('Your resume is long. Keep it to one or two pages.')
  if (missing.length) {
    tips.push(`Work these job keywords in where they are true: ${missing.slice(0, 5).join(', ')}.`)
  }
  if (!keywords.length) {
    tips.push('Paste a job description to get a keyword match score.')
  }
  if (!/\d+%|\d+\s*(users|projects|x)/i.test(text)) {
    tips.push('Add numbers to show impact (for example "reduced load time by 30%").')
  }

  return { score, words, sections, matched, missing, tips }
}
