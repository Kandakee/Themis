/**
 * Analyzer.jsx — Message Safety Analyzer UI (Prevent module).
 *
 * Moved unchanged from pages/Prevent.jsx; the module shell (Navbar,
 * header, tabs, footer) is now provided by ModuleLayout.
 *
 * Calls POST /api/analyze on submit. Shows a structured result card
 * or a clean fallback when the AI service is unavailable.
 *
 * PRD compliance:
 *   FR-B1  — empty / over-length input shows a clear message
 *   FR-B4  — results always state indicators-not-proof
 *   FR-B8  — no PII collected, text not retained
 *   FR-B9  — user is told an external AI processes the text
 *   FR-B12 — input area advises removing identifiers before pasting
 *   FR-I3  — AI output labeled as AI-generated
 *   NFR-13 — AI output visually distinct from reviewed content
 */
import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'

const API_URL   = import.meta.env.VITE_API_URL || ''
const MAX_CHARS = 2000

const AGE_BANDS = [
  { value: 'under13', label: 'Younger (under 13)' },
  { value: 'teen',    label: 'Teen (13–17)'        },
  { value: 'adult',   label: 'Adult (18+)'          },
]

const PATTERN_TYPES = [
  { name: 'Secrecy pressure',       desc: 'Requests to keep the conversation or relationship hidden from parents, friends, or others.' },
  { name: 'Emotional manipulation', desc: 'Statements designed to make the recipient feel responsible for the sender\'s emotions or actions.' },
  { name: 'Coercion',               desc: 'Pressure to comply with demands through persistent requests, guilt, or false urgency.' },
  { name: 'Threats',                desc: 'Explicit or implied statements of harmful consequences if demands are not met.' },
  { name: 'Blackmail indicators',   desc: 'References to sharing private images, messages, or information as leverage.' },
  { name: 'Grooming indicators',   desc: 'Gradual trust-building patterns that move toward inappropriate requests.' },
  { name: 'Harassment',             desc: 'Repeated, unwanted contact or language intended to distress the recipient.' },
  { name: 'Privacy exploitation',   desc: 'Attempts to gather personal information such as location, school, or daily routine.' },
]

const PRIMARY_PILL =
  'inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2'

// ── Result card component ──────────────────────────────────────────────────

function ResultCard({ result, ageBandLabel }) {
  if (!result) return null

  return (
    <div
      role="region"
      aria-label="Analysis result"
      aria-live="polite"
      className={`rounded-lg border p-gutter-xl mb-8 ${
        result.isFallback
          ? 'bg-light-surface-container-low border-light-outline'
          : 'bg-light-surface-container-lowest border-light-outline-variant'
      }`}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-5">
        <span
          className="inline-flex items-center justify-center w-10 h-10 rounded-md flex-shrink-0 bg-light-secondary-container text-light-on-secondary-container"
          aria-hidden="true"
        >
          <span className="material-symbols-outlined text-headline-sm">
            {result.isAiGenerated ? 'smart_toy' : 'warning'}
          </span>
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Analysis Result</h2>
            {/* FR-I3, NFR-13 — AI output must be labeled */}
            {result.isAiGenerated && (
              <span className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container px-2.5 py-0.5 font-label text-label-md uppercase text-light-on-surface-variant">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">smart_toy</span>
                AI-generated
              </span>
            )}
            {result.isFallback && (
              <span className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container px-2.5 py-0.5 font-label text-label-md uppercase text-light-on-surface-variant">
                Service unavailable — general guidance
              </span>
            )}
          </div>
          <p className="font-label text-label-md uppercase text-light-on-surface-variant">
            Age band: <span className="text-light-on-surface">{ageBandLabel}</span>
          </p>
        </div>
      </div>

      {/* Assessment */}
      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-5 py-4 mb-5">
        <p className="font-body text-body-md text-light-on-surface">{result.assessment}</p>
      </div>

      {/* Patterns found */}
      {result.patternsFound?.length > 0 && (
        <div className="mb-5">
          <h3 className="font-label text-label-md uppercase text-light-on-surface-variant mb-3">
            Patterns that may be present
          </h3>
          <ul className="space-y-2">
            {result.patternsFound.map((p, i) => (
              <li key={i} className="flex items-start gap-2 font-body text-body-md text-light-on-surface">
                <span className="material-symbols-outlined text-body-lg text-light-primary mt-0.5 flex-shrink-0" aria-hidden="true">warning</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}

      {result.patternsFound?.length === 0 && !result.isFallback && (
        <div className="flex items-start gap-2 rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 mb-5">
          <span className="material-symbols-outlined text-body-lg text-light-tertiary mt-0.5 flex-shrink-0" aria-hidden="true">check_circle</span>
          <p className="font-body text-body-md text-light-on-surface">
            No specific warning patterns detected in this text.
          </p>
        </div>
      )}

      {/* Suggestions */}
      {result.suggestions?.length > 0 && (
        <div className="mb-5">
          <h3 className="font-label text-label-md uppercase text-light-on-surface-variant mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">lightbulb</span>
            Suggestions
          </h3>
          <ul className="space-y-2">
            {result.suggestions.map((s, i) => (
              <li key={i} className="flex items-start gap-2 font-body text-body-md text-light-on-surface-variant">
                <span className="text-light-primary mt-0.5 flex-shrink-0" aria-hidden="true">→</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Disclaimer (FR-B4) */}
      <div className="border-t border-light-outline-variant pt-4 mt-2">
        <p className="font-body text-body-sm text-light-on-surface-variant italic">{result.disclaimer}</p>
      </div>

      {/* Help Now link */}
      <div className="mt-4">
        <Link to="/help-now" className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-primary hover:underline decoration-1 underline-offset-4">
          Need immediate help? Go to Help Now
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
        </Link>
      </div>
    </div>
  )
}

// ── Main sub-page ──────────────────────────────────────────────────────────

export default function Analyzer() {
  const [message,       setMessage]       = useState('')
  const [ageBand,       setAgeBand]       = useState('adult')
  const [result,        setResult]        = useState(null)
  const [loading,       setLoading]       = useState(false)
  const [error,         setError]         = useState(null)
  const [accordionOpen, setAccordionOpen] = useState(false)
  const resultRef = useRef(null)

  document.title = 'Check a Message — Themis'

  const charCount  = message.length
  const canAnalyze = message.trim().length > 0 && !loading

  function handleChange(e) {
    if (e.target.value.length <= MAX_CHARS) {
      setMessage(e.target.value)
      setResult(null)
      setError(null)
    }
  }

  async function handleAnalyze() {
    if (!canAnalyze) return
    setLoading(true)
    setResult(null)
    setError(null)

    try {
      const res = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: message, ageBand }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.message || 'Analysis failed. Please try again.')
        return
      }

      const data = await res.json()
      setResult(data)

      // Scroll result into view after render
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    } catch {
      setError('Could not reach the analysis service. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const ageBandLabel = AGE_BANDS.find(b => b.value === ageBand)?.label

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="analyzer-heading">

      {/* Sub-page header */}
      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Prevent / Message Analyzer</span>
        <h1 id="analyzer-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface text-balance">
          Check a message.
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          Paste a message you have received and Themis will look for patterns that may
          indicate online harm. No names or personal details are stored — remove them
          before pasting.
        </p>
      </div>

      {/* AI provider notice (FR-B9) */}
      <div className="flex items-start gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-5 py-4">
        <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant mt-0.5 flex-shrink-0" aria-hidden="true">smart_toy</span>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          When you submit a message, the text is sent to an external AI provider for analysis.
          It is not stored on Themis servers after the analysis is complete.
          Remove names, phone numbers, and addresses before pasting.
        </p>
      </div>

      {/* Age band selector */}
      <div>
        <p className="font-label text-label-md uppercase text-light-on-surface mb-1">Who is the message recipient?</p>
        <p className="font-body text-body-sm text-light-on-surface-variant mb-3">
          No identifying information is collected. This only adjusts how results are explained.
        </p>
        <div className="flex flex-wrap gap-gutter-sm" role="group" aria-label="Age band selector">
          {AGE_BANDS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => { setAgeBand(value); setResult(null) }}
              aria-pressed={ageBand === value}
              className={`rounded-full border px-4 py-2 font-body text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
                ageBand === value
                  ? 'border-light-primary bg-light-primary text-light-on-primary'
                  : 'border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:border-light-primary hover:text-light-on-surface'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Input card */}
      <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl">
        <div className="flex items-start gap-2 rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 mb-4">
          <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant mt-0.5 flex-shrink-0" aria-hidden="true">info</span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Remove names, addresses, and personal details before pasting.
          </p>
        </div>

        <label htmlFor="message-input" className="block font-label text-label-md uppercase text-light-on-surface mb-2">
          Paste the message here
        </label>
        <textarea
          id="message-input"
          value={message}
          onChange={handleChange}
          rows={8}
          placeholder="Paste the message text here…"
          aria-describedby="char-count input-disclaimer"
          className="w-full rounded-md border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface
                     placeholder:text-light-on-surface-variant/60 resize-y
                     focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:border-transparent"
        />
        <div className="flex justify-between items-center mt-2">
          <span
            id="char-count"
            className={`font-label text-label-md tabular-nums ${charCount > MAX_CHARS * 0.9 ? 'text-light-primary' : 'text-light-on-surface-variant'}`}
            aria-live="polite"
          >
            {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
          </span>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!canAnalyze}
          aria-busy={loading}
          className={`mt-4 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-body text-label-lg transition-colors duration-state-change
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
            canAnalyze
              ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
              : 'cursor-not-allowed border border-light-outline-variant bg-light-surface-container text-light-on-surface-variant'
          }`}
        >
          {loading && <span className="material-symbols-outlined text-body-lg animate-spin" aria-hidden="true">progress_activity</span>}
          {loading ? 'Analyzing…' : 'Analyze Message'}
        </button>

        <p id="input-disclaimer" className="font-body text-body-sm text-light-on-surface-variant mt-4">
          This analyzer looks for possible warning signs. Results are indicators, not proof.
          A message without warning signs is not necessarily safe.
        </p>
      </div>

      {/* Error state */}
      {error && (
        <div role="alert" className="flex items-start gap-3 rounded-lg border border-light-error-container bg-light-error-container px-5 py-4">
          <span className="material-symbols-outlined text-body-lg text-light-on-error-container mt-0.5 flex-shrink-0" aria-hidden="true">error</span>
          <p className="font-body text-body-md text-light-on-error-container">{error}</p>
        </div>
      )}

      {/* Result card */}
      <div ref={resultRef}>
        <ResultCard result={result} ageBandLabel={ageBandLabel} />
      </div>

      {/* What can Themis detect? accordion */}
      <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
        <button
          onClick={() => setAccordionOpen(prev => !prev)}
          className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:rounded-lg"
          aria-expanded={accordionOpen}
          aria-controls="pattern-list"
        >
          <span className="font-headline text-headline-sm text-light-on-surface">What can Themis detect?</span>
          <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
            {accordionOpen ? 'expand_less' : 'expand_more'}
          </span>
        </button>

        {accordionOpen && (
          <div id="pattern-list" className="border-t border-light-outline-variant px-6 pb-6 pt-5">
            <p className="font-body text-body-sm text-light-on-surface-variant mb-4">
              The analyzer looks for eight categories of harmful online communication patterns:
            </p>
            <ul className="space-y-4" aria-label="Detectable pattern types">
              {PATTERN_TYPES.map(({ name, desc }) => (
                <li key={name} className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-body-lg text-light-primary mt-0.5 flex-shrink-0" aria-hidden="true">warning</span>
                  <div>
                    <span className="font-body text-label-lg text-light-on-surface">{name}</span>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Help Now footer link */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-6 py-5">
        <p className="font-body text-body-md font-medium text-light-on-surface">Need immediate help?</p>
        <Link to="/help-now" className={PRIMARY_PILL}>
          Go to Help Now
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
        </Link>
      </div>

    </section>
  )
}
