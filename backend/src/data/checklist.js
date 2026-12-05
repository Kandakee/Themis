/**
 * checklist.js — Digital safety checklist items for the Prevent module.
 *
 * Served by GET /api/checklist. The client persists check-off state
 * in localStorage; nothing about progress reaches the server.
 */
const ITEMS = [
  // Accounts
  { id: '2fa',        group: 'Accounts', text: 'Enable two-factor authentication on your main accounts (email first — it resets everything else)' },
  { id: 'passwords',  group: 'Accounts', text: 'Use unique passwords, stored in a password manager rather than memory or a notes app' },
  { id: 'sessions',   group: 'Accounts', text: 'Review active sessions and log out devices you do not recognise' },
  { id: 'recovery',   group: 'Accounts', text: 'Keep recovery email and phone number current so nobody can lock you out' },

  // Sharing
  { id: 'location',   group: 'Sharing', text: 'Turn off location sharing in apps that do not need it (maps, games, camera)' },
  { id: 'audience',   group: 'Sharing', text: 'Default new posts and stories to a known audience, not "everyone"' },
  { id: 'handle',     group: 'Sharing', text: 'Avoid using the same username, photo, and bio everywhere — it makes you easy to track across platforms' },
  { id: 'stories',    group: 'Sharing', text: 'Think before posting routines: school names, gyms, regular places, holiday dates' },

  // People
  { id: 'trusted',    group: 'People', text: 'Agree with a trusted person on how you would flag trouble to each other — a word, an emoji, anything fast' },
  { id: 'boundaries', group: 'People', text: 'Decide now what you will never send, share, or agree to under pressure, so you do not have to decide mid-panic' },
  { id: 'mutuals',    group: 'People', text: 'Verify before you trust: a video call with a new online friend before sharing anything personal' },

  // Evidence readiness
  { id: 'screenshot', group: 'Readiness', text: 'Know how to screenshot full conversations, with timestamps, on each app you use' },
  { id: 'archive',    group: 'Readiness', text: 'Have somewhere safe and separate to store copies (a cloud account only you can access)' },
  { id: 'blockreport',group: 'Readiness', text: 'Know where each platform\'s report and block controls live, before you need them' },
]

module.exports = { ITEMS }
