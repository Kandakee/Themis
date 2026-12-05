/**
 * directory.js — Placeholder support directory entries.
 *
 * IMPORTANT: These are structural placeholders only.
 * Real verified Ethiopian support organisations must be sourced from official
 * channels before publication (PRD FR-F3, FR-F6, FR-F8, NFR-19).
 *
 * Each entry carries all FR-F3 required fields:
 *   name, type, location, serviceArea, services, eligibility,
 *   hours, contact, verifiedDate, source, incidentTypes
 */

const DIRECTORY = [
  {
    id: 'placeholder-police',
    name: '[Police Unit — Pending Verification]',
    type: 'Police',
    location: 'Addis Ababa',
    serviceArea: 'Nationwide',
    services: 'Criminal investigation, law enforcement, emergency response',
    eligibility: 'All',
    hours: '[Hours pending verification]',
    contact: {
      phone: '[Phone pending verification]',
      email: '[Email pending verification]',
      website: null,
    },
    verifiedDate: null,
    source: 'Pending official verification',
    incidentTypes: ['blackmail', 'harassment', 'threats', 'stalking', 'impersonation', 'private-info', 'other'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-child-protection',
    name: '[Child Protection Service — Pending Verification]',
    type: 'Child Protection',
    location: 'Addis Ababa',
    serviceArea: 'Nationwide',
    services: 'Child safeguarding, emergency response, referral to legal support',
    eligibility: 'Minors (under 18)',
    hours: '[Hours pending verification]',
    contact: {
      phone: '[Phone pending verification]',
      email: '[Email pending verification]',
      website: null,
    },
    verifiedDate: null,
    source: 'Pending official verification',
    incidentTypes: ['blackmail', 'harassment', 'cyberbullying', 'threats', 'private-info', 'other'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-womens-ngo',
    name: '[Women\'s Support NGO — Pending Verification]',
    type: 'NGO',
    location: 'Addis Ababa',
    serviceArea: 'Addis Ababa region',
    services: 'Crisis support, counseling, legal referral, psychosocial support',
    eligibility: 'Women and girls',
    hours: '[Hours pending verification]',
    contact: {
      phone: '[Phone pending verification]',
      email: '[Email pending verification]',
      website: null,
    },
    verifiedDate: null,
    source: 'Pending official verification',
    incidentTypes: ['blackmail', 'harassment', 'threats', 'stalking', 'private-info', 'other'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-legal-aid',
    name: '[Legal Aid Organisation — Pending Verification]',
    type: 'Legal Aid',
    location: 'Addis Ababa',
    serviceArea: 'Addis Ababa region',
    services: 'Free or low-cost legal advice, assistance with reporting, court referral',
    eligibility: 'All',
    hours: '[Hours pending verification]',
    contact: {
      phone: '[Phone pending verification]',
      email: '[Email pending verification]',
      website: null,
    },
    verifiedDate: null,
    source: 'Pending official verification',
    incidentTypes: ['blackmail', 'harassment', 'threats', 'impersonation', 'private-info', 'stalking'],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-counseling',
    name: '[Counseling Service — Pending Verification]',
    type: 'Counseling',
    location: 'Addis Ababa',
    serviceArea: 'Addis Ababa region',
    services: 'Psychosocial support, trauma counseling, referral to legal services',
    eligibility: 'All',
    hours: '[Hours pending verification]',
    contact: {
      phone: '[Phone pending verification]',
      email: '[Email pending verification]',
      website: null,
    },
    verifiedDate: null,
    source: 'Pending official verification',
    incidentTypes: ['blackmail', 'harassment', 'cyberbullying', 'threats', 'private-info', 'other'],
    isPlaceholder: true,
  },
]

module.exports = DIRECTORY
