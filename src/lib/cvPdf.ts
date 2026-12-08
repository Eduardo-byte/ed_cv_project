import { jsPDF } from 'jspdf';
import { PROFILE_INFO, SOCIAL_PROFILES } from '../types/portfolio.type';

type RgbTuple = [number, number, number];

interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: readonly string[];
}

interface FlagshipProjectEntry {
  title: string;
  tag: string;
  stack: string;
  summary: string;
  highlights: readonly string[];
  linkUrl?: string;
  linkLabel?: string;
}

interface SkillGroup {
  category: string;
  items: readonly string[];
}

interface ProficiencyBar {
  label: string;
  percent: number;
}

interface CvGenerateOptions {
  portraitDataUrl?: string | null;
}

// Executive Obsidian Studio print-friendly palette
const COLOR_OBSIDIAN: RgbTuple = [15, 23, 42]; // #0F172A header & primary headings
const COLOR_INDIGO: RgbTuple = [79, 70, 229]; // #4F46E5 brand accent
const COLOR_CYAN: RgbTuple = [8, 145, 178]; // #0891B2 secondary accent
const COLOR_CYAN_LIGHT: RgbTuple = [56, 189, 248]; // #38BDF8 on dark header
const COLOR_INK: RgbTuple = [30, 41, 59]; // #1E293B body text
const COLOR_MUTED: RgbTuple = [100, 116, 139]; // #64748B subtitles/metadata
const COLOR_SIDEBAR_BG: RgbTuple = [248, 250, 252]; // #F8FAFC sidebar tint
const COLOR_CARD_BG: RgbTuple = [255, 255, 255];
const COLOR_PILL_BG: RgbTuple = [238, 242, 255]; // #EEF2FF soft indigo pill
const COLOR_PILL_TEXT: RgbTuple = [55, 48, 163]; // #3730A3 high-contrast pill text
const COLOR_BORDER: RgbTuple = [226, 232, 240]; // #E2E8F0 crisp dividers
const COLOR_TRACK: RgbTuple = [226, 232, 240];

const KPI_HIGHLIGHTS = [
  { metric: '5+ Years', label: 'Production Full-Stack' },
  { metric: '11+ Systems', label: 'AI, Fleet & Fintech' },
  { metric: '5,000+ Sites', label: 'UK Enterprise Scale' },
  { metric: 'Full-Stack TS', label: 'React 19 · NestJS 11' },
] as const;

const EXPERIENCE_ENTRIES: readonly ExperienceEntry[] = [
  {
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

const FLAGSHIP_PROJECTS: readonly FlagshipProjectEntry[] = [
  {
    title: 'Finance App — Couples Planning & Local-First AI Copilot',
    tag: 'Personal',
    stack: 'React Native · Expo 55 · NestJS 11 · PostgreSQL 17 · Ollama / Gemma 4',
    summary:
      'Forward-looking personal & couples financial engine using integer-pence accounting, 24-month cash flow forecasts, and 3-tier local-first AI (On-Device -> Mac Ollama -> Cloud).',
    highlights: [
      'Payday-cycle Safe-to-Spend, 0% balance transfer simulator, UK bank statement importer (HSBC/Chase/Revolut), and 127+ automated tests.',
    ],
    linkUrl: 'https://github.com/Eduardo-byte/finance-app',
    linkLabel: 'github.com/Eduardo-byte/finance-app',
  },
  {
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

const SKILL_GROUPS: readonly SkillGroup[] = [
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

const CORE_PROFICIENCIES: readonly ProficiencyBar[] = [
  { label: 'TypeScript · React · NestJS', percent: 96 },
  { label: 'PostgreSQL · Supabase RLS', percent: 92 },
  { label: 'Microservices & Auth Security', percent: 90 },
  { label: 'AI Agents, Voice & Maps APIs', percent: 88 },
  { label: 'Python · Django · Testing', percent: 85 },
];

const LANGUAGES = [
  { name: 'English', level: 'Fluent' },
  { name: 'Portuguese', level: 'Native' },
  { name: 'Spanish', level: 'Conversational' },
] as const;

const EDUCATION_ENTRIES = [
  {
    school: 'Zero To Mastery Academy',
    detail: 'React.js & Python Programming',
    meta: 'Online Certification',
  },
  {
    school: 'Dom Manuel Martins School',
    detail: 'Professional Programming (A Level)',
    meta: 'Sep 2007 - Jun 2010',
  },
] as const;

/**
 * Loads an image URL in the browser and renders it into a circular-cropped PNG
 * with a clean indigo/cyan ring so it embeds crisply inside the PDF header.
 */
async function loadCircularPortraitDataUrl(photoUrl: string): Promise<string | null> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return null;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    const timeoutId = window.setTimeout(() => resolve(null), 1500);

    img.onload = () => {
      window.clearTimeout(timeoutId);
      try {
        const size = 240;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }

        // Gradient halo ring
        const gradient = ctx.createLinearGradient(0, 0, size, size);
        gradient.addColorStop(0, '#6366F1');
        gradient.addColorStop(0.55, '#06B6D4');
        gradient.addColorStop(1, '#34D399');

        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Inner circular portrait crop (center-cover)
        const padding = 8;
        const innerRadius = size / 2 - padding;
        ctx.save();
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, innerRadius, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        const sourceSize = Math.min(img.naturalWidth, img.naturalHeight);
        const sourceX = (img.naturalWidth - sourceSize) / 2;
        const sourceY = (img.naturalHeight - sourceSize) / 2;
        ctx.drawImage(
          img,
          sourceX,
          sourceY,
          sourceSize,
          sourceSize,
          padding,
          padding,
          innerRadius * 2,
          innerRadius * 2,
        );
        ctx.restore();

        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };

    img.onerror = () => {
      window.clearTimeout(timeoutId);
      resolve(null);
    };

    img.src = photoUrl;
  });
}

function drawSectionHeading(doc: jsPDF, title: string, x: number, y: number, width: number): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLOR_INDIGO);
  doc.text(title.toUpperCase(), x, y);

  // Crisp accent rule under heading
  doc.setFillColor(...COLOR_INDIGO);
  doc.rect(x, y + 1.8, 12, 0.7, 'F');
  doc.setFillColor(...COLOR_BORDER);
  doc.rect(x + 12, y + 2.05, Math.max(0, width - 12), 0.3, 'F');

  return y + 7.2;
}

function drawBulletList(
  doc: jsPDF,
  bullets: readonly string[],
  x: number,
  startY: number,
  maxWidth: number,
  ensureSpace: (y: number, needed: number) => number,
  fontSize = 8.4,
  lineHeight = 3.9,
): number {
  let y = startY;
  const textIndent = 3.6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(fontSize);

  for (const bullet of bullets) {
    const lines = doc.splitTextToSize(bullet, maxWidth - textIndent) as string[];
    const blockHeight = lines.length * lineHeight + 1.4;
    y = ensureSpace(y, blockHeight);

    // Subtle indigo diamond/square bullet marker
    doc.setFillColor(...COLOR_CYAN);
    doc.rect(x + 0.5, y - 2.1, 1.3, 1.3, 'F');

    doc.setTextColor(...COLOR_INK);
    doc.text(lines, x + textIndent, y);
    y += blockHeight;
  }

  return y;
}

function drawSkillPills(
  doc: jsPDF,
  skills: readonly string[],
  startX: number,
  startY: number,
  maxWidth: number,
): number {
  let x = startX;
  let y = startY;
  const pillHeight = 4.9;
  const gapX = 1.6;
  const gapY = 1.7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);

  for (const skill of skills) {
    const textWidth = doc.getTextWidth(skill);
    const pillWidth = textWidth + 4.4;

    if (x + pillWidth > startX + maxWidth && x > startX) {
      x = startX;
      y += pillHeight + gapY;
    }

    doc.setFillColor(...COLOR_PILL_BG);
    doc.roundedRect(x, y - 3.4, pillWidth, pillHeight, 1.4, 1.4, 'F');
    doc.setTextColor(...COLOR_PILL_TEXT);
    doc.text(skill, x + 2.2, y);

    x += pillWidth + gapX;
  }

  return y + pillHeight + 2.2;
}

function drawPageChrome(doc: jsPDF, sidebarWidth: number, isFirstPage: boolean): void {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const startY = isFirstPage ? 47.5 : 0;

  // Subtle left sidebar panel
  doc.setFillColor(...COLOR_SIDEBAR_BG);
  doc.rect(0, startY, sidebarWidth, pageHeight - startY, 'F');

  // Crisp vertical divider line
  doc.setDrawColor(...COLOR_BORDER);
  doc.setLineWidth(0.3);
  doc.line(sidebarWidth, startY, sidebarWidth, pageHeight - 13);

  // Top indigo/cyan micro-accent on continuation pages
  if (!isFirstPage) {
    doc.setFillColor(...COLOR_INDIGO);
    doc.rect(0, 0, pageWidth * 0.55, 1.8, 'F');
    doc.setFillColor(...COLOR_CYAN);
    doc.rect(pageWidth * 0.55, 0, pageWidth * 0.45, 1.8, 'F');
  }
}

export function generateProfessionalCV(options: CvGenerateOptions = {}): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth(); // 210
  const pageHeight = doc.internal.pageSize.getHeight(); // 297
  const sidebarWidth = 66;
  const sidebarPad = 9;
  const sidebarInnerWidth = sidebarWidth - sidebarPad * 2;
  const mainX = sidebarWidth + 9;
  const mainWidth = pageWidth - mainX - 10;
  const footerSafeBottom = pageHeight - 17;

  // Page 1 backdrop & sidebar
  drawPageChrome(doc, sidebarWidth, true);

  // === EXECUTIVE HEADER BANNER ===
  doc.setFillColor(...COLOR_OBSIDIAN);
  doc.rect(0, 0, pageWidth, 46, 'F');

  // Electric Indigo -> Cyan bottom signature accent stripe
  doc.setFillColor(...COLOR_INDIGO);
  doc.rect(0, 46, pageWidth * 0.58, 1.6, 'F');
  doc.setFillColor(...COLOR_CYAN_LIGHT);
  doc.rect(pageWidth * 0.58, 46, pageWidth * 0.42, 1.6, 'F');

  // Portrait circle (or crisp EB monogram badge fallback)
  const avatarX = 12;
  const avatarY = 8;
  const avatarSize = 30;
  const drawMonogramFallback = () => {
    doc.setFillColor(...COLOR_INDIGO);
    doc.roundedRect(avatarX, avatarY, avatarSize, avatarSize, 5, 5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    const monogramWidth = doc.getTextWidth('EB');
    doc.text('EB', avatarX + (avatarSize - monogramWidth) / 2, avatarY + 18.2);
  };

  if (options.portraitDataUrl && typeof doc.addImage === 'function') {
    try {
      doc.addImage(options.portraitDataUrl, 'PNG', avatarX, avatarY, avatarSize, avatarSize);
    } catch {
      drawMonogramFallback();
    }
  } else {
    drawMonogramFallback();
  }

  // Name, Role & Contact Row in Header
  const headerTextX = 49;
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(PROFILE_INFO.fullName.toUpperCase(), headerTextX, 18.5);

  doc.setTextColor(...COLOR_CYAN_LIGHT);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Full Stack Software Engineer  ·  React 19 · NestJS 11 · PostgreSQL · AI', headerTextX, 25.5);

  doc.setTextColor(203, 213, 225);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.text(
    `${PROFILE_INFO.location}   |   ${PROFILE_INFO.phone}   |   ${PROFILE_INFO.email}`,
    headerTextX,
    32.2,
  );

  // Clickable link chips in header
  const headerLinks = [
    { label: 'Portfolio: ed-cv-project.onrender.com', url: SOCIAL_PROFILES.portfolio },
    { label: 'GitHub: Eduardo-byte', url: SOCIAL_PROFILES.github },
    { label: 'LinkedIn Profile', url: SOCIAL_PROFILES.linkedin },
  ];
  let linkCursorX = headerTextX;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.6);
  for (const item of headerLinks) {
    const pillW = doc.getTextWidth(item.label) + 5;
    doc.setFillColor(30, 41, 59);
    doc.roundedRect(linkCursorX, 35.4, pillW, 5.4, 1.5, 1.5, 'F');
    doc.setTextColor(226, 232, 240);
    if (typeof doc.textWithLink === 'function') {
      doc.textWithLink(item.label, linkCursorX + 2.5, 39.1, { url: item.url });
    } else {
      doc.text(item.label, linkCursorX + 2.5, 39.1);
    }
    linkCursorX += pillW + 2.5;
  }

  // === LEFT SIDEBAR (PAGE 1) ===
  let leftY = 56;

  // Direct Links & Contact
  leftY = drawSectionHeading(doc, 'Contact', sidebarPad, leftY, sidebarInnerWidth);
  const contactRows = [
    { label: 'Email', value: PROFILE_INFO.email, url: SOCIAL_PROFILES.emailHref },
    { label: 'Phone', value: PROFILE_INFO.phone },
    { label: 'Portfolio', value: 'ed-cv-project.onrender.com', url: SOCIAL_PROFILES.portfolio },
    { label: 'GitHub', value: 'github.com/Eduardo-byte', url: SOCIAL_PROFILES.github },
    { label: 'LinkedIn', value: 'eduardo-luis-brito', url: SOCIAL_PROFILES.linkedin },
  ];

  for (const row of contactRows) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(row.label.toUpperCase(), sidebarPad, leftY);
    leftY += 3.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...(row.url ? COLOR_INDIGO : COLOR_INK));
    if (row.url && typeof doc.textWithLink === 'function') {
      doc.textWithLink(row.value, sidebarPad, leftY, { url: row.url });
    } else {
      doc.text(row.value, sidebarPad, leftY);
    }
    leftY += 5.4;
  }

  leftY += 2.5;

  // Technical Competencies (Grouped Pill Matrix)
  leftY = drawSectionHeading(doc, 'Technical Stack', sidebarPad, leftY, sidebarInnerWidth);
  for (const group of SKILL_GROUPS) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_OBSIDIAN);
    doc.text(group.category, sidebarPad, leftY);
    leftY += 4.6;
    leftY = drawSkillPills(doc, group.items, sidebarPad, leftY, sidebarInnerWidth);
    leftY += 1.2;
  }

  leftY += 1.5;

  // Core Proficiency Bars
  leftY = drawSectionHeading(doc, 'Core Strengths', sidebarPad, leftY, sidebarInnerWidth);
  for (const item of CORE_PROFICIENCIES) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_INK);
    doc.text(item.label, sidebarPad, leftY);
    leftY += 2.8;

    doc.setFillColor(...COLOR_TRACK);
    doc.roundedRect(sidebarPad, leftY, sidebarInnerWidth, 1.9, 0.95, 0.95, 'F');
    doc.setFillColor(...COLOR_INDIGO);
    doc.roundedRect(
      sidebarPad,
      leftY,
      (sidebarInnerWidth * item.percent) / 100,
      1.9,
      0.95,
      0.95,
      'F',
    );
    leftY += 5.4;
  }

  // === RIGHT MAIN COLUMN ===
  let mainY = 55;

  const ensureMainSpace = (currentY: number, neededHeight: number): number => {
    if (currentY + neededHeight <= footerSafeBottom) {
      return currentY;
    }
    doc.addPage();
    drawPageChrome(doc, sidebarWidth, false);
    return 18;
  };

  // Executive KPI Strip (4 sleek bordered tiles inside main column)
  const kpiGap = 2.5;
  const kpiWidth = (mainWidth - kpiGap * 3) / 4;
  KPI_HIGHLIGHTS.forEach((kpi, idx) => {
    const tileX = mainX + idx * (kpiWidth + kpiGap);
    doc.setFillColor(...COLOR_SIDEBAR_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.roundedRect(tileX, mainY - 3, kpiWidth, 14.5, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLOR_INDIGO);
    doc.text(kpi.metric, tileX + 2.5, mainY + 2.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(kpi.label, tileX + 2.5, mainY + 8.3);
  });
  mainY += 19;

  // Executive Summary Callout
  mainY = drawSectionHeading(doc, 'Executive Profile', mainX, mainY, mainWidth);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.7);
  const summaryLines = doc.splitTextToSize(PROFILE_INFO.tagline, mainWidth - 7) as string[];
  const summaryBoxHeight = summaryLines.length * 4.1 + 5;

  doc.setFillColor(...COLOR_SIDEBAR_BG);
  doc.roundedRect(mainX, mainY - 3.5, mainWidth, summaryBoxHeight, 1.8, 1.8, 'F');
  doc.setFillColor(...COLOR_INDIGO);
  doc.rect(mainX, mainY - 3.5, 1.4, summaryBoxHeight, 'F');

  doc.setTextColor(...COLOR_INK);
  doc.text(summaryLines, mainX + 4.2, mainY + 0.8);
  mainY += summaryBoxHeight + 5.5;

  // Employment History with Vertical Timeline Spine
  mainY = drawSectionHeading(doc, 'Employment History', mainX, mainY, mainWidth);

  for (const entry of EXPERIENCE_ENTRIES) {
    mainY = ensureMainSpace(mainY, 24);

    const roleStartY = mainY;
    const timelineX = mainX + 2;
    const contentX = mainX + 6.5;
    const contentWidth = mainWidth - 6.5;

    // Indigo timeline node
    doc.setFillColor(...COLOR_INDIGO);
    doc.circle(timelineX, mainY - 1.2, 1.5, 'F');

    // Role + Company + right-aligned Period pill
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...COLOR_OBSIDIAN);
    doc.text(entry.role, contentX, mainY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    const periodWidth = doc.getTextWidth(entry.period) + 4;
    doc.setFillColor(...COLOR_PILL_BG);
    doc.roundedRect(mainX + mainWidth - periodWidth, mainY - 3.4, periodWidth, 4.7, 1.3, 1.3, 'F');
    doc.setTextColor(...COLOR_PILL_TEXT);
    doc.text(entry.period, mainX + mainWidth - periodWidth + 2, mainY - 0.1);

    mainY += 4.3;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(...COLOR_CYAN);
    doc.text(`${entry.company}`, contentX, mainY);

    const companyWidth = doc.getTextWidth(entry.company);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLOR_MUTED);
    doc.text(`  ·  ${entry.location}`, contentX + companyWidth, mainY);
    mainY += 5;

    mainY = drawBulletList(doc, entry.bullets, contentX, mainY, contentWidth, ensureMainSpace);

    // Draw vertical timeline spine if still on same page
    if (mainY > roleStartY + 5) {
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.45);
      doc.line(timelineX, roleStartY + 1.2, timelineX, mainY - 2.5);
    }

    mainY += 3.5;
  }

  // Flagship Projects & Case Studies (Start cleanly on Page 2 if near page bottom)
  mainY = ensureMainSpace(mainY, 48);
  mainY = drawSectionHeading(doc, 'Selected Flagship Projects & Case Studies', mainX, mainY, mainWidth);

  for (const project of FLAGSHIP_PROJECTS) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    const summaryWrapped = doc.splitTextToSize(project.summary, mainWidth - 8) as string[];
    const highlightWrapped = doc.splitTextToSize(
      project.highlights[0] ?? '',
      mainWidth - 11.5,
    ) as string[];
    const linkExtra = project.linkUrl ? 4.4 : 0;
    const cardHeight = 14 + summaryWrapped.length * 3.7 + highlightWrapped.length * 3.6 + linkExtra;

    mainY = ensureMainSpace(mainY, cardHeight + 3);
    const cardTop = mainY - 3.2;

    // Crisp elevated card border + indigo/cyan left strip
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.32);
    doc.roundedRect(mainX, cardTop, mainWidth, cardHeight, 2, 2, 'FD');

    doc.setFillColor(...(project.tag === 'Personal' ? COLOR_CYAN : COLOR_INDIGO));
    doc.rect(mainX, cardTop + 1.2, 1.3, cardHeight - 2.4, 'F');

    // Title + Tag Pill
    let cardY = cardTop + 5.2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...COLOR_OBSIDIAN);
    const tagW = doc.getTextWidth(project.tag) + 4.5;
    const titleMaxW = mainWidth - tagW - 10;
    const titleLines = doc.splitTextToSize(project.title, titleMaxW) as string[];
    doc.text(titleLines[0] ?? project.title, mainX + 4.2, cardY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setFillColor(...COLOR_PILL_BG);
    doc.roundedRect(mainX + mainWidth - tagW - 3, cardY - 3.2, tagW, 4.4, 1.2, 1.2, 'F');
    doc.setTextColor(...COLOR_PILL_TEXT);
    doc.text(project.tag, mainX + mainWidth - tagW - 0.8, cardY - 0.1);

    cardY += 4.3;

    // Tech stack micro-line
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_CYAN);
    doc.text(project.stack, mainX + 4.2, cardY);
    cardY += 4.1;

    // Summary
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.1);
    doc.setTextColor(...COLOR_INK);
    doc.text(summaryWrapped, mainX + 4.2, cardY);
    cardY += summaryWrapped.length * 3.7 + 1;

    // Key outcome highlight
    doc.setFillColor(...COLOR_INDIGO);
    doc.rect(mainX + 4.7, cardY - 2, 1.2, 1.2, 'F');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(highlightWrapped, mainX + 7.6, cardY);
    cardY += highlightWrapped.length * 3.6;

    // Clickable URL when public
    if (project.linkUrl && project.linkLabel) {
      cardY += 0.8;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.4);
      doc.setTextColor(...COLOR_INDIGO);
      if (typeof doc.textWithLink === 'function') {
        doc.textWithLink(`Link: ${project.linkLabel}`, mainX + 4.2, cardY, {
          url: project.linkUrl,
        });
      } else {
        doc.text(`Link: ${project.linkLabel}`, mainX + 4.2, cardY);
      }
    }

    mainY = cardTop + cardHeight + 3.8;
  }

  // === SIDEBAR CONTENT ON PAGE 2 (Education, Languages & Engineering Principles) ===
  const totalPages = doc.getNumberOfPages();
  if (totalPages >= 2) {
    doc.setPage(2);
    let side2Y = 18;

    side2Y = drawSectionHeading(doc, 'Education', sidebarPad, side2Y, sidebarInnerWidth);
    for (const edu of EDUCATION_ENTRIES) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...COLOR_OBSIDIAN);
      const schoolLines = doc.splitTextToSize(edu.school, sidebarInnerWidth) as string[];
      doc.text(schoolLines, sidebarPad, side2Y);
      side2Y += schoolLines.length * 3.8 + 0.6;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.6);
      doc.setTextColor(...COLOR_INK);
      const detailLines = doc.splitTextToSize(edu.detail, sidebarInnerWidth) as string[];
      doc.text(detailLines, sidebarPad, side2Y);
      side2Y += detailLines.length * 3.5 + 0.6;

      doc.setFontSize(7.1);
      doc.setTextColor(...COLOR_MUTED);
      doc.text(edu.meta, sidebarPad, side2Y);
      side2Y += 6.2;
    }

    side2Y += 3;
    side2Y = drawSectionHeading(doc, 'Languages', sidebarPad, side2Y, sidebarInnerWidth);
    for (const language of LANGUAGES) {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(sidebarPad, side2Y - 3.6, sidebarInnerWidth, 8, 1.8, 1.8, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...COLOR_OBSIDIAN);
      doc.text(language.name, sidebarPad + 2.8, side2Y + 1.2);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.9);
      const lvlW = doc.getTextWidth(language.level) + 3.6;
      doc.setFillColor(...COLOR_PILL_BG);
      doc.roundedRect(
        sidebarPad + sidebarInnerWidth - lvlW - 2.2,
        side2Y - 2,
        lvlW,
        4.6,
        1.2,
        1.2,
        'F',
      );
      doc.setTextColor(...COLOR_PILL_TEXT);
      doc.text(language.level, sidebarPad + sidebarInnerWidth - lvlW - 0.4, side2Y + 1.1);

      side2Y += 10.2;
    }

    side2Y += 4;
    side2Y = drawSectionHeading(doc, 'Engineering Standards', sidebarPad, side2Y, sidebarInnerWidth);
    const principles = [
      'Clean layered architecture & strict TypeScript',
      'Defense-in-depth PostgreSQL RLS & JWKS auth',
      'Mandatory automated testing (Jest & Vitest)',
      'Structured Pino observability & secret redaction',
      'Accessible, fast, human-centred React UI/UX',
    ];
    for (const principle of principles) {
      const wrapped = doc.splitTextToSize(principle, sidebarInnerWidth - 4) as string[];
      doc.setFillColor(...COLOR_CYAN);
      doc.rect(sidebarPad + 0.4, side2Y - 2, 1.3, 1.3, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.6);
      doc.setTextColor(...COLOR_INK);
      doc.text(wrapped, sidebarPad + 3.6, side2Y);
      side2Y += wrapped.length * 3.6 + 2.2;
    }
  }

  // === EXECUTIVE FOOTERS ON EVERY PAGE ===
  for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
    doc.setPage(pageNumber);
    const footerY = pageHeight - 8.5;

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(sidebarPad, footerY - 4.2, pageWidth - 10, footerY - 4.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.3);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(
      `${PROFILE_INFO.fullName}  ·  Full Stack Software Engineer  ·  ${PROFILE_INFO.email}`,
      sidebarPad,
      footerY,
    );

    const pageLabel = `Page ${pageNumber} of ${totalPages}`;
    const labelW = doc.getTextWidth(pageLabel);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...COLOR_INDIGO);
    doc.text(pageLabel, pageWidth - 10 - labelW, footerY);
  }

  return doc;
}

export async function downloadGeneratedCV(): Promise<void> {
  const portraitDataUrl = await loadCircularPortraitDataUrl(PROFILE_INFO.photoUrl);
  const doc = generateProfessionalCV({ portraitDataUrl });
  doc.save(PROFILE_INFO.cvFilename);
}

export function downloadStaticCV(): void {
  const link = document.createElement('a');
  link.href = PROFILE_INFO.staticCvUrl;
  link.download = PROFILE_INFO.cvFilename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
