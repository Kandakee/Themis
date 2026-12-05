/**
 * Checklist.jsx — Interactive digital safety checklist (Prevent module).
 *
 * Items are fetched from GET /api/checklist. Check-off state is persisted
 * per browser in localStorage (no account needed, nothing sent to the server).
 */
import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || ''
const STORAGE_KEY = 'themis:safety-checklist'

const FALLBACK_ITEMS = [
  { id: '2fa',       group: 'Accounts', text: 'Enable two-factor authentication on your main accounts' },
  { id: 'privacy',   group: 'Accounts', text: 'Review privacy settings on social profiles every few months' },
  { id: 'passwords',group: 'Accounts', text: 'Use unique passwords, stored in a password manager' },
  { id: 'location',  group: 'Sharing',   text: 'Turn off location sharing in apps that do not need it' },
  { id: 'audience',  group: 'Sharing',   text: 'Keep personal posts to audiences you know, not "everyone"' },
  { id: 'trusted',   group: 'People',    text: 'Agree with a trusted person on how you would flag trouble to each other' },
]

export default function Checklist() {
  const [items, setItems] = useState([])
  const [checked, setChecked] = useState({})
  const [loading, setLoading] = useState(true)

  document.title = 'Safety Checklist — Themis'

  // Load persisted check-off state
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      setChecked(saved)
    } catch { /* ignore corrupt state */ }

    let cancelled = false
    fetch(`${API_URL}/api/checklist`)
      .then(r => { if (!r.ok) throw new Error('API error'); return r.json() })
      .then(data => { if (!cancelled) { setItems(data.items || []); setLoading(false) } })
      .catch(() => { if (!cancelled) { setItems(FALLBACK_ITEMS); setLoading(false) } })
    return () => { cancelled = true }
  }, [])

  function toggle(id) {
    setChecked(prev => {
      const next = { ...prev, [id]: !prev[id] }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch { /* storage unavailable */ }
      return next
    })
  }

  function reset() {
    setChecked({})
    try { localStorage.removeItem(STORAGE_KEY) } catch { /* ignore */ }
  }

  if (loading) {
    return (
      <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section">
        <div className="flex items-center justify-center gap-3 py-16">
          <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
          <span className="font-body text-body-md text-light-on-surface-variant">Loading checklist…</span>
        </div>
      </section>
    )
  }

  const list = items.length ? items : FALLBACK_ITEMS
  const groups = [...new Set(list.map(i => i.group))]
  const doneCount = list.filter(i => checked[i.id]).length
  const progress = list.length ? Math.round((doneCount / list.length) * 100) : 0

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="checklist-heading">

      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Prevent / Safety Checklist</span>
        <h1 id="checklist-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface">Harden your setup.</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          Simple habits and settings that make you a harder target. Your progress is saved
          in this browser only — nothing is sent to the server.
        </p>
      </div>

      {/* Progress */}
      <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-6 py-5">
        <div className="flex items-center justify-between mb-2">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">Your progress</span>
          <span className="font-label text-label-md text-light-on-surface tabular-nums" aria-live="polite">
            {doneCount} / {list.length} complete
          </span>
        </div>
        <div
          className="h-2 rounded-full bg-light-surface-container overflow-hidden"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Checklist progress"
        >
          <div
            className="h-full bg-light-primary transition-all duration-state-change ease-state-change rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        {doneCount > 0 && (
          <button
            onClick={reset}
            className="mt-3 inline-flex items-center gap-1.5 font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface underline decoration-1 underline-offset-4"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">restart_alt</span>
            Reset checklist
          </button>
        )}
      </div>

      {/* Grouped items */}
      {groups.map(group => (
        <div key={group} className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
          <h2 className="font-label text-label-md uppercase text-light-on-surface border-b border-light-outline-variant px-6 py-3 bg-light-surface-container-low">
            {group}
          </h2>
          <ul className="divide-y divide-light-outline-variant">
            {list.filter(i => i.group === group).map(item => {
              const isOn = !!checked[item.id]
              return (
                <li key={item.id}>
                  <button
                    onClick={() => toggle(item.id)}
                    role="checkbox"
                    aria-checked={isOn}
                    className="w-full flex items-start gap-3 px-6 py-4 text-left transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-inset"
                  >
                    <span
                      className={`mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-md border flex-shrink-0 transition-colors duration-state-change ${
                        isOn
                          ? 'bg-light-primary border-light-primary text-light-on-primary'
                          : 'bg-light-surface border-light-outline-variant text-transparent'
                      }`}
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-body-lg">check</span>
                    </span>
                    <span className={`font-body text-body-md ${isOn ? 'text-light-on-surface-variant line-through' : 'text-light-on-surface'}`}>
                      {item.text}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ))}

    </section>
  )
}
