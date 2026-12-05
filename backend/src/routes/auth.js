/**
 * auth.js — Account routes: register, login, me.
 *
 * POST /api/auth/register { email, password }  → { token, user }
 * POST /api/auth/login    { email, password }  → { token, user }
 * GET  /api/auth/me       (Bearer)             → { user }
 *
 * Passwords are bcrypt-hashed. The JWT is returned in the body (the
 * frontend stores it and sends Bearer headers). Rate-limited per IP.
 */
const express = require('express')
const User = require('../models/User')
const { requireAuth, signToken } = require('../middleware/auth')
const { rateLimit } = require('../middleware/rateLimit')
const { getIsConnected } = require('../db')

const router = express.Router()

function dbUnavailable(res) {
  if (!getIsConnected()) {
    res.status(503).json({
      status: 'error',
      message: 'Accounts are temporarily unavailable (database offline). Please try again later.',
    })
    return true
  }
  return false
}

// Brute-force protection: 10 attempts per 5 minutes per IP
const authLimiter = rateLimit({ name: 'auth', limit: 10, windowMs: 5 * 60 * 1000 })

router.post('/register', authLimiter, async (req, res) => {
  if (dbUnavailable(res)) return

  const { email, password } = req.body || {}
  const cleanEmail = String(email || '').trim().toLowerCase()

  if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
    return res.status(400).json({ status: 'error', message: 'Enter a valid email address.' })
  }
  if (typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({ status: 'error', message: 'Password must be at least 8 characters.' })
  }

  try {
    const existing = await User.findOne({ email: cleanEmail })
    if (existing) {
      return res.status(409).json({ status: 'error', message: 'An account with this email already exists. Try signing in instead.' })
    }

    const user = new User({ email: cleanEmail, passwordHash: password })
    await user.save()

    res.status(201).json({ status: 'ok', token: signToken(user), user: user.toPublicJSON() })
  } catch (err) {
    console.error('[auth] Register failed:', err.message)
    res.status(500).json({ status: 'error', message: 'Registration failed. Please try again.' })
  }
})

router.post('/login', authLimiter, async (req, res) => {
  if (dbUnavailable(res)) return

  const { email, password } = req.body || {}
  const cleanEmail = String(email || '').trim().toLowerCase()

  if (!cleanEmail || typeof password !== 'string') {
    return res.status(400).json({ status: 'error', message: 'Email and password are required.' })
  }

  try {
    const user = await User.findOne({ email: cleanEmail })
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ status: 'error', message: 'Email or password is incorrect.' })
    }

    res.json({ status: 'ok', token: signToken(user), user: user.toPublicJSON() })
  } catch (err) {
    console.error('[auth] Login failed:', err.message)
    res.status(500).json({ status: 'error', message: 'Sign-in failed. Please try again.' })
  }
})

router.get('/me', requireAuth, async (req, res) => {
  if (dbUnavailable(res)) return
  try {
    const user = await User.findById(req.user.id)
    if (!user) return res.status(401).json({ status: 'error', message: 'Account no longer exists.' })
    res.json({ status: 'ok', user: user.toPublicJSON() })
  } catch {
    res.status(500).json({ status: 'error', message: 'Could not load your account.' })
  }
})

module.exports = router
