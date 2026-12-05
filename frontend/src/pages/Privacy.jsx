/**
 * Privacy.jsx — Privacy and Safety page (FR-I1).
 *
 * Fetches content from GET /api/privacy and renders structured sections
 * covering data practices, AI provider notice, AI limitations, and safeguarding.
 */
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const API_URL = import.meta.env.VITE_API_URL || ''

const SECTION_ICONS = {
  'data-practices':  'database',
  'ai-provider':     'smart_toy',
  'ai-limitations':  'smart_toy',
  'safeguarding':    'warning',
  'your-rights':     'how_to_reg',
}

function PrivacySection({ section }) {
  const [open, setOpen] = useState(true)
  const icon = SECTION_ICONS[section.id] || 'shield'

  return (
    <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-secondary-container text-light-on-secondary-container flex-shrink-0" aria-hidden="true">
            <span className="material-symbols-outlined text-body-lg">{icon}</span>
          </span>
          <h2 className="font-headline text-headline-sm text-light-on-surface">{section.title}</h2>
        </div>
        <span className="material-symbols-outlined text-light-on-surface-variant flex-shrink-0" aria-hidden="true">
          {open ? 'expand_less' : 'expand_more'}
        </span>
      </button>

      {open && (
        <div className="border-t border-light-outline-variant px-6 pb-6 pt-5 space-y-3">
          {section.content.map((para, i) => (
            <p key={i} className="font-body text-body-md text-light-on-surface-variant">{para}</p>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Privacy() {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(false)

  document.title = 'Privacy & Safety — Themis'

  useEffect(() => {
    fetch(`${API_URL}/api/privacy`)
      .then(r => r.json())
      .then(d => setData(d))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar />

      <main id="main-content" className="flex-1">

        {/* Page header */}
        <section className="border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="max-w-4xl mx-auto px-gutter-lg py-12 md:py-16 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-primary">Privacy / Safety</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface text-balance">
              Your data, your rights.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              How Themis handles your data, what AI does and cannot do, and your rights as a user.
            </p>
            {data?.lastUpdated && (
              <p className="font-label text-label-md uppercase text-light-on-surface-variant">
                Last updated: {data.lastUpdated}
              </p>
            )}
          </div>
        </section>

        <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-lg">

          {loading && (
            <div className="flex items-center justify-center gap-3 py-24">
              <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
              <span className="font-body text-body-md text-light-on-surface-variant">Loading privacy information…</span>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-light-error-container bg-light-error-container px-6 py-5 font-body text-body-md text-light-on-error-container">
              Privacy information could not be loaded. Please try again later.
              If you have an urgent concern, contact the project team directly.
            </div>
          )}

          {data && (
            <div className="flex flex-col gap-gutter-md">
              {data.sections.map(section => (
                <PrivacySection key={section.id} section={section} />
              ))}
            </div>
          )}

          {/* Quick links */}
          <div className="flex flex-wrap gap-gutter-sm pt-2">
            <Link to="/help-now" className="inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">
              Help Now
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
            </Link>
            <Link to="/connect" className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface px-5 py-2.5 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change">
              Find Support
            </Link>
            <Link to="/" className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface px-5 py-2.5 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change">
              Back to Home
            </Link>
          </div>

        </section>
      </main>

      <Footer />
    </div>
  )
}
