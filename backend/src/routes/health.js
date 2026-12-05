const express = require('express');
const router = express.Router();
const { getIsConnected } = require('../db');

// GET /api/health
// Server status plus database connectivity (accounts, reports, warnings).
router.get('/', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Themis API is running',
    database: getIsConnected() ? 'connected' : 'offline',
  });
});

module.exports = router;
