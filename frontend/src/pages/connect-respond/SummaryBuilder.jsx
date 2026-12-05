/**
 * SummaryBuilder.jsx — Incident Summary Builder (Connect & Respond module).
 *
 * Entirely client-side: the user describes what happened in structured
 * fields, and Themis compiles a clean, printable incident summary that
 * can be downloaded or printed. NOTHING is sent to the server — the
 * form warns against entering more detail than needed.
 */
import { useState } from 'react'
import { Link } from 'react-router-dom'

const SITUATIONS = [
  'Online blackmail or sextortion', 'Online harassment', 'Cyberbullying',
  'Threats and intimidation', 'Unauthorized sharing of private information',
  'Impersonation', 'Online stalking or unwanted contact', 'Other',
]

const INPUT_CLASS =
  'w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:border-transparent'

const EMPTY = {
  situation: SITUATIONS[0],
  platform: '',
  handle: '',
  startDate: '',
  stillOngoing: 'yes',
  events: [],
  evidence: '',
  effects: '',
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

export default function SummaryBuilder() {
  const [form, setForm] = useState(EMPTY)
  const [eventText, setEventText] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [built, setBuilt] = useState(false)

  document.title = 'Summary Builder — Themis'

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }))

  function addEvent() {
    const text = eventText.trim()
    if (!text) return
    const date = eventDate || today()
    setForm(f => ({
      ...f,
      events: [...f.events, { date, text }].sort((a, b) => a.date.localeCompare(b.date)),
    }))
    setEventText('')
    setEventDate('')
  }

  function removeEvent(i) {
    setForm(f => ({ ...f, events: f.events.filter((_, j) => j !== i) }))
  }

  function build() {
    setBuilt(true)
    // Let the summary render, then scroll to it
    setTimeout(() => {
      document.getElementById('summary-output')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  function download() {
    const text = summaryText()
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `incident-summary-${today()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  function summaryText() {
    const lines = []
    lines.push('INCIDENT SUMMARY')
    lines.push('Prepared with Themis — Summary Builder')
    lines.push(`Generated: ${new Date().toLocaleString()}`)
    lines.push('')
    lines.push('SITUATION')
    lines.push(form.situation)
    lines.push('')
    lines.push('PLATFORM / ACCOUNT INVOLVED')
    lines.push(form.platform || 'Not specified')
    if (form.handle) lines.push(`Reported account: ${form.handle}`)
    lines.push('')
    lines.push('TIMELINE')
    if (form.startDate) lines.push(`First incident (approx.): ${form.startDate}`)
    lines.push(`Still ongoing: ${form.stillOngoing === 'yes' ? 'Yes' : 'No'}`)
    if (form.events.length) {
      form.events.forEach(ev => lines.push(`  ${ev.date} — ${ev.text}`))
    } else {
      lines.push('  No individual events recorded.')
    }
    lines.push('')
    lines.push('EVIDENCE HELD')
    lines.push(form.evidence || 'None recorded yet.')
    lines.push('')
    lines.push('IMPACT')
    lines.push(form.effects || 'Not specified.')
    return lines.join('\n')
  }

  const canBuild = form.events.length > 0 || form.startDate || form.platform || form.evidence || form.effects

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="summary-heading">

      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Connect &amp; Respond / Summary Builder</span>
        <h1 id="summary-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface">Build your incident summary.</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          A clear timeline of what happened is what platforms, police, and lawyers need
          from you first. Answer in plain facts — this stays on your device.
        </p>
      </div>

      {/* Privacy notice */}
      <div className="flex items-start gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-5 py-4">
        <span className="material-symbols-outlined text-body-lg text-light-tertiary mt-0.5 flex-shrink-0" aria-hidden="true">lock</span>
        <p className="font-body text-body-sm text-light-on-surface">
          This form runs entirely in your browser. Nothing you type is sent to the Themis
          server or stored anywhere but this device. Include only what you are comfortable
          writing down.
        </p>
      </div>

      {/* Form */}
      <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-lg">

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div>
            <label htmlFor="sb-situation" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Situation</label>
            <select id="sb-situation" value={form.situation} onChange={set('situation')} className={INPUT_CLASS}>
              {SITUATIONS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="sb-platform" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Platform</label>
            <input id="sb-platform" value={form.platform} onChange={set('platform')} placeholder="e.g. Instagram, Telegram" className={INPUT_CLASS} />
          </div>
        </div>

        <div>
          <label htmlFor="sb-handle" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Account you would report (optional)</label>
          <input
            id="sb-handle"
            value={form.handle}
            onChange={set('handle')}
            placeholder="@username or profile URL"
            className={INPUT_CLASS}
          />
          <p className="font-body text-body-sm text-light-on-surface-variant mt-1.5">
            Tip: copy the profile URL, not just the display name — names change.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div>
            <label htmlFor="sb-start" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">First incident (approx.)</label>
            <input id="sb-start" type="date" value={form.startDate} onChange={set('startDate')} className={INPUT_CLASS} />
          </div>
          <div>
            <span className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Still ongoing?</span>
            <div className="flex gap-2.5">
              {['yes', 'no'].map(v => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, stillOngoing: v }))}
                  aria-pressed={form.stillOngoing === v}
                  className={`rounded-full border px-5 py-2 font-body text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    form.stillOngoing === v
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface text-light-on-surface-variant'
                  }`}
                >
                  {v === 'yes' ? 'Yes' : 'No'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Events */}
        <div>
          <span className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">What happened, in order</span>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="date"
              value={eventDate}
              onChange={e => setEventDate(e.target.value)}
              aria-label="Date of event"
              className={`${INPUT_CLASS} sm:w-44`}
            />
            <input
              value={eventText}
              onChange={e => setEventText(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addEvent() } }}
              placeholder="e.g. received threatening messages demanding money"
              aria-label="Describe the event"
              className={INPUT_CLASS}
              maxLength={300}
            />
            <button
              type="button"
              onClick={addEvent}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface px-5 py-2.5 font-body text-label-lg
                         hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">add</span>
              Add
            </button>
          </div>

          {form.events.length > 0 && (
            <ul className="mt-4 space-y-2">
              {form.events.map((ev, i) => (
                <li key={i} className="flex items-start gap-3 rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5">
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums flex-shrink-0 mt-0.5">{ev.date}</span>
                  <span className="font-body text-body-sm text-light-on-surface flex-1">{ev.text}</span>
                  <button
                    type="button"
                    onClick={() => removeEvent(i)}
                    className="text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
                    aria-label={`Remove event: ${ev.text}`}
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">close</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <label htmlFor="sb-evidence" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Evidence you hold</label>
          <textarea
            id="sb-evidence"
            value={form.evidence}
            onChange={set('evidence')}
            rows={3}
            placeholder="e.g. 14 screenshots, chat export, URL of the profile"
            className={`${INPUT_CLASS} resize-y`}
            maxLength={600}
          />
        </div>

        <div>
          <label htmlFor="sb-effects" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">How it has affected you</label>
          <textarea
            id="sb-effects"
            value={form.effects}
            onChange={set('effects')}
            rows={3}
            placeholder="e.g. unable to sleep, deleted my account, missing school"
            className={`${INPUT_CLASS} resize-y`}
            maxLength={600}
          />
          <p className="font-body text-body-sm text-light-on-surface-variant mt-1.5">
            Facts help responders act. You do not need to justify how you feel.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={build}
            disabled={!canBuild}
            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-body text-label-lg transition-colors duration-state-change
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
              canBuild
                ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                : 'cursor-not-allowed border border-light-outline-variant bg-light-surface-container text-light-on-surface-variant'
            }`}
          >
            Build my summary
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
          </button>
          <button
            type="button"
            onClick={() => { setForm(EMPTY); setBuilt(false) }}
            className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface px-6 py-3 font-body text-label-lg
                       hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Output */}
      {built && (
        <div id="summary-output" className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
          <div className="border-b border-light-outline-variant px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Your incident summary</h2>
            <div className="flex gap-2.5">
              <button
                onClick={download}
                className="inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-body text-label-lg
                           hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">download</span>
                Download
              </button>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface px-5 py-2 font-body text-label-lg
                           hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">print</span>
                Print
              </button>
            </div>
          </div>
          <div className="px-6 py-6">
            <pre className="whitespace-pre-wrap font-body text-body-md text-light-on-surface bg-light-surface-container-low border border-light-outline-variant rounded-md px-5 py-4">
{summaryText()}
            </pre>
          </div>
          <div className="border-t border-light-outline-variant px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-body text-body-md text-light-on-surface max-w-xl">
              Ready to act on it? Submit a private report about the account, or browse
              the support directory for organisations that can take this further.
            </p>
            <Link to="/report" className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap">
              Report the account
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      )}

    </section>
  )
}
