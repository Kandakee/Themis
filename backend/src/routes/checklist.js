/**
 * checklist.js — Digital safety checklist items.
 * GET /api/checklist → checklist items grouped by category.
 */
const express = require('express')
const { ITEMS } = require('../data/checklist')

const router = express.Router()

router.get('/', (req, res) => {
  res.json({ status: 'ok', items: ITEMS })
})

module.exports = router
