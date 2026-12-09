export type SkillCategoryAccent = 'primary' | 'success' | 'warning' | 'secondary';

export interface SkillCategory {
  id: string;
  title: string;
  accent: SkillCategoryAccent;
  skills: string[];
}

export interface ProfileInfo {
  fullName: string;
  roleTitle: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  photoUrl: string;
  staticCvUrl: string;
  cvFilename: string;
  availabilityNote: string;
}

export interface SocialProfiles {
  github: string;
  linkedin: string;
  twitter: string;
  upwork: string;
  emailHref: string;
  portfolio: string;
}

export const PORTFOLIO_ROUTES = {
  HOME: '/',
  PROJECTS: '/projects',
  CV: '/cv',
  LOGIN: '/auth/login',
  DASHBOARD: '/dashboard',
  DASHBOARD_PROJECTS: '/dashboard/projects',
  DASHBOARD_MESSAGES: '/dashboard/messages',
  DASHBOARD_SETTINGS: '/dashboard/settings',
} as const;

export const PROFILE_INFO: ProfileInfo = {
  fullName: 'Eduardo Brito',
  roleTitle: 'Full Stack Developer',
  tagline:
    'Experienced Software Developer with 5+ years in full-stack development, currently at Olivia Network AI building enterprise platforms. Focused on React, TypeScript, NestJS, Node.js, Python, Django, and production-scale microservices across AI, fintech, logistics, and security.',
  email: 'edbrito.luis@gmail.com',
  phone: '07495693576',
  location: 'Greater Bournemouth Area, UK',
  photoUrl: '/your_image.jpeg',
  staticCvUrl: '/Eduardo_Brito_CV.pdf',
  cvFilename: 'Eduardo_Brito_CV.pdf',
  availabilityNote:
    'Available for remote work and interesting engineering projects. I typically respond within 24 hours.',
};

export const SOCIAL_PROFILES: SocialProfiles = {
  github: 'https://github.com/Eduardo-byte',
  linkedin: 'https://www.linkedin.com/in/eduardo-luis-brito-4782a7103/',
  twitter: 'https://x.com/Eduardo47153641',
  upwork: 'https://www.upwork.com/freelancers/~0141e967f35d6dad2b?mp_source=share',
  emailHref: `mailto:${PROFILE_INFO.email}`,
  portfolio: 'https://ed-cv-project.onrender.com/',
};

export const ABOUT_PARAGRAPHS: readonly string[] = [
  'I am a software developer with 5+ years of professional experience, currently building enterprise platform infrastructure at Olivia Network AI. My background spans fintech solutions at Profit Quant, security web platforms at WiseGuys Protection Ltd, and full-stack freelance systems.',
  'My core focus is full-stack TypeScript and Python engineering with React 19, NestJS 11, Node.js, Django, and PostgreSQL/Supabase. I design scalable microservices, strict Row-Level Security schemas, real-time WebSocket systems, and clean user interfaces.',
  'Outside client work, I continue exploring local-first AI architectures, financial forecasting engines, and automated testing practices to keep every system reliable, transparent, and easy to maintain.',
];

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'primary',
    skills: [
      'React 19',
      'TypeScript',
      'React Native / Expo 55',
      'Tailwind CSS 4',
      'shadcn/ui',
      'Vite',
      'Vitest',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Architecture',
    accent: 'success',
    skills: [
      'NestJS 11',
      'Node.js Microservices',
      'API Gateway',
      'JWT & RS256 Auth',
      'Repository Pattern',
      'WebSockets',
      'Python / Django',
    ],
  },
  {
    id: 'database',
    title: 'Database & Cloud',
    accent: 'warning',
    skills: [
      'PostgreSQL 17',
      'Supabase & RLS',
      'MongoDB',
      'REST & Webhooks',
      'Pino Observability',
      'Jest / E2E Testing',
    ],
  },
  {
    id: 'ai-integrations',
    title: 'AI, Maps & Blockchain',
    accent: 'secondary',
    skills: [
      'Google Gemini Live API',
      'Local-First AI / Ollama',
      'Google Routes & VRP',
      'TON Blockchain',
      'TonConnect',
      'Telegram WebApp',
    ],
  },
];
