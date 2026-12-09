export interface KpiHighlight {
  metric: string;
  label: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: readonly string[];
}

export interface FlagshipProjectEntry {
  id: string;
  title: string;
  tag: 'Personal' | 'Enterprise';
  stack: string;
  summary: string;
  highlights: readonly string[];
  linkUrl?: string;
  linkLabel?: string;
  downloadUrl?: string;
  downloadLabel?: string;
}

export interface SkillGroup {
  category: string;
  items: readonly string[];
}

export interface ProficiencyBar {
  label: string;
  percent: number;
}

export interface LanguageEntry {
  name: string;
  level: string;
}

export const CV_KPI_HIGHLIGHTS: readonly KpiHighlight[] = [
  { metric: '5+ Years', label: 'Production Full-Stack' },
  { metric: '11+ Systems', label: 'AI, Fleet & Fintech' },
  { metric: '5,000+ Sites', label: 'UK Enterprise Scale' },
  { metric: 'Full-Stack TS', label: 'React 19 · NestJS 11' },
];

export const CV_EXPERIENCE_ENTRIES: readonly ExperienceEntry[] = [
  {
    id: 'olivia-network-ai',
    role: 'Full Stack Software Developer',
    company: 'Olivia Network AI',
    period: 'Aug 2023 - Present',
    location: 'Bournemouth, UK',
    bullets: [
      'Architected production microservices with NestJS 11, TypeScript, React 19, and Supabase PostgreSQL Row-Level Security (RLS).',
      'Built a multi-tenant fleet routing & Google Cloud Route Optimization (VRP) microservice handling 1,000+ daily stops with RS256 M2M auth and live GBP cost attribution.',
      'Engineered a real-time bidirectional Voice AI legal intake platform over native WebSockets and Google Gemini Live API with automated WAV recording and prompt-injection guardrails.',
      'Delivered commercial waste & UK recycling operations platforms managing 5,000+ sites, 20+ HRCs, 4-agent Gemini AI routing, sub-20ms CRM webhooks, and B2B Prospect Radar.',
      'Established Pino structured request tracing with secret redaction and 340+ automated Jest & Vitest tests across frontend and backend domains.',
    ],
  },
  {
    id: 'profit-quant',
    role: 'Software Developer',
    company: 'Profit Quant',
    period: 'Apr 2019 - Sep 2024',
    location: 'Freelance · Remote',
    bullets: [
      'Engineered quantitative financial software and responsive analytics dashboards using Python, Django, and modern JavaScript.',
      'Partnered directly with domain analysts to translate complex multi-step financial calculations into deterministic, testable backend workflows.',
    ],
  },
  {
    id: 'wiseguys-protection',
    role: 'Web Developer',
    company: 'WiseGuys Protection Ltd',
    period: 'May 2019 - Jul 2023',
    location: 'Full-time · Bournemouth',
    bullets: [
      'Designed, built, and maintained operational security web applications and client portals with Python, Django, PostgreSQL, and responsive CSS.',
      'Owned end-to-end delivery from database schema design and API integration to reliable day-to-day production maintenance.',
    ],
  },
];

export const CV_FLAGSHIP_PROJECTS: readonly FlagshipProjectEntry[] = [
  {
    id: 'finance-app',
    title: 'Cadence — Couples Financial Planning & Local-First AI Copilot',
    tag: 'Personal',
    stack: 'React Native · Expo 55 · NestJS 11 · PostgreSQL 17 · Ollama / Gemma 4',
    summary:
      'Forward-looking personal & couples financial engine using integer-pence accounting, 24-month cash flow forecasts, and 3-tier local-first AI (On-Device -> Mac Ollama -> Cloud).',
    highlights: [
      'Payday-cycle Safe-to-Spend, 0% balance transfer simulator, UK bank statement importer (HSBC/Chase/Revolut), and 127+ automated tests.',
    ],
    linkUrl: 'https://github.com/Eduardo-byte/finance-app',
    linkLabel: 'github.com/Eduardo-byte/finance-app',
    downloadUrl:
      'https://github.com/Eduardo-byte/ed-cv-project-microservice/releases/latest/download/cadence.apk',
    downloadLabel: 'Download Android App (APK)',
  },
  {
    id: 'fleet-routing-microservice',
    title: 'Multi-Tenant Fleet Routing & Maps Microservice',
    tag: 'Enterprise',
    stack: 'NestJS 11 · Google Route Optimization (VRP) · Routes API v2 · RS256 JWT · Supabase',
    summary:
      'Centralized spatial routing & API cost-attribution microservice serving commercial fleet backends with 4096-bit RS256 M2M authentication.',
    highlights: [
      '1,000+ daily stops via optimizeTours, 24-stop parallel chunking (~300ms), persistent Supabase geocoding cache, and live GBP billing ledger.',
    ],
  },
  {
    id: 'uk-recycling-dispatch',
    title: 'UK Recycling Operations & AI Transport Dispatch Platform',
    tag: 'Enterprise',
    stack: 'React 19 · NestJS 11 · 4-Agent Gemini AI · Leaflet · Supabase RLS · 24 Tables',
    summary:
      'Multi-region command centre & tablet Site Manager Portal serving 20+ UK Household Recycling Centres with automated threshold collection triggers.',
    highlights: [
      'HGV/container physics validation, ADR hazardous driver gating, digital Site Diary PDF/CSV exports, 9-role RBAC, and 348+ automated tests.',
    ],
  },
  {
    id: 'voice-ai-legal-intake',
    title: 'Voice AI Legal Intake & CRM Platform (UK Law Firm)',
    tag: 'Enterprise',
    stack: 'React 19 · NestJS 11 · WebSockets · Google Gemini Live API · Web Audio PCM/WAV',
    summary:
      'Real-time bidirectional Voice AI consultation assistant and admin CRM suite built to SRA Transparency & Cyber Essentials Plus standards.',
    highlights: [
      '16/24kHz PCM streaming to WAV storage, side-by-side multilingual translation, exact-second billing ledger, and Dynamics 365 CRM readiness.',
    ],
  },
  {
    id: 'commercial-waste-radar',
    title: 'Commercial Waste Fleet Optimization & B2B Prospect Radar',
    tag: 'Enterprise',
    stack: 'React 19 · Tailwind CSS 4 · Google Maps JS API · TanStack Table · NestJS 11',
    summary:
      'Operations & route-corridor lead discovery platform managing 5,000+ commercial customer sites, 30+ trade rounds, and a 50+ HGV fleet.',
    highlights: [
      'Sub-20ms HTTP 202 CRM webhook ingestion, multi-depot route solving across 5 UK hubs, printable driver run sheets, and Prospect Radar.',
    ],
  },
  {
    id: 'cv-website-v2',
    title: 'CV Website & Portfolio Platform v2',
    tag: 'Personal',
    stack: 'React 19 · TypeScript · Tailwind CSS 4 · NestJS 11 · Supabase RLS · Pino · Vitest',
    summary:
      'Live public CV showcase, dynamic project catalog, and RBAC-protected Admin Dashboard with full Projects CRUD and structured request tracing.',
    highlights: [
      'Obsidian Studio UI/UX, dynamic jsPDF CV export, hardened PostgreSQL RLS + URL scheme checks, and 128+ automated Jest & Vitest tests.',
    ],
    linkUrl: 'https://ed-cv-project.onrender.com',
    linkLabel: 'ed-cv-project.onrender.com',
  },
];

export const CV_SKILL_GROUPS: readonly SkillGroup[] = [
  {
    category: 'Frontend & Mobile',
    items: ['React 19', 'TypeScript', 'React Native', 'Expo 55', 'Tailwind 4', 'shadcn/ui', 'Vitest'],
  },
  {
    category: 'Backend & Security',
    items: ['NestJS 11', 'Node.js', 'Python', 'Django', 'WebSockets', 'RS256 JWT', 'Pino'],
  },
  {
    category: 'Data & Cloud',
    items: ['PostgreSQL 17', 'Supabase RLS', 'MongoDB', 'Webhooks', 'Jest E2E', 'CI/CD'],
  },
  {
    category: 'AI & Spatial APIs',
    items: ['Gemini Live', 'Ollama / Gemma 4', 'Google VRP', 'Routes API v2', 'TON / Telegram'],
  },
];

export const CV_CORE_PROFICIENCIES: readonly ProficiencyBar[] = [
  { label: 'TypeScript · React · NestJS', percent: 96 },
  { label: 'PostgreSQL · Supabase RLS', percent: 92 },
  { label: 'Microservices & Auth Security', percent: 90 },
  { label: 'AI Agents, Voice & Maps APIs', percent: 88 },
  { label: 'Python · Django · Testing', percent: 85 },
];

export const CV_LANGUAGES: readonly LanguageEntry[] = [
  { name: 'English', level: 'Fluent' },
  { name: 'Portuguese', level: 'Native' },
  { name: 'Spanish', level: 'Conversational' },
];

export const CV_ENGINEERING_STANDARDS: readonly string[] = [
  'Clean layered architecture & strict TypeScript',
  'Defense-in-depth PostgreSQL RLS & JWKS auth',
  'Mandatory automated testing (Jest & Vitest)',
  'Structured Pino observability & secret redaction',
  'Accessible, fast, human-centred React UI/UX',
];
