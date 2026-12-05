/**
 * modules.js — Central definition of the three primary Themis modules.
 *
 * Each module has a landing route, an eyebrow label, a headline, an intro,
 * and a set of tabs rendered by ModuleLayout. Cross-links are derived from
 * MODULE_CONNECTIONS and rendered on every module page so the three
 * modules stay interconnected (Prevent / Connect & Respond / Report).
 */

export const MODULES = {
  prevent: {
    key: 'prevent',
    to: '/prevent',
    eyebrow: 'Prevent',
    title: 'Recognize it before it grows.',
    description:
      'Learn to spot the warning signs of online abuse, practise how to respond, and build habits that keep you and the people around you safer.',
    icon: 'shield',
    tabs: [
      { to: '/prevent',            label: 'Overview',       icon: 'home' },
      { to: '/prevent/analyzer',   label: 'Message Analyzer', icon: 'search' },
      { to: '/prevent/lessons',    label: 'Lessons',        icon: 'menu_book' },
      { to: '/prevent/practice',   label: 'Practice',       icon: 'quiz' },
      { to: '/prevent/checklist',  label: 'Safety Checklist', icon: 'checklist' },
    ],
  },
  'connect-respond': {
    key: 'connect-respond',
    to: '/connect-respond',
    eyebrow: 'Connect & Respond',
    title: 'Get help, respond safely.',
    description:
      'One place for everything you need while dealing with online abuse: step-by-step guidance, an AI support assistant, evidence tools, and verified organisations that can step in.',
    icon: 'diversity_3',
    tabs: [
      { to: '/connect-respond',              label: 'Overview',        icon: 'home' },
      { to: '/connect-respond/get-help',     label: 'Get Help',        icon: 'support_agent' },
      { to: '/connect-respond/guides',       label: 'Situation Guides', icon: 'forum' },
      { to: '/connect-respond/directory',    label: 'Support Directory', icon: 'apartment' },
      { to: '/connect-respond/toolkit',      label: 'Toolkit',          icon: 'construction' },
      { to: '/connect-respond/summary',      label: 'Summary Builder',  icon: 'description' },
      { to: '/connect-respond/emergency',    label: 'Emergency',       icon: 'emergency' },
    ],
  },
  report: {
    key: 'report',
    to: '/report',
    eyebrow: 'Report',
    title: 'Report privately, protect others.',
    description:
      'Report abusive accounts privately. When enough independent reports on the same account are verified by moderators, an anonymous pattern warning is published to protect the community.',
    icon: 'flag',
    tabs: [
      { to: '/report',            label: 'Submit a Report', icon: 'edit_note' },
      { to: '/report/mine',       label: 'My Reports',     icon: 'drafts' },
      { to: '/report/warnings',   label: 'Community Warnings', icon: 'campaign' },
      { to: '/report/moderation', label: 'Moderation',     icon: 'admin_panel_settings' },
    ],
  },
}

/**
 * Cross-module navigation rendered at the bottom of every module page.
 * Covers all six connection paths required by the architecture:
 *  Prevent→C&R, Prevent→Report, C&R→Report, Report→C&R, C&R→Prevent, Report→Prevent
 */
export const MODULE_CONNECTIONS = {
  prevent: [
    {
      to: '/connect-respond/get-help',
      icon: 'support_agent',
      label: 'Need further assistance?',
      desc: 'Get step-by-step help and talk to the AI support assistant.',
    },
    {
      to: '/report',
      icon: 'flag',
      label: 'Want to report an account?',
      desc: 'Submit a private report about the account involved.',
    },
  ],
  'connect-respond': [
    {
      to: '/report',
      icon: 'flag',
      label: 'Submit an account report',
      desc: 'After receiving assistance, report the abusive account privately.',
    },
    {
      to: '/prevent',
      icon: 'school',
      label: 'Learn the warning signs',
      desc: 'Understand these patterns and prevent them next time.',
    },
  ],
  report: [
    {
      to: '/connect-respond/get-help',
      icon: 'support_agent',
      label: 'Need guidance or protection?',
      desc: 'Get help, follow safety guides, or reach support organisations.',
    },
    {
      to: '/prevent',
      icon: 'school',
      label: 'Educate yourself',
      desc: 'Learn to recognise similar abusive behaviours early.',
    },
  ],
}
