// Official content & verified metadata for KEEN Enterprises × Brightcall.ai
// Strictly adheres to Brightcall.ai brand guidelines and KEEN Enterprises official details.

export const KEEN_CONTACT_URL = 'https://keenenter.com/contact';

export const ASSET_PATHS = {
  keenLogo: `${import.meta.env.BASE_URL}assets/keen-logo.png`,
  brightcallProvidedDark: `${import.meta.env.BASE_URL}assets/brightcall-logo-provided.png`,
  brightcallBlueSvg: `${import.meta.env.BASE_URL}assets/brightcall-logo-blue.svg`,
  brightcallWhiteSvg: `${import.meta.env.BASE_URL}assets/brightcall-logo-white.svg`,
  brightcallSymbolBlue: `${import.meta.env.BASE_URL}assets/brightcall-symbol-blue.svg`,
  brightcallSymbolWhite: `${import.meta.env.BASE_URL}assets/brightcall-symbol-white.svg`,
};

export const NAV_LINKS = [
  { label: 'KEEN Listing', href: 'https://keenenter.com/products/keen-property-listing', external: true },
  { label: 'KEEN WhatsApp', href: 'https://keenenter.com/keen-waba', external: true },
  { label: 'Bitrix24', href: 'https://keenenter.com/bitrix24', external: true },
  { label: 'Brightcall.ai', href: '#top', active: true },
  { label: 'Services', href: 'https://keenenter.com/services', external: true },
  { label: 'Contact', href: KEEN_CONTACT_URL, external: true },
];

export const BRIGHTCALL_PRODUCTS = [
  {
    id: 'ai-voice-agents',
    kicker: 'Conversational Voice AI',
    name: 'AI Voice Agents',
    summary:
      'Automate inbound and outbound voice conversations with intelligent AI agents that engage callers naturally and route high-intent opportunities.',
    capabilities: [
      'Answer incoming calls',
      'Qualify leads through structured questions',
      'Handle routine customer inquiries',
      'Support appointment booking workflows',
    ],
    detailOverview:
      'Brightcall.ai Voice Agents allow businesses to manage recurring customer conversations without adding manual call backlog. KEEN Enterprises configures call scripts, qualification criteria, and handoff rules aligned with your CRM stages.',
    detailHighlights: [
      'Consistent qualification criteria captured for every inquiry',
      'Smooth call handoff or follow-up trigger for human representatives',
      'Structured call summaries prepared for connected CRM workflows',
      'Configurable scheduling logic for sales demos and consultations',
    ],
  },
  {
    id: 'speed-to-lead',
    kicker: 'Automated Lead Response',
    name: 'Speed To Lead',
    summary:
      'Trigger outbound calls as soon as a prospect submits an inquiry so your business connects while customer interest is active.',
    capabilities: [
      'Automatically call new leads',
      'Reduce response delays after form submissions',
      'Connect leads with available sales representatives',
      'Support faster, structured lead follow-up',
    ],
    detailOverview:
      'Speed To Lead bridges the gap between marketing capture and live sales conversation. When a form or campaign generates a new inquiry, Brightcall.ai initiates the configured calling workflow automatically.',
    detailHighlights: [
      'Triggered from website forms, lead ads, integrations, or API requests',
      'Configurable routing to available agents or AI Voice Agents',
      'Reduces manual dial delays across high-velocity sales pipelines',
      'Supports scheduled callback timing when inquiries arrive after hours',
    ],
  },
  {
    id: 'smart-dialer',
    kicker: 'Outbound Productivity',
    name: 'Smart Dialer',
    summary:
      'Streamline outbound calling campaigns with organized call queues, automated dialing sequences, and clear activity visibility.',
    capabilities: [
      'Automate outbound calling workflows',
      'Organize and prioritize calling queues',
      'Improve sales team calling productivity',
      'Track call activity and outcomes',
    ],
    detailOverview:
      'Brightcall.ai Smart Dialer eliminates repetitive manual dialing and gives sales teams a structured queue for outbound outreach, follow-up campaigns, and outcome tracking.',
    detailHighlights: [
      'Queue-based outbound workflows for structured follow-up lists',
      'Centralized call outcomes, notes, and recording visibility',
      'Consistent call disposition tagging for sales reporting',
      'Aligned with CRM pipelines through integration workflows',
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    id: 'lead-generation',
    title: 'Lead Generation',
    description:
      'A customer submits an inquiry through a website form, landing page, or digital marketing channel.',
  },
  {
    step: '02',
    id: 'automated-trigger',
    title: 'Automated Trigger',
    description:
      'The lead information is passed to Brightcall.ai through a configured integration or REST API request.',
  },
  {
    step: '03',
    id: 'intelligent-calling',
    title: 'Intelligent Calling',
    description:
      'Brightcall.ai initiates the configured calling workflow—engaging via AI Voice Agents, Speed To Lead, or Smart Dialer.',
  },
  {
    step: '04',
    id: 'crm-followup',
    title: 'CRM & Follow-up',
    description:
      'Customer interactions and relevant call outcomes are managed within your connected CRM and business workflow.',
  },
];

export const INDUSTRY_USE_CASES = [
  {
    id: 'real-estate',
    label: 'Real Estate',
    headline: 'Engage Property Inquiries and Arrange Viewings Faster',
    summary:
      'Real estate brokerages and developers receive time-sensitive inquiries across portals and landing pages. Brightcall.ai helps teams respond promptly, confirm buyer criteria, and coordinate viewing appointments.',
    bullets: [
      'Contact new property inquiries automatically after submission',
      'Qualify buyer or tenant preferences such as budget, location, and timeline',
      'Coordinate property viewings and route qualified leads to property advisors',
    ],
    mockup: {
      title: 'Property Inquiry Workflow',
      channel: 'Speed To Lead + AI Voice',
      steps: [
        { code: '01', label: 'New Listing Inquiry Captured', detail: 'Buyer submits interest for Downtown Dubai 2BR residence.' },
        { code: '02', label: 'Automated Qualification Call', detail: 'AI Voice Agent confirms purchase budget, financing readiness, and preferred viewing window.' },
        { code: '03', label: 'Advisor Handoff & Viewing Slot', detail: 'Qualified buyer details and requested viewing time routed into the CRM pipeline.' },
      ],
    },
  },
  {
    id: 'sales-teams',
    label: 'Sales Teams',
    headline: 'Accelerate Lead Follow-Up Across B2B and B2C Pipelines',
    summary:
      'Sales organizations lose momentum when new leads sit untouched in spreadsheets or inboxes. Automated calling workflows keep outreach structured and responsive.',
    bullets: [
      'Respond promptly to inbound demo and quote requests',
      'Automate structured outbound follow-up queues with Smart Dialer',
      'Keep call activity, outcomes, and next steps aligned with your CRM',
    ],
    mockup: {
      title: 'Outbound & Inbound Sales Desk',
      channel: 'Smart Dialer + Speed To Lead',
      steps: [
        { code: '01', label: 'Lead Routed from Campaign', detail: 'Inbound consultation form triggers Brightcall.ai calling workflow via API.' },
        { code: '02', label: 'Live Representative Connection', detail: 'Available account executive is connected with lead context ready on screen.' },
        { code: '03', label: 'Outcome Logged for Follow-Up', detail: 'Call disposition updates deal stage and schedules follow-up task.' },
      ],
    },
  },
  {
    id: 'customer-support',
    label: 'Customer Support',
    headline: 'Handle Incoming Inquiries and Route Callers Efficiently',
    summary:
      'Support desks manage recurring status requests alongside urgent escalations. AI Voice Agents help answer common questions and direct complex inquiries to the right specialists.',
    bullets: [
      'Answer incoming customer calls without long hold queues',
      'Address frequently asked service and account inquiries consistently',
      'Route specialized issues to the appropriate support department',
    ],
    mockup: {
      title: 'Inbound Support Triage',
      channel: 'AI Voice Agent Routing',
      steps: [
        { code: '01', label: 'Incoming Customer Call Answered', detail: 'AI Voice Agent greets caller and identifies inquiry category.' },
        { code: '02', label: 'Automated Inquiry Resolution', detail: 'Provides standard service details or captures ticket reference number.' },
        { code: '03', label: 'Smart Department Escalation', detail: 'Transfers technical or account-specific requests with summary notes.' },
      ],
    },
  },
  {
    id: 'financial-services',
    label: 'Financial Services',
    headline: 'Organize Customer Callbacks and Consultation Requests',
    summary:
      'Financial advisors, insurance brokers, and banking service teams rely on timely, well-documented client communication. Structured calling workflows keep callback schedules organized.',
    bullets: [
      'Coordinate requested client callbacks in an organized calling queue',
      'Capture initial inquiry details prior to advisor conversations',
      'Maintain structured call tracking within connected CRM workflows',
    ],
    mockup: {
      title: 'Client Callback Coordination',
      channel: 'Structured Callback Queue',
      steps: [
        { code: '01', label: 'Callback Request Logged', detail: 'Client requests corporate advisory callback through website portal.' },
        { code: '02', label: 'Scheduled Outbound Call', detail: 'Brightcall.ai initiates callback during the client’s selected business window.' },
        { code: '03', label: 'Advisor Record Synchronized', detail: 'Call outcome and consultation follow-up action recorded in CRM.' },
      ],
    },
  },
  {
    id: 'education',
    label: 'Education',
    headline: 'Follow Up With Prospective Students and Course Inquiries',
    summary:
      'Universities, training academies, and certification institutes field high inquiry volumes during enrollment cycles. Automated voice workflows help admissions teams stay responsive.',
    bullets: [
      'Follow up promptly with prospective students after program inquiries',
      'Answer common questions about course formats, intakes, and admissions steps',
      'Schedule advisor consultations for qualified applicants',
    ],
    mockup: {
      title: 'Admissions Inquiry Follow-Up',
      channel: 'AI Voice + Smart Dialer',
      steps: [
        { code: '01', label: 'Course Inquiry Received', detail: 'Prospective student requests details for Executive Management program.' },
        { code: '02', label: 'Admissions Pre-Qualification', detail: 'AI Voice Agent confirms program interest, intake preference, and contact timing.' },
        { code: '03', label: 'Counselor Session Scheduled', detail: 'Admissions counselor receives qualified lead profile for enrollment call.' },
      ],
    },
  },
];

export const KEEN_SERVICES = [
  {
    id: 'crm-consulting',
    title: 'CRM Integration Consulting',
    description:
      'Architecture planning to align Brightcall.ai voice workflows with your existing CRM pipelines, fields, lead ownership rules, and reporting structure.',
  },
  {
    id: 'api-integration',
    title: 'API-Based Integration',
    description:
      'Custom server-side and webhook integrations utilizing Brightcall.ai REST API endpoints to trigger automated calls from your forms, portals, or CRM.',
  },
  {
    id: 'workflow-automation',
    title: 'Business Workflow Automation',
    description:
      'End-to-end automation design connecting lead capture, automated voice outreach, task assignments, notifications, and follow-up stages.',
  },
  {
    id: 'lead-optimization',
    title: 'Lead Management Optimization',
    description:
      'Structured lead routing, qualification criteria, deduplication governance, and stage progression so sales teams focus on high-priority prospects.',
  },
  {
    id: 'calling-config',
    title: 'Calling Workflow Configuration',
    description:
      'Hands-on configuration of AI Voice Agent flows, Speed To Lead triggers, Smart Dialer queues, call schedules, and disposition rules.',
  },
  {
    id: 'technical-support',
    title: 'Technical Implementation & Support',
    description:
      'Dedicated onboarding, testing, team enablement, and ongoing technical consultation backed by KEEN Enterprises engineers.',
  },
];

export const BRIGHTCALL_VERIFIED_ECOSYSTEM = {
  crmsAndTools: ['HubSpot', 'Salesforce', 'Pipedrive', 'Zoho', 'Zapier', 'Make', 'n8n'],
  keenSpecialties: ['Bitrix24 CRM (Custom & API Workflows)', 'Custom Web Portals & Forms', 'REST API & Webhook Bridges'],
};

export const WHY_KEEN_PILLARS = [
  {
    id: 'crm-expertise',
    title: 'CRM & Business Automation Expertise',
    description:
      'As an official Bitrix24 Gold Partner and business automation consultancy, KEEN Enterprises understands how voice communication must connect cleanly with CRM pipelines and daily team workflows.',
  },
  {
    id: 'custom-integration',
    title: 'Custom Integration Capabilities',
    description:
      'Whether connecting supported platforms or engineering tailored API-based integrations between Brightcall.ai and Bitrix24 or internal systems, our technical team builds reliable, maintainable bridges.',
  },
  {
    id: 'business-focused',
    title: 'Business-Focused Implementation',
    description:
      'We configure calling workflows around your real sales process, lead qualification standards, and customer service goals—not generic templates.',
  },
  {
    id: 'technical-support',
    title: 'Technical Consultation & Support',
    description:
      'From initial discovery and workflow design to testing and post-launch guidance, KEEN provides structured consultation and responsive technical support.',
    wide: true,
  },
  {
    id: 'regional-presence',
    title: 'Experience Serving the UAE & Middle East',
    description:
      'Headquartered in Downtown Dubai with an additional office in Istanbul, KEEN Enterprises supports organizations across the UAE, GCC, and wider Middle East in both English and Arabic business environments.',
    wide: true,
  },
];

export const FOOTER_DATA = {
  quickLinks: [
    { label: 'Home', href: 'https://keenenter.com/' },
    { label: 'Services', href: 'https://keenenter.com/services' },
    { label: 'About Us', href: 'https://keenenter.com/about' },
    { label: 'Contact', href: KEEN_CONTACT_URL },
    { label: 'Learn with Us', href: 'https://keenenter.com/learn' },
  ],
  serviceLinks: [
    { label: 'Brightcall.ai Voice AI', href: '#top' },
    { label: 'KEEN Listing Portal', href: 'https://keenenter.com/keen-listing' },
    { label: 'KEEN WABA (WhatsApp)', href: 'https://keenenter.com/keen-waba' },
    { label: 'Bitrix24 Solutions', href: 'https://keenenter.com/bitrix24' },
    { label: 'Huawei Cloud Solutions', href: 'https://keenenter.com/huawei-cloud-solutions' },
    { label: 'Hikvision Attendance', href: 'https://keenenter.com/hikvision' },
  ],
  socials: [
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100057583144724' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/keen-enterprises-llc/?originalSubdomain=ae' },
    { name: 'Instagram', href: 'https://www.instagram.com/istaykeen/' },
  ],
  offices: [
    {
      label: 'Dubai Office',
      address:
        'Office No. 2203/2204, Boulevard Plaza Tower 2, Floor 22, Sheikh Mohammed bin Rashid Boulevard, Dubai, UAE',
    },
    {
      label: 'Istanbul Office',
      address: 'Esentepe Mah., Levent, Büyükdere Cd. No:175, 34394 Şişli/İstanbul, Turkey',
    },
  ],
  phones: [
    { tag: 'Landline', display: '+971 4 546 0363', href: 'tel:+97145460363' },
    { tag: 'Mobile', display: '+971 50 1310408', href: 'tel:+971501310408' },
  ],
  emails: ['Hala@keenenter.com', 'nady@keenenter.com'],
};
