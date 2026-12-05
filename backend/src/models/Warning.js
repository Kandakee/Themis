/**
 * Warning.js — A public, anonymous behavioral-pattern warning.
 *
 * Created ONLY by an admin, ONLY for a target whose verified reports
 * have reached the independent-report threshold. Contains no reporter
 * identity and no accusation of a specific crime — only the pattern
 * multiple users independently described, plus the count backing it.
 */
const mongoose = require('mongoose')

const warningSchema = new mongoose.Schema(
  {
    target: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ReportTarget',
      required: true,
      unique: true, // at most one published warning per target
    },
    platform: {
      type: String,
      required: true,
    },
    targetHandle: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    // Anonymous description of the behavioural pattern
    pattern: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1500,
    },
    independentReportCount: {
      type: Number,
      required: true,
      min: 3,
    },
    publishedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
)

warningSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    platform: this.platform,
    targetHandle: this.targetHandle,
    category: this.category,
    pattern: this.pattern,
    independentReportCount: this.independentReportCount,
    publishedAt: this.createdAt.toISOString().slice(0, 10),
  }
}

module.exports = mongoose.models.Warning || mongoose.model('Warning', warningSchema)
