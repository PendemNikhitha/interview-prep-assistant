import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import useAuth from '../context/useAuth'
import './DashboardLayout.css'

// Sidebar links. An item with `soon: true` shows as a greyed-out placeholder.
const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Practice', to: '/practice' },
  { label: 'Coding', to: '/coding' },
  { label: 'Resume Check', to: '/resume' },
  { label: 'Progress', to: '/progress' },
]

export default function DashboardLayout() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    signOut()
    navigate('/login', { replace: true })
  }

  return (
    <div className="shell">
      <header className="navbar">
        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>
        <span className="navbar-brand">Interview Prep Assistant</span>
        <div className="navbar-user">
          <span className="navbar-name">{user?.name}</span>
          <button type="button" className="btn btn-outline" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </header>

      <div className="shell-body">
        <nav
          className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}
          aria-label="Main navigation"
        >
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.soon ? (
                  <span className="nav-link nav-disabled" aria-disabled="true">
                    {item.label}
                    <small>Soon</small>
                  </span>
                ) : (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'nav-active' : ''}`
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
