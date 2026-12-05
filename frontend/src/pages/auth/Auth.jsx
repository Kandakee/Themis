/**
 * Auth.jsx — Login / registration page.
 *
 * Lightweight accounts: an email and a password. Accounts exist so that
 * reports can be tied to distinct users (the independent-report count)
 * and moderators can have an admin role. No profile information is
 * collected beyond the email address.
 */
import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'

const INPUT_CLASS =
  'w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:border-transparent'

export default function Auth() {
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from || '/report'

  const [mode, setMode]       = useState(location.state?.mode || 'login')
  const [email, setEmail]     = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]    = useState(null)
  const [busy, setBusy]      = useState(false)

  document.title = mode === 'login' ? 'Sign in — Themis' : 'Create account — Themis'

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      if (mode === 'login') {
        await login(email.trim(), password)
      } else {
        await register(email.trim(), password)
      }
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar />

      <main id="main-content" className="flex-1 flex items-center justify-center px-gutter-lg py-12">
        <div className="w-full max-w-md rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 flex flex-col gap-gutter-md" aria-labelledby="auth-heading">

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-primary">
              {mode === 'login' ? 'Sign in' : 'Create account'}
            </span>
            <h1 id="auth-heading" className="font-display text-display-lg-mobile uppercase text-light-on-surface">
              {mode === 'login' ? 'Welcome back.' : 'A moment, then report.'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Accounts exist so reports can be counted as independent and moderators can
              be given admin access. Your email is never shared, and no profile is built.
            </p>
          </div>

          {/* Mode toggle */}
          <div className="flex rounded-full border border-light-outline-variant overflow-hidden" role="tablist" aria-label="Authentication mode">
            {['login', 'register'].map(m => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => { setMode(m); setError(null) }}
                className={`flex-1 px-4 py-2 font-body text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  mode === m ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {m === 'login' ? 'Sign in' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div>
              <label htmlFor="auth-email" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Email</label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="auth-password" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Password</label>
              <input
                id="auth-password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
                minLength={8}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className={INPUT_CLASS}
              />
              {mode === 'register' && (
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1.5">At least 8 characters.</p>
              )}
            </div>

            {error && (
              <div role="alert" className="rounded-md border border-light-error-container bg-light-error-container px-4 py-3 font-body text-body-sm text-light-on-error-container">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg
                         hover:bg-light-primary-container transition-colors duration-state-change
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-60"
            >
              {busy && <span className="material-symbols-outlined text-body-lg animate-spin" aria-hidden="true">progress_activity</span>}
              {busy ? 'Working…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            You only need an account to submit reports. Everything in{' '}
            <Link to="/prevent" className="text-light-primary hover:underline decoration-1 underline-offset-4">Prevent</Link>,{' '}
            <Link to="/connect-respond" className="text-light-primary hover:underline decoration-1 underline-offset-4">Connect &amp; Respond</Link>, and{' '}
            <Link to="/help-now" className="text-light-primary hover:underline decoration-1 underline-offset-4">Help Now</Link>{' '}
            works without signing in.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
