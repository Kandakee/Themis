/**
 * practice.js — Interactive practice scenarios for the Prevent module.
 *
 * Served by GET /api/practice. Draft content — marked for review.
 */
const SCENARIOS = [
  {
    id: 'secrecy-dm',
    title: 'The new friend who wants to keep things quiet',
    situation: 'A person you met in a game chat two days ago messages: "I love talking to you, but let\'s keep it between us — people wouldn\'t understand our friendship. Don\'t tell anyone I added you."',
    options: [
      { text: 'Agree to keep it secret — they seem nice and it is harmless', isSafe: false,
        feedback: 'A request for secrecy this early is one of the most consistent grooming signals. Real friendships do not need hiding, and "people wouldn\'t understand" is designed to remove your sounding board.' },
      { text: 'Say you are not comfortable keeping friendships secret, and tell a trusted person about the conversation', isSafe: true,
        feedback: 'Correct. Naming the secrecy out loud and involving a trusted person removes the isolation the pattern depends on — most manipulation cannot survive being said out loud to someone supportive.' },
      { text: 'Ignore the message and stop replying without telling anyone', isSafe: false,
        feedback: 'Not engaging is fine, but this person may simply move on to someone else. Telling someone helps protect others too, and keeps a record in case it escalates.' },
    ],
  },
  {
    id: 'urgent-image-request',
    title: 'The compliment that became a request',
    situation: 'Someone you have been chatting with for a week says: "You\'re honestly the most beautiful person I\'ve talked to here. Send me one photo — just between us. If you don\'t, I guess you never really trusted me."',
    options: [
      { text: 'Send a normal, fully-clothed photo to show goodwill — it is just one picture', isSafe: false,
        feedback: 'Compliance is the goal, not the photo. "Just one" reliably becomes "one more", and the guilt framing ("if you don\'t, you never trusted me") is the tell — trust is not proven with images.' },
      { text: 'Decline clearly, screenshot the conversation, and stop engaging with the account', isSafe: true,
        feedback: 'Correct. A clear no, a preserved record, and disengagement ends the script. If the account escalates to threats, you already have evidence and can report it.' },
      { text: 'Joke your way out of it and keep chatting — they will probably drop it', isSafe: false,
        feedback: 'Deflecting without a clear no often reads as negotiable, and the requests return. If you keep chatting, set the boundary in words and keep a record.' },
    ],
  },
  {
    id: 'threat-response',
    title: 'The threat after the block',
    situation: 'You blocked someone who was harassing you. They create a new account and message: "You thought blocking would save you? I have all our chats. Pay me 5000 birr by tonight or I send them to everyone at your school."',
    options: [
      { text: 'Pay quickly so it ends before anyone sees', isSafe: false,
        feedback: 'Payment is treated as proof the script works. Demands escalate and the "deadline" is manufactured — urgency exists to stop you from thinking and telling someone.' },
      { text: 'Do not reply, do not pay; screenshot the threat with the account name, tell a trusted adult, and report to the platform and police', isSafe: true,
        feedback: 'Correct. Extortion is a crime in nearly every jurisdiction. Evidence first, no engagement, then platform report and police. Telling someone at school removes the "everyone" leverage.' },
      { text: 'Reply to negotiate a smaller amount to buy time', isSafe: false,
        feedback: 'Negotiation confirms you are reachable and motivatable — the two things the script needs. Every reply, even refusals, feeds escalation.' },
    ],
  },
  {
    id: 'friend-in-trouble',
    title: 'Your friend\'s secret',
    situation: 'A close friend confides that someone is threatening to share her private photos. She makes you promise not to tell anyone and says she is "handling it" — but she has stopped sleeping and deleted her account.',
    options: [
      { text: 'Keep the promise completely — it is her information, and telling anyone would betray her', isSafe: false,
        feedback: 'Confidence matters, but she is showing real harm signs (no sleep, withdrawal). The promise to secrecy was extracted by the situation, not chosen. There are ways to get her help without a public reveal.' },
      { text: 'Tell her you will keep her secret from other students, but insist you both involve one trusted adult or a specialised organisation together', isSafe: true,
        feedback: 'Correct. You respect her privacy while refusing to let her face it alone. "Let\'s tell one adult together" keeps her in control and breaks the isolation the blackmailer is counting on.' },
      { text: 'Message the blackmailer yourself and demand they stop', isSafe: false,
        feedback: 'Confronting the abuser directly escalates risk for both of you, tips them off, and can destroy evidence. Adults and specialised services exist precisely because this needs someone with leverage.' },
    ],
  },
]

module.exports = { SCENARIOS }
