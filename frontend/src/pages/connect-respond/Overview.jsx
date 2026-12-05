/**
 * Overview.jsx — Connect & Respond module landing page.
 *
 * Introduces the unified module and links to its features: the Get Help
 * wizard, situation guides, support directory, toolkit, summary builder,
 * and emergency information.
 */
import { Link } from 'react-router-dom'

const FEATURES = [
  {
    to: '/connect-respond/get-help',
    icon: 'support_agent',
    title: 'Get Help Wizard + AI Support Assistant',
    desc: 'Four questions, then tailored next steps and a supportive AI assistant that already knows your situation. No account needed.',
  },
  {
    to: '/connect-respond/guides',
    icon: 'forum',
    title: 'Situation Guides',
    desc: 'Step-by-step guidance for eight kinds of online abuse, from the moment it starts to recovery.',
  },
  {
    to: '/connect-respond/directory',
    icon: 'apartment',
    title: 'Verified Support Directory',
    desc: 'Police, NGOs, counselling, legal aid, and child protection organisations, filterable to your situation.',
  },
  {
    to: '/connect-respond/toolkit',
    icon: 'construction',
    title: 'Toolkit',
    desc: 'Evidence preservation, account security, official reporting guidance, and emotional support resources.',
  },
  {
    to: '/connect-respond/summary',
    icon: 'description',
    title: 'Incident Summary Builder',
    desc: 'Compile what happened into a clear, downloadable timeline. Built entirely on your device.',
  },
  {
    to: '/connect-respond/emergency',
    icon: 'emergency',
    title: 'Emergency Information',
    desc: 'What to do, in order, when you are in immediate danger.',
  },
]

const PRIMARY_PILL =
  'inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2'

export default function ConnectRespondOverview() {
  document.title = 'Connect & Respond — Themis'

  return (
    <section className="max-w-6xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-label="Connect & Respond module overview">

      <div className="max-w-2xl flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">One place, one flow</span>
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          This module brings together everything that helps while abuse is happening:
          understanding what you are facing, acting on it safely, keeping evidence,
          building your case, and reaching the organisations that can intervene.
          Start with the wizard if you are not sure where to begin.
        </p>
      </div>

      {/* Primary CTA */}
      <div className="flex flex-wrap gap-3">
        <Link to="/connect-respond/get-help" className={PRIMARY_PILL}>
          Start the Get Help wizard
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
        </Link>
        <Link
          to="/help-now"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface px-6 py-3 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          Get Help Now
        </Link>
      </div>

      {/* Feature grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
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

    </section>
  )
}
