import { useState } from 'react'
import { INTERVIEW_TYPES, ROLES } from '../../data/mockQuestions'

const COUNT_OPTIONS = [3, 5]

export default function PracticeSetup({ onStart, loading }) {
  const [type, setType] = useState('technical')
  const [role, setRole] = useState('frontend')
  const [count, setCount] = useState(3)

  const handleSubmit = (event) => {
    event.preventDefault()
    onStart({ type, role, count })
  }

  return (
    <form className="panel practice-setup" onSubmit={handleSubmit}>
      <p className="practice-intro">
        Choose what you want to practise. Questions and feedback are sample data
        for now; real AI feedback will come from the backend later.
      </p>

      <div className="field">
        <label htmlFor="type">Interview type</label>
        <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
          {INTERVIEW_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      {type === 'technical' && (
        <div className="field">
          <label htmlFor="role">Role</label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="field">
        <label htmlFor="count">Number of questions</label>
        <select
          id="count"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        >
          {COUNT_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Loading questions…' : 'Start interview'}
      </button>
    </form>
  )
}
