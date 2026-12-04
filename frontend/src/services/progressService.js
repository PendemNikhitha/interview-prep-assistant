import { PROBLEMS } from '../data/mockProblems'
import { getSolved } from './codingService'
import { getHistory } from './interviewService'

// ---------------------------------------------------------------------------
// Progress summary.
//
// For now this reads what the Practice and Coding pages saved in the browser
// (localStorage). When the backend has endpoints for a user's history and
// stats, replace getProgress() with an axios call (see authService.js for the
// pattern) and keep the return shape below:
//   { attempts, average, best, trend, byType, recent, solved, totalProblems }
// ---------------------------------------------------------------------------

const TYPE_LABELS = {
  technical: 'Technical',
  hr: 'HR',
  coding: 'Coding concepts',
}

export function getProgress() {
  const history = getHistory()
  const solvedIds = getSolved()

  const scores = history.map((item) => item.overall)
  const average = scores.length
    ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
    : 0
  const best = scores.length ? Math.max(...scores) : 0

  // One point per attempt, oldest first, for the line chart.
  const trend = history.map((item, index) => ({
    attempt: `#${index + 1}`,
    score: item.overall,
  }))

  // Average score for each interview type, for the bar chart.
  const byType = Object.keys(TYPE_LABELS)
    .map((type) => {
      const items = history.filter((item) => item.type === type)
      if (!items.length) return null
      const total = items.reduce((sum, item) => sum + item.overall, 0)
      return {
        type: TYPE_LABELS[type],
        average: Math.round(total / items.length),
        attempts: items.length,
      }
    })
    .filter(Boolean)

  // Newest first, last five.
  const recent = [...history]
    .reverse()
    .slice(0, 5)
    .map((item) => ({
      date: item.date,
      type: TYPE_LABELS[item.type] || item.type,
      overall: item.overall,
    }))

  const solved = PROBLEMS.filter((problem) => solvedIds.includes(problem.id)).map(
    ({ id, title, difficulty }) => ({ id, title, difficulty }),
  )

  return {
    attempts: history.length,
    average,
    best,
    trend,
    byType,
    recent,
    solved,
    totalProblems: PROBLEMS.length,
  }
}
