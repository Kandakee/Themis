/**
 * SituationGuides.jsx — Situation-specific safety guides (Connect & Respond module).
 *
 * Moved unchanged from pages/Respond.jsx; the module shell is provided
 * by ModuleLayout.
 *
 * Shows a grid of 8 clickable situation cards. Selecting one fetches
 * guidance from GET /api/guidance/:category and renders it.
 * Falls back to static content if the API is unavailable (NFR-4).
 */
import { useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || ''

const SITUATIONS = [
  { id: 'blackmail',    icon: 'photo_camera',  title: 'Online blackmail or sextortion',              desc: 'Someone is threatening to share private images or information unless you comply with demands.' },
  { id: 'harassment',   icon: 'forum',         title: 'Online harassment',                           desc: 'You are receiving repeated unwanted, hostile, or abusive messages online.' },
  { id: 'cyberbullying',icon: 'groups',        title: 'Cyberbullying',                               desc: 'A person or group is using digital platforms to bully, humiliate, or exclude you.' },
  { id: 'threats',      icon: 'warning',       title: 'Threats and intimidation',                    desc: 'Someone has made explicit or implied threats of harm toward you or someone you know.' },
  { id: 'private-info', icon: 'visibility',    title: 'Unauthorized sharing of private information', desc: 'Personal information, images, or messages have been shared without your consent.' },
  { id: 'impersonation',icon: 'person_off',    title: 'Impersonation',                               desc: 'Someone is pretending to be you or a person you know online.' },
  { id: 'stalking',     icon: 'radar',         title: 'Online stalking or unwanted contact',         desc: 'Someone is persistently tracking, monitoring, or contacting you without your consent.' },
  { id: 'other',        icon: 'help',          title: 'Other safety concerns',                       desc: 'You have a safety concern that does not fit the categories above.' },
]

// Static fallback stages used when the API is unreachable (NFR-4)
const FALLBACK_STAGES = [
  { id: 'understand', title: 'Understand the situation',  content: ['Take a moment to gather your thoughts. You are not to blame for what is happening.'] },
  { id: 'immediate',  title: 'Immediate safety',          content: ['If you feel physically threatened, contact emergency services first. Your physical safety takes priority.'] },
  { id: 'threats',    title: 'Manage threats',            content: ['Do not engage with or respond to the person. Block only after you have screenshots.'] },
  { id: 'evidence',   title: 'Preserve evidence safely',  content: ['Screenshot messages and profiles. Note the date and time of each incident. Do not delete messages.'] },
  { id: 'accounts',   title: 'Protect accounts',          content: ['Review privacy settings. Enable two-factor authentication. Change passwords.'] },
  { id: 'assistance', title: 'Find assistance',           content: ['Visit the Support Directory to browse support organisations and reporting pathways.'] },
]

const PRIMARY_PILL =
  'inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2'

export default function SituationGuides() {
  const [selected, setSelected] = useState(null)
  const [guidance, setGuidance] = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [usedFallback, setUsedFallback] = useState(false)

  document.title = 'Situation Guides — Themis'

  async function handleSelect(id) {
    if (id === selected) {
      setSelected(null)
      setGuidance(null)
      return
    }
    setSelected(id)
    setLoading(true)
    setUsedFallback(false)

    try {
      const res = await fetch(`${API_URL}/api/guidance/${id}`)
      if (!res.ok) throw new Error('API error')
      const data = await res.json()
      setGuidance(data)
    } catch {
      setGuidance({ label: SITUATIONS.find(s => s.id === id)?.title, stages: FALLBACK_STAGES })
      setUsedFallback(true)
    } finally {
      setLoading(false)
    }
  }

  const situation = SITUATIONS.find(s => s.id === selected)

  return (
    <section className="max-w-6xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="guides-heading">

      {/* Sub-page header */}
      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Connect &amp; Respond / Situation Guides</span>
        <h1 id="guides-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface text-balance">
          What's happening?
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          Select the situation that best describes what you are experiencing.
          Themis will show you step-by-step guidance tailored to that situation.
        </p>
      </div>

      {/* Situation grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {SITUATIONS.map(({ id, icon, title, desc }) => {
          const isSelected = selected === id
          return (
            <button
              key={id}
              onClick={() => handleSelect(id)}
              className={`group h-full text-left rounded-lg border p-5 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
                isSelected
                  ? 'border-light-primary bg-light-secondary-container'
                  : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary/50 hover:bg-light-surface-container-low'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-10 h-10 rounded-md mb-4 ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-secondary-container text-light-on-secondary-container'
                }`}
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-headline-sm">{icon}</span>
              </span>
              <h2 className="font-headline text-headline-sm mb-1.5 text-light-on-surface">
                {title}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">{desc}</p>
              <span className={`mt-3 inline-flex items-center gap-1 font-label text-label-md uppercase ${isSelected ? 'text-light-primary' : 'text-light-on-surface-variant group-hover:text-light-primary'}`}>
                {isSelected ? 'Viewing guidance' : 'View guidance'}
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">chevron_right</span>
              </span>
            </button>
          )
        })}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-10 flex items-center justify-center gap-3">
          <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
          <span className="font-body text-body-md text-light-on-surface-variant">Loading guidance…</span>
        </div>
      )}

      {/* Guidance panel */}
      {!loading && guidance && situation && (
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">

          {/* Emergency notice */}
          <div className="border-b border-light-outline-variant bg-light-error-container px-6 py-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-body-lg text-light-on-error-container mt-0.5 flex-shrink-0" aria-hidden="true">warning</span>
              <p className="font-body text-body-md font-medium text-light-on-error-container">
                If you are in immediate physical danger, contact emergency services first.
              </p>
            </div>
          </div>

          <div className="px-6 py-8">
            {usedFallback && (
              <div className="mb-6 rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-sm text-light-on-surface-variant">
                Guidance could not be loaded from the server. Showing general guidance instead.
              </div>
            )}

            <div className="flex items-center gap-2 mb-8">
              <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">{situation.icon}</span>
              <h2 className="font-headline text-headline-md text-light-on-surface">{guidance.label}</h2>
            </div>

            <div className="space-y-8">
              {guidance.stages.map((stage, index) => (
                <div key={stage.id} className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md">
                  <div className="sm:col-span-1">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container font-label text-label-md text-light-on-surface-variant tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="sm:col-span-11 border-b border-light-outline-variant pb-6">
                    <h3 className="font-headline text-headline-sm text-light-on-surface mb-2">{stage.title}</h3>
                    <ul className="space-y-1.5">
                      {stage.content.map((line, i) => (
                        <li key={i} className="font-body text-body-md text-light-on-surface-variant">{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-light-outline-variant px-6 py-5 flex flex-wrap gap-3">
            <Link to="/connect-respond/directory" className={PRIMARY_PILL}>
              Find support organisations
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
            </Link>
            <Link
              to="/connect-respond/summary"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface px-6 py-3 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              Build an incident summary
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      )}

    </section>
  )
}
