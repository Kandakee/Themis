/**
 * Footer.jsx — Themis editorial footer.
 */
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface py-12">
      <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
          <Link to="/" className="inline-flex items-center gap-2.5 w-fit text-light-on-surface">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-light-on-surface text-light-surface">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">shield</span>
            </span>
            <span className="font-headline text-headline-sm text-light-on-surface">Themis</span>
          </Link>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs text-pretty">
            Helping individuals, families, and communities prevent crises, respond with confidence, and connect to care.
          </p>
        </div>

        <div className="md:col-span-2 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-on-surface">Platform</span>
          <Link to="/prevent" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change">Prevent</Link>
          <Link to="/connect-respond" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change">Connect &amp; Respond</Link>
          <Link to="/report" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change">Report</Link>
        </div>

        <div className="md:col-span-2 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-on-surface">Resources</span>
          <Link to="/help-now" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change">Safety Plans</Link>
          <Link to="/about" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change">About</Link>
          <Link to="/privacy" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change">Privacy &amp; Safety</Link>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-primary">24/7 Urgent Care</span>
          <p className="font-body text-body-sm text-light-on-surface tabular-nums">Call or text <strong>988</strong> (US &amp; Canada)</p>
          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">Text <strong>HOME</strong> to <strong>741741</strong></p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-gutter-lg mt-10 pt-6 border-t border-light-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span className="font-body text-body-sm text-light-on-surface-variant">© {new Date().getFullYear()} Themis. Free mental health &amp; crisis support platform.</span>
        <span className="font-label text-label-md text-light-on-surface-variant">IF THIS IS A LIFE-THREATENING EMERGENCY, CALL 911.</span>
      </div>
    </footer>
  )
}
