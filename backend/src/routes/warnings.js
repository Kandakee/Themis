/**
 * warnings.js — Public community warnings and admin publishing.
 *
 * GET  /api/warnings           (public) only published, approved warnings
 * GET  /api/warnings/targets    (admin)  all targets with eligibility state
 * POST /api/warnings            (admin)  publish an anonymous pattern warning
 *
 * The publication gate: a target must have verifiedCount >= 3 (three
 * independently verified reports, each from a distinct user). The
 * warning text is written by the moderator, is anonymous, and describes
 * a behavioural pattern rather than an accusation.
 */
const express = require('express')
const mongoose = require('mongoose')
const Warning = require('../models/Warning')
const ReportTarget = require('../models/ReportTarget')
const Report = require('../models/Report')
const { requireAdmin } = require('../middleware/auth')
const { getIsConnected } = require('../db')

const router = express.Router()

function dbUnavailable(res) {
  if (!getIsConnected()) {
    res.status(503).json({ status: 'error', message: 'Warnings are temporarily unavailable (database offline).' })
    return true
  }
  return false
}

// ── Public: published warnings ──────────────────────────────────────────────

router.get('/', async (req, res) => {
  if (dbUnavailable(res)) return
  try {
    const warnings = await Warning.find({}).sort({ createdAt: -1 })
    res.json({ status: 'ok', warnings: warnings.map(w => w.toPublicJSON()) })
  } catch (err) {
    console.error('[warnings] List failed:', err.message)
    res.status(500).json({ status: 'error', message: 'Could not load warnings.' })
  }
})

// ── Admin: targets and eligibility ─────────────────────────────────────────

router.get('/targets', requireAdmin, async (req, res) => {
  if (dbUnavailable(res)) return
  try {
    const targets = await ReportTarget.find({}).sort({ updatedAt: -1 }).limit(500)
    res.json({ status: 'ok', targets: targets.map(t => t.toAdminJSON()) })
  } catch (err) {
    console.error('[warnings] Targets failed:', err.message)
    res.status(500).json({ status: 'error', message: 'Could not load targets.' })
  }
})

// ── Admin: publish a warning ───────────────────────────────────────────────

router.post('/', requireAdmin, async (req, res) => {
  if (dbUnavailable(res)) return

  const { targetId, pattern } = req.body || {}
  const text = String(pattern || '').trim()

  if (!mongoose.isValidObjectId(targetId)) {
    return res.status(400).json({ status: 'error', message: 'Invalid target.' })
  }
  if (text.length < 30) {
    return res.status(400).json({ status: 'error', message: 'Describe the pattern in at least 30 characters.' })
  }

  try {
    const target = await ReportTarget.findById(targetId)
    if (!target) return res.status(404).json({ status: 'error', message: 'Target not found.' })

    // Threshold gate: three independently VERIFIED reports
    if (target.verifiedCount < ReportTarget.WARNING_THRESHOLD) {
      return res.status(409).json({
        status: 'error',
        message: `This account has ${target.verifiedCount} verified report(s). At least ${ReportTarget.WARNING_THRESHOLD} independently verified reports are required before a warning can be published.`,
      })
    }

    // Category = the most common category among this target's verified reports
    const verifiedReports = await Report.find({ target: target._id, status: 'verified' })
    const counts = {}
    verifiedReports.forEach(r => { counts[r.category] = (counts[r.category] || 0) + 1 })
    const category = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'other'

    // One warning per target (unique index) — upsert
    const warning = await Warning.findOneAndUpdate(
      { target: target._id },
      {
        target: target._id,
        platform: target.platform,
        targetHandle: target.handle,
        category,
        pattern: text.slice(0, 1500),
        independentReportCount: target.verifiedCount,
        publishedBy: req.user.id,
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    )

    target.warningPublished = true
    await target.save()

    res.status(201).json({ status: 'ok', warning: warning.toPublicJSON() })
  } catch (err) {
    console.error('[warnings] Publish failed:', err.message)
    res.status(500).json({ status: 'error', message: 'Publishing failed. Please try again.' })
  }
})

module.exports = router
