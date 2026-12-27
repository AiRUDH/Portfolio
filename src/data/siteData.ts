export interface ProjectItem {
  id: string;
  title: string;
  watermark: string;
  watermarkSize: string;
  workWatermarkSize?: string;
  gradient: string;
  summary: string;
  workSummary?: string;
  tags: string[];
  category: 'ai' | 'web' | 'strategy';
  ariaLabel: string;
  featured?: boolean;
}

export interface CaseStudy {
  num: string;
  title: string;
  org: string;
  tags: string[];
  description: string;
  metrics: { val: string; key: string; accent?: boolean }[];
}

export interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface ValueItem {
  icon: string;
  title: string;
  desc: string;
}

export interface SkillBar {
  name: string;
  level: number; // 0..100
}

export const SITE_URL = 'https://hire.airudh.in';
export const OG_IMAGE_URL = `${SITE_URL}/Professional_PIC-Photoroom.jpg`;

export const SITE_META = {
  brand: 'AiRUDH',
  fullName: 'Anirudh Jindal',
  location: 'Baraut, Uttar Pradesh, India',
  shortLocation: 'Baraut, India',
  timezone: 'IST (UTC +5:30)',
  email: 'work.anirudhjindal@gmail.com',
  phoneDisplay: '+91 98974 70837',
  phoneHref: 'tel:+919897470837',
  whatsappUrl:
    'https://wa.me/919897470837?text=Hi%20Anirudh%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
  whatsappWorkUrl:
    'https://wa.me/919897470837?text=Hi%20Anirudh%2C%20I%20saw%20your%20portfolio%20and%20want%20to%20connect.',
  whatsappBareUrl: 'https://wa.me/919897470837',
  linkedinUrl: 'https://linkedin.com/in/anirudh-jindal',
  githubUrl: 'https://github.com/AiRUDH',
  emailInquiryHref:
    'mailto:work.anirudhjindal@gmail.com?subject=Project%20Inquiry%20from%20Portfolio&body=Hi%20Anirudh%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss...',
} as const;

export interface StoryChipItem {
  id: string;
  label: string;
  shortTag: string;
  href: string;
  kind: 'hash' | 'route';
}

export interface QuickReplyItem {
  id: string;
  label: string;
  message: string;
  subject: string;
}

export interface ExecutiveProofItem {
  value: string;
  label: string;
  highlight?: boolean;
}

export const EXECUTIVE_PROOF: ExecutiveProofItem[] = [
  { value: 'HPE', label: 'CodeWar ’24 Winner' },
  { value: 'SIH', label: '2024 National Qualifier' },
  { value: '85%', label: 'ML Accuracy', highlight: true },
  { value: '40%', label: 'Dev Time Saved', highlight: true },
];

export const STORY_CHIPS: StoryChipItem[] = [
  { id: 'hpe', label: 'HPE Winner', shortTag: 'HPE', href: '#work', kind: 'hash' },
  { id: 'altron', label: 'AlTron AI', shortTag: 'AI', href: '/work#case-studies', kind: 'route' },
  { id: 'impact', label: 'Impact', shortTag: '85%', href: '#stats', kind: 'hash' },
  { id: 'process', label: 'Process', shortTag: '04', href: '#process', kind: 'hash' },
];

export const QUICK_REPLIES: QuickReplyItem[] = [
  {
    id: 'ai-strategy',
    label: 'AI Strategy',
    subject: 'AI Strategy & Automation Inquiry',
    message:
      "Hi Anirudh, I'd like to discuss AI strategy and automation opportunities for my business.",
  },
  {
    id: 'project-leadership',
    label: 'Project Leadership',
    subject: 'Project Leadership / Fractional PM Inquiry',
    message:
      "Hi Anirudh, I'm looking for project leadership and delivery support for an upcoming initiative.",
  },
  {
    id: 'hire-airudh',
    label: 'Hire AiRUDH™',
    subject: 'Hiring Inquiry — AiRUDH™',
    message:
      "Hi Anirudh, I reviewed your portfolio and would like to hire AiRUDH™ for a new engagement.",
  },
];

export const HERO_PHRASES = [
  'Merging strategy with technology.',
  'Building AI-driven solutions.',
  'Leading cross-functional teams.',
  'Delivering measurable impact.',
] as const;

export const HERO_BADGES = [
  'HPE CodeWar Winner',
  'SIH 2024 Qualifier',
  'AlTron AI Architect',
  'Available Worldwide',
] as const;

export const HOME_MARQUEE_1 = [
  'Project Management',
  'AI & Automation',
  'Business Strategy',
  'Agile / Scrum',
  'Digital Transformation',
  'Team Leadership',
  'HPE CodeWar 2024',
  'Smart India Hackathon',
] as const;

export const HOME_MARQUEE_2 = [
  '85% ML Accuracy',
  '40% Dev Time Saved',
  '3+ Years Experience',
  '15+ Projects',
  'National Qualifier',
  'HPE Winner',
  'AiRUDH™',
  'Open to Opportunities',
] as const;

export const ABOUT_MARQUEE = [
  'Project Manager',
  'AI Strategist',
  'Business Leader',
  'Baraut, India',
  'HPE Winner',
  'SIH Qualifier',
  'AlTron Architect',
  'AiRUDH™',
] as const;

export const WORK_MARQUEE = [
  'AI / ML',
  'Enterprise',
  'Hackathon',
  'Product',
  'Strategy',
  'Automation',
  'National Level',
  'AiRUDH™',
] as const;

export const CONTACT_MARQUEE = [
  'PM Consulting',
  'AI Projects',
  'Strategy Advisory',
  'Product Build',
  'Team Leadership',
  'Fractional PM',
  'Mentoring',
  '24h Reply',
] as const;

export const ABOUT_SKILL_TAGS = [
  'Agile / Scrum',
  'Python / ML',
  'Jira & Confluence',
  'Docker',
  'SQL / NoSQL',
  'Figma',
  'Google Analytics',
  'REST APIs',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hpe-codewar',
    title: 'HPE CodeWar 2024',
    watermark: 'HPE',
    watermarkSize: 'clamp(2rem,5vw,3.5rem)',
    workWatermarkSize: '3rem',
    gradient: 'linear-gradient(145deg,#0d1020,#0a1a30,#061820)',
    summary: 'Predictive analytics — 85% ML accuracy, 48h sprint',
    tags: ['AI / ML', 'Enterprise'],
    category: 'ai',
    ariaLabel: 'HPE CodeWar 2024 — Predictive Analytics',
    featured: true,
  },
  {
    id: 'altron-ai',
    title: 'AlTron AI System',
    watermark: 'AlTron',
    watermarkSize: 'clamp(2rem,5vw,3rem)',
    workWatermarkSize: '3rem',
    gradient: 'linear-gradient(145deg,#060d06,#0a1a0d,#051a10)',
    summary: 'Offline AI platform — vision, voice, memory-learning pipeline',
    workSummary: 'Offline AI — vision, voice, memory-learning',
    tags: ['Architecture', 'MVP'],
    category: 'ai',
    ariaLabel: 'AlTron AI System — Offline AI Platform',
    featured: true,
  },
  {
    id: 'mysock',
    title: 'MySock Platform',
    watermark: 'MySock',
    watermarkSize: 'clamp(2rem,5vw,3rem)',
    workWatermarkSize: '3rem',
    gradient: 'linear-gradient(145deg,#120808,#1a0d06,#200a06)',
    summary: 'E-Commerce lifecycle — OAuth, analytics, conversion UX',
    workSummary: 'E-Commerce full lifecycle — OAuth, analytics, UX',
    tags: ['Product', 'E-Commerce'],
    category: 'web',
    ariaLabel: 'MySock Platform — E-Commerce',
    featured: true,
  },
  {
    id: 'sih-2024',
    title: 'Smart India Hackathon',
    watermark: 'SIH',
    watermarkSize: '2.5rem',
    gradient: 'linear-gradient(145deg,#0a0614,#0d0a20,#14061a)',
    summary: 'National civic-tech — Government of India',
    tags: ["Gov't", 'National'],
    category: 'strategy',
    ariaLabel: 'Smart India Hackathon',
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    watermark: 'Portfolio',
    watermarkSize: '2rem',
    gradient: 'linear-gradient(145deg,#0a0a14,#0d0a18,#08061a)',
    summary: 'Award-level editorial dark design, particle canvas',
    tags: ['Web', 'Design'],
    category: 'web',
    ariaLabel: 'LML-Inspired Portfolio',
  },
  {
    id: 'kidlet-wear',
    title: 'KidLet Wear',
    watermark: 'KidLet',
    watermarkSize: '2rem',
    gradient: 'linear-gradient(145deg,#100a06,#1a1008,#140e04)',
    summary: 'Full e-commerce brand build — vanilla stack',
    tags: ['Brand', 'E-Commerce'],
    category: 'strategy',
    ariaLabel: 'KidLet Wear Brand',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    num: '[01]',
    title: 'HPE CodeWar Hackathon 2024',
    org: 'Hewlett Packard Enterprise · National Competition',
    tags: ['AI / ML', 'Enterprise', 'Technical Lead'],
    description:
      "Led a cross-functional team in HPE's national hackathon. Built a production-ready predictive analytics solution in 48 hours using Agile sprint methodology and rapid AI prototyping. Achieved 85% accuracy on the ML benchmark with 40% reduction in development time.",
    metrics: [
      { val: '85%', key: 'ML Accuracy', accent: true },
      { val: '40%', key: 'Dev Time Saved' },
      { val: '48h', key: 'Delivery Window' },
    ],
  },
  {
    num: '[02]',
    title: 'AlTron — Offline AI System',
    org: 'Personal Product · 2024–2025',
    tags: ['Offline AI', 'Architecture', 'MVP'],
    description:
      'Designed and led AlTron — a fully offline AI platform with vision, voice, and memory-learning capabilities. Full architecture-to-MVP ownership across 3 core modules. 100% offline with zero cloud dependency.',
    metrics: [
      { val: '3', key: 'AI Modules', accent: true },
      { val: '100%', key: 'Offline' },
      { val: 'MVP', key: 'Delivered' },
    ],
  },
  {
    num: '[03]',
    title: 'MySock — E-Commerce Platform',
    org: 'Product Lead · Static → Dynamic',
    tags: ['E-Commerce', 'Product', 'Full Lifecycle'],
    description:
      'Full product lifecycle from PRD to production. Google OAuth, session analytics, conversion UX, and SEO architecture. Complete end-to-end ownership including infrastructure migration.',
    metrics: [
      { val: 'Full', key: 'Ownership' },
      { val: 'OAuth', key: 'Auth Layer', accent: true },
      { val: 'SEO', key: 'Architected' },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'Deep-dive into stakeholders, data, and constraints to define the real problem — not the perceived one.',
  },
  {
    num: '02',
    title: 'Strategy',
    desc: 'OKRs, roadmaps, and resource plans. Every decision anchored to measurable outcomes.',
  },
  {
    num: '03',
    title: 'Execution',
    desc: 'Agile sprints, daily standups, and transparent tracking. Ship early, ship often.',
  },
  {
    num: '04',
    title: 'Iterate',
    desc: 'Retrospectives, data review, and continuous refinement. Good enough is never good enough.',
  },
];

export const IMPACT_STATS: StatItem[] = [
  { target: 3, suffix: '+', label: 'Years Experience' },
  { target: 15, suffix: '+', label: 'Projects Delivered' },
  { target: 85, suffix: '%', label: 'ML Accuracy (HPE)' },
  { target: 40, suffix: '%', label: 'Dev Time Reduction' },
];

export const VALUES_LIST: ValueItem[] = [
  {
    icon: '⚡',
    title: 'Execution First',
    desc: 'Ideas without delivery are worthless. Shipped products and measurable results are all that matter.',
  },
  {
    icon: '🧠',
    title: 'Data-Driven Decisions',
    desc: 'Every decision grounded in data. I design KPIs first, then build to hit them.',
  },
  {
    icon: '🤝',
    title: 'Radical Clarity',
    desc: 'Stakeholders deserve honesty. I communicate risks early — always with solutions.',
  },
  {
    icon: '🔁',
    title: 'Continuous Improvement',
    desc: 'Every sprint ends with a retro. Good enough is never good enough.',
  },
];

export const LEADERSHIP_SKILLS: SkillBar[] = [
  { name: 'Agile / Scrum / PMO', level: 92 },
  { name: 'Stakeholder Management', level: 88 },
  { name: 'Business Strategy / OKRs', level: 85 },
  { name: 'Team Leadership', level: 90 },
  { name: 'Risk Management', level: 83 },
];

export const TECH_SKILLS: SkillBar[] = [
  { name: 'Python & ML', level: 80 },
  { name: 'AI & Process Automation', level: 82 },
  { name: 'Data Analytics', level: 78 },
  { name: 'Web Development', level: 75 },
  { name: 'System Architecture', level: 72 },
];

export const TOOLKIT_ITEMS = [
  '📋 Jira / Confluence',
  '🐙 Git & GitHub',
  '🐍 Python / ML',
  '📊 Notion / Asana',
  '🐳 Docker',
  '💬 Slack / Teams',
  '☁️ Cloud Platforms',
  '🗄️ SQL / NoSQL',
  '🔢 scikit-learn',
  '🌐 REST APIs',
  '📐 Figma Review',
  '🔍 Google Analytics',
] as const;

export const OPEN_TO_ITEMS: ProcessStep[] = [
  {
    num: '→',
    title: 'PM Consulting',
    desc: 'Full sprint planning, delivery, and stakeholder management.',
  },
  {
    num: '→',
    title: 'AI Projects',
    desc: 'ML pipelines, automation architectures, AI strategy advisory.',
  },
  {
    num: '→',
    title: 'Product Build',
    desc: 'Zero-to-one product development, MVP strategy, and GTM.',
  },
  {
    num: '→',
    title: 'Speaking / Mentoring',
    desc: 'Guest talks, workshops, and 1-on-1 career mentoring sessions.',
  },
];
