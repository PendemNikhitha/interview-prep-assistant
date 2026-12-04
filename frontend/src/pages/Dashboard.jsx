import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import useAuth from '../context/useAuth'
import { getProgress } from '../services/progressService'
import './Dashboard.css'

const QUICK_LINKS = [
  { to: '/practice', label: 'Practice interview', text: 'Answer questions and get feedback.' },
  { to: '/coding', label: 'Coding practice', text: 'Solve a problem in JavaScript or Python.' },
  { to: '/resume', label: 'Resume check', text: 'See how your resume scores.' },
  { to: '/progress', label: 'Full progress', text: 'Charts and your recent history.' },
]

export default function Dashboard() {
  const { user } = useAuth()
  // Read once when the page opens (same data the Progress page uses).
  const [progress] = useState(getProgress)
  const { attempts, average, best, trend, solved, totalProblems } = progress

  const stats = [
    { label: 'Practice interviews', value: attempts },
    { label: 'Average score', value: attempts ? `${average}%` : '–' },
    { label: 'Best score', value: attempts ? `${best}%` : '–' },
    { label: 'Problems solved', value: `${solved.length} / ${totalProblems}` },
  ]

  return (
    <div className="dashboard">
      <h1>Hello, {user?.name}</h1>
      <p className="dashboard-subtitle">
        Here is a snapshot of your interview preparation.
      </p>

      <section className="stat-grid" aria-label="Summary">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </article>
        ))}
      </section>

      <section className="panel" aria-label="Score progress">
        <h2>Score progress</h2>
        {attempts === 0 ? (
          <p className="dashboard-empty">
            No practice interviews yet.{' '}
            <Link to="/practice">Start your first one</Link> and your scores will
            appear here.
          </p>
        ) : (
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
        )}
      </section>

      <section aria-label="Quick links">
        <h2 className="dashboard-heading">Jump back in</h2>
        <ul className="quick-links">
          {QUICK_LINKS.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="panel quick-link">
                <strong>{link.label}</strong>
                <span>{link.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
