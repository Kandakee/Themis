/**
 * Report.js — A private user report about an abusive account.
 *
 * A report is only ever visible to its reporter and to moderators.
 * It never becomes public on its own: publicity only happens through
 * a separate, admin-approved Warning object on the aggregated target.
 */
const mongoose = require('mongoose')

const reportSchema = new mongoose.Schema(
  {
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    // The reported account (per-reporter view)
    platform: {
      type: String,
      required: true,
      trim: true,
    },
    targetHandle: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        'blackmail', 'harassment', 'cyberbullying', 'threats',
        'private-info', 'impersonation', 'stalking', 'other',
      ],
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 20,
      maxlength: 3000,
    },
    evidenceNotes: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    // Moderation state machine
    status: {
      type: String,
      enum: ['submitted', 'under_review', 'verified', 'rejected'],
      default: 'submitted',
      index: true,
    },
    // Link to the aggregated target record (set on creation)
    target: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ReportTarget',
      index: true,
    },
  },
  { timestamps: true }
)

reportSchema.methods.toReporterJSON = function toReporterJSON(context) {
  return {
    id: this._id.toString(),
    platform: this.platform,
    targetHandle: this.targetHandle,
    category: this.category,
    categoryLabel: (context && context.categoryLabel) || this.category,
    description: this.description,
    status: this.status,
    createdAt: this.createdAt,
    independentReportCount: (context && context.independentReportCount) || undefined,
  }
}

module.exports = mongoose.models.Report || mongoose.model('Report', reportSchema)
