/**
 * Overview.jsx — Prevent module landing page.
 *
 * Introduces the module's purpose and links to its four features:
 * Message Analyzer, Lessons, Practice, and the Safety Checklist.
 */
import { Link } from 'react-router-dom'

const FEATURES = [
  {
    to: '/prevent/analyzer',
    icon: 'search',
    title: 'AI Message Safety Analyzer',
    desc: 'Paste a suspicious message and see which warning patterns may be present, with clear recommendations on what to do next.',
  },
  {
    to: '/prevent/lessons',
    icon: 'menu_book',
    title: 'Educational Lessons',
    desc: 'Short, plain-language lessons on how online abuse starts, how it escalates, and how to interrupt it early.',
  },
  {
    to: '/prevent/practice',
    icon: 'quiz',
    title: 'Interactive Practice',
    desc: 'Try realistic scenarios and choose how you would respond. Get immediate feedback on each choice.',
  },
  {
    to: '/prevent/checklist',
    icon: 'checklist',
    title: 'Digital Safety Checklist',
    desc: 'A practical checklist of habits and settings that make you and your accounts harder to abuse.',
  },
]

const PRIMARY_PILL =
  'inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2'

export default function PreventOverview() {
  document.title = 'Prevent — Themis'

  return (
    <section className="max-w-6xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-label="Prevent module overview">

      <div className="max-w-2xl flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Why prevention matters</span>
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          Most online abuse follows recognisable patterns: trust-building, isolation,
          pressure, escalation. When you can name those patterns as they happen, you
          can slow them down, document them, and get help before they escalate.
          Everything in this module is designed to build that recognition.
        </p>
      </div>

      {/* Feature grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        {FEATURES.map(({ to, icon, title, desc }) => (
          <Link
            key={to}
            to={to}
            className="group h-full text-left rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6
                      transition-colors duration-state-change hover:border-light-primary/50 hover:bg-light-surface-container-low
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-md mb-4 bg-light-secondary-container text-light-on-secondary-container"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-headline-sm">{icon}</span>
            </span>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-1.5">{title}</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">{desc}</p>
            <span className="mt-3 inline-flex items-center gap-1 font-label text-label-md uppercase text-light-on-surface-variant group-hover:text-light-primary">
              Open
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">chevron_right</span>
            </span>
          </Link>
        ))}
      </div>

      {/* If you found something */}
      <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-body text-body-md text-light-on-surface max-w-xl">
          Already spotted warning signs in a message or an account? You do not have to
          figure it out alone — move to Connect &amp; Respond for guidance and support,
          or report the account privately.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/connect-respond/get-help" className={PRIMARY_PILL}>
            Get help now
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
          </Link>
        </div>
      </div>

    </section>
  )
}
