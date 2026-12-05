# Themis

**Themis** is a public, responsive web platform that helps women, girls, and minors recognize potentially harmful online interactions, know what to do when abuse is happening, report abusive accounts, and reach verified human support and official reporting channels — starting in Ethiopia.

> This repository contains the **working MVP** of the product: three interconnected modules (Prevent, Connect & Respond, Report), lightweight user accounts, a private reporting system with community pattern warnings, AI-assisted analysis and support, and static fallbacks for every AI feature.

---

## What Themis Does

The platform is organized as **three interconnected modules** plus a global Help Now that is reachable from every page in one interaction:

| Module | Purpose | Features |
|--------|---------|----------|
| **PREVENT** | Recognize the danger before it escalates | AI Message Safety Analyzer, educational lessons, interactive practice scenarios, digital safety checklist |
| **CONNECT & RESPOND** | Get help while abuse is happening | Get Help Wizard + AI Support Assistant, situation-specific safety guides, evidence preservation and account security toolkit, verified organization directory, official reporting guidance, Incident Summary Builder, emergency information, emotional support resources |
| **REPORT** | Report privately, protect others | Private account reporting form, per-user report tracking, anonymous behavioral-pattern community warnings (3-independent-report threshold + moderator approval), admin moderation queue |
| **HELP NOW** (global) | Immediate safety guidance | Emergency steps, no registration or setup required, always one click away |

The modules are connected in both directions: Prevent links into Connect & Respond (found warning signs) and Report (report the account); Connect & Respond links to Report (after assistance) and back to Prevent (learn the patterns); Report links to Connect & Respond (guidance and organizations) and to Prevent (education). Old URLs `/respond` and `/connect` redirect into the unified module.

A person who needs immediate help is **never required** to register, complete a lesson, or use the analyzer first. An account is only needed to *submit* a report — everything else works anonymously.

Themis's contribution is the connected path from recognizing abuse → responding to it → reporting it → reaching a human who can help. **Time to help, privacy by default, and honesty about what AI can and cannot say** are the product.

---

## Who It's For

Primary users are girls, minors, and women who may be distressed, may not know the vocabulary, and may be on a phone.

| Persona | Who they are | What they need |
|---------|-------------|----------------|
| **P1** Girl or minor | Teen or younger user on social media | Simple words, a way to check a message, a safe route to a trusted adult |
| **P2** Young woman experiencing abuse | Someone facing harassment, blackmail, or threats | Calm non-judgmental steps, where and how to report |
| **P3** Parent or guardian | Adult supporting a child online | Plain explanations of risks and what to do |
| **P4** Educator | Teacher running digital safety sessions | Fictional, age-appropriate scenarios |
| **P5** Support organization | NGO, counseling, legal aid, child protection | Accurate, verified directory listing |

**Design principles:**
- Plain language, no setup, no registration required for any core feature
- Help Now is always visible — a distressed user must never have to hunt for it
- Wording never alarms or blames the victim
- Content adapts to age band: simple for younger users, more detail for teens

---

## Current Status

### Works today
- Message analyzer with fallback checklist (8 abuse-pattern types, indicators-not-proof disclaimer, AI-generated labeling)
- Private report form with moderation and anonymous pattern alerts, gated behind **three independent verified reports plus admin approval**
- Get Help wizard with situation guides and the AI support assistant (with static fallback)
- Emergency information, verified directory, official reporting routes, and the incident summary builder
- Educational lessons, interactive practice scenarios, and the localStorage-persisted safety checklist
- Lightweight accounts (email + password, JWT, bcrypt) with an admin moderation role
- Production build passes; all content APIs smoke-tested

### Partly works
- AI analyzer and assistant run live only when `LLM_API_KEY` is configured; otherwise they degrade to reviewed static guidance
- Account, report, and warning features require a running MongoDB instance (the server starts and serves all static content without it, returning 503 for DB-backed routes)
- Educational lesson, practice, and toolkit content is complete but marked **pending expert review** in the UI
- Moderation and the warning threshold have been verified manually; no automated test suite yet

### Not built yet
- Public Account Check lookup (Phase 2)
- Takedown and appeal flows (Phase 2)
- Organization partner portal (organizations are added by admins; no self-service application yet)
- SMS access
- Amharic, Oromo, and Tigrinya languages (English UI; directory targets Ethiopian organizations)
- Automated test suites (dependencies installed, tests not written)

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend | React | 18.3.1 |
| Build tool | Vite | 5.3.1 |
| Styling | Tailwind CSS | 3.4.4 |
| Routing | React Router DOM | 6.24.0 |
| Backend | Node.js + Express | 4.19.2 |
| Database | MongoDB via Mongoose | 8.x |
| Auth | JWT + bcryptjs | — |
| AI | OpenAI-compatible LLM (analyzer + assistant) | gpt-4o-mini default |

> **PRD target stack note:** The full product PRD specifies Next.js + TypeScript + Supabase. The current implementation uses React + Vite + Express + MongoDB as the development foundation. This will be aligned with the PRD stack before the Phase 2 build.

---

## Project Structure

```
WWW/                                    ← workspace root
│
├── README.md                           ← you are here
│
├── frontend/                           ← React + Vite client application
│   ├── src/
│   │   ├── components/
│   │   │   ├── ModuleLayout.jsx        ← shared module shell: header, tabs, cross-links
│   │   │   ├── Navbar.jsx              ← module nav + Get Help Now + account state
│   │   │   └── Footer.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx         ← session state, login/register/logout
│   │   ├── modules.js                 ← module + cross-module definitions
│   │   ├── pages/
│   │   │   ├── Home.jsx                ← landing page + API status
│   │   │   ├── HelpNow.jsx / Privacy.jsx / About.jsx / NotFound.jsx
│   │   │   ├── auth/Auth.jsx           ← sign in / register
│   │   │   ├── prevent/                ← Overview, Analyzer, Lessons, Practice, Checklist
│   │   │   ├── connect-respond/        ← Overview, GetHelp, SituationGuides,
│   │   │   │                              SupportDirectory, Toolkit, SummaryBuilder, Emergency
│   │   │   └── report/                ← Overview (submit), MyReports, Warnings, Moderation
│   │   ├── App.jsx                     ← three-module route tree + legacy redirects
│   │   └── main.jsx
│   └── package.json
│
├── backend/                            ← Node.js + Express API server
│   ├── src/
│   │   ├── data/                       ← guidance, directory, reporting, privacy,
│   │   │                                  lessons, practice, checklist, toolkit
│   │   ├── models/                     ← User, Report, ReportTarget, Warning (Mongoose)
│   │   ├── middleware/                 ← JWT auth (requireAuth/requireAdmin), rate limiter
│   │   ├── routes/                     ← health, guidance, directory, reporting, privacy,
│   │   │                                  analyze, lessons, practice, checklist, toolkit,
│   │   │                                  assistant, auth, reports, warnings
│   │   ├── services/                   ← analyzer.js, assistant.js (LLM + fallbacks)
│   │   ├── scripts/                    ← seedAdmin.js, devServer.js (in-memory DB)
│   │   ├── db.js                       ← Mongo connection (graceful when offline)
│   │   └── server.js
│   └── package.json
│
└── .kiro/specs/safe-signal/            ← requirements, design, and task tracking
```

---

## Application Routes

| Path | Page | Status |
|------|------|--------|
| `/` | Landing page | ✅ Live |
| `/prevent` | Prevent overview | ✅ Live |
| `/prevent/analyzer` | AI Message Safety Analyzer | ✅ Live |
| `/prevent/lessons` | Educational lessons | ✅ Live (content pending review) |
| `/prevent/practice` | Interactive practice scenarios | ✅ Live |
| `/prevent/checklist` | Digital safety checklist | ✅ Live |
| `/connect-respond` | Connect & Respond overview | ✅ Live |
| `/connect-respond/get-help` | Get Help wizard + AI assistant | ✅ Live |
| `/connect-respond/guides` | Situation guides (8 categories) | ✅ Live |
| `/connect-respond/directory` | Verified support directory | ✅ Live (directory being populated) |
| `/connect-respond/toolkit` | Evidence / security / reporting / emotional guides | ✅ Live (content pending review) |
| `/connect-respond/summary` | Incident Summary Builder | ✅ Live |
| `/connect-respond/emergency` | Emergency information | ✅ Live |
| `/report` | Private report form | ✅ Live (needs MongoDB) |
| `/report/mine` | My reports | ✅ Live (needs MongoDB) |
| `/report/warnings` | Community pattern warnings | ✅ Live (needs MongoDB) |
| `/report/moderation` | Admin moderation queue | ✅ Live (needs MongoDB + admin) |
| `/auth` | Sign in / register | ✅ Live (needs MongoDB) |
| `/help-now` | Global emergency help | ✅ Live |
| `/privacy`, `/about` | Information pages | ✅ Live |
| `/respond`, `/connect` | Redirects into Connect & Respond | ✅ Live |

---

## API Endpoints

### Static content & AI (no account needed)

| Method | Path | Purpose |
|--------|------|---------|
| `GET` | `/api/health` | Server status + database connectivity |
| `GET` | `/api/guidance/:category` | Situation-specific guidance stages |
| `GET` | `/api/directory?incident=&type=` | Verified support directory (filterable) |
| `GET` | `/api/reporting/:category` | Official reporting pathways |
| `GET` | `/api/privacy` | Privacy & Safety content |
| `GET` | `/api/lessons` · `/api/lessons/:id` | Educational lesson content |
| `GET` | `/api/practice` | Practice scenarios |
| `GET` | `/api/checklist` | Safety checklist items |
| `GET` | `/api/toolkit` | Evidence / security / reporting / emotional guides |
| `POST` | `/api/analyze` | Message Safety Analyzer (schema-validated, static fallback) |
| `POST` | `/api/assistant` | AI Support Assistant (`chat` / `practice-feedback` modes, rate-limited, fallback) |

### Accounts, reports, warnings (need MongoDB)

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| `POST` | `/api/auth/register` | — | Create account (bcrypt, rate-limited) |
| `POST` | `/api/auth/login` | — | Sign in, returns JWT |
| `GET` | `/api/auth/me` | Bearer | Current user |
| `POST` | `/api/reports` | Bearer | Submit a private report (one live report per user per target) |
| `GET` | `/api/reports/mine` | Bearer | Own reports with target counts |
| `GET` | `/api/reports/admin` | Admin | Full moderation queue (no reporter emails exposed) |
| `PUT` | `/api/reports/:id/review` | Admin | Verify / reject / re-open a report |
| `GET` | `/api/warnings` | — | Published community warnings only |
| `GET` | `/api/warnings/targets` | Admin | Targets and warning eligibility |
| `POST` | `/api/warnings` | Admin | Publish an anonymous pattern warning (requires ≥3 verified reports) |

### Report privacy model

- A report is visible **only** to its reporter and to moderators. There is no public endpoint for reports.
- The independent-report count on a target counts **distinct users**; one user cannot inflate it.
- A public warning requires **at least 3 independently verified reports** and **admin approval**. Until both are met, nothing is public.
- Warnings are anonymous, describe behavioral patterns, and never name reporters or assert criminal guilt.

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later
- MongoDB (local or Atlas) — required for accounts, reports, and warnings
- An OpenAI-compatible API key — optional; AI features fall back to static content without it

### 1. Clone and install

```bash
git clone https://github.com/Nazrawit-T-B/WWW.git
cd WWW

cd backend  && npm install
cd ../frontend && npm install
```

> If you are behind TLS-intercepting network equipment and npm fails with
> `UNABLE_TO_VERIFY_LEAF_SIGNATURE`, run installs with
> `NODE_OPTIONS=--use-system-ca npm install`.

### 2. Configure environment variables

**Backend** — copy `.env.example` to `.env` and set:

```bash
PORT=5000
MONGO_URI=mongodb://localhost:27017/safesignal
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=<long random string>   # required for accounts
LLM_PROVIDER=openai               # optional
LLM_API_KEY=<your key>            # optional — static fallback without it
LLM_MODEL=gpt-4o-mini
```

Generate a JWT secret with:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

**Frontend** — leave `VITE_API_URL` empty in development (the Vite proxy handles `/api`).

### 3. Start both servers

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — Frontend (http://localhost:5173)
cd frontend
npm run dev
```

The backend starts even if MongoDB is unreachable — static content, guidance, directory, and AI-fallback features keep working; account/report routes return 503 until the database is available.

### 4. Create a moderator (admin)

```bash
cd backend
npm run seed:admin admin@example.com
```

Creates the account (or promotes an existing one) to the admin role, which unlocks the moderation queue at `/report/moderation`.

### 5. Verify

Open **http://localhost:5173**. The landing page shows the API status bar; `/api/health` reports both server and database state.

---

## How the Dev Proxy Works

In development, every `fetch('/api/...')` from the React app is forwarded by Vite to `http://localhost:5000`:

- No CORS configuration needed during local development
- `VITE_API_URL` can stay blank in dev; set it to the deployed API URL in production

---

## Development Scripts

### Backend

```bash
npm run dev          # nodemon auto-restart
npm start            # plain start
npm run seed:admin <email> [password]   # create/promote an admin
npm run dev:db       # start with an in-memory MongoDB (dev/demo only)
```

### Frontend

```bash
npm run dev          # Vite dev server with HMR
npm run build        # production build → frontend/dist/
npm run preview      # preview the production build
```

---

## Environment Variable Reference

### Frontend (`frontend/.env`)

| Variable | Default | Required | Description |
|----------|---------|----------|-------------|
| `VITE_API_URL` | *(empty)* | No | Backend base URL. Empty in dev (Vite proxy). Set for production. |

### Backend (`backend/.env`)

| Variable | Default | Required | Description |
|----------|---------|----------|-------------|
| `PORT` | `5000` | No | Express port |
| `MONGO_URI` | `mongodb://localhost:27017/safesignal` | For accounts/reports | MongoDB connection string |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Yes | Allowed CORS origin |
| `JWT_SECRET` | — | Yes (accounts) | Signing secret for session tokens |
| `TRUST_PROXY` | `0` | In production | Set to `1` behind a reverse proxy so rate limiting sees real IPs |
| `LLM_PROVIDER` | `openai` | No | AI provider (OpenAI-compatible) |
| `LLM_API_KEY` | — | No | Enables live AI; static fallback without it |
| `LLM_MODEL` | `gpt-4o-mini` | No | Model name |

---

## Key Architecture Decisions

### Three interconnected modules, one platform
Each module (Prevent, Connect & Respond, Report) is a separate route subtree with a shared `ModuleLayout` shell providing tabs and cross-module links. All six connection paths between the three modules are represented in the UI, and a global Help Now stays one interaction away everywhere.

### Privacy by default
No accounts are required for any core feature. Analyzer and assistant text is processed in memory, never stored, and never appears in logs. Chat history lives in the browser and is discarded. The Incident Summary Builder is fully client-side.

### Static fallback for AI outages
The analyzer and assistant each ship with reviewed static fallbacks, so guidance remains available when the LLM provider is unreachable or unconfigured. Content routes (guidance, lessons, toolkit, checklist) are server-backed with client-side fallbacks too.

### Graceful degradation without a database
The server starts without MongoDB; DB-backed routes answer 503 while everything else keeps working.

### Reporting integrity
Independent-report counting uses distinct-user sets, one live report per user per target is enforced server-side, and publication requires moderator action on top of the threshold — the community-warning system cannot be driven by a single actor.

### No invented data
No emergency numbers, support organization details, or official contact information is included until verified against official Ethiopian sources. Directory entries carry a verification date; the directory is being populated from official sources.

---

## Roadmap (Remaining)

| Phase | Name | Key deliverables | Status |
|-------|------|-----------------|--------|
| P1 | MVP hardening | Automated test suites, a11y/responsive pass, expert content review, README of deployed instances | 🔲 Next |
| P2 | Account Check & takedowns | Public account checking lookup, takedown and appeal flows | 🔲 Planned |
| P3 | Partner portal | Self-service organization applications with admin verification and review dates | 🔲 Planned |
| P4 | Languages & access | Amharic, Oromo, Tigrinya; SMS access | 🔲 Planned |
| P5 | Polish & freeze | AI evaluation, safeguarding review, security audit, demo | 🔲 Planned |

### Out of scope for this release
- Replacing emergency services, legal professionals, or counselors
- Automatically reporting a user or sending data to law enforcement
- Screenshot or image analysis
- Native mobile apps (responsive web first)
- Organizational dashboards or advanced analytics

---

## Safety & Content Policy

**No invented contact information.** The Help Now and Emergency pages direct users to their local emergency services. No specific hotline numbers or organization details are listed until verified against official sources and given a named reviewer and verification date.

**Wording.** All copy follows the guideline that wording never alarms or blames the victim, and no output claims guilt, criminal intent, or identity beyond what the analyzed text shows.

**AI boundaries.** Analyzer results state they are indicators, not proof, and that a message without warning signs is not necessarily safe. The analyzer never identifies a sender or determines guilt. All AI output is labeled AI-generated and visually distinct from reviewed content.

**Expert review gate.** Educational lessons, practice scenarios, toolkit guides, and directory entries are marked "pending review" and must be reviewed by qualified child-protection, legal, and psychosocial experts before the platform is presented publicly as a reliable safety resource.

---

## Contributing

Contact the project lead before making substantive changes to guidance content, the support directory, moderation logic, or anything safety-critical.

---

## License

License and ownership are currently undecided. Do not redistribute without explicit permission from the project lead.

---

*Themis · December 2026 · Maraky*
