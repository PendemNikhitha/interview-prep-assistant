import { PROBLEMS } from '../data/mockProblems'

// ---------------------------------------------------------------------------
// MOCK coding service.
//
// The browser cannot safely run arbitrary code, and no backend endpoint for
// running or judging solutions exists yet. submitSolution() therefore returns
// a SAMPLE result, based only on a rough check of the code. When Nikhitha
// defines the endpoints, replace getProblems(), getProblem() and
// submitSolution() with axios calls (see authService.js for the pattern) and
// keep the return shapes.
// ---------------------------------------------------------------------------

const SOLVED_KEY = 'coding_solved'
const MOCK_DELAY_MS = 700

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getProblems() {
  await wait(150)
  return PROBLEMS.map(({ id, title, difficulty, topics }) => ({
    id,
    title,
    difficulty,
    topics,
  }))
}

// Returns the problem, or null when the id does not exist.
export async function getProblem(id) {
  await wait(150)
  return PROBLEMS.find((problem) => problem.id === id) || null
}

// Sample judging: the code must differ from the starter and contain a return.
export async function submitSolution({ problemId, language, code }) {
  await wait(MOCK_DELAY_MS)
  const problem = PROBLEMS.find((p) => p.id === problemId)
  const starter = problem.starterCode[language]

  // Compare code ignoring blank lines, comments and indentation.
  const normalise = (text) =>
    text
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('//') && !line.startsWith('#'))
      .join('\n')

  const changed = normalise(code) !== normalise(starter)
  const hasReturn = /\breturn\b/.test(code)
  const passed = changed && hasReturn

  const cases = problem.examples.map((example, index) => ({
    name: `Example ${index + 1}`,
    input: example.input,
    expected: example.output,
    passed,
  }))

  let message = 'All sample tests passed.'
  if (!changed) message = 'Write your solution first. The code is still the starter.'
  else if (!hasReturn) message = 'Your function does not return a value yet.'

  return { passed, cases, message }
}

// ----- Solved problems (used later by the Progress page) --------------------

export function getSolved() {
  try {
    return JSON.parse(localStorage.getItem(SOLVED_KEY)) || []
  } catch {
    return []
  }
}

export function markSolved(problemId) {
  const solved = getSolved()
  if (!solved.includes(problemId)) {
    solved.push(problemId)
    localStorage.setItem(SOLVED_KEY, JSON.stringify(solved))
  }
}
