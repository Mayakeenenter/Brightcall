// Official content & verified metadata for KEEN Enterprises × Brightcall
// Strictly aligned with Brightcall Brand System 2027 (Version 2.0):
// - Brand name in copy: "Brightcall" (logo lockup uses official brc_Logo "Brightcall.ai")
// - First mention trademark: "Speed to Lead™" (subsequent mentions: "Speed to Lead")
// - Tone: Clear over clever, human over mechanical, evidenced & scoped

export const KEEN_CONTACT_URL = 'https://keenenter.com/contact';

export const ASSET_PATHS = {
  keenLogo: `${import.meta.env.BASE_URL}assets/keen-logo.png`,
  // Official approved Brightcall brc_Logo SVG lockups (Spreads 11–15)
  brightcallBlueSvg: `${import.meta.env.BASE_URL}assets/brightcall-logo-blue.svg`,
  brightcallWhiteSvg: `${import.meta.env.BASE_URL}assets/brightcall-logo-white.svg`,
  brightcallSymbolBlue: `${import.meta.env.BASE_URL}assets/brightcall-symbol-blue.svg`,
  brightcallSymbolWhite: `${import.meta.env.BASE_URL}assets/brightcall-symbol-white.svg`,
};

export const BRIGHTCALL_PRODUCTS = [
  {
    id: 'ai-voice-agents',
    kicker: 'AI Agent',
    name: 'AI Voice Agents',
    summary:
      'Answer incoming calls, qualify new inquiries, and hand off context to your team so no caller has to repeat themselves.',
    capabilities: [
      'Answer incoming calls promptly',
      'Qualify leads with clear, structured questions',
      'Handle routine customer inquiries',
      'Support appointment booking workflows',
    ],
    detailOverview:
      'Brightcall AI Voice Agents handle the first minute of a customer conversation naturally—capturing intent, language, and key details before passing full context to your human team.',
    detailHighlights: [
      'Captures consistent qualification context on every call',
      'Hands off intent and next action cleanly to a sales advisor',
      'Prepares structured call summaries for connected CRM timelines',
      'Supports appointment and consultation booking workflows',
    ],
  },
  {
    id: 'speed-to-lead',
    kicker: 'Automated lead response',
    name: 'Speed to Lead™',
    summary:
      'Call new leads while interest is still warm. Connect web inquiries with available advisors or AI Agents right after submission.',
    capabilities: [
      'Automatically call new leads',
      'Reduce response delays after form submissions',
      'Connect leads with available sales representatives',
      'Support faster, structured lead follow-up',
    ],
    detailOverview:
      'Speed to Lead connects intent, conversation, and next action in one sequence. When a prospect submits a form or campaign inquiry, Brightcall initiates the configured calling workflow automatically.',
    detailHighlights: [
      'Triggered from website forms, integrations, or REST API requests',
      'Routes inquiries to available sales advisors or AI Voice Agents',
      'Keeps lead context visible before the conversation starts',
      'Supports scheduled callbacks when inquiries arrive outside working hours',
    ],
  },
  {
    id: 'smart-dialer',
    kicker: 'Dialer',
    name: 'Smart Dialer',
    summary:
      'Organize outbound calling queues, cut repetitive manual dialing, and track every call outcome clearly in one workflow.',
    capabilities: [
      'Automate outbound calling workflows',
      'Organize and prioritize calling queues',
      'Improve sales team calling productivity',
      'Track call activity and outcomes',
    ],
    detailOverview:
      'Brightcall Smart Dialer gives sales teams a structured queue for outbound outreach and follow-up lists, keeping call dispositions, notes, and next steps aligned with your CRM.',
    detailHighlights: [
      'Prioritized calling queues for outbound and callback lists',
      'Clear call disposition tagging and activity visibility',
      'Consistent follow-up sequences without spreadsheet handoffs',
      'Aligned with CRM pipelines through configured integrations',
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    id: 'lead-generation',
    title: 'New inquiry',
    state: 'Captured',
    description:
      'A customer submits an inquiry through a website form, landing page, or marketing channel.',
  },
  {
    step: '02',
    id: 'automated-trigger',
    title: 'Automated trigger',
    state: 'Routed',
    description:
      'Lead details pass to Brightcall through a configured CRM integration or REST API request.',
  },
  {
    step: '03',
    id: 'intelligent-calling',
    title: 'Connected conversation',
    state: 'Live',
    highlight: true,
    description:
      'Brightcall initiates the configured workflow—engaging via AI Agent, Speed to Lead, or Smart Dialer.',
  },
  {
    step: '04',
    id: 'crm-followup',
    title: 'CRM & next action',
    state: 'Synced',
    description:
      'Call outcomes, notes, and follow-up actions stay organized inside your connected business workflow.',
  },
];

export const INDUSTRY_USE_CASES = [
  {
    id: 'real-estate',
    label: 'Real Estate',
    headline: 'Contact property inquiries and arrange viewings while interest is warm',
    summary:
      'Property inquiries move fast across portals and websites. Brightcall helps real estate teams call back promptly, qualify buyer needs, and confirm viewing slots.',
    bullets: [
      'Call new property inquiries automatically after submission',
      'Qualify buyer or tenant preferences such as budget, location, and timeline',
      'Coordinate property viewings and pass full context to property advisors',
    ],
    mockup: {
      title: 'Property inquiry flow',
      channel: 'Speed to Lead + AI Agent',
      steps: [
        { code: '01', label: 'New inquiry captured', detail: 'Buyer asks for a callback on a 2BR residence listing.' },
        { code: '02', label: 'AI qualifies buyer context', detail: 'Confirms purchase budget, timeline, and preferred viewing window.' },
        { code: '03', label: 'Advisor briefed & viewing set', detail: 'Qualified details and viewing request appear in the CRM pipeline.' },
      ],
    },
  },
  {
    id: 'sales-teams',
    label: 'Sales Teams',
    headline: 'Respond to new leads and keep outbound follow-up moving',
    summary:
      'Sales teams lose momentum when new inquiries sit in spreadsheets or inboxes. Automated calling workflows keep first response and follow-up structured.',
    bullets: [
      'Call inbound demo and quote requests before prospects move on',
      'Run organized outbound follow-up queues with Smart Dialer',
      'Log call activity, outcomes, and next steps inside your CRM',
    ],
    mockup: {
      title: 'Sales follow-up flow',
      channel: 'Smart Dialer + Speed to Lead',
      steps: [
        { code: '01', label: 'Inbound lead routed', detail: 'Website consultation form triggers Brightcall through API or integration.' },
        { code: '02', label: 'Advisor connects with context', detail: 'Available sales representative receives lead details before speaking.' },
        { code: '03', label: 'Outcome & next step logged', detail: 'Call outcome updates the CRM contact and schedules follow-up.' },
      ],
    },
  },
  {
    id: 'customer-support',
    label: 'Customer Support',
    headline: 'Answer incoming calls and route inquiries to the right person',
    summary:
      'Support desks balance everyday questions alongside complex cases. Brightcall AI Agents answer incoming calls promptly and transfer detailed context when escalation is needed.',
    bullets: [
      'Answer incoming customer calls without long hold queues',
      'Handle recurring service and account questions clearly',
      'Route specialized inquiries to the matching support specialist',
    ],
    mockup: {
      title: 'Inbound support triage',
      channel: 'AI Agent routing',
      steps: [
        { code: '01', label: 'Incoming call answered', detail: 'AI Agent greets the caller and identifies the request type.' },
        { code: '02', label: 'Standard question resolved', detail: 'Shares verified service details or captures a reference number.' },
        { code: '03', label: 'Context passed to specialist', detail: 'Escalated requests arrive with a concise summary—no repeating.' },
      ],
    },
  },
  {
    id: 'financial-services',
    label: 'Financial Services',
    headline: 'Organize customer callbacks and advisory inquiries clearly',
    summary:
      'Advisory, insurance, and financial service teams depend on timely, well-documented client calls. Structured calling queues keep callbacks predictable.',
    bullets: [
      'Manage requested client callbacks inside an organized queue',
      'Capture initial inquiry context ahead of advisor conversations',
      'Keep call outcomes documented within connected CRM workflows',
    ],
    mockup: {
      title: 'Callback coordination',
      channel: 'Structured callback queue',
      steps: [
        { code: '01', label: 'Callback request received', detail: 'Client requests an advisory call through the website portal.' },
        { code: '02', label: 'Scheduled outbound call', detail: 'Brightcall initiates the call during the chosen business window.' },
        { code: '03', label: 'CRM record updated', detail: 'Call outcome and next consultation step recorded for the advisor.' },
      ],
    },
  },
  {
    id: 'education',
    label: 'Education',
    headline: 'Follow up with prospective students and course inquiries',
    summary:
      'Universities and training institutes handle high inquiry volumes during enrollment cycles. Automated voice workflows help admissions teams connect while interest is active.',
    bullets: [
      'Follow up promptly with prospective students after course inquiries',
      'Answer common questions on formats, intakes, and admissions steps',
      'Schedule advisor consultations for qualified applicants',
    ],
    mockup: {
      title: 'Admissions inquiry flow',
      channel: 'AI Agent + Smart Dialer',
      steps: [
        { code: '01', label: 'Course inquiry submitted', detail: 'Prospective student requests details for an executive program.' },
        { code: '02', label: 'Program interest confirmed', detail: 'AI Agent confirms preferred intake, format, and callback time.' },
        { code: '03', label: 'Counselor session booked', detail: 'Admissions counselor receives the briefed inquiry for enrollment follow-up.' },
      ],
    },
  },
];

export const KEEN_SERVICES = [
  {
    id: 'crm-consulting',
    title: 'CRM integration consulting',
    description:
      'Architecture planning to align Brightcall voice workflows with your CRM pipelines, fields, lead ownership, and reporting structure.',
  },
  {
    id: 'api-integration',
    title: 'API-based integration',
    description:
      'Server-side and webhook integrations using Brightcall REST API endpoints to trigger automated calls directly from your forms, portals, or CRM.',
  },
  {
    id: 'workflow-automation',
    title: 'Business workflow automation',
    description:
      'End-to-end automation connecting lead capture, automated voice outreach, advisor handoffs, notifications, and follow-up stages.',
  },
  {
    id: 'lead-optimization',
    title: 'Lead management optimization',
    description:
      'Structured lead routing, qualification criteria, and stage progression so sales teams focus on verified, high-intent prospects.',
  },
  {
    id: 'calling-config',
    title: 'Calling workflow configuration',
    description:
      'Hands-on setup of AI Agent scripts, Speed to Lead triggers, Smart Dialer queues, schedules, and call disposition rules.',
  },
  {
    id: 'technical-support',
    title: 'Technical implementation & support',
    description:
      'Guided onboarding, live connection testing, team enablement, and ongoing technical support from KEEN Enterprises engineers.',
  },
];

export const BRIGHTCALL_VERIFIED_ECOSYSTEM = {
  crmsAndTools: ['Bitrix24', 'Pipedrive', 'HubSpot', 'Odoo', 'Zapier', 'Make', 'n8n'],
  keenSpecialties: [
    'Bitrix24 Gold Partner Implementation',
    'Custom Web Portals & Lead Forms',
    'REST API & Webhook Workflows',
  ],
};

export const WHY_KEEN_PILLARS = [
  {
    id: 'crm-expertise',
    title: 'CRM & business automation expertise',
    description:
      'As an official Bitrix24 Gold Partner and automation consultancy, KEEN Enterprises connects voice communication cleanly with real CRM pipelines and daily team workflows.',
  },
  {
    id: 'custom-integration',
    title: 'Custom integration capabilities',
    description:
      'Whether configuring supported connectors or engineering tailored API-based integrations for Bitrix24 and internal portals, our team builds reliable, testable bridges.',
  },
  {
    id: 'business-focused',
    title: 'Business-focused implementation',
    description:
      'Every calling workflow is shaped around your actual sales process, qualification criteria, and customer experience—never generic one-size-fits-all templates.',
  },
  {
    id: 'technical-support',
    title: 'Technical consultation & support',
    description:
      'From initial discovery and workflow design to testing and post-launch guidance, KEEN provides direct technical consultation and ongoing support.',
    wide: true,
  },
  {
    id: 'regional-presence',
    title: 'Experience serving the UAE & Middle East',
    description:
      'Headquartered in Downtown Dubai with an additional office in Istanbul, KEEN Enterprises supports businesses across the UAE, GCC, and wider Middle East in both English and Arabic environments.',
    wide: true,
  },
];
