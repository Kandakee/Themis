/**
 * About.jsx — About Themis page (FR-I2).
 *
 * Covers: mission, intended users, platform limitations.
 */
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const MODULES = [
  {
    num: '01 / PREVENT',
    icon: 'shield',
    title: 'PREVENT',
    desc:  'Recognize the danger — an AI-assisted message analyzer, lessons, scenarios, and a checklist to help identify harmful online patterns before they escalate.',
  },
  {
    num: '02 / RESPOND',
    icon: 'favorite',
    title: 'RESPOND',
    desc:  'Know what to do — situation-specific, step-by-step guidance for blackmail, harassment, threats, and other forms of online abuse. Physical safety always comes first.',
  },
  {
    num: '03 / CONNECT',
    icon: 'diversity_3',
    title: 'CONNECT',
    desc:  'Reach the help you need — a verified support directory, emergency information, reporting guidance, and a report-preparation assistant.',
  },
]

const USERS = [
  { label: 'Girls and minors',         desc: 'Young users who may be unsure whether an online interaction is safe.' },
  { label: 'Women experiencing abuse', desc: 'People facing harassment, blackmail, threats, or impersonation online.' },
  { label: 'Parents and guardians',    desc: 'Adults supporting a child who may be at risk.' },
  { label: 'Educators and schools',    desc: 'Teachers running digital safety sessions with age-appropriate material.' },
  { label: 'Support organisations',    desc: 'NGOs, counseling services, legal aid, and child protection agencies.' },
]

const LIMITATIONS = [
  'Themis is not an emergency service. For immediate danger, always contact your local emergency services.',
  'Themis is not a substitute for legal advice, professional counseling, or trained support workers.',
  'The AI message analyzer looks for language patterns — results are indicators, not proof. It cannot identify a sender or determine guilt.',
  'Support directory entries are verified against official sources, but contact details can change. Always confirm through official channels.',
  'Themis never automatically sends your information to anyone. You choose what to share, with whom, and when.',
]

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar />

      <main id="main-content" className="flex-1">

        {/* Page header */}
        <section className="border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="max-w-6xl mx-auto px-gutter-lg py-12 md:py-16 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-primary">About / Mission</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface text-balance">
              About Themis.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              Themis is a public, responsive web platform that helps women, girls, and minors
              recognize potentially harmful online interactions, know what to do when abuse is
              already happening, and reach verified human support — starting in Ethiopia.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl">

          {/* Mission */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-primary">Our mission</span>
              <h2 className="font-display text-display-lg-mobile uppercase text-light-on-surface">One connected path to help.</h2>
            </div>
            <div className="lg:col-span-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Awareness material, abuse-response guidance, support directories, and reporting
                portals already exist — but separately. Themis's contribution is the connected
                path: from recognizing abuse, to responding to it, to reaching a human who can help.
              </p>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                <strong>Time to help, privacy by default, and honesty about what AI can and
                cannot say</strong> are the product.
              </p>
            </div>
          </section>

          {/* Three modules */}
          <section className="border-t border-light-outline-variant pt-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-md uppercase text-light-primary">How Themis works</span>
              <h2 className="font-display text-display-lg-mobile uppercase text-light-on-surface">Three documents, one direction.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {MODULES.map(({ num, icon, title, desc }) => (
                <article key={title} className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container" aria-hidden="true">
                      <span className="material-symbols-outlined text-headline-sm">{icon}</span>
                    </span>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">{num}</span>
                  </header>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">{title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{desc}</p>
                </article>
              ))}
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              A person who needs immediate help is <strong className="text-light-on-surface">never required</strong> to complete a
              lesson or use the analyzer first.{' '}
              <Link to="/help-now" className="font-medium text-light-primary hover:underline decoration-1 underline-offset-4">
                Help Now is always one click away →
              </Link>
            </p>
          </section>

          {/* Who it's for */}
          <section className="border-t border-light-outline-variant pt-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-primary">Who it's for</span>
              <h2 className="font-display text-display-lg-mobile uppercase text-light-on-surface">Who Themis is for.</h2>
            </div>
            <div className="border-t border-light-outline-variant">
              {USERS.map(({ label, desc }) => (
                <div key={label} className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md py-5 border-b border-light-outline-variant items-baseline">
                  <p className="sm:col-span-4 font-body text-label-lg text-light-on-surface">{label}</p>
                  <p className="sm:col-span-8 font-body text-body-md text-light-on-surface-variant">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Platform limitations */}
          <section className="rounded-lg border border-light-error-container bg-light-error-container p-6 md:p-gutter-xl">
            <div className="flex items-center gap-2 mb-5">
              <span className="material-symbols-outlined text-headline-sm text-light-on-error-container" aria-hidden="true">warning</span>
              <h2 className="font-headline text-headline-sm text-light-on-error-container">
                Important — please read before using Themis for safety decisions
              </h2>
            </div>
            <ul className="space-y-3">
              {LIMITATIONS.map((item, i) => (
                <li key={i} className="flex items-start gap-3 font-body text-body-md text-light-on-error-container">
                  <span className="font-label text-label-md text-light-on-error-container flex-shrink-0 pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Get started */}
          <section className="rounded-lg border border-dark-outline-variant bg-band px-6 py-10 md:px-10 text-band-fg">
            <span className="font-label text-label-md uppercase text-band-accent">Get started</span>
            <h2 className="font-display text-display-lg-mobile uppercase text-band-fg mt-2 mb-3">No registration required.</h2>
            <p className="font-body text-body-md text-dark-on-surface-variant mb-6 max-w-md text-pretty">
              Choose the section that matches your needs. Every path starts with one click.
            </p>
            <div className="flex flex-wrap gap-gutter-md">
              <Link
                to="/prevent"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-surface text-light-on-surface px-6 py-3 font-body text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-band-accent"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">shield</span>
                Check a Message
              </Link>
              <Link
                to="/connect-respond/get-help"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-dark-outline-variant bg-transparent text-band-fg px-6 py-3 font-body text-label-lg hover:bg-dark-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-band-accent"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">favorite</span>
                Get Guidance
              </Link>
              <Link
                to="/help-now"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-band-accent text-dark-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-band-accent"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">call</span>
                Help Now
              </Link>
            </div>
          </section>

          {/* Privacy link */}
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Read how Themis handles your data in our{' '}
            <Link to="/privacy" className="inline-flex items-center gap-1 font-medium text-light-primary hover:underline decoration-1 underline-offset-4">
              Privacy &amp; Safety page
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">open_in_new</span>
            </Link>
          </div>

        </section>
      </main>

      <Footer />
    </div>
  )
}
