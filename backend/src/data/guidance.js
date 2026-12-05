/**
 * guidance.js — Static guidance content for all 8 FR-D1 situation categories.
 *
 * Each category contains 6 stages matching FR-D4:
 *   understand → immediate → threats → evidence → accounts → assistance
 *
 * Content is reviewed placeholder text. Real expert-reviewed content
 * replaces this in Phase 3 (FR-D12, FR-I5, FR-I9).
 */

const GUIDANCE = {
  blackmail: {
    label: 'Online blackmail or sextortion',
    stages: [
      {
        id: 'understand',
        title: 'Understand the situation',
        content: [
          'Online blackmail (sometimes called sextortion) happens when someone threatens to share private images, messages, or personal information unless you give them something — money, more images, or personal compliance.',
          'This is not your fault. The person making these threats is breaking the law in most places. Paying or complying almost never makes the threats stop.',
        ],
      },
      {
        id: 'immediate',
        title: 'Immediate safety',
        content: [
          'If you feel physically unsafe at any point, contact emergency services first.',
          'Tell a trusted adult — a parent, relative, teacher, or counselor — what is happening. You do not have to face this alone.',
        ],
      },
      {
        id: 'threats',
        title: 'Manage threats',
        content: [
          'Do not pay. Do not send more images or information. Complying rarely stops the threats and usually makes them worse.',
          'Do not delete the messages yet — they are evidence. Block the account only after you have screenshots.',
          'Do not engage or negotiate with the person. Silence is safer than arguing.',
        ],
      },
      {
        id: 'evidence',
        title: 'Preserve evidence safely',
        content: [
          'Take screenshots of all messages, the sender\'s profile, and any threats. Note the platform, username, date, and approximate time of each message.',
          'Write down what happened in a simple factual timeline: when it started, what was said, what was demanded.',
          'Save evidence somewhere safe — a trusted adult\'s device or a private folder — before blocking.',
        ],
      },
      {
        id: 'accounts',
        title: 'Protect accounts',
        content: [
          'Review who can see your profile and content on each platform where the person contacted you.',
          'Enable two-factor authentication on your social media and email accounts.',
          'Change passwords for any accounts the person may know about.',
          'Check which apps have access to your accounts and remove any you do not recognize.',
        ],
      },
      {
        id: 'assistance',
        title: 'Find assistance',
        content: [
          'Report the account to the platform using its built-in reporting tools.',
          'Contact law enforcement — online blackmail and sextortion are criminal offences.',
          'Child protection services are available if the person being threatened is a minor.',
          'Visit the Connect page to find verified support organisations in your area.',
        ],
      },
    ],
  },

  harassment: {
    label: 'Online harassment',
    stages: [
      {
        id: 'understand',
        title: 'Understand the situation',
        content: [
          'Online harassment is repeated unwanted, hostile, or abusive contact through digital channels.',
          'You have the right to use online spaces without being harassed. The harasser is responsible for their behaviour — not you.',
        ],
      },
      {
        id: 'immediate',
        title: 'Immediate safety',
        content: [
          'If messages include credible threats of physical harm, contact emergency services.',
          'Let someone you trust know what is happening.',
        ],
      },
      {
        id: 'threats',
        title: 'Manage the situation',
        content: [
          'Block or mute the person if you feel it is safe to do so. Blocking can stop the contact but sometimes escalates the behaviour on other channels.',
          'Do not engage or respond — this rarely stops harassment and can make it worse.',
        ],
      },
      {
        id: 'evidence',
        title: 'Preserve evidence safely',
        content: [
          'Screenshot all harassing messages, posts, and the sender\'s profile before blocking.',
          'Note the platform, username, dates, and times. Keep a brief factual log.',
        ],
      },
      {
        id: 'accounts',
        title: 'Protect accounts',
        content: [
          'Make your profiles private or limit who can contact you on each platform.',
          'Review tagged posts and mentions and remove anything you do not want visible.',
          'Enable login notifications so you know if someone tries to access your accounts.',
        ],
      },
      {
        id: 'assistance',
        title: 'Find assistance',
        content: [
          'Report the harassing account to the platform.',
          'If the harassment includes threats, impersonation, or defamation, contact law enforcement.',
          'Support organisations can help you understand your options and prepare a report.',
        ],
      },
    ],
  },

  cyberbullying: {
    label: 'Cyberbullying',
    stages: [
      {
        id: 'understand',
        title: 'Understand the situation',
        content: [
          'Cyberbullying is repeated hostile, humiliating, or excluding behaviour carried out online — by individuals or groups.',
          'If you are experiencing this, you are not alone and it is not your fault.',
        ],
      },
      {
        id: 'immediate',
        title: 'Immediate safety',
        content: [
          'If the bullying includes threats of physical harm, tell a trusted adult and contact emergency services if necessary.',
          'You are allowed to step away from devices when the contact is overwhelming.',
        ],
      },
      {
        id: 'threats',
        title: 'Manage the situation',
        content: [
          'Block the people involved where possible.',
          'If the bullying is happening within a group or school community, consider talking to a trusted adult at school or home.',
        ],
      },
      {
        id: 'evidence',
        title: 'Preserve evidence safely',
        content: [
          'Screenshot messages, posts, group chats, and profiles. Note the platform, usernames, and dates.',
          'Keep copies somewhere the bullies cannot access.',
        ],
      },
      {
        id: 'accounts',
        title: 'Protect accounts',
        content: [
          'Set profiles to private. Review friend and follower lists and remove people you do not know or trust.',
          'Consider whether you need to change your username or create a new account.',
        ],
      },
      {
        id: 'assistance',
        title: 'Find assistance',
        content: [
          'Report the behaviour to the platform.',
          'If it involves your school, report it to a teacher, counselor, or school administrator.',
          'If it involves threats or criminal content, contact law enforcement.',
        ],
      },
    ],
  },

  threats: {
    label: 'Threats and intimidation',
    stages: [
      {
        id: 'understand',
        title: 'Understand the situation',
        content: [
          'Receiving threats online — whether explicit ("I will hurt you") or implied — is serious and can be a criminal offence.',
          'You are right to take this seriously. Trust your instincts about whether you feel unsafe.',
        ],
      },
      {
        id: 'immediate',
        title: 'Immediate safety',
        content: [
          'If the threat is specific and credible (the person knows where you live or work), contact emergency services now.',
          'Tell a trusted adult immediately. Do not stay alone if you feel physically at risk.',
        ],
      },
      {
        id: 'threats',
        title: 'Manage the situation',
        content: [
          'Do not engage with the person. Do not threaten back.',
          'Block only after you have screenshots — blocking evidence before saving it means losing it.',
        ],
      },
      {
        id: 'evidence',
        title: 'Preserve evidence safely',
        content: [
          'Screenshot all threats and the sender\'s profile. Note the platform, username, date, and content of each threat.',
          'Write down anything you know about the person making the threats that might help law enforcement.',
        ],
      },
      {
        id: 'accounts',
        title: 'Protect accounts',
        content: [
          'Make your location invisible on all platforms (disable location sharing, check tagged posts).',
          'Change passwords. Enable two-factor authentication.',
          'Review who can see your personal information — address, phone number, school, workplace.',
        ],
      },
      {
        id: 'assistance',
        title: 'Find assistance',
        content: [
          'Report to law enforcement — credible threats are a criminal matter.',
          'Report the account to the platform.',
          'Contact a support organisation for help preparing a formal complaint.',
        ],
      },
    ],
  },

  'private-info': {
    label: 'Unauthorized sharing of private information',
    stages: [
      {
        id: 'understand',
        title: 'Understand the situation',
        content: [
          'Having private images, messages, or personal information shared without your consent is a serious harm. In many places it is a criminal offence.',
          'This happened to you — it was not caused by you.',
        ],
      },
      {
        id: 'immediate',
        title: 'Immediate safety',
        content: [
          'If you feel physically unsafe because of what has been shared, contact emergency services.',
          'Tell a trusted adult what has happened.',
        ],
      },
      {
        id: 'threats',
        title: 'Manage the situation',
        content: [
          'Do not share the content further yourself — this can increase its spread and may create legal complications.',
          'If the content involves sexual images of a minor, do not download, forward, or redistribute it. Report it to child protection services immediately.',
        ],
      },
      {
        id: 'evidence',
        title: 'Preserve evidence safely',
        content: [
          'Screenshot the posts or messages where the content was shared — including who shared it and when.',
          'Note the platform, link, username of the person who shared it, and approximate time.',
        ],
      },
      {
        id: 'accounts',
        title: 'Protect accounts',
        content: [
          'Report the content to the platform for removal using their reporting tools.',
          'Many platforms have specific processes for non-consensual intimate image removal.',
          'Check your privacy settings to prevent further unwanted sharing.',
        ],
      },
      {
        id: 'assistance',
        title: 'Find assistance',
        content: [
          'Contact the platform to request urgent content removal.',
          'Contact law enforcement — non-consensual sharing of private images is criminal in many jurisdictions.',
          'Support organisations can help with takedown requests and reporting.',
        ],
      },
    ],
  },

  impersonation: {
    label: 'Impersonation',
    stages: [
      {
        id: 'understand',
        title: 'Understand the situation',
        content: [
          'Impersonation means someone is pretending to be you — or someone else — online, usually through fake accounts.',
          'This can be used to damage your reputation, extract information from people who trust you, or harass others in your name.',
        ],
      },
      {
        id: 'immediate',
        title: 'Immediate safety',
        content: [
          'If the fake account is being used to threaten people or solicit harmful content, contact emergency services.',
          'Alert the people most likely to be deceived by the account.',
        ],
      },
      {
        id: 'threats',
        title: 'Manage the situation',
        content: [
          'Do not interact with the fake account yourself.',
          'Let people you know be aware of the impersonation so they do not give the fake account personal information.',
        ],
      },
      {
        id: 'evidence',
        title: 'Preserve evidence safely',
        content: [
          'Screenshot the fake account profile, any messages sent from it, and any harm it has caused.',
          'Note the username, platform, and when you first discovered the account.',
        ],
      },
      {
        id: 'accounts',
        title: 'Protect accounts',
        content: [
          'Verify your real accounts with the platform where possible (a verified badge makes it harder to impersonate you).',
          'Review what personal information is publicly visible and reduce it.',
        ],
      },
      {
        id: 'assistance',
        title: 'Find assistance',
        content: [
          'Report the fake account to the platform immediately — most have dedicated impersonation reporting.',
          'If the impersonation is used for fraud, extortion, or harassment, contact law enforcement.',
        ],
      },
    ],
  },

  stalking: {
    label: 'Online stalking or unwanted contact',
    stages: [
      {
        id: 'understand',
        title: 'Understand the situation',
        content: [
          'Online stalking is persistent, unwanted monitoring or contact that makes you feel unsafe.',
          'It is not minor or trivial. If someone\'s behaviour is making you feel frightened or watched, your feelings are valid and the behaviour is not acceptable.',
        ],
      },
      {
        id: 'immediate',
        title: 'Immediate safety',
        content: [
          'If the stalker knows your physical location and you feel in immediate danger, contact emergency services.',
          'Tell a trusted person — do not keep this to yourself.',
        ],
      },
      {
        id: 'threats',
        title: 'Manage the situation',
        content: [
          'Do not respond to contact from the person — any response can encourage more.',
          'Block across all platforms where they have contacted you.',
          'Consider whether you need to change your username, email, or phone number.',
        ],
      },
      {
        id: 'evidence',
        title: 'Preserve evidence safely',
        content: [
          'Keep a log of every incident: platform, username, date, time, what was said or done.',
          'Screenshot everything before blocking.',
        ],
      },
      {
        id: 'accounts',
        title: 'Protect accounts',
        content: [
          'Remove your location from all public posts and turn off location-sharing on your devices.',
          'Review all platforms where your location, school, workplace, or home neighbourhood might be visible.',
          'Enable login alerts so you know if someone tries to access your accounts.',
        ],
      },
      {
        id: 'assistance',
        title: 'Find assistance',
        content: [
          'Report to law enforcement — persistent stalking is a criminal offence.',
          'Report to each platform where the behaviour has occurred.',
          'Support organisations specializing in gender-based violence can help you plan for safety.',
        ],
      },
    ],
  },

  other: {
    label: 'Other safety concerns',
    stages: [
      {
        id: 'understand',
        title: 'Understand the situation',
        content: [
          'If you have a safety concern that does not fit the categories above, it is still real and still matters.',
          'Take a moment to describe what is happening — even if you are not sure what category it falls into.',
        ],
      },
      {
        id: 'immediate',
        title: 'Immediate safety',
        content: [
          'If you feel physically unsafe for any reason, contact emergency services first.',
          'Tell a trusted person what is happening.',
        ],
      },
      {
        id: 'threats',
        title: 'Manage the situation',
        content: [
          'If you are being contacted in a way that makes you uncomfortable, you have the right to block and not respond.',
          'Trust your instincts.',
        ],
      },
      {
        id: 'evidence',
        title: 'Preserve evidence safely',
        content: [
          'Screenshot anything that feels threatening, manipulative, or uncomfortable.',
          'Write down what happened, when, and who was involved.',
        ],
      },
      {
        id: 'accounts',
        title: 'Protect accounts',
        content: [
          'Review your privacy settings across all platforms.',
          'Enable two-factor authentication and use strong, unique passwords.',
        ],
      },
      {
        id: 'assistance',
        title: 'Find assistance',
        content: [
          'Visit the Connect page to find support organisations and reporting pathways.',
          'You can also talk to a trusted adult, counselor, or teacher about what is happening.',
        ],
      },
    ],
  },
}

module.exports = GUIDANCE
