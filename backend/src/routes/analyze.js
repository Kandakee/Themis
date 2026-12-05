/**
 * analyze.js — POST /api/analyze
 *
 * Validates input, enforces size limits (TAR-6, NFR-18),
 * calls the analyzer service, returns the result.
 *
 * Input is never persisted or logged (FR-B8, TAR-9).
 */

const express  = require('express')
const { analyzeMessage } = require('../services/analyzer')

const router = express.Router()

const MAX_CHARS = 2000

// POST /api/analyze
router.post('/', async (req, res) => {
  const { text, ageBand } = req.body

  // --- Input validation (FR-B1) ---
  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Please provide a non-empty message text to analyze.',
    })
  }

  if (text.length > MAX_CHARS) {
    return res.status(400).json({
      status: 'error',
      message: `Message text must be ${MAX_CHARS.toLocaleString()} characters or fewer.`,
    })
  }

  const validAgeBands = ['under13', 'teen', 'adult']
  const band = validAgeBands.includes(ageBand) ? ageBand : 'adult'

  // --- Analyze (never log the text itself) ---
  const result = await analyzeMessage(text, band)

  res.json(result)
})

module.exports = router
