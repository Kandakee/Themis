/**
 * Warnings.jsx — Public anonymous behavioral pattern alerts (Report module).
 *
 * Fetches GET /api/warnings — only moderator-approved warnings are ever
 * returned by the API. No reporter identity is included. Phase 2 (direct
 * account checking) is not implemented yet; this page lists published
 * warnings.
 */
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || ''

const CATEGORY_LABELS = {
  blackmail: 'Blackmail / sextortion',
  harassment: 'Harassment',
  cyberbullying: 'Cyberbullying',
  threats: 'Threats and intimidation',
  'private-info': 'Sharing private information',
  impersonation: 'Impersonation',
  stalking: 'Stalking / monitoring',
  other: 'Other',
}

export default function Warnings() {
  const [warnings, setWarnings] = useState([])
  const [loading, setLoading] = useState(true)
  const [usedFallback, setUsedFallback] = useState(false)

  document.title = 'Community Warnings — Themis'

  useEffect(() => {
    let cancelled = false
    fetch(`${API_URL}/api/warnings`)
      .then(r => { if (!r.ok) throw new Error('API error'); return r.json() })
      .then(data => { if (!cancelled) { setWarnings(data.warnings || []); setLoading(false) } })
      .catch(() => { if (!cancelled) { setUsedFallback(true); setLoading(false) } })
    return () => { cancelled = true }
  }, [])

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="warnings-heading">

      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Report / Community Warnings</span>
        <h1 id="warnings-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface">Pattern warnings.</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          Anonymous alerts about accounts with a verified pattern of abusive behaviour.
          Every warning required at least three independent user reports and moderator
          approval before publication. Warnings describe patterns — they are not
          accusations of a crime, and identities behind accounts are not established
          by Themis.
        </p>
      </div>

      {/* Standard note */}
      <div className="flex items-start gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-5 py-4">
        <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant mt-0.5 flex-shrink-0" aria-hidden="true">info</span>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Direct account checking arrives in a later phase. For now, browse the
          published warnings below. If an account is bothering you, you can{' '}
          <Link to="/report" className="text-light-primary hover:underline decoration-1 underline-offset-4">submit a report</Link> regardless.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center gap-3 py-10">
          <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
          <span className="font-body text-body-md text-light-on-surface-variant">Loading warnings…</span>
        </div>
      ) : usedFallback ? (
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-sm text-light-on-surface-variant">
          Warnings could not be loaded. Please try again later.
        </div>
      ) : warnings.length === 0 ? (
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-6 py-12 text-center">
          <p className="font-body text-body-md text-light-on-surface-variant mb-2">No published warnings yet.</p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Warnings appear here only after independent reports and moderator verification —
            never automatically.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-gutter-md">
          {warnings.map(w => (
            <li key={w.id} className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant bg-light-surface-container-low px-6 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-error-container text-light-on-error-container flex-shrink-0" aria-hidden="true">
                    <span className="material-symbols-outlined text-body-lg">campaign</span>
                  </span>
                  <h2 className="font-headline text-headline-sm text-light-on-surface truncate">{w.platform} · {w.targetHandle}</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container px-3 py-1 font-label text-label-md uppercase text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">groups</span>
                    {w.independentReportCount} independent reports
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container px-3 py-1 font-label text-label-md uppercase text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">verified</span>
                    Moderator verified
                  </span>
                </div>
              </div>
              <div className="px-6 py-4 flex flex-col gap-3">
                <span className="w-fit rounded-full border border-light-outline-variant bg-light-surface-container px-3 py-1 font-label text-label-md uppercase text-light-on-surface-variant">
                  {CATEGORY_LABELS[w.category] || w.category}
                </span>
                <p className="font-body text-body-md text-light-on-surface text-pretty">{w.pattern}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">Published {w.publishedAt}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Cross-link: stay safe */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-6 py-5">
        <p className="font-body text-body-md font-medium text-light-on-surface max-w-xl">
          Encountered a similar account? Get guidance on protecting yourself and your evidence.
        </p>
        <Link
          to="/connect-respond/get-help"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
        >
          Open Get Help
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
        </Link>
      </div>

    </section>
  )
}
