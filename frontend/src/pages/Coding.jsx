import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { DIFFICULTIES } from '../data/mockProblems'
import { getProblems, getSolved } from '../services/codingService'
import './coding/Coding.css'

export default function Coding() {
  const [problems, setProblems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('All')
  const [solved] = useState(getSolved)

  useEffect(() => {
    let cancelled = false
    getProblems()
      .then((list) => {
        if (!cancelled) setProblems(list)
      })
      .catch(() => {
        if (!cancelled) setError('Could not load problems. Please try again.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const visible =
    filter === 'All' ? problems : problems.filter((p) => p.difficulty === filter)

  return (
    <div className="coding">
      <h1>Coding practice</h1>
      <p className="coding-intro">
        Pick a problem and write your solution. Judging is a sample for now; real
        code execution will come from the backend later.
      </p>

      <div className="coding-filters" role="group" aria-label="Filter by difficulty">
        {['All', ...DIFFICULTIES].map((level) => (
          <button
            key={level}
            type="button"
            className={`filter-btn ${filter === level ? 'is-active' : ''}`}
            aria-pressed={filter === level}
            onClick={() => setFilter(level)}
          >
            {level}
          </button>
        ))}
      </div>

      {error && (
        <p className="alert alert-error" role="alert">
          {error}
        </p>
      )}
      {loading && <p className="coding-intro">Loading problems…</p>}

      <ul className="problem-list">
        {visible.map((problem) => (
          <li key={problem.id}>
            <Link to={`/coding/${problem.id}`} className="problem-row panel">
              <span className="problem-title">
                {problem.title}
                {solved.includes(problem.id) && (
                  <span className="problem-solved"> ✓ Solved</span>
                )}
              </span>
              <span className="problem-meta">
                <span className="problem-topics">{problem.topics.join(' · ')}</span>
                <span
                  className={`chip ${
                    problem.difficulty === 'Easy' ? 'chip-good' : 'chip-warn'
                  }`}
                >
                  {problem.difficulty}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {!loading && !error && visible.length === 0 && (
        <p className="coding-intro">No problems for this level yet.</p>
      )}
    </div>
  )
}
