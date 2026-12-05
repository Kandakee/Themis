/**
 * toolkit.js — Practical guide content for the Connect & Respond module.
 *
 * Served by GET /api/toolkit. Draft content — marked for review in
 * the UI; must be reviewed by a subject-matter expert before any
 * public launch.
 */
const REPORTING = require('./reporting')

const emotionalSupport = {
  id: 'emotional',
  icon: 'volunteer_activism',
  title: 'Emotional support resources',
  intro: 'Abuse is exhausting. Support is not a reward for having a strong case — you deserve it regardless of evidence.',
  steps: [
    'Name what is happening to one trusted person. Isolation is the pattern most abuse depends on; telling someone breaks it.',
    'Keep routines where you can: sleep, food, movement. Abuse thrives on destabilising you.',
    'Write down how you feel each day in one place — it helps you see progress and is useful for counselling.',
    'Counselling and psychological support organisations are listed in the Support Directory; filtering by "Counseling" shows what is near you.',
    'If you feel unable to cope or have thoughts of harming yourself, contact a crisis line or emergency services now — not after "solving" the case.',
    'Recovery is not linear. Setbacks after good weeks are normal, not failure.',
  ],
}

const officialReporting = {
  id: 'reporting',
  icon: 'flag',
  title: 'Official reporting guidance',
  intro: 'Three reporting pathways exist, and you can use several at once. Platforms act fastest; police act strongest; specialised organisations act most completely.',
  steps: [
    'Platform report: report the account, messages, and media in-app. Include URLs. Platform enforcement varies — also keep your own evidence.',
    'Law enforcement: for threats, blackmail, extortion, or anything involving minors, file a report with police. Bring your incident summary and evidence.',
    'Specialised organisations: NGOs and legal-aid services (see the Support Directory) can advise on takedowns, legal steps, and accompaniment.',
    'On this platform: submit a private report in the Report module. If others independently report the same account, a community warning can protect them.',
    'Report once, then stop engaging. Repeated back-and-forth with the abuser or their audience rarely helps your case.',
  ],
}

function buildToolkit() {
  // Evidence + security guides are the core pair
  const core = [
    {
      id: 'evidence',
      icon: 'inventory_2',
      title: 'Preserving evidence',
      intro: 'Evidence protects you. It is what platforms, police, and lawyers act on. Preserve it before blocking anyone.',
      steps: [
        'Screenshot full conversations, including the other person\'s profile, username, and timestamps — not just single messages.',
        'Capture URLs and profile links, not just names. Handles can be changed.',
        'Log each incident with date, time, platform, and what happened, in one running document.',
        'Do not delete messages or chats, even after screenshots. Platforms can recover them, but it is harder.',
        'Store copies somewhere the abuser cannot reach — a separate cloud account they do not know about.',
        'Avoid "disappearing message" features for anything you may need later.',
      ],
    },
    {
      id: 'security',
      icon: 'lock',
      title: 'Securing your accounts',
      intro: 'Most abuse escalates through access. Closing that access is often the single most effective response.',
      steps: [
        'Change your password on the affected platform first, then everywhere you reused it.',
        'Enable two-factor authentication with an authenticator app rather than SMS where possible.',
        'Review active sessions and log out devices you do not recognise.',
        'Check connected third-party apps and revoke anything you do not use.',
        'Tighten privacy settings: limit who can contact you, see your contact list, and find you by phone or email.',
        'Update your recovery email and phone so an attacker cannot lock you out.',
      ],
    },
  ]

  const pathways = REPORTING.general || {}
  const pathwayNote = Object.values(pathways).map(p => p.title).join(' · ')

  return {
    guides: [
      ...core,
      {
        ...officialReporting,
        intro: officialReporting.intro + (pathwayNote ? ` (Detailed pathways: ${pathwayNote}.)` : ''),
      },
      emotionalSupport,
    ],
  }
}

module.exports = buildToolkit()
