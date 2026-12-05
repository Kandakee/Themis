/**
 * Navbar.jsx — Themis top navigation.
 *
 * Three primary module links (Prevent, Connect & Respond, Report) plus
 * the persistent "Get Help Now" action, which is reachable from every
 * page in one interaction (NFR-6). Shows the signed-in account state
 * from AuthContext when a session exists.
 */
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const NAV_LINKS = [
  { to: '/',                 label: 'Home' },
  { to: '/prevent',          label: 'Prevent' },
  { to: '/connect-respond',  label: 'Connect & Respond' },
  { to: '/report',           label: 'Report' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const linkClass = ({ isActive }) =>
    `font-body text-label-lg py-1 transition-colors duration-state-change ease-state-change border-b-2 ${
      isActive
        ? 'text-light-on-surface border-light-primary'
        : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface'
    }`

  function handleLogout() {
    logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-dashed border-light-outline-variant">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-light-primary text-light-on-primary px-4 py-2 rounded text-label-lg font-body"
      >
        Skip to content
      </a>
      <div className="max-w-6xl mx-auto px-gutter-lg h-16 flex items-center justify-between gap-gutter-lg">
        {/* Brand Mark */}
        <NavLink
          to="/"
          className="inline-flex items-center gap-2.5 text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          onClick={() => setOpen(false)}
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-light-on-surface text-light-surface">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">shield</span>
          </span>
          <span className="font-headline text-headline-sm tracking-tight text-light-on-surface">Themis</span>
        </NavLink>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="flex items-center gap-gutter-sm">
          {/* Account state */}
          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              {user.isAdmin && (
                <NavLink
                  to="/report/moderation"
                  className={({ isActive }) =>
                    `hidden md:inline-flex items-center gap-1 rounded-full border border-light-outline-variant px-3 py-1.5 font-label text-label-md uppercase
                     transition-colors duration-state-change ${isActive ? 'text-light-on-surface' : 'text-light-on-surface-variant hover:text-light-on-surface'}`
                  }
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">admin_panel_settings</span>
                  Mod
                </NavLink>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface px-3.5 py-1.5 font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">logout</span>
                Sign out
              </button>
            </div>
          ) : (
            <NavLink
              to="/auth"
              className={({ isActive }) =>
                `hidden sm:inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface px-3.5 py-1.5 font-body text-label-lg
                 transition-colors duration-state-change ${isActive ? 'text-light-on-surface' : 'text-light-on-surface-variant hover:text-light-on-surface'}`
              }
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">person</span>
              Sign in
            </NavLink>
          )}

          <NavLink
            to="/help-now"
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface px-5 py-2 font-body text-label-lg hover:bg-light-on-surface hover:text-light-surface transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span>Get Help Now</span>
          </NavLink>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">{open ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-nav" className="lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-lg py-4">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `block font-body text-label-lg py-1 ${isActive ? 'text-light-primary' : 'text-light-on-surface'}`
                  }
                  onClick={() => setOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2 border-t border-light-outline-variant">
              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant text-light-on-surface px-5 py-3 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">logout</span>
                  Sign out
                </button>
              ) : (
                <NavLink
                  to="/auth"
                  onClick={() => setOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant text-light-on-surface px-5 py-3 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">person</span>
                  Sign in
                </NavLink>
              )}
            </li>
            <li>
              <NavLink
                to="/help-now"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-light-on-surface text-light-surface px-5 py-3 font-body text-label-lg hover:bg-light-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">call</span>
                <span>Get Help Now</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
