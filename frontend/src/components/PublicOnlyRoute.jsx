import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../context/useAuth'

// Login and Signup: a user who is already signed in goes straight to the dashboard.
export default function PublicOnlyRoute() {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }
  return <Outlet />
}
