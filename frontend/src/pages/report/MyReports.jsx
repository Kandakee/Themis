/**
 * MyReports.jsx — The signed-in user's own reports (Report module).
 *
 * Fetches GET /api/reports/mine with the session token. Shows each
 * report's status (submitted / under_review / reviewed) and the
 * community-warning state of its target.
 */
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const API_URL = import.meta.env.VITE_API_URL || ''

const STATUS_LABELS = {
  submitted:     { label: 'Submitted', icon: 'schedule',        desc: 'Waiting to be picked up by a moderator.' },
  under_review:  { label: 'Under review', icon: 'policy',      desc: 'A moderator is verifying the report.' },
  reviewed:      { label: 'Reviewed', icon: 'task_alt',         desc: 'A moderator has processed this report.' },
  rejected:       { label: 'Not verified', icon: 'cancel',      desc: 'The report did not meet verification standards.' },
}

export default function MyReports() {
  const { user, authFetch } = useAuth()
  const navigate = useNavigate()
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  document.title = 'My Reports — Themis'

  useEffect(() => {
    if (!user) return
    let cancelled = false
    authFetch('/api/reports/mine')
      .then(r => { if (!r.ok) throw new Error('Could not load your reports.'); return r.json() })
      .then(data => { if (!cancelled) { setReports(data.reports || []); setLoading(false) } })
      .catch(() => { if (!cancelled) { setError('Could not load your reports. Please try again.'); setLoading(false) } })
    return () => { cancelled = true }
  }, [user])

  if (!user) {
    return (
      <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section">
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-6 py-8 flex flex-col items-start gap-4">
          <h1 className="font-headline text-headline-md text-light-on-surface">Sign in to see your reports</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Your reports are private and tied to your account.
          </p>
          <button
            onClick={() => navigate('/auth', { state: { from: '/report/mine' } })}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
          >
            Sign in
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="mine-heading">
      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Report / My Reports</span>
        <h1 id="mine-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface">Your reports.</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
          Everything you have submitted, and where it stands. Only you and moderators
          can see this list.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center gap-3 py-10">
          <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
          <span className="font-body text-body-md text-light-on-surface-variant">Loading your reports…</span>
        </div>
      ) : error ? (
        <div role="alert" className="rounded-md border border-light-error-container bg-light-error-container px-4 py-3 font-body text-body-sm text-light-on-error-container">
          {error}
        </div>
      ) : reports.length === 0 ? (
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-6 py-12 text-center flex flex-col items-center gap-4">
          <p className="font-body text-body-md text-light-on-surface-variant">You have not submitted any reports yet.</p>
          <Link
            to="/report"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
          >
            Submit your first report
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-gutter-md">
          {reports.map(r => {
            const status = STATUS_LABELS[r.status] || STATUS_LABELS.submitted
            return (
              <li key={r.id} className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-6 py-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-secondary-container text-light-on-secondary-container flex-shrink-0" aria-hidden="true">
                      <span className="material-symbols-outlined text-body-lg">flag</span>
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-headline text-headline-sm text-light-on-surface truncate">{r.targetHandle}</h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">{r.platform} · {r.categoryLabel || r.category}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container px-3 py-1 font-label text-label-md uppercase text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">{status.icon}</span>
                    {status.label}
                  </span>
                </div>
                <div className="px-6 py-4 flex flex-col gap-3">
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">{r.description}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {status.desc}
                    {r.independentReportCount > 1 && (
                      <> {r.independentReportCount} independent reports exist for this account.</>
                    )}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
