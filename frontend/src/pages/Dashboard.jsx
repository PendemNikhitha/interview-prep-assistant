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
import './Dashboard.css'

// Mock data. Replace with real API data once the backend endpoints are live.
const STATS = [
  { label: 'Mock interviews', value: 12 },
  { label: 'Average score', value: '74%' },
  { label: 'Coding problems solved', value: 31 },
  { label: 'Resume ATS score', value: '82' },
]

const SCORE_HISTORY = [
  { week: 'Week 1', score: 52 },
  { week: 'Week 2', score: 61 },
  { week: 'Week 3', score: 66 },
  { week: 'Week 4', score: 72 },
  { week: 'Week 5', score: 74 },
]

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="dashboard">
      <h1>Hello, {user?.name}</h1>
      <p className="dashboard-subtitle">
        Here is a snapshot of your interview preparation. (Sample data)
      </p>

      <section className="stat-grid" aria-label="Summary">
        {STATS.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </article>
        ))}
      </section>

      <section className="panel" aria-label="Score progress">
        <h2>Score progress</h2>
        <div className="chart-box">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={SCORE_HISTORY}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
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
    </div>
  )
}
