import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Link } from 'react-router-dom'
import { getProgress } from '../services/progressService'
import './progress/Progress.css'

function formatDate(iso) {
  const date = new Date(iso)
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })
}

export default function Progress() {
  // Read once when the page opens (the saved data cannot change while here).
  const [progress] = useState(getProgress)
  const { attempts, average, best, trend, byType, recent, solved, totalProblems } =
    progress

  const stats = [
    { label: 'Practice interviews', value: attempts },
    { label: 'Average score', value: attempts ? `${average}%` : '–' },
    { label: 'Best score', value: attempts ? `${best}%` : '–' },
    { label: 'Problems solved', value: `${solved.length} / ${totalProblems}` },
  ]

  return (
    <div className="progress">
      <h1>Your progress</h1>
      <p className="progress-intro">
        This page uses the practice interviews and coding problems you have
        finished in this browser.
      </p>

      <section className="stat-grid" aria-label="Summary">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </article>
        ))}
      </section>

      {attempts === 0 && solved.length === 0 ? (
        <section className="panel progress-empty">
          <h2>Nothing to show yet</h2>
          <p>
            Finish a practice interview or solve a coding problem and your
            progress will appear here.
          </p>
          <p>
            <Link to="/practice">Start a practice interview</Link> ·{' '}
            <Link to="/coding">Try a coding problem</Link>
          </p>
        </section>
      ) : (
        <>
          {attempts > 0 && (
            <section className="panel" aria-label="Score trend">
              <h2>Score trend</h2>
              <div className="chart-box">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="attempt" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#4f46e5"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </section>
          )}

          {byType.length > 0 && (
            <section className="panel" aria-label="Average by interview type">
              <h2>Average by interview type</h2>
              <div className="chart-box">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byType}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="type" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Bar dataKey="average" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          )}

          {recent.length > 0 && (
            <section className="panel" aria-label="Recent interviews">
              <h2>Recent interviews</h2>
              <ul className="progress-list">
                {recent.map((item) => (
                  <li key={item.date}>
                    <span>
                      {item.type}
                      <span className="progress-date"> · {formatDate(item.date)}</span>
                    </span>
                    <span className="chip chip-good">{item.overall}%</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="panel" aria-label="Solved problems">
            <h2>Solved problems</h2>
            {solved.length === 0 ? (
              <p className="progress-date">
                None yet. <Link to="/coding">Try a coding problem</Link>.
              </p>
            ) : (
              <ul className="progress-list">
                {solved.map((problem) => (
                  <li key={problem.id}>
                    <Link to={`/coding/${problem.id}`}>{problem.title}</Link>
                    <span
                      className={`chip ${
                        problem.difficulty === 'Easy' ? 'chip-good' : 'chip-warn'
                      }`}
                    >
                      {problem.difficulty}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  )
}
