const express = require('express')
const PRIVACY = require('../data/privacy')

const router = express.Router()

// GET /api/privacy
// Returns the full Privacy and Safety page content (FR-I1).
router.get('/', (_req, res) => {
  res.json(PRIVACY)
})

module.exports = router
