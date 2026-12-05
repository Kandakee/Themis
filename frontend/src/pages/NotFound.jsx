/**
 * NotFound.jsx — Rendered for any URL that doesn't match a defined route.
 */
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

export default function NotFound() {
  document.title = 'Page not found — Themis'

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar />

      <main id="main-content" className="flex-1 flex items-center justify-center px-gutter-lg py-section">
        <div className="w-full max-w-xl rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <span className="font-label text-label-md uppercase text-light-primary">Error / 404</span>
          <p className="font-display text-display-xl-mobile md:text-display-lg uppercase text-light-on-surface leading-none">
            404
          </p>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Page not found.
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-light-on-surface text-light-surface px-6 py-3 font-body text-label-lg hover:bg-light-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
          >
            Back to Home
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}
