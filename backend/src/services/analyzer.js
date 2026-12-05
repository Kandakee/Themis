/**
 * analyzer.js — Message Safety Analyzer service layer.
 *
 * Responsibilities:
 *   1. Build a structured prompt from the input text + age band
 *   2. Call the configured LLM API
 *   3. Validate the response schema (FR-B6, TAR-5)
 *   4. Return a clean fallback if the model is unavailable or returns
 *      invalid output (FR-B7, NFR-4, NFR-5)
 *
 * The LLM provider is chosen via LLM_PROVIDER env var.
 * Currently supported: "openai" (default).
 * Adding a new provider only requires adding a case to callLLM().
 *
 * PRD constraints enforced here:
 *   - FR-B4: result always states indicators-not-proof
 *   - FR-B5: analysis never identifies sender or determines guilt
 *   - FR-B8: input text is not persisted
 *   - TAR-9: logs contain no message content
 */

const https = require('https')

// ---------------------------------------------------------------------------
// Schema
// ---------------------------------------------------------------------------

/**
 * Expected shape of a valid analyzer result.
 * @typedef {Object} AnalyzerResult
 * @property {boolean} isAiGenerated    - always true for real results
 * @property {boolean} isFallback       - true when static fallback used
 * @property {string}  assessment       - short cautious summary (FR-B3)
 * @property {string[]} patternsFound   - array of pattern names detected
 * @property {string[]} suggestions     - safety suggestions (FR-B3)
 * @property {string}  disclaimer       - indicators-not-proof text (FR-B4)
 * @property {string}  ageBand          - echoed from request
 */

// ---------------------------------------------------------------------------
// Static fallback (FR-B7, NFR-4)
// ---------------------------------------------------------------------------
// Shown when the model is unavailable or returns invalid output.
// Never contains invented analysis of the actual text.

const FALLBACK_RESULT = {
  isAiGenerated: false,
  isFallback: true,
  assessment:
    'The analysis service is temporarily unavailable. '
    + 'If you are concerned about a message you have received, the guidance below can still help.',
  patternsFound: [],
  suggestions: [
    'Trust your instincts — if a message makes you feel uncomfortable, your feelings are valid.',
    'Talk to a trusted adult, teacher, or friend about what you received.',
    'Do not reply to or comply with demands in the message.',
    'Visit Help Now if you need immediate support.',
  ],
  disclaimer:
    'Themis looks for language patterns that may indicate harm. '
    + 'Results are indicators, not proof. '
    + 'A message without warning signs is not necessarily safe.',
}

// ---------------------------------------------------------------------------
// Prompt builder
// ---------------------------------------------------------------------------

const AGE_BAND_INSTRUCTIONS = {
  under13:
    'The recipient is a child under 13. Use very simple, calm language. '
    + 'Explain things in a way a young child can understand.',
  teen:
    'The recipient is a teenager (13–17). Use plain language suited to a teen. '
    + 'Be direct but supportive.',
  adult:
    'The recipient is an adult. Use clear, direct language.',
}

function buildPrompt(text, ageBand) {
  const ageInstruction = AGE_BAND_INSTRUCTIONS[ageBand] || AGE_BAND_INSTRUCTIONS.adult

  return `You are a safety analysis assistant for Themis, a platform that helps people recognize online harm.

TASK: Analyze the following message text for potential warning signs of online harm.

AGE CONTEXT: ${ageInstruction}

RULES YOU MUST FOLLOW:
- Analyze the LANGUAGE ONLY. Never identify, name, or make claims about the sender.
- Never state that a person is guilty, is a criminal, or has committed a crime.
- Never guarantee that a message is safe.
- Be cautious and supportive. Never alarm or blame the recipient.
- Results are INDICATORS, not proof.
- A message with no warning signs is NOT necessarily safe.

PATTERN TYPES TO CHECK (from PRD FR-B2):
1. Secrecy pressure — requests to keep the conversation hidden
2. Emotional manipulation — making recipient feel responsible for sender's emotions
3. Coercion — persistent pressure, guilt, or false urgency
4. Threats — explicit or implied harmful consequences
5. Blackmail indicators — references to sharing private images or information as leverage
6. Grooming indicators — gradual trust-building toward inappropriate requests
7. Harassment — repeated unwanted, distressing contact
8. Privacy exploitation — attempts to gather personal information

MESSAGE TO ANALYZE:
"""
${text}
"""

Respond ONLY with valid JSON matching this exact schema:
{
  "assessment": "<1-3 sentence cautious summary of what the language may suggest>",
  "patternsFound": ["<pattern name>", ...],
  "suggestions": ["<safety suggestion>", ...],
  "disclaimer": "These results are indicators only, not proof. A message without warning signs is not necessarily safe."
}

If no concerning patterns are found, set patternsFound to [] and write a reassuring but cautious assessment.
Do not include any text outside the JSON.`
}

// ---------------------------------------------------------------------------
// LLM caller
// ---------------------------------------------------------------------------

function callLLM(prompt) {
  return new Promise((resolve, reject) => {
    const provider = (process.env.LLM_PROVIDER || 'openai').toLowerCase()
    const apiKey   = process.env.LLM_API_KEY
    const model    = process.env.LLM_MODEL || 'gpt-4o-mini'

    if (!apiKey) {
      return reject(new Error('LLM_API_KEY not configured'))
    }

    if (provider === 'openai') {
      const body = JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.2,
        max_tokens: 600,
        response_format: { type: 'json_object' },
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
            resolve(content)
          } catch (e) {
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
// Response validator (FR-B6, TAR-5)
// ---------------------------------------------------------------------------

function validateResult(parsed) {
  if (typeof parsed !== 'object' || parsed === null) return false
  if (typeof parsed.assessment !== 'string' || parsed.assessment.trim().length === 0) return false
  if (!Array.isArray(parsed.patternsFound)) return false
  if (!Array.isArray(parsed.suggestions)) return false
  return true
}

// ---------------------------------------------------------------------------
// Main exported function
// ---------------------------------------------------------------------------

async function analyzeMessage(text, ageBand = 'adult') {
  // Never log message content (TAR-9)
  try {
    const prompt  = buildPrompt(text, ageBand)
    const rawJson = await callLLM(prompt)
    const parsed  = JSON.parse(rawJson)

    if (!validateResult(parsed)) {
      console.error('[analyzer] LLM returned invalid schema — using fallback')
      return { ...FALLBACK_RESULT, ageBand }
    }

    return {
      isAiGenerated: true,
      isFallback: false,
      ageBand,
      assessment:    parsed.assessment,
      patternsFound: parsed.patternsFound,
      suggestions:   parsed.suggestions,
      disclaimer:
        parsed.disclaimer ||
        'These results are indicators only, not proof. A message without warning signs is not necessarily safe.',
    }
  } catch (err) {
    // Log the error type only — never the message content
    console.error('[analyzer] Analysis failed:', err.message)
    return { ...FALLBACK_RESULT, ageBand }
  }
}

module.exports = { analyzeMessage, FALLBACK_RESULT }
