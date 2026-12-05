/**
 * GetHelp.jsx — Get Help Wizard + AI Support Assistant (Connect & Respond module).
 *
 * The wizard walks the user through four questions (situation, urgency,
 * relationship, needs). The answers:
 *   1. produce a recommended next-steps panel with deep links into the
 *      module (situation guide, directory, summary builder, report), and
 *   2. seed the AI Support Assistant with context so its first message
 *      already matches the user's situation.
 *
 * The assistant calls POST /api/assistant (works without an account,
 * rate-limited server-side, history kept in this browser only).
 */
import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || ''

const STEPS = [
  {
    id: 'situation',
    question: 'What is happening?',
    help: 'Pick whichever is closest — you can change this later.',
    options: [
      { value: 'blackmail',     label: 'Blackmail or sextortion' },
      { value: 'harassment',    label: 'Repeated harassment' },
      { value: 'cyberbullying', label: 'Cyberbullying' },
      { value: 'threats',       label: 'Threats or intimidation' },
      { value: 'private-info',  label: 'Private info or images shared' },
      { value: 'impersonation', label: 'Impersonation' },
      { value: 'stalking',      label: 'Stalking or monitoring' },
      { value: 'other',         label: 'Something else' },
    ],
  },
  {
    id: 'urgency',
    question: 'How urgent does it feel?',
    help: 'There is no wrong answer. This only changes what we suggest first.',
    options: [
      { value: 'danger',  label: 'I feel in danger right now' },
      { value: 'active',  label: 'It is happening and I need to act' },
      { value: 'steady', label: 'It is ongoing but not urgent' },
      { value: 'past',    label: 'It happened, I am dealing with the aftermath' },
    ],
  },
  {
    id: 'relationship',
    question: 'Who is doing this?',
    help: 'Your relationship to the person changes which guidance applies.',
    options: [
      { value: 'stranger',    label: 'A stranger or someone I met online' },
      { value: 'acquaintance', label: 'Someone I know a little' },
      { value: 'close',      label: 'A friend, partner, or family member' },
      { value: 'unknown',    label: 'I do not know' },
    ],
  },
  {
    id: 'needs',
    question: 'What would help most right now?',
    help: 'Choose everything that applies.',
    multiple: true,
    options: [
      { value: 'stop',     label: 'Make it stop' },
      { value: 'evidence', label: 'Preserve evidence' },
      { value: 'accounts', label: 'Secure my accounts' },
      { value: 'support',  label: 'Talk to someone / emotional support' },
      { value: 'legal',    label: 'Understand reporting options' },
    ],
  },
]

const PRIMARY_PILL =
  'inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2'

const OUTLINE_PILL =
  'inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface px-6 py-3 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2'

function recommendationsFor(answers) {
  const recs = []
  if (answers.urgency === 'danger') {
    recs.push({
      icon: 'emergency', to: '/connect-respond/emergency', title: 'Emergency information',
      desc: 'If you are in immediate physical danger, contact emergency services first. Open the emergency page for what to do while help is on the way.',
    })
  }
  recs.push({
    icon: 'forum', to: `/connect-respond/guides`, title: 'Situation guide',
    desc: 'Step-by-step guidance tailored to your situation, from first response to recovery.',
  })
  if (answers.needs?.includes('evidence')) {
    recs.push({
      icon: 'construction', to: '/connect-respond/toolkit', title: 'Evidence preservation guide',
      desc: 'How to screenshot, log, and store evidence safely without tipping off the abuser.',
    })
  }
  if (answers.needs?.includes('accounts')) {
    recs.push({
      icon: 'lock', to: '/connect-respond/toolkit', title: 'Account security guide',
      desc: 'Lock down your accounts: passwords, two-factor, privacy settings, recovery options.',
    })
  }
  if (answers.needs?.includes('support') || answers.needs?.includes('legal')) {
    recs.push({
      icon: 'apartment', to: '/connect-respond/directory', title: 'Verified support organisations',
      desc: 'Police, NGOs, counselling and legal aid organisations, filtered to your situation.',
    })
  }
  recs.push({
    icon: 'description', to: '/connect-respond/summary', title: 'Incident Summary Builder',
    desc: 'Compile a clear timeline of what happened — useful for platforms, police, and lawyers.',
  })
  recs.push({
    icon: 'flag', to: '/report', title: 'Report the account',
    desc: 'Submit a private report. If others independently report the same account, a community warning can be published.',
  })
  return recs
}

// ── AI Support Assistant ───────────────────────────────────────────────────

function Assistant({ context, wizardDone }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [started, setStarted] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  async function send(text) {
    const trimmed = (text ?? input).trim()
    if (!trimmed || loading) return

    const userMsg = { role: 'user', content: trimmed }
    const history = [...messages, userMsg].slice(-10) // last 10 messages for context
    setMessages(m => [...m, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch(`${API_URL}/api/assistant`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'chat', message: trimmed, context, history }),
      })
      const data = await res.json()
      setMessages(m => [...m, { role: 'assistant', content: data.reply, isAiGenerated: !data.isFallback }])
    } catch {
      setMessages(m => [...m, {
        role: 'assistant', isAiGenerated: false,
        content: 'I am having trouble connecting right now. While I retry, the situation guides and the Support Directory in this module have reviewed guidance you can use immediately.',
      }])
    } finally {
      setLoading(false)
    }
  }

  async function startChat() {
    setStarted(true)
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/assistant`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'chat', message: 'start', context, history: [] }),
      })
      const data = await res.json()
      setMessages([{ role: 'assistant', content: data.reply, isAiGenerated: !data.isFallback }])
    } catch {
      setMessages([{
        role: 'assistant', isAiGenerated: false,
        content: 'I am having trouble connecting right now. The situation guides and the Support Directory in this module still work — and Help Now is always available if you need urgent support.',
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden" aria-label="AI Support Assistant">
      <header className="border-b border-light-outline-variant px-6 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-secondary-container text-light-on-secondary-container" aria-hidden="true">
            <span className="material-symbols-outlined text-body-lg">support_agent</span>
          </span>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface">AI Support Assistant</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">Supportive conversation. Nothing you write is stored after the session.</p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container px-2.5 py-0.5 font-label text-label-md uppercase text-light-on-surface-variant">
          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">smart_toy</span>
          AI
        </span>
      </header>

      {!started ? (
        <div className="px-6 py-10 flex flex-col items-center gap-4 text-center">
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            {wizardDone
              ? 'Based on your answers, the assistant already knows your situation. Start the conversation whenever you are ready.'
              : 'Answer the wizard above for tailored help, or start the assistant directly.'}
          </p>
          <button onClick={startChat} className={PRIMARY_PILL} disabled={loading}>
            {loading ? 'Starting…' : 'Start conversation'}
          </button>
        </div>
      ) : (
        <>
          <div
            ref={scrollRef}
            className="px-6 py-5 space-y-4 max-h-96 overflow-y-auto"
            role="log"
            aria-live="polite"
            aria-label="Assistant conversation"
          >
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div
                  className={`max-w-[85%] rounded-lg px-4 py-3 font-body text-body-md text-pretty ${
                    m.role === 'user'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface'
                  }`}
                >
                  {m.role === 'assistant' && (
                    <span className="block font-label text-label-md uppercase text-light-on-surface-variant mb-1">
                      {m.isAiGenerated ? 'AI-generated' : 'Assistant'}
                    </span>
                  )}
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant">
                <span className="material-symbols-outlined text-body-lg animate-spin" aria-hidden="true">progress_activity</span>
                The assistant is thinking…
              </div>
            )}
          </div>

          <form
            className="border-t border-light-outline-variant px-6 py-4 flex gap-3"
            onSubmit={e => { e.preventDefault(); send() }}
          >
            <label htmlFor="assistant-input" className="sr-only">Message the assistant</label>
            <input
              id="assistant-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your message…"
              maxLength={1000}
              className="flex-1 rounded-full border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface
                         placeholder:text-light-on-surface-variant/60
                         focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-body text-label-lg
                         hover:bg-light-primary-container transition-colors duration-state-change
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">send</span>
              <span className="sr-only">Send message</span>
            </button>
          </form>
        </>
      )}
    </div>
  )
}

// ── Wizard + page ───────────────────────────────────────────────────────────

export default function GetHelp() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [done, setDone] = useState(false)

  document.title = 'Get Help — Themis'

  const current = STEPS[step]
  const total = STEPS.length

  function choose(value) {
    const field = current.id
    if (current.multiple) {
      const prev = answers[field] || []
      setAnswers(a => ({
        ...a,
        [field]: prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value],
      }))
    } else {
      setAnswers(a => ({ ...a, [field]: value }))
      if (step < total - 1) setStep(step + 1)
      else setDone(true)
    }
  }

  function toggleNeed(value) {
    const prev = answers.needs || []
    const next = prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
    setAnswers(a => ({ ...a, needs: next }))
  }

  function finishMulti() {
    if (!answers.needs?.length) return
    setDone(true)
  }

  function restart() {
    setAnswers({})
    setStep(0)
    setDone(false)
  }

  const context = {
    situation: answers.situation,
    urgency: answers.urgency,
    relationship: answers.relationship,
    needs: answers.needs,
  }

  const recs = done ? recommendationsFor(answers) : []

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="gethelp-heading">

      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Connect &amp; Respond / Get Help</span>
        <h1 id="gethelp-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface text-balance">
          Let's figure this out together.
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          Answer four short questions. Themis uses them to point you at the right
          guidance, tools, and people — no account needed.
        </p>
      </div>

      {/* Danger fast-path */}
      <div className="rounded-lg border border-light-error bg-light-error-container px-5 py-4 flex items-start gap-3">
        <span className="material-symbols-outlined text-body-lg text-light-on-error-container mt-0.5 flex-shrink-0" aria-hidden="true">warning</span>
        <p className="font-body text-body-sm text-light-on-error-container">
          If you are in immediate physical danger, contact emergency services before anything else.
          Themis does not dispatch responders.{' '}
          <Link to="/connect-respond/emergency" className="underline decoration-1 underline-offset-4">Emergency information →</Link>
        </p>
      </div>

      {/* Wizard */}
      {!done ? (
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
          {/* Progress */}
          <div className="border-b border-light-outline-variant px-6 py-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                Step {step + 1} of {total}
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant">
                {current.id === 'needs' ? 'Choose all that apply' : 'Choose one'}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-light-surface-container overflow-hidden" role="progressbar"
                 aria-valuenow={((step) / total) * 100} aria-valuemin={0} aria-valuemax={100} aria-label="Wizard progress">
              <div className="h-full bg-light-primary transition-all duration-state-change" style={{ width: `${(step / total) * 100}%` }} />
            </div>
          </div>

          <div className="px-6 py-6">
            <h2 className="font-headline text-headline-md text-light-on-surface mb-1">{current.question}</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mb-5">{current.help}</p>

            <div className="flex flex-wrap gap-2.5">
              {current.options.map(({ value, label }) => {
                const selected = current.multiple
                  ? (answers.needs || []).includes(value)
                  : answers[current.id] === value
                return (
                  <button
                    key={value}
                    onClick={() => current.multiple ? toggleNeed(value) : choose(value)}
                    aria-pressed={selected}
                    className={`rounded-full border px-5 py-2.5 font-body text-label-lg transition-colors duration-state-change
                                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
                      selected
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>

            {current.multiple && (
              <button
                onClick={finishMulti}
                disabled={!answers.needs?.length}
                className={`mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-body text-label-lg transition-colors duration-state-change
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  answers.needs?.length
                    ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                    : 'cursor-not-allowed border border-light-outline-variant bg-light-surface-container text-light-on-surface-variant'
                            }`}
              >
                Show my recommendations
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Recommendations */}
          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
            <div className="border-b border-light-outline-variant px-6 py-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-headline text-headline-md text-light-on-surface">What to do next</h2>
              <button
                onClick={restart}
                className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface underline decoration-1 underline-offset-4"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">restart_alt</span>
                Start over
              </button>
            </div>
            <ul className="divide-y divide-light-outline-variant">
              {recs.map((r, i) => (
                <li key={i}>
                  <Link to={r.to} className="flex items-start gap-4 px-6 py-4 transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-inset">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-secondary-container text-light-on-secondary-container flex-shrink-0" aria-hidden="true">
                      <span className="material-symbols-outlined text-body-lg">{r.icon}</span>
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-headline text-headline-sm text-light-on-surface mb-0.5">{r.title}</h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">{r.desc}</p>
                    </div>
                    <span className="material-symbols-outlined text-light-on-surface-variant ml-auto self-center flex-shrink-0" aria-hidden="true">chevron_right</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Assistant seeded with wizard context */}
          <Assistant context={context} wizardDone={done} />
        </>
      )}

    </section>
  )
}
