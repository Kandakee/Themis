/**
 * Toolkit.jsx — Practical guides (Connect & Respond module).
 *
 * Renders the evidence preservation guide, the account security guide,
 * official reporting guidance, and emotional support resources from
 * GET /api/toolkit. Falls back to a built-in subset if the API is down.
 */
import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || ''

const FALLBACK_TOOLKIT = [
  {
    id: 'evidence',
    icon: 'inventory_2',
    title: 'Preserving evidence',
    intro: 'Evidence protects you. It is what platforms, police, and lawyers act on. Preserve it before blocking anyone.',
    steps: [
      'Screenshot full conversations, including the other person\'s profile, username, and timestamps — not just single messages.',
      'Capture URLs and profile links, not just names. Handles can be changed.',
      'Log each incident with date, time, platform, and what happened, in one running document.',
      'Do not delete messages or chats, even after screenshots. Platforms can recover them, but it is harder.',
      'Store copies somewhere the abuser cannot reach — a separate cloud account they do not know about.',
      'Avoid "disappearing message" features for anything you may need later.',
    ],
  },
  {
    id: 'security',
    icon: 'lock',
    title: 'Securing your accounts',
    intro: 'Most abuse escalates through access. Closing that access is often the single most effective response.',
    steps: [
      'Change your password on the affected platform first, then everywhere you reused it.',
      'Enable two-factor authentication with an authenticator app rather than SMS where possible.',
      'Review active sessions and log out devices you do not recognise.',
      'Check connected third-party apps and revoke anything you do not use.',
      'Tighten privacy settings: limit who can contact you, see your contacts list, and find you by phone or email.',
      'Update your recovery email and phone so an attacker cannot lock you out.',
    ],
  },
]

export default function Toolkit() {
  const [guides, setGuides] = useState([])
  const [loading, setLoading] = useState(true)
  const [usedFallback, setUsedFallback] = useState(false)

  document.title = 'Toolkit — Themis'

  useEffect(() => {
    let cancelled = false
    fetch(`${API_URL}/api/toolkit`)
      .then(r => { if (!r.ok) throw new Error('API error'); return r.json() })
      .then(data => { if (!cancelled) { setGuides(data.guides || []); setLoading(false) } })
      .catch(() => {
        if (cancelled) return
        setGuides(FALLBACK_TOOLKIT)
        setUsedFallback(true)
        setLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  if (loading) {
    return (
      <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section">
        <div className="flex items-center justify-center gap-3 py-16">
          <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
          <span className="font-body text-body-md text-light-on-surface-variant">Loading toolkit…</span>
        </div>
      </section>
    )
  }

  const list = guides.length ? guides : FALLBACK_TOOLKIT

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="toolkit-heading">

      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Connect &amp; Respond / Toolkit</span>
        <h1 id="toolkit-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface">Practical guides.</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          What to do with your hands, not just your feelings: keep evidence, lock your
          accounts, and know your reporting options.
        </p>
        <span className="inline-flex items-center gap-1.5 w-fit rounded-full border border-light-outline-variant bg-light-surface-container px-3 py-1 font-label text-label-md uppercase text-light-on-surface-variant">
          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">edit_note</span>
          Draft content — pending review
        </span>
      </div>

      {usedFallback && (
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-sm text-light-on-surface-variant">
          The toolkit could not be loaded from the server. Core guides are shown.
        </div>
      )}

      {list.map(guide => (
        <article
          key={guide.id}
          className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
          aria-labelledby={`guide-${guide.id}`}
        >
          <header className="border-b border-light-outline-variant px-6 py-5 flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container flex-shrink-0" aria-hidden="true">
              <span className="material-symbols-outlined text-headline-sm">{guide.icon}</span>
            </span>
            <div>
              <h2 id={`guide-${guide.id}`} className="font-headline text-headline-md text-light-on-surface">{guide.title}</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1 text-pretty">{guide.intro}</p>
            </div>
          </header>
          <div className="px-6 py-6">
            <ol className="space-y-4">
              {guide.steps.map((step, i) => (
                <li key={i} className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md">
                  <div className="sm:col-span-1">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container font-label text-label-md text-light-on-surface-variant tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="sm:col-span-11 font-body text-body-md text-light-on-surface-variant border-b border-light-outline-variant pb-4 last:border-b-0">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </article>
      ))}

    </section>
  )
}
