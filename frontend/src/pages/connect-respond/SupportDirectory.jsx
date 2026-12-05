/**
 * SupportDirectory.jsx — Verified organisation directory + reporting pathways
 * (Connect & Respond module).
 *
 * Moved unchanged from pages/Connect.jsx; the module shell is provided
 * by ModuleLayout.
 *
 * Fetches directory entries from GET /api/directory and reporting pathways
 * from GET /api/reporting/:category. Falls back gracefully if unavailable.
 */
import { useState, useEffect } from 'react'

const API_URL = import.meta.env.VITE_API_URL || ''

const INCIDENT_TYPES = [
  { value: '', label: 'All' },
  { value: 'blackmail',    label: 'Blackmail/Sextortion' },
  { value: 'harassment',   label: 'Harassment' },
  { value: 'cyberbullying',label: 'Cyberbullying' },
  { value: 'threats',      label: 'Threats' },
  { value: 'impersonation',label: 'Impersonation' },
  { value: 'stalking',     label: 'Stalking' },
  { value: 'other',        label: 'Other' },
]

const ORG_TYPES = ['All', 'Police', 'NGO', 'Counseling', 'Legal Aid', 'Child Protection']

const PATHWAY_ICONS = { platform: 'flag', 'law-enforcement': 'gavel', specialized: 'support_agent' }

const SELECT_CLASS =
  'w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:border-transparent'

export default function SupportDirectory() {
  const [incidentFilter, setIncidentFilter] = useState('')
  const [orgTypeFilter,  setOrgTypeFilter]  = useState('All')

  const [entries,  setEntries]  = useState([])
  const [pathways, setPathways] = useState([])
  const [loadingDir,  setLoadingDir]  = useState(true)
  const [loadingRep,  setLoadingRep]  = useState(true)
  const [dirError,    setDirError]    = useState(false)

  document.title = 'Support Directory — Themis'

  // Fetch directory whenever filters change
  useEffect(() => {
    setLoadingDir(true)
    setDirError(false)
    const params = new URLSearchParams()
    if (incidentFilter) params.set('incident', incidentFilter)
    if (orgTypeFilter !== 'All') params.set('type', orgTypeFilter)

    fetch(`${API_URL}/api/directory?${params}`)
      .then(r => r.json())
      .then(data => setEntries(data.entries))
      .catch(() => setDirError(true))
      .finally(() => setLoadingDir(false))
  }, [incidentFilter, orgTypeFilter])

  // Fetch reporting pathways for selected incident type
  useEffect(() => {
    setLoadingRep(true)
    const cat = incidentFilter || 'general'
    fetch(`${API_URL}/api/reporting/${cat}`)
      .then(r => r.json())
      .then(data => setPathways(data.pathways))
      .catch(() => setPathways([]))
      .finally(() => setLoadingRep(false))
  }, [incidentFilter])

  return (
    <section className="max-w-6xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="directory-heading">

      {/* Sub-page header */}
      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Connect &amp; Respond / Support Directory</span>
        <h1 id="directory-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface text-balance">
          Find support.
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          Browse verified support organisations in Ethiopia. Use the filters to narrow
          results to your situation and the type of help you need.
        </p>
      </div>

      {/* Verification banner */}
      <div className="flex items-start gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-5 py-4">
        <span className="material-symbols-outlined text-body-lg text-light-tertiary mt-0.5 flex-shrink-0" aria-hidden="true">verified</span>
        <p className="font-body text-body-sm text-light-on-surface">
          Directory entries are verified against official sources and include a verification date.
        </p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div>
          <label htmlFor="incident-filter" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">
            Filter by incident type
          </label>
          <select
            id="incident-filter"
            value={incidentFilter}
            onChange={e => setIncidentFilter(e.target.value)}
            className={SELECT_CLASS}
          >
            {INCIDENT_TYPES.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="org-type-filter" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">
            Filter by organisation type
          </label>
          <select
            id="org-type-filter"
            value={orgTypeFilter}
            onChange={e => setOrgTypeFilter(e.target.value)}
            className={SELECT_CLASS}
          >
            {ORG_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Directory cards */}
      <div className="flex flex-col gap-gutter-md">
        {/* Placeholder data notice */}
        <div className="flex items-start gap-2 rounded-lg border border-light-outline-variant bg-light-surface-container px-5 py-3">
          <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant mt-0.5 flex-shrink-0" aria-hidden="true">info</span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Verified Ethiopian support organisations will appear here.
            The directory is being populated from official sources.
          </p>
        </div>

        {loadingDir ? (
          <div className="flex items-center justify-center gap-3 py-16">
            <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
            <span className="font-body text-body-md text-light-on-surface-variant">Loading directory…</span>
          </div>
        ) : dirError ? (
          <div className="text-center py-16 font-body text-body-md text-light-on-surface-variant">
            Directory could not be loaded. Please try again later.
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-16 font-body text-body-md text-light-on-surface-variant">
            No organisations match the selected filters.
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            {entries.map(card => (
              <div
                key={card.id}
                className={`rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 ${card.isPlaceholder ? 'opacity-70' : ''}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-secondary-container text-light-on-secondary-container flex-shrink-0" aria-hidden="true">
                      <span className="material-symbols-outlined text-body-lg">apartment</span>
                    </span>
                    <h3 className={`font-headline text-headline-sm text-light-on-surface ${card.isPlaceholder ? 'italic' : ''}`}>
                      {card.name}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container px-3 py-1 font-label text-label-md uppercase text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">sell</span>
                    {card.type}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-body-sm mb-3">
                  <div className="flex items-center gap-2 text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-body-lg flex-shrink-0" aria-hidden="true">location_on</span>
                    <span>{card.location} · {card.serviceArea}</span>
                  </div>
                  <div className="flex items-center gap-2 text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-body-lg flex-shrink-0" aria-hidden="true">verified_user</span>
                    <span>{card.services}</span>
                  </div>
                  <div className="flex items-center gap-2 text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-body-lg flex-shrink-0" aria-hidden="true">call</span>
                    <span className={card.isPlaceholder ? 'italic' : ''}>{card.contact?.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-body-lg flex-shrink-0" aria-hidden="true">calendar_month</span>
                    <span className={card.isPlaceholder ? 'italic' : ''}>
                      {card.verifiedDate ? `Verified ${card.verifiedDate}` : card.source}
                    </span>
                  </div>
                </div>

                {card.eligibility && (
                  <p className="font-body text-body-sm text-light-on-surface-variant">Eligibility: {card.eligibility}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reporting guidance */}
      <section>
        <div className="flex flex-col gap-gutter-sm mb-6">
          <h2 className="font-display text-display-lg-mobile uppercase text-light-on-surface">How to report</h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
            There are three main reporting pathways. You can use more than one at the same time.
          </p>
        </div>

        {loadingRep ? (
          <div className="flex items-center gap-3 py-6">
            <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">Loading pathways…</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            {pathways.map(pathway => (
              <div key={pathway.id} className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container mb-4" aria-hidden="true">
                  <span className="material-symbols-outlined text-headline-sm">{PATHWAY_ICONS[pathway.id] || 'flag'}</span>
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface mb-2">{pathway.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mb-3">{pathway.description}</p>
                {pathway.steps && (
                  <ol className="font-body text-body-sm text-light-on-surface-variant space-y-1 list-decimal list-inside mb-3">
                    {(Array.isArray(pathway.steps) ? pathway.steps : []).map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                )}
                <p className="font-body text-body-sm text-light-on-surface-variant italic">{pathway.note}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Emergency disclaimer */}
      <div className="flex items-start gap-3 rounded-lg border border-light-outline-variant bg-light-error-container px-5 py-4">
        <span className="material-symbols-outlined text-body-lg text-light-on-error-container mt-0.5 flex-shrink-0" aria-hidden="true">warning</span>
        <p className="font-body text-body-sm text-light-on-error-container">
          Themis never claims to dispatch emergency responders.
          Always contact your local emergency services for immediate danger.
        </p>
      </div>

    </section>
  )
}
