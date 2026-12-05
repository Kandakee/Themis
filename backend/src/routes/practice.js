/**
 * practice.js — Interactive practice scenarios.
 * GET /api/practice → all scenarios (answers withheld? No — the client
 * shows feedback inline, so options ship with their feedback).
 */
const express = require('express')
const { SCENARIOS } = require('../data/practice')

const router = express.Router()

router.get('/', (req, res) => {
  res.json({ status: 'ok', scenarios: SCENARIOS })
})

module.exports = router
