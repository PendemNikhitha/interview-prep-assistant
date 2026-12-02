import { Link } from 'react-router-dom'
import './Auth.css'

export default function NotFound() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Page not found</h1>
        <p className="auth-subtitle">That page does not exist.</p>
        <Link to="/dashboard" className="btn btn-primary btn-link">
          Go to dashboard
        </Link>
      </section>
    </main>
  )
}
