/**
 * lessons.js — Educational lesson content for the Prevent module.
 *
 * Served by GET /api/lessons. Draft content — marked for review in
 * the UI; must be reviewed before public release.
 */
const LESSONS = [
  {
    id: 'how-abuse-starts',
    title: 'How online abuse starts',
    minutes: 5,
    level: 'Beginner',
    summary: 'Abusive dynamics rarely begin with abuse. Learn the build-up most people miss.',
    sections: [
      {
        heading: 'The opening stage',
        paragraphs: [
          'Most online abuse begins with attention that feels positive: compliments, fast friendship, someone who listens at 2am. This stage is what makes early recognition hard — nothing bad has happened yet.',
          'Two signals are worth noticing even here: speed (real trust builds slowly, over weeks and shared context, not hours) and selectivity (attention that asks you to keep it special, private, or separate from your other relationships).',
        ],
      },
      {
        heading: 'The turn',
        paragraphs: [
          'The turn usually arrives as a small test — a request for secrecy, a push for personal details, a small guilt trip, or slightly-too-personal questions framed as caring.',
          'Passing the test invites a bigger one. Failing it (by refusing, naming it, or involving someone else) usually ends the pattern, because it depends on you being isolated and uncertain.',
        ],
      },
      {
        heading: 'What to hold on to',
        paragraphs: [
          'A request for secrecy is one of the most consistent early warning signs across grooming, sextortion, and coercive control. Healthy relationships survive other people knowing about them.',
          'You are allowed to slow a relationship down without an explanation. "I am not comfortable" is a complete sentence.',
        ],
      },
    ],
    keyTakeaways: [
      'Speed and intensity are themselves signals — real trust builds slowly.',
      'A request for secrecy is one of the most consistent early warning signs.',
      'Small tests escalate. Refusing a small one prevents a bigger one.',
    ],
  },
  {
    id: 'manipulation-tactics',
    title: 'Six manipulation tactics, translated',
    minutes: 7,
    level: 'Beginner',
    summary: 'The most common manipulation moves, in the words people actually use.',
    sections: [
      {
        heading: 'Guilt: "after everything I have done for you"',
        paragraphs: [
          'Guilt reframes a boundary as a betrayal. The goal is to make your "no" feel like something you owe compensation for. You do not owe access to anyone, regardless of past kindness.',
        ],
      },
      {
        heading: 'Urgency: "if you do not answer now, I will…"',
        paragraphs: [
          'Manufactured urgency exists to stop you from thinking or checking with someone else. Any decision that cannot survive a night\'s sleep or a friend\'s opinion deserves suspicion.',
        ],
      },
      {
        heading: 'Isolation: "they would not understand us"',
        paragraphs: [
          'Isolation removes your sounding board. Notice anyone who consistently finds a reason you should not tell a specific person — parents, partner, best friend, teacher.',
        ],
      },
      {
        heading: 'Flattery-with-demand: "someone as smart as you would…"',
        paragraphs: [
          'Identity-based pressure makes refusal feel like failing at being yourself. Compliments attached to requests are levers, not gifts.',
        ],
      },
      {
        heading: 'Hot-and-cold: unpredictability as glue',
        paragraphs: [
          'Alternating warmth and coldness keeps people working for the warm version. The unpredictability is the tactic — the average treatment is what counts, and you feel it.',
        ],
      },
      {
        heading: 'False intimacy: "no one else gets me like you do"',
        paragraphs: [
          'Rapid manufactured closeness ("soulmates", "I have never told anyone this") creates a debt that is later called in. Real intimacy survives verification by others.',
        ],
      },
    ],
    keyTakeaways: [
      'Manipulation always aims to isolate, hurry, or indebt you.',
      'A decision that cannot survive one night or one friend\'s opinion deserves suspicion.',
      'The pattern is the signal — one message proves little, repetition proves a lot.',
    ],
  },
  {
    id: 'sextortion-101',
    title: 'Sextortion: what it is and what actually works',
    minutes: 8,
    level: 'Intermediate',
    summary: 'Blackmail over images is a script. Knowing the script is most of the defence.',
    sections: [
      {
        heading: 'The script',
        paragraphs: [
          'Sextortion almost always follows the same sequence: rapid flattery and trust-building, a move to a private channel, a request for images (or stolen/intimate images claimed to exist), then the demand — money, more images, or compliance — backed by a threat to share.',
          'Knowing this matters because every victim believes their case is uniquely desperate. It is not: it is a high-volume, low-skill script run against many people at once.',
        ],
      },
      {
        heading: 'What actually works',
        paragraphs: [
          'Do not pay and do not send more images. Compliance is treated as proof the script works, and demands escalate rather than end.',
          'Stop replying, but do not delete: screenshot everything first — threats, requests, usernames, URLs, timestamps.',
          'Block after preserving evidence, then report to the platform and, where you are, to police. Extortion is a crime in nearly every jurisdiction.',
          'Tell one person you trust. The power of sextortion collapses when it stops being a secret — the threat is exposure, and exposure to a supportive person who already knows is not a threat.',
        ],
      },
      {
        heading: 'If images were shared',
        paragraphs: [
          'It is not your fault, and in most countries you are the victim of a crime, not the offender. Take-down and stop-spread services exist for major platforms; the Support Directory lists specialised organisations that help.',
          'You do not owe anyone the story of how it happened. Say once, to whoever needs to know, that you are dealing with blackmail, and let the process carry it.',
        ],
      },
    ],
    keyTakeaways: [
      'Never pay and never send more. The script escalates on compliance.',
      'Screenshot, then block, then report. In that order.',
      'Telling one trusted person removes most of the leverage.',
    ],
  },
  {
    id: 'helping-others',
    title: 'When someone you know is being abused',
    minutes: 6,
    level: 'Intermediate',
    summary: 'How to help without taking over, exposing, or burning the evidence.',
    sections: [
      {
        heading: 'First: believe them',
        paragraphs: [
          'The most common reason people stay silent is fear of not being believed. Your first job is not to investigate — it is to say "I believe you, and this is not your fault."',
        ],
      },
      {
        heading: 'Ask before acting',
        paragraphs: [
          'Taking over (messaging the abuser, reporting without consent, telling their family) can escalate danger and destroy trust. Ask: "What do you want to happen next?" Then follow their lead, and only break confidence if someone is in physical danger.',
        ],
      },
      {
        heading: 'Help them preserve evidence',
        paragraphs: [
          'Victims under stress delete things — chats, images, apps. Offer to help screenshot and store copies safely before anything is removed, and to help build an incident summary they control.',
        ],
      },
      {
        heading: 'Stay in the picture',
        paragraphs: [
          'Abuse is episodic; support needs to be constant. A weekly check-in message ("no update needed, just checking") does more than a burst of intense help followed by silence.',
        ],
      },
    ],
    keyTakeaways: [
      'Believe first; investigate never. It is not your role to verify.',
      'Ask what they want before doing anything visible to the abuser.',
      'Consistent, low-pressure support beats intense intervention.',
    ],
  },
]

module.exports = { LESSONS }
