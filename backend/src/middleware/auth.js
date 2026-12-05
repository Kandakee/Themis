/**
 * auth.js — JWT verification and role middleware.
 *
 * requireAuth : attaches req.user (id, role) or returns 401
 * requireAdmin: attaches req.user and requires role === 'admin', else 403
 *
 * The frontend sends the token as an Authorization: Bearer header.
 */
const jwt = require('jsonwebtoken')

function extractToken(req) {
  const header = req.headers.authorization || ''
  if (header.startsWith('Bearer ')) return header.slice(7)
  return null
}

function requireAuth(req, res, next) {
  const token = extractToken(req)
  if (!token) {
    return res.status(401).json({ status: 'error', message: 'Sign in to use this feature.' })
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    req.user = { id: payload.id, role: payload.role, email: payload.email }
    next()
  } catch {
    return res.status(401).json({ status: 'error', message: 'Your session is invalid or expired. Please sign in again.' })
  }
}

function requireAdmin(req, res, next) {
  requireAuth(req, res, () => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ status: 'error', message: 'Moderator access required.' })
    }
    next()
  })
}

function signToken(user) {
  return jwt.sign(
    { id: user._id.toString(), role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )
}

module.exports = { requireAuth, requireAdmin, signToken }
