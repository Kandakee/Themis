require('dotenv').config(); // Load .env variables before anything else

const express = require('express');
const cors = require('cors');

const { connectDB } = require('./db');

const healthRouter    = require('./routes/health');
const guidanceRouter  = require('./routes/guidance');
const directoryRouter = require('./routes/directory');
const reportingRouter = require('./routes/reporting');
const privacyRouter   = require('./routes/privacy');
const analyzeRouter   = require('./routes/analyze');
const lessonsRouter   = require('./routes/lessons');
const practiceRouter  = require('./routes/practice');
const checklistRouter = require('./routes/checklist');
const toolkitRouter   = require('./routes/toolkit');
const authRouter      = require('./routes/auth');
const reportsRouter   = require('./routes/reports').router;
const warningsRouter  = require('./routes/warnings');
const assistantRouter = require('./routes/assistant');

const app = express();
const PORT = process.env.PORT || 5000;

// ---------------------------------------------------------------------------
// Security & infrastructure
// ---------------------------------------------------------------------------

// Trust the proxy in production so req.ip is the client IP (rate limiting)
if (process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

// Parse incoming JSON request bodies.
app.use(express.json());

// A JWT secret is required for accounts/reports/warnings.
if (!process.env.JWT_SECRET) {
  console.warn('[server] ⚠️  JWT_SECRET is not set — account features will fail. Add JWT_SECRET to .env');
}

// Connect MongoDB (non-fatal: static-data routes keep working without it)
connectDB();

// ---------------------------------------------------------------------------
// Routes — static content & AI
// ---------------------------------------------------------------------------

app.use('/api/health',    healthRouter);
app.use('/api/guidance',  guidanceRouter);
app.use('/api/directory', directoryRouter);
app.use('/api/reporting', reportingRouter);
app.use('/api/privacy',   privacyRouter);
app.use('/api/analyze',   analyzeRouter);
app.use('/api/lessons',   lessonsRouter);
app.use('/api/practice',  practiceRouter);
app.use('/api/checklist', checklistRouter);
app.use('/api/toolkit',   toolkitRouter);
app.use('/api/assistant', assistantRouter);

// ---------------------------------------------------------------------------
// Routes — accounts, private reports, community warnings
// ---------------------------------------------------------------------------

app.use('/api/auth',      authRouter);
app.use('/api/reports',   reportsRouter);
app.use('/api/warnings',  warningsRouter);

// Catch-all for undefined API routes
app.use((req, res) => {
  res.status(404).json({ status: 'error', message: 'Route not found' });
});

// ---------------------------------------------------------------------------
// Start server
// ---------------------------------------------------------------------------

app.listen(PORT, () => {
  console.log(`✅ Themis backend is running on http://localhost:${PORT}`);
});
