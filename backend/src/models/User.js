/**
 * User.js — Account model.
 *
 * Lightweight accounts: an email and a password hash. The `role`
 * distinguishes regular users from moderators/admins.
 */
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email address'],
    },
    passwordHash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
  },
  { timestamps: true }
)

// Hash the password before saving whenever it changes
userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('passwordHash')) return next()
  // If already a bcrypt hash (seeded), skip
  if (this.passwordHash.startsWith('$2')) return next()
  try {
    this.passwordHash = await bcrypt.hash(this.passwordHash, 10)
    next()
  } catch (err) {
    next(err)
  }
})

userSchema.methods.comparePassword = function comparePassword(plain) {
  return bcrypt.compare(plain, this.passwordHash)
}

userSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    email: this.email,
    isAdmin: this.role === 'admin',
    createdAt: this.createdAt,
  }
}

module.exports = mongoose.models.User || mongoose.model('User', userSchema)
