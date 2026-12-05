/**
 * rateLimit.js — Small in-memory rate limiter.
 *
 * Sufficient for a single-instance deployment: keyed by IP + bucket
 * name, sliding window. Applied to auth endpoints (brute-force) and
 * the AI assistant (LLM cost control).
 *
 * If the app is ever scaled horizontally, swap this for a shared
 * store (e.g. Redis) — the call signature stays the same.
 */
const buckets = new Map()

/**
 * Returns middleware that allows `limit` requests per `windowMs`.
 * Cleans up stale buckets opportunistically.
 */
function rateLimit({ name, limit, windowMs }) {
  return function rateLimitMiddleware(req, res, next) {
    const key = `${name}:${req.ip}`
    const now = Date.now()
    let entry = buckets.get(key)

    if (!entry || now - entry.start >= windowMs) {
      entry = { start: now, count: 0 }
      buckets.set(key, entry)
    }
    entry.count += 1

    // Opportunistic cleanup
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) {
        if (now - v.start >= windowMs) buckets.delete(k)
      }
    }

    if (entry.count > limit) {
      const retryAfter = Math.ceil((entry.start + windowMs - now) / 1000)
      res.set('Retry-After', String(retryAfter))
      return res.status(429).json({
        status: 'error',
        message: `Too many requests. Try again in about ${Math.max(retryAfter, 1)} seconds.`,
      })
    }
    next()
  }
}

// Test helper
function _reset() {
  buckets.clear()
}

module.exports = { rateLimit, _reset }
