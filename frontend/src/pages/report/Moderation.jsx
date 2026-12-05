/**
 * Moderation.jsx — Admin interface for reviewing reports and publishing
 * community warnings (Report module).
 *
 * Admin-only: the backend rejects non-admin tokens for every action this
 * page performs. Non-admins see an access notice.
 *
 * Flow:
 *   1. Review submitted reports (filter by status / warning-eligible).
 *   2. Mark reports verified or rejected (PUT /api/reports/:id/review).
 *   3. For targets with >= 3 independent verified reports, publish an
 *      anonymous pattern warning (POST /api/warnings).
 */
import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const STATUS_LABELS = { submitted: 'Submitted', under_review: 'Under review', verified: 'Verified', rejected: 'Not verified' }

export default function Moderation() {
  const { user, authFetch } = useAuth()
  const navigate = useNavigate()

  const [reports, setReports] = useState([])
  const [targets, setTargets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)

  document.title = 'Moderation — Themis'

  const load = useCallback(() => {
    if (!user?.isAdmin) return
    setLoading(true)
    Promise.all([
      authFetch('/api/reports/admin'),
      authFetch('/api/warnings/targets'),
    ])
      .then(async ([rRes, tRes]) => {
        if (!rRes.ok || !tRes.ok) throw new Error('Could not load moderation data')
        const rData = await rRes.json()
        const tData = await tRes.json()
        setReports(rData.reports || [])
        setTargets(tData.targets || [])
      })
      .catch(() => setError('Could not load moderation data. Please try again.'))
      .finally(() => setLoading(false))
  }, [user])

  useEffect(() => { load() }, [load])

  if (!user?.isAdmin) {
    return (
      <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section">
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-6 py-8 flex flex-col items-start gap-3">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container" aria-hidden="true">
            <span className="material-symbols-outlined text-headline-sm">admin_panel_settings</span>
          </span>
          <h1 className="font-headline text-headline-md text-light-on-surface">Moderator access required</h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
            {user
              ? 'This account does not have moderator permissions. Moderation is granted by an administrator.'
              : 'Sign in with a moderator account to review reports and publish community warnings.'}
          </p>
          {!user && (
            <button
              onClick={() => navigate('/auth', { state: { from: '/report/moderation' } })}
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
            >
              Sign in
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
            </button>
          )}
        </div>
      </section>
    )
  }

  async function reviewReport(id, decision) {
    setError(null); setNotice(null)
    try {
      const res = await authFetch(`/api/reports/${id}/review`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision }), // 'verify' | 'reject' | 'under_review'
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || 'Review failed')
      }
      setNotice(`Report ${id} marked ${decision === 'verify' ? 'verified' : decision === 'reject' ? 'not verified' : 'under review'}.`)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function publishWarning(target) {
    setError(null); setNotice(null)
    const pattern = window.prompt(
      'Describe the anonymous behavioral pattern for the public warning (no reporter details, no accusations of crime):',
      ''
    )
    if (!pattern || !pattern.trim()) return
    try {
      const res = await authFetch('/api/warnings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetId: target.id, pattern: pattern.trim() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.message || 'Publishing failed')
      setNotice(`Community warning published for ${target.platform} · ${target.handle}.`)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  const eligible = targets.filter(t => t.verifiedCount >= 3 && !t.warningPublished)

  return (
    <section className="max-w-6xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="mod-heading">

      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Report / Moderation</span>
        <h1 id="mod-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface">Moderation queue.</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
          Review reports privately. A public warning needs at least 3 independent
          verified reports on the same target before you can publish.
        </p>
      </div>

      {notice && (
        <div role="status" className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-sm text-light-on-surface">
          {notice}
        </div>
      )}
      {error && (
        <div role="alert" className="rounded-md border border-light-error-container bg-light-error-container px-4 py-3 font-body text-body-sm text-light-on-error-container">
          {error}
        </div>
      )}

      {/* Eligible targets */}
      <div>
        <h2 className="font-headline text-headline-md text-light-on-surface mb-3">
          Warning-eligible targets
          <span className="ml-2 font-label text-label-md uppercase text-light-on-surface-variant">({eligible.length})</span>
        </h2>
        {eligible.length === 0 ? (
          <p className="font-body text-body-md text-light-on-surface-variant">
            No targets currently have 3+ independently verified reports.
          </p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {eligible.map(t => (
              <li key={t.id} className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-headline text-headline-sm text-light-on-surface truncate">{t.platform} · {t.handle}</h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container px-3 py-1 font-label text-label-md uppercase text-light-on-surface-variant whitespace-nowrap">
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">groups</span>
                    {t.verifiedCount} verified
                  </span>
                </div>
                <button
                  onClick={() => publishWarning(t)}
                  className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-body text-label-lg
                             hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">campaign</span>
                  Publish anonymous warning
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Report queue */}
      <div>
        <h2 className="font-headline text-headline-md text-light-on-surface mb-3">
          All reports
          <span className="ml-2 font-label text-label-md uppercase text-light-on-surface-variant">({reports.length})</span>
        </h2>
        {loading ? (
          <div className="flex items-center gap-3 py-6">
            <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">Loading reports…</span>
          </div>
        ) : (
          <ul className="flex flex-col gap-gutter-md">
            {reports.map(r => (
              <li key={r.id} className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-3">
                  <div className="min-w-0">
                    <span className="font-headline text-headline-sm text-light-on-surface">{r.platform} · {r.targetHandle}</span>
                    <span className="ml-2 font-label text-label-md uppercase text-light-on-surface-variant">/{r.category}/</span>
                  </div>
                  <span className="rounded-full border border-light-outline-variant bg-light-surface-container px-3 py-0.5 font-label text-label-md uppercase text-light-on-surface-variant">
                    {STATUS_LABELS[r.status] || r.status}
                  </span>
                </div>
                <div className="px-5 py-4 flex flex-col gap-2">
                  <p className="font-body text-body-sm text-light-on-surface text-pretty">{r.description}</p>
                  {r.evidenceNotes && (
                    <p className="font-body text-body-sm text-light-on-surface-variant">Evidence noted: {r.evidenceNotes}</p>
                  )}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button onClick={() => reviewReport(r.id, 'verify')} className="rounded-full border border-light-outline-variant bg-light-surface px-4 py-1.5 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">Verify</button>
                    <button onClick={() => reviewReport(r.id, 'reject')} className="rounded-full border border-light-outline-variant bg-light-surface px-4 py-1.5 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">Not verified</button>
                    <button onClick={() => reviewReport(r.id, 'under_review')} className="rounded-full border border-light-outline-variant bg-light-surface px-4 py-1.5 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">Under review</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

    </section>
  )
}
