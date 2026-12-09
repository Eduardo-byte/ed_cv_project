export interface ArchitectureStage {
  layer: string;
  component: string;
  detail: string;
}

export interface ProjectCaseStudyDetail {
  problemStatement: string;
  architectureFlow: readonly ArchitectureStage[];
  engineeringDecisions: readonly string[];
}

interface CaseStudyMatcher {
  matchTerms: readonly string[];
  detail: ProjectCaseStudyDetail;
}

const FLAGSHIP_CASE_STUDIES: readonly CaseStudyMatcher[] = [
  {
    matchTerms: ['cadence', 'finance app'],
    detail: {
      problemStatement:
        'Couples and individuals struggle to answer one daily question with confidence: "How much can I safely spend before next payday without breaking joint bills, debt payoff plans, or savings goals?" Standard expense trackers look backward rather than forecasting forward deterministically.',
      architectureFlow: [
        {
          layer: 'Client',
          component: 'React Native (Expo 55)',
          detail: 'Biometric auth, Personal vs Household scopes, financial calendar & draft confirmations.',
        },
        {
          layer: 'Core API',
          component: 'NestJS 11 Engines',
          detail: 'Integer-pence (minor unit) accounting, Safe-to-Spend v2, 24-month forecast & 0% BT simulator.',
        },
        {
          layer: 'Data & RLS',
          component: 'Supabase PostgreSQL 17',
          detail: '25+ tables with private-scope RLS isolation, couple ledger settlements & duplicate fingerprints.',
        },
        {
          layer: 'Local-First AI',
          component: 'Gemma 4 -> Ollama -> Cloud',
          detail: '3-tier privacy-first AI copilot with multimodal receipt capture & 100% human-in-the-loop drafts.',
        },
      ],
      engineeringDecisions: [
        'Stored every balance and transaction in integer minor units (pence) across DB and engines to eliminate floating-point rounding drift.',
        'Isolated deterministic financial engines from the AI layer so LLMs propose editable Draft Cards while backend math stays 100% auditable.',
        'Engineered a 3-tier AI routing fallback (Phone On-Device -> Mac Multi-Host Ollama -> Cloud BYOK) to keep sensitive bank data local whenever possible.',
      ],
    },
  },
  {
    matchTerms: ['fleet routing & maps microservice'],
    detail: {
      problemStatement:
        'Multiple commercial logistics backends needed high-volume Vehicle Routing Problem (VRP) solving, continuous road polylines, and geocoding without duplicating Google Maps billing logic or leaking cross-tenant API usage.',
      architectureFlow: [
        {
          layer: 'M2M Auth',
          component: '4096-bit RS256 Guard',
          detail: 'Asymmetric RSA JWT verification with dynamic multi-key public key loading per client tenant.',
        },
        {
          layer: 'Spatial API',
          component: 'NestJS 11 Orchestrator',
          detail: '24-stop parallel Google Routes API v2 chunking (~300ms) + optimizeTours VRP solver (1,000+ stops).',
        },
        {
          layer: 'Cache Layer',
          component: 'Supabase Geocoding Cache',
          detail: 'Persistent address-to-coordinate store with concurrency throttling to prevent duplicate API charges.',
        },
        {
          layer: 'Cost Ledger',
          component: 'Live GBP Billing Audit',
          detail: 'Non-blocking tiered volume pricing ledger attributing every Google Maps call to its tenant.',
        },
      ],
      engineeringDecisions: [
        'Replaced shared API keys with 4096-bit RS256 asymmetric M2M JWTs so client backends never hold verification secrets.',
        'Built persistent Supabase geocoding caching ahead of Google Geocoding calls to slash recurring tenant spend on repeat commercial addresses.',
        'Chunked sequential multi-stop routes into 24-waypoint parallel requests and stitched continuous polylines to bypass single-call waypoint caps.',
      ],
    },
  },
  {
    matchTerms: ['uk recycling operations'],
    detail: {
      problemStatement:
        'Managing 20+ Household Recycling Centres and transfer stations across UK regions required coordinating HGV vehicle-to-container physics, ADR hazardous-waste driver certifications, tipping hours, and paper-free daily site inspections.',
      architectureFlow: [
        {
          layer: 'Field Portal',
          component: 'Tablet Site Manager UI',
          detail: 'React 19 + Leaflet site maps, container fullness logging, and digital Site Diary inspections.',
        },
        {
          layer: 'DB Triggers',
          component: 'Supabase 24 Tables & RLS',
          detail: 'Automated PostgreSQL threshold collection triggers, 9-role RBAC, and UK BST/GMT safe archiving.',
        },
        {
          layer: 'AI Dispatch',
          component: '4-Agent Gemini + VRPTW',
          detail: 'Allocation -> Spatial -> Temporal -> Finalizer pipeline integrated over RS256 with Maps microservice.',
        },
        {
          layer: 'Compliance',
          component: 'PDF / CSV & Email Exports',
          detail: 'Printable load sheets, combined 7-day inspection PDFs, ExcelJS reports & automated Nodemailer delivery.',
        },
      ],
      engineeringDecisions: [
        'Enforced HGV-to-container physics (Hook Loaders, Wagon & Drag, Bulkers) and ADR hazardous-waste driver gating at the domain layer before routes are finalized.',
        'Decomposed transport planning into a 4-stage AI + deterministic VRPTW pipeline so hard legal constraints (tipping hours, visit caps) can never be hallucinated away.',
        'Backed regional and site siloing with 31 PostgreSQL migrations, strict Row-Level Security, and 348+ automated Jest & Vitest tests.',
      ],
    },
  },
  {
    matchTerms: ['voice ai legal intake'],
    detail: {
      problemStatement:
        'A UK SRA-regulated commercial law firm needed an accessible 24/7 Voice & Text legal intake assistant capable of natural real-time consultations, multilingual audit logs, strict prompt-injection defense, and exact voice-duration billing.',
      architectureFlow: [
        {
          layer: 'Voice Client',
          component: 'React 19 + Web Audio API',
          detail: '16kHz/24kHz PCM microphone capture/playback with mobile Screen Wake Lock resilience.',
        },
        {
          layer: 'Realtime Hub',
          component: 'NestJS 11 WsAdapter',
          detail: 'Bidirectional native WebSockets with leet-speak & base64 prompt-injection guardrails.',
        },
        {
          layer: 'Live Model',
          component: 'Google Gemini Live API',
          detail: 'Low-latency voice conversation + structured case extraction (practice area, urgency, summary).',
        },
        {
          layer: 'CRM & Audit',
          component: 'WAV Storage & Billing Ledger',
          detail: 'Server-side PCM-to-WAV upload, side-by-side translation, exact-second metering & Dynamics 365 readiness.',
        },
      ],
      engineeringDecisions: [
        'Calculated exact voice call duration directly from streamed PCM bytes (bytes / 48000) into an immutable usage ledger that survives hard lead deletion.',
        'Added input/output brand-compliance and obfuscation guardrails (normalizing leet-speak and base64 payloads) to meet SRA Transparency & Cyber Essentials Plus expectations.',
        'Persisted automated WAV call recordings alongside side-by-side multilingual transcripts so solicitors can audit any consultation quickly.',
      ],
    },
  },
  {
    matchTerms: ['commercial waste fleet optimization'],
    detail: {
      problemStatement:
        'A commercial waste operator running 30+ active trade rounds and a 50+ HGV fleet across 5,000+ customer sites needed instant CRM webhook ingestion, multi-depot route optimization, and a way to turn active collection corridors into new B2B sales leads.',
      architectureFlow: [
        {
          layer: 'Ingestion',
          component: 'Sub-20ms CRM Webhooks',
          detail: 'HTTP 202 rapid acknowledgement normalizing daily commercial job batches across 5,000+ sites.',
        },
        {
          layer: 'Operations',
          component: 'React 19 + TanStack Table',
          detail: 'Multi-depot orchestration across 5 UK hubs, container tracking (1100L/660L/FEL) & urgent infill.',
        },
        {
          layer: 'Routing',
          component: 'Google Maps + RS256 VRP',
          detail: '1-click multi-stop HGV/Eco routing with toll/ferry avoidance, SVG numbered pins & driver run sheets.',
        },
        {
          layer: 'Growth',
          component: 'B2B Prospect Radar',
          detail: 'Corridor-based commercial lead discovery along active rounds with ignore filters & pipeline tracking.',
        },
      ],
      engineeringDecisions: [
        'Decoupled CRM webhook receipt (HTTP 202 in <20ms) from downstream batch normalization so upstream CRM spikes never time out.',
        'Unified route optimization with a Commercial Prospects Radar so sales reps focus on high-density prospects directly along existing HGV routes.',
        'Built reversible undo workflows and unassigned-job pin clustering so transport planners can iterate rapidly during live morning dispatch.',
      ],
    },
  },
  {
    matchTerms: ['cv website & portfolio'],
    detail: {
      problemStatement:
        'Needed a fast, secure, production-grade personal portfolio and interactive CV platform demonstrating real full-stack NestJS 11 + React 19 + Supabase RLS engineering rather than a static template.',
      architectureFlow: [
        {
          layer: 'Frontend',
          component: 'React 19 Obsidian Studio',
          detail: 'Public CV, interactive /cv + live jsPDF preview, live /projects filter catalog & Admin CRUD.',
        },
        {
          layer: 'Backend API',
          component: 'NestJS 11 Microservice',
          detail: 'Vertical domain slices, strict DTO validation, JWKS/HS256 AuthGuard & Pino secret redaction.',
        },
        {
          layer: 'Database',
          component: 'Supabase PostgreSQL RLS',
          detail: 'Non-recursive is_admin() policies, GIN tech-stack indexes, URL CHECK constraints & contact inbox.',
        },
        {
          layer: 'Comms & AI',
          component: 'Resend HTTPS + Olivia AI',
          detail: 'Port-443 Resend contact delivery, live admin bell alerts & trained portfolio AI assistant.',
        },
      ],
      engineeringDecisions: [
        'Kept a single TypeScript source of truth for CV data so the Home timeline, /cv interactive page, and generated 2-page PDF never drift.',
        'Migrated contact delivery from Render-blocked SMTP to Resend HTTPS (port 443) backed by Supabase contact_messages persistence and admin notifications.',
        'Shipped automated Jest (unit & E2E) and Vitest + React Testing Library suites with strict CSP headers and zero-warning oxlint checks.',
      ],
    },
  },
];

export function getCaseStudyDetails(projectTitle: string): ProjectCaseStudyDetail | null {
  const normalizedTitle = projectTitle.toLowerCase();
  const match = FLAGSHIP_CASE_STUDIES.find((entry) =>
    entry.matchTerms.some((term) => normalizedTitle.includes(term)),
  );
  return match?.detail ?? null;
}
