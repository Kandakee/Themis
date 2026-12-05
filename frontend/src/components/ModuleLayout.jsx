/**
 * ModuleLayout.jsx — Shared shell for the three primary modules
 * (Prevent, Connect & Respond, Report).
 *
 * Renders the Navbar, the module's header (eyebrow / title / intro),
 * the module's tab sub-navigation, the active sub-page via <Outlet />,
 * the cross-module connection links, and the Footer.
 *
 * Every module page is one interaction away from Help Now through the
 * Navbar's persistent "Get Help Now" button (NFR-6).
 */
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import { MODULES, MODULE_CONNECTIONS } from '../modules.js'

const MAX_WIDTH = 'max-w-6xl'

export default function ModuleLayout({ moduleKey }) {
  const mod   = MODULES[moduleKey]
  const links = MODULE_CONNECTIONS[moduleKey] || []
  const { pathname } = useLocation()

  if (!mod) throw new Error(`ModuleLayout: unknown module "${moduleKey}"`)

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar />

      <main id="main-content" className="flex-1">

        {/* Module header */}
        <section className="border-b border-light-outline-variant bg-light-surface-container-low">
          <div className={`${MAX_WIDTH} mx-auto px-gutter-lg py-10 md:py-14 flex flex-col gap-gutter-sm`}>
            <span className="font-label text-label-md uppercase text-light-primary">
              {mod.eyebrow} / Module
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface text-balance">
              {mod.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              {mod.description}
            </p>
          </div>

          {/* Module tab navigation */}
          <nav
            aria-label={`${mod.eyebrow} module navigation`}
            className="border-t border-light-outline-variant/60 overflow-x-auto"
          >
            <div className={`${MAX_WIDTH} mx-auto px-gutter-lg flex items-center gap-gutter-lg`}>
              {mod.tabs.map(({ to, label, icon }) => {
                const isActive = to === mod.to ? pathname === to : pathname.startsWith(to)
                return (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === mod.to}
                    aria-current={isActive ? 'page' : undefined}
                    className={({ isActive: active }) =>
                      `inline-flex items-center gap-2 whitespace-nowrap border-b-2 py-3 font-body text-label-lg
                       transition-colors duration-state-change ease-state-change ${
                         active || isActive
                           ? 'text-light-on-surface border-light-primary'
                           : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface'
                       }`
                    }
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">{icon}</span>
                    {label}
                  </NavLink>
                )
              })}
            </div>
          </nav>
        </section>

        {/* Sub-page content */}
        <div className="w-full">
          <Outlet />
        </div>

        {/* Cross-module connections */}
        <section className="border-t border-light-outline-variant bg-light-surface-container-low">
          <div className={`${MAX_WIDTH} mx-auto px-gutter-lg py-10 flex flex-col gap-gutter-md`}>
            <span className="font-label text-label-md uppercase text-light-on-surface-variant">
              Continue in Themis
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {links.map(({ to, icon, label, desc }) => (
                <NavLink
                  key={to}
                  to={to}
                  className="group h-full text-left rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5
                            transition-colors duration-state-change hover:border-light-primary/50 focus-visible:outline-none
                            focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container flex-shrink-0"
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-headline-sm">{icon}</span>
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-headline text-headline-sm text-light-on-surface mb-1">{label}</h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">{desc}</p>
                    </div>
                  </div>
                </NavLink>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
