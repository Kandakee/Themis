/**
 * HelpNow.jsx — Urgent help page.
 *
 * IMPORTANT: No real hotline numbers or verified organisations are listed.
 * A future phase will populate this with verified, region-specific resources.
 *
 * Reachable in one interaction from every page via the Navbar Help Now button (NFR-6).
 */
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const TIPS = [
  {
    icon: 'location_on',
    title: 'Move to a safe location',
    desc: 'If you feel physically threatened, get to a safe place first. Your physical safety takes priority.',
  },
  {
    icon: 'group',
    title: 'Tell a trusted person',
    desc: 'Let a family member, friend, or teacher know what is happening. You do not have to face this alone.',
  },
  {
    icon: 'inventory_2',
    title: 'Do not delete messages',
    desc: 'Screenshots and message logs may be needed as evidence. Keep them safe and do not delete anything.',
  },
]

const MODULE_LINKS = [
  {
    to: '/connect-respond/get-help',
    icon: 'support_agent',
    label: 'Get step-by-step help',
    desc: 'Answer a few questions and get tailored guidance and an AI support assistant.',
  },
  {
    to: '/connect-respond/directory',
    icon: 'diversity_3',
    label: 'Find support organisations',
    desc: 'Browse verified Ethiopian support organisations.',
  },
  {
    to: '/prevent',
    icon: 'search',
    label: 'Check a suspicious message',
    desc: 'Paste a message to look for warning sign patterns.',
  },
  {
    to: '/report',
    icon: 'flag',
    label: 'Report an abusive account',
    desc: 'Submit a private report to help protect other users.',
  },
]

export default function HelpNow() {
  document.title = 'Help Now — Themis'

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar />

      <main id="main-content" className="flex-1">

        {/* Page header */}
        <section className="border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="max-w-4xl mx-auto px-gutter-lg py-12 md:py-16 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-primary">Help Now / Immediate Support</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface text-balance">
              You don't have to wait.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              If you or someone you know is in danger, start here. These steps help you
              stay safe while you reach a person who can help.
            </p>
          </div>
        </section>

        <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl">

          {/* Emergency services notice */}
          <div className="rounded-lg border border-light-error bg-light-error-container p-6">
            <div className="flex items-start gap-4">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-error text-light-on-error flex-shrink-0" aria-hidden="true">
                <span className="material-symbols-outlined text-headline-sm">call</span>
              </span>
              <div>
                <p className="font-headline text-headline-sm text-light-on-error-container mb-1">
                  If you or someone you know is in immediate danger, contact your local emergency services now.
                </p>
                <p className="font-body text-body-sm text-light-on-error-container">
                  Emergency service contact numbers for your region will be listed here once verified.
                  Themis does not dispatch responders — always call emergency services directly.
                </p>
              </div>
            </div>
          </div>

          {/* While you wait for help */}
          <section>
            <div className="flex flex-col gap-gutter-sm mb-5">
              <span className="font-label text-label-md uppercase text-light-primary">First steps</span>
              <h2 className="font-display text-display-lg-mobile uppercase text-light-on-surface">While you wait for help.</h2>
            </div>
            <div className="border-t border-light-outline-variant">
              {TIPS.map(({ icon, title, desc }, i) => (
                <div key={title} className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md py-5 border-b border-light-outline-variant items-start">
                  <div className="sm:col-span-2 flex items-center gap-3">
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">{icon}</span>
                  </div>
                  <h3 className="sm:col-span-4 font-headline text-headline-sm text-light-on-surface">{title}</h3>
                  <p className="sm:col-span-6 font-body text-body-md text-light-on-surface-variant">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Links to other modules */}
          <section>
            <div className="flex flex-col gap-gutter-sm mb-5">
              <span className="font-label text-label-md uppercase text-light-primary">Keep going</span>
              <h2 className="font-display text-display-lg-mobile uppercase text-light-on-surface">More ways Themis can help.</h2>
            </div>
            <div className="grid grid-cols-1 gap-gutter-md">
              {MODULE_LINKS.map(({ to, icon, label, desc }) => (
                <Link
                  key={to}
                  to={to}
                  className="group flex items-center justify-between gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-5 py-4 hover:border-light-primary/50 hover:bg-light-surface-container-low transition-colors duration-state-change"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-secondary-container text-light-on-secondary-container flex-shrink-0" aria-hidden="true">
                      <span className="material-symbols-outlined text-body-lg">{icon}</span>
                    </span>
                    <div>
                      <p className="font-headline text-headline-sm text-light-on-surface">{label}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">{desc}</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-light-primary flex-shrink-0 transition-transform duration-state-change group-hover:translate-x-1" aria-hidden="true">arrow_forward</span>
                </Link>
              ))}
            </div>
          </section>

          {/* Disclaimer */}
          <div className="flex items-start gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-5 py-4">
            <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant mt-0.5 flex-shrink-0" aria-hidden="true">shield</span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Specific crisis support numbers and verified organisations will be listed here once
              confirmed against official sources. Themis is not an emergency dispatch service.
              Always contact emergency services for immediate danger.
            </p>
          </div>

        </section>
      </main>

      <Footer />
    </div>
  )
}
