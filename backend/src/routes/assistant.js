/**
 * assistant.js — AI Support Assistant endpoint.
 *
 * POST /api/assistant
 *   { mode: 'chat', message, context?, history? }          → { reply, isAiGenerated, isFallback }
 *   { mode: 'practice-feedback', scenario, choice }        → { reply, ... }
 *
 * Anonymous-friendly: no account required. Rate-limited per IP to
 * control LLM cost. Nothing is persisted — history is round-tripped
 * by the client and discarded.
 */
const express = require('express')
const { rateLimit } = require('../middleware/rateLimit')
const { chatReply, practiceFeedback } = require('../services/assistant')

const router = express.Router()

// 20 requests per 5 minutes per IP — enough for a support conversation
const assistantLimiter = rateLimit({ name: 'assistant', limit: 20, windowMs: 5 * 60 * 1000 })

router.post('/', assistantLimiter, async (req, res) => {
  const { mode } = req.body || {}

  if (mode === 'chat') {
    const { message, context, history } = req.body
    const text = String(message || '').trim()
    if (!text) {
      return res.status(400).json({ status: 'error', message: 'Message is required.' })
    }
    const result = await chatReply({ context, history, message: text })
    return res.json({ status: 'ok', ...result })
  }

  if (mode === 'practice-feedback') {
    const { scenario, choice } = req.body
    if (!scenario || !choice) {
      return res.status(400).json({ status: 'error', message: 'Scenario and choice are required.' })
    }
    const result = await practiceFeedback({ scenario, choice })
    return res.json({ status: 'ok', ...result })
  }

  res.status(400).json({ status: 'error', message: 'Unknown mode. Use "chat" or "practice-feedback".' })
})

module.exports = router
