/**
 * Practice.jsx — Interactive practice scenarios (Prevent module).
 *
 * Fetches scenarios from GET /api/practice. The user picks a response
 * for each scenario and receives immediate static feedback. An optional
 * "Ask the assistant for more guidance" action calls POST /api/assistant
 * for an AI-generated deeper explanation, with a graceful fallback.
 */
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || ''

const FALLBACK_SCENARIOS = [
  {
    id: 'secrecy-DM',
    title: 'The new friend who wants to keep things quiet',
    situation: 'A person you met in a game chat two days ago messages: "I love talking to you, but let\'s keep it between us — people wouldn\'t understand our friendship. Don\'t tell anyone I added you."',
    options: [
      { text: 'Agree to keep it secret — they seem nice and it is harmless', isSafe: false,
        feedback: 'A request for secrecy this early is one of the most consistent grooming signals. Real friendships do not need hiding.' },
      { text: 'Say you are not comfortable keeping friendships secret, and tell a trusted person about the conversation', isSafe: true,
        feedback: 'Correct. Naming the secrecy out loud and involving a trusted person removes the isolation the pattern depends on.' },
      { text: 'Ignore the message and stop replying without telling anyone', isSafe: false,
        feedback: 'Not engaging is fine, but this person may move on to someone else. Telling someone helps others too.' },
    ],
  },
]

export default function Practice() {
  const [scenarios, setScenarios]   = useState([])
  const [loading, setLoading]       = useState(true)
  const [usedFallback, setUsedFallback] = useState(false)

  // Per-scenario UI state: chosen option index, AI guidance, AI loading
  const [chosen, setChosen]        = useState({})
  const [aiText, setAiText]        = useState({})
  const [aiLoading, setAiLoading] = useState({})

  document.title = 'Practice — Themis'

  useEffect(() => {
    let cancelled = false
    fetch(`${API_URL}/api/practice`)
      .then(r => { if (!r.ok) throw new Error('API error'); return r.json() })
      .then(data => { if (!cancelled) { setScenarios(data.scenarios || []); setLoading(false) } })
      .catch(() => {
        if (cancelled) return
        setScenarios(FALLBACK_SCENARIOS)
        setUsedFallback(true)
        setLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  async function getAiGuidance(scenario, picked) {
    if (!picked) return
    setAiLoading(s => ({ ...s, [scenario.id]: true }))
    try {
      const res = await fetch(`${API_URL}/api/assistant`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'practice-feedback',
          scenario: scenario.situation,
          choice: picked.text,
        }),
      })
      if (!res.ok) throw new Error('API error')
      const data = await res.json()
      setAiText(t => ({ ...t, [scenario.id]: data.reply }))
    } catch {
      setAiText(t => ({
        ...t,
        [scenario.id]: 'The assistant is unavailable right now. The static feedback above is still valid — if this situation mirrors something real, use the Get Help wizard in Connect & Respond.',
      }))
    } finally {
      setAiLoading(s => ({ ...s, [scenario.id]: false }))
    }
  }

  if (loading) {
    return (
      <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section">
        <div className="flex items-center justify-center gap-3 py-16">
          <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
          <span className="font-body text-body-md text-light-on-surface-variant">Loading scenarios…</span>
        </div>
      </section>
    )
  }

  const list = scenarios.length ? scenarios : FALLBACK_SCENARIOS

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="practice-heading">

      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Prevent / Practice</span>
        <h1 id="practice-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface">Practice your response.</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          Realistic scenarios, no real risk. Choose what you would do and get immediate
          feedback on the choice.
        </p>
      </div>

      {usedFallback && (
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-sm text-light-on-surface-variant">
          Scenarios could not be loaded from the server. A limited set is shown.
        </div>
      )}

      {list.map((scenario) => {
        const pickedIndex = chosen[scenario.id]
        const picked = pickedIndex != null ? scenario.options[pickedIndex] : null
        return (
          <article
            key={scenario.id}
            className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
            aria-label={`Scenario: ${scenario.title}`}
          >
            <header className="border-b border-light-outline-variant px-6 py-5">
              <h2 className="font-headline text-headline-sm text-light-on-surface mb-2">{scenario.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 text-pretty">
                {scenario.situation}
              </p>
            </header>

            <div className="px-6 py-5 space-y-3">
              {scenario.options.map((opt, i) => {
                const isChosen = pickedIndex === i
                const showFeedback = pickedIndex != null
                return (
                  <div key={i}>
                    <button
                      onClick={() => {
                        setChosen(c => ({ ...c, [scenario.id]: i }))
                        setAiText(t => ({ ...t, [scenario.id]: undefined }))
                      }}
                      aria-pressed={isChosen}
                      className={`w-full text-left rounded-md border px-5 py-4 font-body text-body-md transition-colors duration-state-change
                                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        isChosen
                          ? opt.isSafe
                            ? 'border-light-tertiary bg-light-surface-container'
                            : 'border-light-primary bg-light-surface-container'
                          : 'border-light-outline-variant bg-light-surface hover:border-light-primary/50'
                      }`}
                    >
                      <span className="flex items-start gap-3">
                        <span className="font-label text-label-md text-light-on-surface-variant mt-0.5" aria-hidden="true">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="text-light-on-surface">{opt.text}</span>
                      </span>
                    </button>

                    {showFeedback && isChosen && (
                      <div
                        role="status"
                        className={`mt-2 rounded-md border px-4 py-3 flex items-start gap-2 ${
                          opt.isSafe
                            ? 'border-light-outline-variant bg-light-surface-container-low'
                            : 'border-light-outline-variant bg-light-surface-container-low'
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-body-lg mt-0.5 flex-shrink-0"
                          aria-hidden="true"
                        >
                          {opt.isSafe ? 'check_circle' : 'error'}
                        </span>
                        <p className="font-body text-body-sm text-light-on-surface">{opt.feedback}</p>
                      </div>
                    )}
                  </div>
                )
              })}

              {/* Optional AI guidance */}
              {picked && (
                <div className="pt-2">
                  <button
                    onClick={() => getAiGuidance(scenario, picked)}
                    disabled={aiLoading[scenario.id]}
                    className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface px-5 py-2 font-body text-label-lg
                               text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change
                               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-60"
                  >
                    {aiLoading[scenario.id] && (
                      <span className="material-symbols-outlined text-body-lg animate-spin" aria-hidden="true">progress_activity</span>
                    )}
                    {aiLoading[scenario.id] ? 'Thinking…' : 'Ask the assistant for more guidance'}
                  </button>

                  {aiText[scenario.id] && (
                    <div className="mt-3 rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3" aria-live="polite">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">smart_toy</span>
                        <span className="font-label text-label-md uppercase text-light-on-surface-variant">AI-generated guidance</span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface text-pretty">{aiText[scenario.id]}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </article>
        )
      })}

      {/* Cross-link */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-6 py-5">
        <p className="font-body text-body-md font-medium text-light-on-surface max-w-xl">
          Facing something similar in real life? Get guidance for your exact situation.
        </p>
        <Link
          to="/connect-respond/get-help"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
        >
          Open the Get Help wizard
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
        </Link>
      </div>

    </section>
  )
}
