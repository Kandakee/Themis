/**
 * reports.js — Private report submission and moderation routes.
 *
 * POST /api/reports            (auth)   submit a private report
 * GET  /api/reports/mine       (auth)   the caller's own reports
 * GET  /api/reports/admin      (admin)  full moderation queue
 * PUT  /api/reports/:id/review (admin)  verify / reject / re-open a report
 *
 * Privacy rules enforced here:
 *   - A report is visible ONLY to its reporter (via /mine) and to
 *     moderators (via /admin). There is no public endpoint for reports.
 *   - The independent-report count on a target counts DISTINCT users.
 *   - Verification moves a target toward the public-warning threshold;
 *     nothing becomes public without a separate admin Warning action.
 */
const express = require('express')
const mongoose = require('mongoose')
const Report = require('../models/Report')
const ReportTarget = require('../models/ReportTarget')
const { requireAuth, requireAdmin } = require('../middleware/auth')
const { getIsConnected } = require('../db')

const router = express.Router()

const CATEGORY_LABELS = {
  blackmail: 'Blackmail / sextortion',
  harassment: 'Harassment',
  cyberbullying: 'Cyberbullying',
  threats: 'Threats and intimidation',
  'private-info': 'Sharing private information',
  impersonation: 'Impersonation',
  stalking: 'Stalking / monitoring',
  other: 'Other',
}

const PLATFORMS = [
  'Instagram', 'Telegram', 'Facebook', 'TikTok', 'WhatsApp',
  'X / Twitter', 'Snapchat', 'Discord', 'Other',
]

function dbUnavailable(res) {
  if (!getIsConnected()) {
    res.status(503).json({
      status: 'error',
      message: 'Reporting is temporarily unavailable (database offline). Please try again later.',
    })
    return true
  }
  return false
}

// ── Submit a report ─────────────────────────────────────────────────────────

router.post('/', requireAuth, async (req, res) => {
  if (dbUnavailable(res)) return

  const { platform, targetHandle, category, description, evidenceNotes } = req.body || {}

  if (!PLATFORMS.includes(platform)) {
    return res.status(400).json({ status: 'error', message: 'Select the platform the account is on.' })
  }
  const handleKey = ReportTarget.normalizeHandle(targetHandle)
  if (!handleKey || handleKey.length < 2) {
    return res.status(400).json({ status: 'error', message: 'Enter the account handle or profile URL you are reporting.' })
  }
  if (!Object.keys(CATEGORY_LABELS).includes(category)) {
    return res.status(400).json({ status: 'error', message: 'Select a valid category.' })
  }
  const desc = String(description || '').trim()
  if (desc.length < 20) {
    return res.status(400).json({ status: 'error', message: 'Describe what happened in at least 20 characters — moderators need substance to review.' })
  }

  try {
    // Find or create the aggregated target
    let target = await ReportTarget.findOne({ platform, handle: handleKey })
    if (!target) {
      target = new ReportTarget({ platform, handle: handleKey })
      await target.save()
    }

    // One live report per user per target — keeps independence honest
    const existing = await Report.findOne({
      reporter: req.user.id,
      target: target._id,
      status: { $in: ['submitted', 'under_review', 'verified'] },
    })
    if (existing) {
      return res.status(409).json({
        status: 'error',
        message: 'You have already reported this account. You can follow its status under My Reports.',
      })
    }

    // Record the reporter as distinct (addToSet = idempotent)
    target.reporters.addToSet(req.user.id)
    await target.save()

    const report = new Report({
      reporter: req.user.id,
      platform,
      targetHandle: String(targetHandle).trim().slice(0, 200),
      category,
      description: desc.slice(0, 3000),
      evidenceNotes: String(evidenceNotes || '').trim().slice(0, 1000),
      target: target._id,
    })
    await report.save()

    res.status(201).json({
      status: 'ok',
      report: report.toReporterJSON({
        categoryLabel: CATEGORY_LABELS[category],
        independentReportCount: target.reporters.length,
      }),
    })
  } catch (err) {
    console.error('[reports] Submission failed:', err.message)
    res.status(500).json({ status: 'error', message: 'Report submission failed. Please try again.' })
  }
})

// ── My reports ──────────────────────────────────────────────────────────────

router.get('/mine', requireAuth, async (req, res) => {
  if (dbUnavailable(res)) return
  try {
    const reports = await Report.find({ reporter: req.user.id }).sort({ createdAt: -1 })
    const targets = await ReportTarget.find({
      _id: { $in: reports.map(r => r.target).filter(Boolean) },
    })
    const countByTarget = new Map(targets.map(t => [t._id.toString(), t.reporters.length]))

    res.json({
      status: 'ok',
      reports: reports.map(r =>
        r.toReporterJSON({
          categoryLabel: CATEGORY_LABELS[r.category],
          independentReportCount: countByTarget.get(r.target?.toString()) || 1,
        })
      ),
    })
  } catch (err) {
    console.error('[reports] Mine failed:', err.message)
    res.status(500).json({ status: 'error', message: 'Could not load your reports.' })
  }
})

// ── Moderation queue (admin) ────────────────────────────────────────────────

router.get('/admin', requireAdmin, async (req, res) => {
  if (dbUnavailable(res)) return
  try {
    const reports = await Report.find({}).sort({ createdAt: -1 }).limit(500)
    const targets = await ReportTarget.find({
      _id: { $in: reports.map(r => r.target).filter(Boolean) },
    })
    const targetById = new Map(targets.map(t => [t._id.toString(), t]))

    res.json({
      status: 'ok',
      reports: reports.map(r => {
        const t = r.target ? targetById.get(r.target.toString()) : null
        return {
          id: r._id.toString(),
          platform: r.platform,
          targetHandle: r.targetHandle,
          category: r.category,
          description: r.description,
          evidenceNotes: r.evidenceNotes,
          status: r.status,
          createdAt: r.createdAt,
          targetVerifiedCount: t ? t.verifiedCount : 0,
          targetDistinctReporters: t ? t.reporters.length : 1,
        }
      }),
    })
  } catch (err) {
    console.error('[reports] Admin list failed:', err.message)
    res.status(500).json({ status: 'error', message: 'Could not load the moderation queue.' })
  }
})

// ── Review a report (admin) ────────────────────────────────────────────────

router.put('/:id/review', requireAdmin, async (req, res) => {
  if (dbUnavailable(res)) return

  const { decision } = req.body || {}
  if (!['verify', 'reject', 'under_review'].includes(decision)) {
    return res.status(400).json({ status: 'error', message: 'Decision must be verify, reject, or under_review.' })
  }

  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ status: 'error', message: 'Report not found.' })
    }
    const report = await Report.findById(req.params.id)
    if (!report) return res.status(404).json({ status: 'error', message: 'Report not found.' })

    const target = report.target ? await ReportTarget.findById(report.target) : null

    const wasVerified = report.status === 'verified'
    if (decision === 'verify') report.status = 'verified'
    else if (decision === 'reject') report.status = 'rejected'
    else report.status = 'under_review'

    // Keep the target's verifiedCount in sync with the report's status
    if (target) {
      if (decision === 'verify' && !wasVerified) {
        target.verifiedCount = Math.max(0, target.verifiedCount + 1)
      } else if (decision !== 'verify' && wasVerified) {
        target.verifiedCount = Math.max(0, target.verifiedCount - 1)
      }
      await target.save()
    }

    await report.save()

    res.json({
      status: 'ok',
      report: { id: report._id.toString(), status: report.status },
      target: target ? target.toAdminJSON() : null,
    })
  } catch (err) {
    console.error('[reports] Review failed:', err.message)
    res.status(500).json({ status: 'error', message: 'Review failed. Please try again.' })
  }
})

module.exports = { router, CATEGORY_LABELS }
