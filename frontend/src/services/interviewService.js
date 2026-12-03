import { getQuestionPool } from '../data/mockQuestions'

// ---------------------------------------------------------------------------
// MOCK interview service.
//
// There is no backend / AI endpoint for interviews yet, and the request and
// response shapes are not agreed. When Nikhitha defines them, replace the
// bodies of getQuestions() and evaluateAnswers() with axios calls (see
// src/services/authService.js for the pattern) and keep the return shapes.
// ---------------------------------------------------------------------------

const HISTORY_KEY = 'practice_history'
const MOCK_DELAY_MS = 700

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Picks `count` questions, in a shuffled order, from the pool.
export async function getQuestions({ role, type, count }) {
  await wait(300)
  const pool = [...getQuestionPool(type, role)]
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, Math.min(count, pool.length)).map((q, index) => ({
    id: `${type}-${index}-${q.text.length}`,
    ...q,
  }))
}

// Very rough scoring so the UI has something realistic to show:
//   up to 60 points for covering the question's keywords,
//   up to 40 points for answer length (about 40 words is "full").
function scoreAnswer(question, answer) {
  const text = answer.trim().toLowerCase()
  const words = text ? text.split(/\s+/).length : 0
  const hits = question.keywords.filter((k) => text.includes(k))
  const missed = question.keywords.filter((k) => !text.includes(k))

  const keywordScore = (hits.length / question.keywords.length) * 60
  const lengthScore = Math.min(words / 40, 1) * 40
  const score = Math.round(keywordScore + lengthScore)

  const strengths = []
  const improvements = []

  if (hits.length >= Math.ceil(question.keywords.length / 2)) {
    strengths.push('You covered most of the key ideas.')
  }
  if (words >= 40) {
    strengths.push('Your answer was detailed enough.')
  }
  if (!words) {
    improvements.push('No answer was given for this question.')
  } else {
    if (words < 40) {
      improvements.push('Add more detail or a short example (aim for 40+ words).')
    }
    if (missed.length) {
      improvements.push(
        `Try to mention: ${missed.slice(0, 3).join(', ')}.`,
      )
    }
  }
  if (!strengths.length && words) {
    strengths.push('You made a start. Build on it with more specifics.')
  }

  return { id: question.id, score, strengths, improvements }
}

// Evaluates every answer and returns { overall, items }.
export async function evaluateAnswers(questions, answers) {
  await wait(MOCK_DELAY_MS)
  const items = questions.map((q) => scoreAnswer(q, answers[q.id] || ''))
  const overall = Math.round(
    items.reduce((sum, item) => sum + item.score, 0) / (items.length || 1),
  )
  return { overall, items }
}

// ----- Practice history (used later by the Progress page) -------------------

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []
  } catch {
    return []
  }
}

export function saveAttempt({ role, type, overall }) {
  const history = getHistory()
  history.push({ date: new Date().toISOString(), role, type, overall })
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-50)))
}
