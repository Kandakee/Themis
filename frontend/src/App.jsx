/**
 * App.jsx — Three-module route architecture.
 *
 * Module route groups (each with a shared ModuleLayout providing the
 * module header, tab navigation, cross-module links, and footer):
 *
 *   /prevent            — Prevent module
 *   /connect-respond    — Connect & Respond module (unifies former
 *                         /respond and /connect functionality)
 *   /report             — Report module (private reporting + warnings
 *                         + admin moderation)
 *
 * Global, always-available routes: /help-now, /auth, /privacy, /about.
 * Legacy URLs (/respond, /connect) redirect into the unified module so
 * no existing link breaks.
 */
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import ModuleLayout from './components/ModuleLayout.jsx'

import Home from './pages/Home.jsx'
import HelpNow from './pages/HelpNow.jsx'
import Privacy from './pages/Privacy.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'
import Auth from './pages/auth/Auth.jsx'

// Prevent module
import PreventOverview        from './pages/prevent/Overview.jsx'
import Analyzer               from './pages/prevent/Analyzer.jsx'
import Lessons                from './pages/prevent/Lessons.jsx'
import Practice               from './pages/prevent/Practice.jsx'
import Checklist              from './pages/prevent/Checklist.jsx'

// Connect & Respond module
import ConnectRespondOverview from './pages/connect-respond/Overview.jsx'
import GetHelp                from './pages/connect-respond/GetHelp.jsx'
import SituationGuides        from './pages/connect-respond/SituationGuides.jsx'
import SupportDirectory       from './pages/connect-respond/SupportDirectory.jsx'
import Toolkit                from './pages/connect-respond/Toolkit.jsx'
import SummaryBuilder         from './pages/connect-respond/SummaryBuilder.jsx'
import Emergency              from './pages/connect-respond/Emergency.jsx'

// Report module
import ReportOverview         from './pages/report/Overview.jsx'
import MyReports              from './pages/report/MyReports.jsx'
import Warnings               from './pages/report/Warnings.jsx'
import Moderation             from './pages/report/Moderation.jsx'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Global routes */}
        <Route path="/"         element={<Home />}    />
        <Route path="/help-now" element={<HelpNow />} />
        <Route path="/auth"     element={<Auth />}    />
        <Route path="/privacy"  element={<Privacy />} />
        <Route path="/about"    element={<About />}    />

        {/* PREVENT module */}
        <Route path="/prevent" element={<ModuleLayout moduleKey="prevent" />}>
          <Route index element={<PreventOverview />} />
          <Route path="analyzer"  element={<Analyzer />}  />
          <Route path="lessons"   element={<Lessons />}   />
          <Route path="practice"  element={<Practice />}  />
          <Route path="checklist" element={<Checklist />} />
        </Route>

        {/* CONNECT & RESPOND module */}
        <Route path="/connect-respond" element={<ModuleLayout moduleKey="connect-respond" />}>
          <Route index element={<ConnectRespondOverview />} />
          <Route path="get-help"  element={<GetHelp />}  />
          <Route path="guides"    element={<SituationGuides />} />
          <Route path="directory" element={<SupportDirectory />} />
          <Route path="toolkit"   element={<Toolkit />} />
          <Route path="summary"   element={<SummaryBuilder />} />
          <Route path="emergency" element={<Emergency />} />
        </Route>

        {/* REPORT module */}
        <Route path="/report" element={<ModuleLayout moduleKey="report" />}>
          <Route index element={<ReportOverview />} />
          <Route path="mine"       element={<MyReports />} />
          <Route path="warnings"   element={<Warnings />} />
          <Route path="moderation" element={<Moderation />} />
        </Route>

        {/* Legacy redirects — old structure → unified module */}
        <Route path="/respond" element={<Navigate to="/connect-respond/guides" replace />} />
        <Route path="/connect" element={<Navigate to="/connect-respond/directory" replace />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  )
}
