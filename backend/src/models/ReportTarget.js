/**
 * ReportTarget.js — Aggregated record for one reported account.
 *
 * Keyed by a normalized (platform, handle) pair. Tracks the SET of
 * distinct reporters so only independent users move an account toward
 * the public-warning threshold, and the number of verified reports
 * once moderation confirms them. A warning can only be published when
 * verifiedCount >= WARNING_THRESHOLD.
 */
const mongoose = require('mongoose')

const WARNING_THRESHOLD = 3

const reportTargetSchema = new mongoose.Schema(
  {
    platform: {
      type: String,
      required: true,
      trim: true,
    },
    handle: {
      type: String,
      required: true,
      trim: true,
    },
    // Distinct reporters (report ids keyed by user id)
    reporters: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    // Reports a moderator has verified
    verifiedCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    // Set once a public warning has been published for this target
    warningPublished: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
)

reportTargetSchema.index({ platform: 1, handle: 1 }, { unique: true })

/**
 * Normalise a handle/URL into a comparable key.
 * Strips protocol, domain, leading @, and trailing slashes so that
 * "@bad_actor", "instagram.com/bad_actor" and "bad_actor/" collapse
 * to the same key. Lowercased.
 */
reportTargetSchema.statics.normalizeHandle = function normalizeHandle(raw) {
  let h = String(raw || '').trim().toLowerCase()
  // Strip a full URL down to its path
  h = h.replace(/^https?:\/\//, '')
  h = h.replace(/^[a-z0-9.-]+\.[a-z]{2,}\//, '') // drop domain part
  h = h.replace(/^@/, '')
  h = h.replace(/\/+$/, '')
  return h.slice(0, 120)
}

reportTargetSchema.statics.WARNING_THRESHOLD = WARNING_THRESHOLD

reportTargetSchema.methods.toAdminJSON = function toAdminJSON() {
  return {
    id: this._id.toString(),
    platform: this.platform,
    handle: this.handle,
    distinctReporterCount: this.reporters.length,
    verifiedCount: this.verifiedCount,
    warningEligible: this.verifiedCount >= WARNING_THRESHOLD,
    warningPublished: this.warningPublished,
  }
}

module.exports =
  mongoose.models.ReportTarget || mongoose.model('ReportTarget', reportTargetSchema)
