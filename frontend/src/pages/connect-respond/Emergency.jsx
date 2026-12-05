/**
 * Emergency.jsx — Emergency information (Connect & Respond module).
 *
 * Central, always-reachable emergency guidance. Region-specific numbers
 * appear only once verified; until then users are directed to local
 * emergency services without invented numbers.
 */
import { Link } from 'react-router-dom'

const STEPS = [
  {
    icon: 'location_on',
    title: 'Get to safety first',
    desc: 'If you feel physically threatened, move to a safe place before doing anything online. Physical safety comes before evidence, accounts, and reporting.',
  },
  {
    icon: 'call',
    title: 'Contact local emergency services',
    desc: 'If someone threatens to harm you, your family, or your home, treat it as real. Call your local emergency number. Themis cannot dispatch responders.',
  },
  {
    icon: 'group',
    title: 'Tell a trusted person',
    desc: 'A family member, friend, teacher, or colleague who can be with you or check in on you. You do not have to manage this alone.',
  },
  {
    icon: 'visibility_off',
    title: 'Do not engage further',
    desc: 'Do not reply to threats, do not send money or images, and do not "negotiate". Engaging usually escalates. Document, then disengage.',
  },
  {
    icon: 'inventory_2',
    title: 'Screenshot before blocking',
    desc: 'Capture the threats (with usernames and timestamps) before you block the account. Blocking is good; evidence first, block second.',
  },
  {
    icon: 'lock',
    title: 'Secure your accounts',
    desc: 'Change passwords and enable two-factor authentication, in case the person tries to take over your accounts while you deal with the situation.',
  },
]

export default function Emergency() {
  document.title = 'Emergency — Themis'

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="emergency-heading">

      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Connect &amp; Respond / Emergency</span>
        <h1 id="emergency-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface text-balance">
          Emergency information.
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          If you or someone you know is in immediate danger, work through this list top
          to bottom.
        </p>
      </div>

      {/* Emergency services notice */}
      <div className="rounded-lg border border-light-error bg-light-error-container p-6">
        <div className="flex items-start gap-4">
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-error text-light-on-error flex-shrink-0" aria-hidden="true">
            <span className="material-symbols-outlined text-headline-sm">call</span>
          </span>
          <div>
            <p className="font-headline text-headline-sm text-light-on-error-container mb-1">
              Contact your local emergency services now.
            </p>
            <p className="font-body text-body-sm text-light-on-error-container">
              Themis does not dispatch responders and never claims to. Verified
              region-specific emergency numbers will be listed here once verification
              with official sources is complete — no unverified numbers are shown.
            </p>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="border-t border-light-outline-variant">
        {STEPS.map(({ icon, title, desc }, i) => (
          <div key={title} className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md py-5 border-b border-light-outline-variant items-start">
            <div className="sm:col-span-2 flex items-center gap-3">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">{icon}</span>
            </div>
            <h2 className="sm:col-span-4 font-headline text-headline-sm text-light-on-surface">{title}</h2>
            <p className="sm:col-span-6 font-body text-body-md text-light-on-surface-variant">{desc}</p>
          </div>
        ))}
      </div>

      {/* Links onward */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <Link
          to="/connect-respond/toolkit"
          className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 hover:border-light-primary/50 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <h2 className="font-headline text-headline-sm text-light-on-surface mb-1">Evidence &amp; security guides</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">What to capture and how to lock your accounts down.</p>
        </Link>
        <Link
          to="/connect-respond/directory"
          className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 hover:border-light-primary/50 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <h2 className="font-headline text-headline-sm text-light-on-surface mb-1">Police &amp; support organisations</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">Verified organisations that can intervene directly.</p>
        </Link>
      </div>

    </section>
  )
}
