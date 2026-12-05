/**
 * Overview.jsx — Report module landing: private report submission form.
 *
 * Submitting requires a lightweight account so that reports on the same
 * target from different users can be counted as independent. Reports
 * stay private until reviewed: only an anonymous, moderator-approved
 * community warning is ever public.
 */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const PLATFORMS = ['Instagram', 'Telegram', 'Facebook', 'TikTok', 'WhatsApp', 'X / Twitter', 'Snapchat', 'Discord', 'Other']

const CATEGORIES = [
  { value: 'blackmail',     label: 'Blackmail / sextortion' },
  { value: 'harassment',   label: 'Harassment' },
  { value: 'cyberbullying',label: 'Cyberbullying' },
  { value: 'threats',      label: 'Threats and intimidation' },
  { value: 'private-info',  label: 'Sharing private information' },
  { value: 'impersonation',label: 'Impersonation' },
  { value: 'stalking',     label: 'Stalking / monitoring' },
  { value: 'other',         label: 'Other' },
]

const INPUT_CLASS =
  'w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:border-transparent'

const PRIMARY_PILL =
  'inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2'

export default function ReportOverview() {
  const { user, authFetch } = useAuth()
  const navigate = useNavigate()

  const [platform, setPlatform]     = useState(PLATFORMS[0])
  const [handle_, setHandle]        = useState('')
  const [category, setCategory]    = useState(CATEGORIES[0].value)
  const [description, setDescription] = useState('')
  const [evidence, setEvidence]    = useState('')
  const [busy, setBusy]            = useState(false)
  const [error, setError]          = useState(null)
  const [submitted, setSubmitted]  = useState(null)

  document.title = 'Report — Themis'

  // Not signed in: explain and offer sign-in/registration
  if (!user) {
    return (
      <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="report-heading">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-primary">Report / Submit a Report</span>
          <h1 id="report-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface">Private account reporting.</h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Reports are private. They are only ever seen by moderators, and nothing is
            published about an account until at least three users have independently
            reported it and a moderator has verified the pattern.
          </p>
        </div>

        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-6 py-8 flex flex-col items-start gap-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container flex-shrink-0" aria-hidden="true">
              <span className="material-symbols-outlined text-headline-sm">lock</span>
            </span>
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface mb-1">Sign in to submit a report</h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-lg text-pretty">
                A lightweight account is required so that reports from different people
                count as independent — that is what protects the community-warning
                threshold from a single person gaming it.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => navigate('/auth', { state: { from: '/report', mode: 'register' } })} className={PRIMARY_PILL}>
              Create an account
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
            </button>
            <button
              onClick={() => navigate('/auth', { state: { from: '/report', mode: 'login' } })}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface px-6 py-3 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Sign in
            </button>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Not ready? Everything in{' '}
            <Link to="/connect-respond/get-help" className="text-light-primary hover:underline decoration-1 underline-offset-4">Connect &amp; Respond</Link>{' '}
            works without an account.
          </p>
        </div>
      </section>
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    if (!handle_.trim()) { setError('Enter the account handle or profile URL you are reporting.'); return }
    if (description.trim().length < 20) { setError('Describe what happened in at least 20 characters — moderators need substance to review.'); return }

    setBusy(true)
    try {
      const res = await authFetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform,
          targetHandle: handle_.trim(),
          category,
          description: description.trim(),
          evidenceNotes: evidence.trim(),
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Report submission failed')
      setSubmitted(data.report)
      setHandle(''); setDescription(''); setEvidence('')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (submitted) {
    return (
      <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl">
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden" role="status">
          <div className="border-b border-light-outline-variant px-6 py-5 flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-tertiary text-light-surface flex-shrink-0" aria-hidden="true">
              <span className="material-symbols-outlined text-headline-sm">check</span>
            </span>
            <div>
              <h1 className="font-headline text-headline-md text-light-on-surface mb-1">Your report has been recorded.</h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Status: <strong>submitted</strong> — visible only to you and moderators.
                If two other users independently report the same account and a moderator
                verifies the pattern, an anonymous community warning may be published.
              </p>
            </div>
          </div>
          <div className="px-6 py-5 flex flex-wrap gap-3">
            <Link to="/report/mine" className={PRIMARY_PILL}>
              View my reports
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
            </Link>
            <button
              onClick={() => setSubmitted(null)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface px-6 py-3 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Submit another report
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="report-form-heading">

      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Report / Submit a Report</span>
        <h1 id="report-form-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface">Report an account.</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          Describe the abusive account and what it did. Your report is private until
          reviewed. Moderators never see your email, and no public warning names you.
        </p>
      </div>

      {/* Privacy banner */}
      <div className="flex items-start gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-5 py-4">
        <span className="material-symbols-outlined text-body-lg text-light-tertiary mt-0.5 flex-shrink-0" aria-hidden="true">verified_user</span>
        <p className="font-body text-body-sm text-light-on-surface">
          A public warning for this account requires <strong>at least three independent
          user reports</strong> and <strong>moderator approval</strong>. Until both are
          met, nothing about this report is visible to anyone but you and moderators.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-lg">

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div>
            <label htmlFor="rp-platform" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Platform</label>
            <select id="rp-platform" value={platform} onChange={e => setPlatform(e.target.value)} className={INPUT_CLASS}>
              {PLATFORMS.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="rp-category" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Category</label>
            <select id="rp-category" value={category} onChange={e => setCategory(e.target.value)} className={INPUT_CLASS}>
              {CATEGORIES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="rp-handle" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Account you are reporting</label>
          <input
            id="rp-handle"
            value={handle_}
            onChange={e => setHandle(e.target.value)}
            placeholder="@username or profile URL"
            className={INPUT_CLASS}
            maxLength={200}
            required
          />
        </div>

        <div>
          <label htmlFor="rp-description" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">What happened</label>
          <textarea
            id="rp-description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={5}
            placeholder="Facts only. Describe the behaviour: what was said or done, when, and how often. Do not include your own passwords, images, or home address."
            className={`${INPUT_CLASS} resize-y`}
            maxLength={3000}
          />
        </div>

        <div>
          <label htmlFor="rp-evidence" className="block font-label text-label-md uppercase text-light-on-surface mb-1.5">Evidence you hold (optional)</label>
          <textarea
            id="rp-evidence"
            value={evidence}
            onChange={e => setEvidence(e.target.value)}
            rows={3}
            placeholder="e.g. screenshots with timestamps, chat export. Do not upload anything here — just note what you have."
            className={`${INPUT_CLASS} resize-y`}
            maxLength={1000}
          />
        </div>

        {error && (
          <div role="alert" className="rounded-md border border-light-error-container bg-light-error-container px-4 py-3 font-body text-body-sm text-light-on-error-container">
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={busy}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-body text-label-lg transition-colors duration-state-change
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
              busy
                ? 'bg-light-surface-container text-light-on-surface-variant cursor-wait'
                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                        }`}
          >
            {busy && <span className="material-symbols-outlined text-body-lg animate-spin" aria-hidden="true">progress_activity</span>}
            {busy ? 'Submitting…' : 'Submit private report'}
          </button>
          <p className="font-body text-body-sm text-light-on-surface-variant flex-1 min-w-[200px]">
            Submitting as <span className="text-light-on-surface">{user.email}</span>.
            Your email is visible only to the system, not to moderators.
          </p>
        </div>
      </form>

    </section>
  )
}
