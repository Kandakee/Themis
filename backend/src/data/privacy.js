/**
 * privacy.js — Privacy and Safety page content (FR-I1).
 *
 * Covers: data practices, AI provider notice, AI limitations, safeguarding.
 */

const PRIVACY = {
  lastUpdated: '2026-12-04',
  sections: [
    {
      id: 'data-practices',
      title: 'What data Themis collects',
      content: [
        'Themis does not require you to create an account for any core feature.',
        'Text you paste into the message analyzer is sent to an external AI provider for processing. It is not stored on Themis servers after your session ends.',
        'Themis does not collect your name, email address, phone number, or location unless you choose to provide them through a support organisation referral.',
        'Server logs record request types and error codes to help us fix problems. Logs never contain the content of messages you submit.',
        'No intimate images, passwords, or personal identifiers are stored by default.',
      ],
    },
    {
      id: 'ai-provider',
      title: 'How AI analysis works',
      content: [
        'The message analyzer and AI assistant use a third-party large language model (LLM) API.',
        'When you submit a message for analysis, the text is sent to this external provider for processing. The provider\'s own privacy terms and data-handling practices apply to that transmission.',
        'Themis reviews the provider\'s retention, training, and security terms before enabling any AI feature. Details of which provider is in use will be published here once confirmed.',
        'You are advised to remove names, addresses, phone numbers, and other identifying details from any text before submitting it for analysis.',
      ],
    },
    {
      id: 'ai-limitations',
      title: 'What AI can and cannot do',
      content: [
        'Themis\'s AI analyzer looks for language patterns that may indicate harm. Results are indicators, not proof.',
        'A message that the analyzer does not flag as concerning is not necessarily safe. The analyzer can miss things.',
        'The analyzer never identifies a sender, determines guilt, or makes legal conclusions about a person.',
        'AI-generated content is always labeled as AI-generated on Themis. Reviewed guidance content is clearly marked as reviewed.',
        'If the AI service is unavailable, Themis shows pre-written fallback guidance instead.',
      ],
    },
    {
      id: 'safeguarding',
      title: 'Safeguarding and minors',
      content: [
        'Themis is designed to be usable by people of all ages, including children.',
        'If you believe a child is in immediate danger, contact child protection services or emergency services — not Themis.',
        'Themis never requests intimate images as evidence. If sexual images of a child are involved, do not download, forward, or redistribute them. Report immediately to child protection authorities.',
        'Content on Themis uses plain, age-appropriate language. The analyzer allows you to select an age band so that explanations match the reader\'s level of understanding.',
        'Themis\'s guidance content is reviewed by qualified experts before publication and carries a source and review date.',
      ],
    },
    {
      id: 'your-rights',
      title: 'Your rights and choices',
      content: [
        'You can use Themis without providing any personal information.',
        'You can close the browser at any time. Nothing you have typed is retained after your session ends.',
        'Themis never automatically sends your information to law enforcement, support organisations, or any other party. You choose if, when, and with whom to share anything.',
        'If you have questions or concerns about privacy, contact the project team. Contact details will be listed here once the project governance is confirmed.',
      ],
    },
  ],
}

module.exports = PRIVACY
