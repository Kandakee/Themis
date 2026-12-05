/**
 * toolkit.js — Practical guides (evidence, security, reporting, emotional
 * support) for the Connect & Respond module.
 * GET /api/toolkit → all guides
 */
const express = require('express')
const { guides } = require('../data/toolkit')

const router = express.Router()

router.get('/', (req, res) => {
  res.json({ status: 'ok', guides })
})

module.exports = router
