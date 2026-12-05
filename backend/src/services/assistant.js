/**
 * assistant.js — AI Support Assistant service layer.
 *
 * Reuses the analyzer's LLM call pattern: prompt → provider call →
 * validation → graceful static fallback (FR-B7, NFR-4).
 *
 * Key differences from the analyzer:
 *   - Conversational (receives short history), not one-shot analysis.
 *   - Supportive-help framing, never diagnostic or legal.
 *   - Two modes: 'chat' (user asks for support) and
 *     'practice-feedback' (explain why a practice choice was risky).
 *
 * Privacy: history is passed per request and NEVER persisted.
 * Logs never contain message content (TAR-9).
 */
const https = require('https')

// ---------------------------------------------------------------------------
// Static fallbacks — always safe, always useful without the LLM
// ---------------------------------------------------------------------------

const CHAT_FALLBACKS = [
  'I hear you, and what you are describing matters. While I reconnect, here is what always helps: keep your evidence (screenshots with usernames and dates), do not reply to the person, and tell one person you trust. If you feel physically unsafe, contact your local emergency services — Themis cannot dispatch responders.',
  'I am having trouble responding fully right now, but you do not have to wait for me: the Situation Guides in this module have reviewed, step-by-step guidance for exactly this kind of situation, and the Support Directory lists organisations that can act.',
]

const PRACTICE_FALLBACK =
  'The assistant is unavailable right now. The static feedback on this scenario is still valid: ' +
  'requests for secrecy and fast, intense trust-building are among the most consistent early ' +
  'warning signs. Naming the pattern out loud and involving a trusted person removes the ' +
  'isolation it depends on.'

// ---------------------------------------------------------------------------
// Prompt builders
// ---------------------------------------------------------------------------

const SAFETY_RULES = `
RULES YOU MUST FOLLOW:
- You are a supportive assistant inside Themis, a platform helping people facing online abuse.
- Be warm, calm, and direct. Short paragraphs. No clinical jargon, no lecturing.
- Never claim to be a therapist, lawyer, or emergency service.
- If the user may be in physical danger, tell them to contact local emergency services first.
- Never advise revenge, contacting the abuser, or "negotiating" with blackmail.
- Recommend concrete next steps: preserve evidence, secure accounts, report, involve trusted people.
- Never ask for the user's real name, address, phone number, or images.
- If the user describes self-harm risk, gently point them to immediate crisis support.
- Keep each reply under about 180 words.
`

function buildChatPrompt(context, history, message) {
  const ctx = context && typeof context === 'object' ? context : {}
  const ctxLines = []
  if (ctx.situation)   ctxLines.push(`Situation type: ${ctx.situation}`)
  if (ctx.urgency)     ctxLines.push(`Urgency as felt by user: ${ctx.urgency}`)
  if (ctx.relationship)ctxLines.push(`Relationship to the other person: ${ctx.relationship}`)
  if (Array.isArray(ctx.needs) && ctx.needs.length) ctxLines.push(`What the user said they need: ${ctx.needs.join(', ')}`)

  const historyText = (Array.isArray(history) ? history : [])
    .slice(-8)
    .map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${String(m.content || '').slice(0, 500)}`)
    .join('\n')

  return `You are a supportive safety assistant for Themis, helping someone who may be experiencing online abuse.

WIZARD CONTEXT (from the user's own answers):
${ctxLines.join('\n') || 'Not provided.'}

${SAFETY_RULES}

CONVERSATION SO FAR:
${historyText || '(new conversation)'}

USER'S MESSAGE (or the word "start" meaning: open the conversation):
"""
${String(message || '').slice(0, 1000)}
"""

If the message is "start": greet them briefly, acknowledge their situation based on the wizard context, and ask one focused question about what they most need right now.
Otherwise: respond supportively and concretely to the message.`
}

function buildPracticePrompt(scenario, choice) {
  return `You are a safety-education assistant for Themis, an online-abuse prevention platform.

${SAFETY_RULES}

TASK: A learner completed a practice scenario and chose one response option. Explain, in supportive plain language:
1) why that choice is safer or riskier,
2) what the underlying warning sign in the scenario was, and
3) one concrete thing to do if this happens in real life.

SCENARIO:
"""
${String(scenario || '').slice(0, 800)}
"""

THE LEARNER'S CHOICE:
"""
${String(choice || '').slice(0, 400)}
"""

Respond in 3 short paragraphs or fewer. Do not invent facts about the scenario.`
}

// ---------------------------------------------------------------------------
// LLM caller — same OpenAI-compatible flow as the analyzer
// ---------------------------------------------------------------------------

function callLLM(prompt) {
  return new Promise((resolve, reject) => {
    const provider = (process.env.LLM_PROVIDER || 'openai').toLowerCase()
    const apiKey   = process.env.LLM_API_KEY
    const model    = process.env.LLM_MODEL || 'gpt-4o-mini'

    if (!apiKey) return reject(new Error('LLM_API_KEY not configured'))

    if (provider === 'openai') {
      const body = JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.5,
        max_tokens: 500,
      })

      const options = {
        hostname: 'api.openai.com',
        path: '/v1/chat/completions',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
          'Content-Length': Buffer.byteLength(body),
        },
      }

      const req = https.request(options, res => {
        let data = ''
        res.on('data', chunk => { data += chunk })
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data)
            if (parsed.error) return reject(new Error(parsed.error.message))
            const content = parsed.choices?.[0]?.message?.content
            if (!content || !content.trim()) return reject(new Error('Empty LLM response'))
            resolve(content)
          } catch {
            reject(new Error('Failed to parse LLM response'))
          }
        })
      })
      req.on('error', reject)
      req.write(body)
      req.end()
    } else {
      reject(new Error(`Unsupported LLM_PROVIDER: ${provider}`))
    }
  })
}

// ---------------------------------------------------------------------------
// Exported functions
// ---------------------------------------------------------------------------

let fallbackCursor = 0

function nextChatFallback() {
  // Rotate so repeated failures don't feel identical
  const text = CHAT_FALLBACKS[fallbackCursor % CHAT_FALLBACKS.length]
  fallbackCursor += 1
  return text
}

async function chatReply({ context, history, message }) {
  try {
    const reply = await callLLM(buildChatPrompt(context, history, message))
    return { isAiGenerated: true, isFallback: false, reply: reply.trim() }
  } catch (err) {
    console.error('[assistant] Chat failed:', err.message)
    return { isAiGenerated: false, isFallback: true, reply: nextChatFallback() }
  }
}

async function practiceFeedback({ scenario, choice }) {
  try {
    const reply = await callLLM(buildPracticePrompt(scenario, choice))
    return { isAiGenerated: true, isFallback: false, reply: reply.trim() }
  } catch (err) {
    console.error('[assistant] Practice feedback failed:', err.message)
    return { isAiGenerated: false, isFallback: true, reply: PRACTICE_FALLBACK }
  }
}

module.exports = { chatReply, practiceFeedback, CHAT_FALLBACKS, PRACTICE_FALLBACK }
