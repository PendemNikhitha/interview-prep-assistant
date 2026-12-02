import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import useAuth from '../context/useAuth'
import { login } from '../services/authService'
import {
  isValid,
  validateEmail,
  validateLoginPassword,
} from '../utils/validators'
import './Auth.css'

function validate({ email, password }) {
  return {
    email: validateEmail(email),
    password: validateLoginPassword(password),
  }
}

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/dashboard'

  const [values, setValues] = useState({ email: '', password: '' })
  const [touched, setTouched] = useState({})
  const [serverError, setServerError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const errors = validate(values)
  const visibleError = (name) => (touched[name] ? errors[name] : '')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setServerError('')
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setTouched({ email: true, password: true })
    if (!isValid(errors)) return

    setSubmitting(true)
    setServerError('')
    try {
      const data = await login({
        email: values.email.trim(),
        password: values.password,
      })
      signIn(data)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setServerError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Welcome back</h1>
        <p className="auth-subtitle">
          Log in to continue your interview preparation.
        </p>

        {location.state?.registered && (
          <p className="alert alert-success" role="status">
            Account created. You can log in now.
          </p>
        )}
        {serverError && (
          <p className="alert alert-error" role="alert">
            {serverError}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <FormField
            id="email"
            label="Email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={visibleError('email')}
            autoComplete="email"
            placeholder="you@example.com"
          />
          <FormField
            id="password"
            label="Password"
            type="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={visibleError('password')}
            autoComplete="current-password"
            placeholder="Your password"
          />
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <p className="auth-footer">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </section>
    </main>
  )
}
