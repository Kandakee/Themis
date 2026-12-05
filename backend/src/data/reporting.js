/**
 * reporting.js — Reporting pathway content for all 8 incident categories.
 *
 * Each category maps to 3 pathways: platform, law-enforcement, specialized.
 * Specific channel details (links, phone numbers) require official verification
 * before they can be included (PRD FR-G1, FR-G2, FR-F7).
 */

const BASE_PATHWAYS = {
  platform: {
    id: 'platform',
    title: 'Platform Report',
    description:
      'Most social media and messaging platforms have built-in reporting tools. '
      + 'Reporting directly on the platform can result in account suspension, content removal, '
      + 'or account restriction for the person who harmed you.',
    steps: [
      'Find the report button on the post, message, or profile.',
      'Select the category that best matches the harm (harassment, threats, impersonation, etc.).',
      'Provide as much detail as the form allows.',
      'Take a screenshot of your report submission for your records.',
    ],
    note: 'Specific platform reporting links will be listed here once verified.',
  },
  'law-enforcement': {
    id: 'law-enforcement',
    title: 'Law Enforcement',
    description:
      'Many forms of online harm — including blackmail, credible threats, non-consensual sharing of private images, '
      + 'and impersonation — are criminal offences. Reporting to police creates an official record.',
    steps: [
      'Bring your evidence (screenshots, logs, timeline) when you go to report.',
      'Ask for a written record of your complaint.',
      'You are not required to have all the answers — provide what you know.',
    ],
    note: 'Verified law enforcement contact details for your area will be listed here once confirmed.',
  },
  specialized: {
    id: 'specialized',
    title: 'Specialized Support',
    description:
      'NGOs, women\'s rights organisations, child protection services, and legal aid groups '
      + 'can provide support, advocacy, and guidance through the reporting process — often at no cost.',
    steps: [
      'Contact the organisation to explain your situation briefly.',
      'They can help you understand your rights and options.',
      'Many can accompany you to law enforcement or help with platform takedowns.',
    ],
    note: 'Verified specialised support organisations will be listed in the Connect directory once confirmed.',
  },
}

// Per-category overrides and additions
const REPORTING = {
  blackmail: {
    platform: { ...BASE_PATHWAYS.platform, description: BASE_PATHWAYS.platform.description + ' For blackmail or sextortion, also use the platform\'s dedicated intimate-image removal process if available.' },
    'law-enforcement': BASE_PATHWAYS['law-enforcement'],
    specialized: BASE_PATHWAYS.specialized,
  },
  harassment: {
    platform: BASE_PATHWAYS.platform,
    'law-enforcement': BASE_PATHWAYS['law-enforcement'],
    specialized: BASE_PATHWAYS.specialized,
  },
  cyberbullying: {
    platform: BASE_PATHWAYS.platform,
    'law-enforcement': { ...BASE_PATHWAYS['law-enforcement'], description: BASE_PATHWAYS['law-enforcement'].description + ' If cyberbullying occurs within a school community, the school itself may also be an appropriate reporting route.' },
    specialized: BASE_PATHWAYS.specialized,
  },
  threats: {
    platform: BASE_PATHWAYS.platform,
    'law-enforcement': { ...BASE_PATHWAYS['law-enforcement'], description: 'Credible threats of physical harm are a criminal matter. If you feel in immediate danger, contact emergency services first. Otherwise, report threats to law enforcement with your evidence.' },
    specialized: BASE_PATHWAYS.specialized,
  },
  'private-info': {
    platform: { ...BASE_PATHWAYS.platform, description: 'Most platforms have a dedicated process for removing non-consensually shared private images. Report the content directly for urgent removal.' },
    'law-enforcement': BASE_PATHWAYS['law-enforcement'],
    specialized: BASE_PATHWAYS.specialized,
  },
  impersonation: {
    platform: { ...BASE_PATHWAYS.platform, description: 'Most platforms have a specific impersonation report category. Use it to request the fake account be removed.' },
    'law-enforcement': BASE_PATHWAYS['law-enforcement'],
    specialized: BASE_PATHWAYS.specialized,
  },
  stalking: {
    platform: BASE_PATHWAYS.platform,
    'law-enforcement': { ...BASE_PATHWAYS['law-enforcement'], description: 'Persistent stalking and unwanted contact is a criminal offence. Bring your complete log of incidents when you report.' },
    specialized: { ...BASE_PATHWAYS.specialized, description: 'Organisations specializing in gender-based violence can help you create a safety plan alongside the reporting process.' },
  },
  other: {
    platform: BASE_PATHWAYS.platform,
    'law-enforcement': BASE_PATHWAYS['law-enforcement'],
    specialized: BASE_PATHWAYS.specialized,
  },
  general: {
    platform: BASE_PATHWAYS.platform,
    'law-enforcement': BASE_PATHWAYS['law-enforcement'],
    specialized: BASE_PATHWAYS.specialized,
  },
}

module.exports = REPORTING
