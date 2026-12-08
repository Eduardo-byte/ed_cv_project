# PRD: CV & Portfolio Platform v2 — Full-Stack Olivia Template Rebuild, Pino Request Tracing Logger & Supabase Portfolio Catalog Expansion

**Status:** Completed (All Phases 1–7 Delivered & Verified End-to-End — Ready for Git Push & Render Deployment)  
**Created:** 2026-12-08  
**Author:** Eduardo Brito (with Antigravity AI Engineering Partner)  
**Target Repositories (Rebuilt In-Place — Preserving Git Remotes & Live Deployments):**
- **Frontend:** `ed_cv_project` (`https://github.com/Eduardo-byte/ed_cv_project` — Live on Render: `https://ed-cv-project.onrender.com`)
- **Backend:** `ed-cv-project-microservice` (`https://github.com/Eduardo-byte/ed-cv-project-microservice` — Live on Render: `https://ed-cv-project-microservice.onrender.com`)
- **Supabase:** `ed-cv-project-microservice/supabase` (Linked to live project `nmjrcisatahrigxedumx` — `"Eduardo-byte's Project"`, production)

**Reference Docs & Source Blueprints:**
- `../../web2/olivia-template/ed-project/AGENTS.md` — Template root full-stack contract
- `../../web2/olivia-template/ed-project/ed-project-backend/AGENTS.md` — NestJS 11 vertical-slice layering, security, migrations & Jest standards
- `../../web2/olivia-template/ed-project/ed-project-frontend/AGENTS.md` — React 19, TypeScript, Tailwind CSS 4, shadcn/ui, `oxlint` & Vitest standards
- `../ed-cv-project-microservice/docs/implement_logger.md` — High-Fidelity Pino Logger & Request Tracing Middleware blueprint
- `../../finance-app/DOCS/PRD.md` — Reference PRD format, governance & phased milestone structure
- **Surveyed Portfolio Projects for Supabase Catalog:**
  - `../../finance-app` & `../../finance-app-backend` (Finance App & Local-First AI Copilot)
  - `../../web2/google-tracking-maps-microservice` (Google Tracking & Maps Microservice)
  - `../../web2/ws-management-backend` & `../../web2/ws-management-frontend` (W&S Recycling Operations & AI Transport Platform)
  - `../../web2/elite-law-production` (Elite Law London — Voice AI Legal Assistant & CRM)
  - `../../web2/gaskells-production` (Gaskells Commercial Waste — Fleet Route Optimization & Prospect Radar)

---

## 1. Vision, Context & Target Full-Stack Architecture

### 1.1 Objective
Rebuild the live CV/Portfolio frontend (`ed_cv_project`) and API microservice (`ed-cv-project-microservice`) **in-place** onto the modern **Olivia Full-Stack Template** (**React 19 + TypeScript + Vite + Tailwind CSS 4 + shadcn/ui** & **NestJS 11 + TypeScript + Supabase Auth/RLS**), equip the backend with structured **Pino logging & HTTP request/response lifecycle tracing**, and expand the live Supabase `public.projects` catalog with **5 newly audited production and personal engineering projects** (plus updating the CV Website project entry to v2).

> **Core Principle:** Deliver a cohesive, enterprise-grade showcase of Eduardo Brito's full-stack architecture — combining a public, fast, Neo-Brutalist portfolio (`/` & `/projects`) with a real, JWT/RBAC-protected Admin Dashboard (`/dashboard/*`) for managing portfolio projects, zero client-exposed API keys, full automated test coverage on both sides, and zero downtime or data loss on the live Supabase database.

### 1.2 Confirmed Product & Architectural Decisions
1. **Public Portfolio + Template Admin Dashboard:**
   - `/` (Home CV) and `/projects` (Projects showcase) remain **100% public** for visitors and recruiters.
   - `/auth/*` (`/auth/login`, `/auth/register`, `/auth/reset-password`, `/auth/request-password-reset`, `/auth/callback`) and `/dashboard/*` (System Overview, Projects CRUD Manager, Settings, Notifications) adopt the Olivia template's Supabase Auth + `@Roles('admin')` workflow.
2. **Bold, Dynamic "Obsidian Studio" Design System (Replacing Template Wireframes):**
   - Replace the monochrome wireframe template aesthetic (`Preview Layout`, `WIREFRAME_SPEC`, stark black/white boxes) across every page (`/` Home, `/projects`, `/auth/*`, `/dashboard/*`, and all `src/components/ui/*` primitives) with a bold, dynamic, high-contrast **Obsidian Studio (Electric Indigo & Cyan)** UI/UX: deep obsidian surfaces (`#070B14`, `#0F172A`, `#162038`), luminous borders & ambient glow accents, Electric Indigo → Cyan brand gradients paired with Emerald/Amber/Violet/Rose semantic tokens, Space Grotesk + Plus Jakarta Sans + JetBrains Mono typography, `lucide-react` icons, zero emojis, WCAG AA contrast, and reduced-motion-safe interactions.
3. **Non-Destructive Database Hardening & Live Continuity:**
   - Preserve all **6 existing live rows** in `public.projects` (`nmjrcisatahrigxedumx`) — never drop or truncate existing production data.
   - Harden all tables (`users`, `notifications`, `projects`) with strict PostgreSQL Row-Level Security (RLS), `REVOKE ALL` from `anon` on private tables, non-recursive `SECURITY DEFINER` `public.is_admin()` helper, column-level update grants on `public.users`, URL scheme `CHECK` constraints (`http(s)://`) on `public.projects`, and GIN indexing on `technologies`.
   - Keep the `/api/v1` global API prefix so the existing GitHub Actions health monitor (`GET /api/v1/health/live`) continues passing without modification.
   - User authorized committing/pushing hardened Supabase migrations and catalog updates directly in Phase 7 once verified cleanly.
4. **Execution Sequence:**
   - **Part A (Phases 1–5):** Full-Stack Rebuild (Migrations → Backend NestJS → Frontend React 19 + Public Portfolio + Admin Projects CRUD)
   - **Part B (Phase 6):** Pino Structured Logger & Request Tracing Middleware (with secret redaction)
   - **Part C (Phase 7):** Live Supabase Push, 5 New Portfolio Projects + CV v2 Catalog Sync & Final End-to-End Verification

### 1.3 Target Full-Stack Architecture

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│              ed_cv_project — React 19 + TypeScript + Vite + Tailwind 4                 │
│                                                                                        │
│  PUBLIC REALM (No Auth Required — publicFetch)                                         │
│  • /          (Home: Hero, Photo, Download CV PDF via jsPDF, Skills, About, Contact)   │
│  • /projects  (Live Projects Grid, Type/Status/Keyword Filters, API Activity Log)      │
│                                                                                        │
│  AUTH & PROTECTED ADMIN REALM (Supabase PKCE Auth + authFetch)                         │
│  • /auth/{login, register, request-password-reset, reset-password, callback}           │
│  • /dashboard          (System Overview + Live Project Stats + Notification Drawer)    │
│  • /dashboard/projects (Admin Projects CRUD Manager — Create / Edit / Feature / Delete)│
│  • /dashboard/settings (Profile + Admin Team Management)                               │
└───────────────────────────────────────┬────────────────────────────────────────────────┘
                                        │ HTTPS REST (/api/v1/*)
                                        │ • Public reads & contact: publicFetch
                                        │ • Admin CRUD & profile:   authFetch (Bearer JWT)
                                        ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│         ed-cv-project-microservice — NestJS 11 + TypeScript (Render, Port 3001)        │
│                                                                                        │
│  GLOBAL PIPELINE                                                                       │
│  • Helmet Security Headers • Strict CORS (FRONTEND_URL) • ThrottlerGuard (100/min)     │
│  • RequestLoggerMiddleware (Phase 6: Pino + Pretty Banners + Secret Redaction)         │
│  • ValidationPipe (whitelist, forbidNonWhitelisted, transform) • AllExceptionsFilter   │
│  • Global AuthGuard (Supabase JWKS ES256/RS256) + RolesGuard (public.users.role)       │
│                                                                                        │
│  VERTICAL DOMAIN SLICES (Controller ──► Service ──► Repository ──► Mapper / DTO)       │
│  • HealthModule       (@Public)  GET /api/v1/health, /ready, /live                     │
│  • ContactModule      (@Public + @Throttle 5/15m) POST /api/v1/contact (Nodemailer)    │
│  • ProjectModule      (@Public GETs | @Roles('admin') POST/PATCH/DELETE)               │
│  • UserModule         (AuthGuard | @Roles('admin') invite/list/delete)                 │
│  • NotificationModule (AuthGuard GET /api/v1/notification)                             │
└───────────────────────────────────────┬────────────────────────────────────────────────┘
                                        │ Supabase service_role (SUPABASE_KEY)
                                        ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│            Supabase Cloud PostgreSQL (nmjrcisatahrigxedumx — Production)               │
│  • public.projects      (Existing 6 live rows preserved + 5 new projects + RLS)        │
│  • public.users         (Template auth profile sync triggers + hardened role grants)   │
│  • public.notifications (Template per-user alerts + RLS)                               │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Current Repository Audit, Gap Analysis & Preserved Assets

### 2.1 Current Shipped State vs. Target Olivia Template

| Layer / Area | Current Legacy State | Target Rebuild State | Risk / Gap Resolved |
| :--- | :--- | :--- | :--- |
| **Backend Framework** | Express 4 (untyped JS ES modules), manual `express-validator`, Winston, Swagger | NestJS 11 + TypeScript, `class-validator` global `ValidationPipe`, `AllExceptionsFilter`, strict vertical slices ("one file, one folder") | Eliminates untyped route handlers, inconsistent error envelopes, and duplicated validation |
| **Backend Auth & Security** | Static shared `x-api-key` exposed in frontend bundle (`VITE_API_KEY`); no admin auth | Global Supabase JWKS `AuthGuard` + `RolesGuard` (`public.users.role`), `@Public()` for portfolio reads/contact/health, `@Roles('admin')` for writes | Removes client-leaked API key and enables genuine server-enforced Admin CRUD |
| **Contact Email Safety** | Raw string interpolation into HTML email in `routes/contact.routes.js` | Dedicated `ContactModule` + `SendContactDto` + HTML entity escaping + plain-text alternative + `@Throttle(5 / 15m)` | Eliminates HTML injection risk in outbound emails |
| **Observability & Logging** | Morgan + Winston writing local files (`logs/`) | Phase 6: High-fidelity **Pino** logger (`src/utils/logger.ts`) + `requestLogger` middleware (`REQUEST/RESPONSE BEGIN/END` banners, `requestId`, `correlationId`, `Duration`, body truncation + **secret redaction**) | Unified observability standard matching Eduardo's other NestJS production services |
| **Frontend Stack & UI** | React 18 (untyped `.jsx`/`.js`), HeroUI, Tailwind 3, Framer Motion, Axios, MVP presenters, `ProjectCard` field mismatches (`githubUrl` vs `github_url`, missing `period`) | React 19 + TypeScript, Vite, Tailwind CSS 4, Neo-Brutalist shadcn/ui primitives, `oxlint`, `services/` + `authFetch`/`publicFetch`, Vitest + RTL | Fixes field-mapping bugs, removes heavy legacy dependencies, enforces type safety and XSS URL checks (`isSafeHttpUrl`) |
| **Automated Tests** | Backend: `"No tests configured"`; Frontend: none | Backend: Jest unit tests (`.spec.ts`) per layer + e2e guard tests + logger middleware tests; Frontend: Vitest + React Testing Library for services, utils, components & pages | Enforces full regression protection before every milestone sign-off |
| **Supabase Schema** | Only `public.projects` exists live (6 rows, no tracked `supabase/migrations`, no RLS); `users` & `notifications` absent (`404`) | Versioned, idempotent migrations under `supabase/migrations/` adding `users`, `notifications`, hardened role grants, and `projects` baseline + RLS (zero loss of 6 live rows) | Reproducible schema governance + strict least-privilege RLS |

### 2.2 Preserved Assets & Files (Never Deleted During In-Place Rebuild)
- **Git & Remotes:** `.git/` in both `ed_cv_project` (`Eduardo-byte/ed_cv_project`) and `ed-cv-project-microservice` (`Eduardo-byte/ed-cv-project-microservice`).
- **Environment Files:** Existing `.env` files in both repos (secrets preserved; new keys added cleanly).
- **Supabase Link:** `ed-cv-project-microservice/supabase/.temp/` (linked to `nmjrcisatahrigxedumx`).
- **CI / Health Monitor:** `ed-cv-project-microservice/.github/workflows/health-monitor.yml` (pings `https://ed-cv-project-microservice.onrender.com/api/v1/health/live` hourly) & `LICENSE`.
- **Documentation:** `ed-cv-project-microservice/docs/implement_logger.md` & `ed_cv_project/docs/PRD.md`.
- **Static Public Assets:** `ed_cv_project/public/your_image.jpeg` (profile photo) and `ed_cv_project/public/Eduardo_Brito_CV.pdf` (static fallback CV).
- **Live Database Records:** All 6 existing rows in `public.projects`.

### 2.3 Environment Variables Parity Checklist (Local `.env` & Render Production)

| Repo | Variable | Required For | Notes |
| :--- | :--- | :--- | :--- |
| **Backend** | `SUPABASE_URL` | Supabase client + JWKS `AuthGuard` | Already present in `.env` |
| **Backend** | `SUPABASE_KEY` | Supabase `service_role` client | **New (Manual):** Copy `service_role` key from Supabase project `nmjrcisatahrigxedumx` into `.env` and Render |
| **Backend** | `FRONTEND_URL` | Strict CORS + auth invite redirect | **New:** `http://localhost:5173` locally; `https://ed-cv-project.onrender.com` on Render (supports comma-separated list) |
| **Backend** | `PORT` | HTTP listener | Keep `3001` locally (Render injects `PORT`) |
| **Backend** | `EMAIL_USER`, `EMAIL_PASS` | Contact form Nodemailer Gmail SMTP | Already present in `.env` |
| **Backend** | `LOG_LEVEL`, `SERVICE_NAME`, `MAX_LOG_BODY_LENGTH` | Phase 6 Pino logger & request tracer | Defaults: `info` (or `debug` locally), `ed-cv-project-microservice`, `500` |
| **Frontend** | `VITE_SUPABASE_URL` | Supabase PKCE auth client | **New:** Same `SUPABASE_URL` as backend |
| **Frontend** | `VITE_SUPABASE_KEY` | Supabase public anon key | **New:** Same `SUPABASE_ANON_KEY` (public) |
| **Frontend** | `VITE_BACKEND_URL` | API base URL for `authFetch`/`publicFetch` | **New:** `http://localhost:3001/api/v1` locally; `https://ed-cv-project-microservice.onrender.com/api/v1` on Render |

---

## 3. Mandatory Governance, Engineering & Security Rules

1. **Plan Before Code:** No source code changes until this PRD is reviewed and approved.
2. **One Task / Milestone at a Time:** Implement one milestone per pass, run all verification checks, update docs and completed-tasks logs, output a git-ready Summary + Description, and end with:
   `Confirm if you want me to move to the next task.`
3. **Completed Tasks Logs (Human Frontend QA Mandatory):**
   - Backend log: `ed-cv-project-microservice/docs/backend-completed-tasks.md`
   - Frontend log: `ed_cv_project/docs/frontend-completed-tasks.md`
   - **Every entry on both logs MUST include step-by-step instructions explaining how to test the changes on the frontend as a software user and human**, with zero secrets printed.
4. **Backend Architecture Discipline (`ed-project-backend/AGENTS.md`):**
   - Strict vertical slice per domain (`controllers/<domain>/`, `services/<domain>/`, `repositories/<domain>/`, `mappers/<domain>/`, `exceptions/<domain>/`, `module/<domain>/`, `models/<domain>.dto.ts`).
   - "One file, one folder" under all domain layer directories; `models/` stays flat.
   - Only Repositories touch `SUPABASE_CLIENT`; Mappers are pure snake_case ↔ camelCase functions; Controllers stay thin with DTO validation; throw domain `<Domain>Exception`.
   - Zero `any` in new code; full-word variable names (no abbreviations beyond `idx`, `err`, `id`, `dto`, `url`).
   - Mandatory `.spec.ts` unit test for every controller, service, repository, mapper, DTO, and middleware created or modified.
   - **Logger Security Rule (Phase 6):** `requestLogger` MUST redact `authorization`, `cookie`, `set-cookie`, `x-api-key`, `password`, `token`, and `secret` fields before printing headers or bodies so JWTs and credentials never appear in logs.
5. **Frontend Architecture Discipline (`ed-project-frontend/AGENTS.md`):**
   - Component-driven pages; no `.tsx` page file may exceed **500 lines** (target <150 lines per feature component).
   - Named exports for all pages and components; typed `Props` interfaces; zero `any`; full-word names.
   - `services/` is the sole layer talking to the backend (`authFetch` / `publicFetch`) or Supabase; components never call `fetch` or Supabase directly.
   - Validate all external URLs (`githubUrl`, `liveUrl`, `imageUrl`) through `isSafeHttpUrl` to block `javascript:` XSS sinks; zero `dangerouslySetInnerHTML`.
   - Plain, warm, 5th-grade-readable copy addressing the user as `"you"`; **zero emojis** anywhere in UI copy, logs, or code (use `lucide-react` icons only).
   - Every data-driven view handles **loading**, **error** (via `sonner` `toast.error`), and **empty** states explicitly.
   - Mandatory Vitest + React Testing Library `*.test.ts(x)` tests shipped in the same milestone as the code.

---

## 4. Database Schema, Migrations & Surveyed Portfolio Projects Catalog

### 4.1 Versioned SQL Migrations (`ed-cv-project-microservice/supabase/migrations/`)
All migrations are strictly additive/idempotent (`IF NOT EXISTS`, `CREATE OR REPLACE`) to guarantee **zero impact on the 6 live rows in `public.projects`**:

1. `20260615000000_create_users_table.sql` — Idempotent template `public.users`, `user_role`, `user_status`, RLS, `REVOKE ALL FROM anon`, `service_role` grant, and `auth.users` sync triggers (`handle_new_user`, `handle_updated_user`, `handle_first_login`, `update_updated_at_column`).
2. `20260626103522_notification.sql` — Idempotent template `public.notifications`, `notification_type`, indexes (`idx_notifications_user_id`, `idx_notifications_user_unread`), RLS, `REVOKE ALL FROM anon`, `service_role` grant, and user/admin policies.
3. `20260831000000_harden_user_roles.sql` — Hardens `handle_new_user()` to always default to `'user'` / `'pending'`, restricts `authenticated` table updates strictly to `(first_name, last_name, phone_number)`, and adds the non-recursive `SECURITY DEFINER` helper `public.is_admin()` (`SET search_path = public`) for clean RLS checks across all tables.
4. `20261208000000_projects_baseline_and_rls.sql` — Idempotent baseline mirroring the exact 17 live `public.projects` columns (`id`, `title`, `description`, `project_type`, `status`, `technologies`, `features`, `metrics`, `start_date`, `end_date`, `github_url`, `live_url`, `image_url`, `priority`, `is_featured`, `created_at`, `updated_at`), performance + GIN (`technologies`) indexes, `updated_at` trigger, `http(s)://` URL scheme `CHECK` constraints, `ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY`, `REVOKE ALL FROM anon, authenticated`, `GRANT SELECT TO anon, authenticated`, `GRANT INSERT, UPDATE, DELETE TO authenticated`, `GRANT ALL TO service_role`, public `SELECT` policy, and `public.is_admin()` write policies (`INSERT`/`UPDATE`/`DELETE`).
5. `20261208000001_seed_new_portfolio_projects.sql` *(Phase 7)* — Idempotent upsert (checking `WHERE NOT EXISTS (SELECT 1 FROM public.projects WHERE title = ...)`) inserting the 5 newly surveyed projects (with NDA-safe anonymized enterprise titles) and updating the existing `CV Website & Portfolio` entry to reflect the rebuilt v2 stack.

### 4.2 Existing Live Projects in Supabase (Preserved — 6 Rows)
| Priority | Title | Type | Status | Action in Phase 7 |
| :---: | :--- | :--- | :--- | :--- |
| `0` | DJ Request App Backend API | `personal` | `in_progress` | Keep untouched (adjust priority order if desired) |
| `1` | Olivia AI Platform Infrastructure | `company` | `completed` | Keep untouched |
| `2` | OliviaAI Crypto Platform & Gaming | `company` | `completed` | Keep untouched |
| `3` | Enterprise Microservices Architecture | `company` | `completed` | Keep untouched |
| `4` | CV Website & Portfolio | `personal` | `in_progress` | **Update to v2 (`completed`)** after rebuild |
| `5` | DJ Request Platform | `personal` | `in_progress` | Keep untouched |

### 4.3 Newly Surveyed Projects to Add to Supabase `public.projects` (Phase 7)

All summaries, technologies, features, metrics, and timelines below were extracted directly from the live repositories and PRDs on disk. Private company/client repositories omit `github_url` (`null`) so public visitors never hit broken 404 links; personal public GitHub repositories include their live `github_url`.

---

#### Project 1: Finance App — Couples Financial Planning & Local-First AI Copilot
- **Source Repos:** `/Desktop/finance-app` & `/Desktop/finance-app-backend`
- **`project_type`:** `personal` | **`status`:** `completed` | **`is_featured`:** `true` | **`priority`:** `10`
- **`start_date`:** `2026-05-31` | **`end_date`:** `2026-12-08`
- **`github_url`:** `https://github.com/Eduardo-byte/finance-app` | **`live_url`:** `null`
- **Summary (`description`):**
  > Full-stack personal and couples forward-looking financial planning platform built with React Native (Expo 55), NestJS 11, and Supabase PostgreSQL 17. Uses integer minor-unit accounting (pence) and deterministic backend engines to compute payday-cycle Safe-to-Spend, 24-month cash flow forecasts, debt payoff & 0% balance transfer simulations, local UK bank statement imports, and a multi-tier Local-First AI Financial Copilot with 100% human-in-the-loop draft confirmations.
- **`technologies`:**
  `["React Native", "Expo 55", "TypeScript", "NestJS 11", "Supabase", "PostgreSQL 17", "Zustand", "Pino", "Ollama", "Gemma 4", "LiteRT-LM / AI Edge", "Gemini API", "OpenAI API", "Jest"]`
- **`features`:**
  - Deterministic integer-pence (minor unit) accounting with strict PostgreSQL RLS and `scope = 'private'` shield
  - Personal vs Household view isolation with Agreed Financial Responsibility vs Reimbursable Split couple ledger and atomic settlements
  - Payday-cycle Safe-to-Spend v2 engine with UK weekend/bank-holiday adjustment and expandable formula breakdown
  - Financial Calendar with daily projected running balance, low-buffer warnings, and 1-to-1 planned-event reconciliation
  - Debt & Credit Management with 0% promotional APR countdowns, loan-completion disposable recovery, and 0% Balance Transfer Simulator
  - Savings & Emergency Fund resilience tracking (months of coverage) and non-destructive Holiday Temporary Budget Overrides
  - 24-month deterministic Cash Flow Forecast (optimistic / expected / conservative) and 13-type isolated What-If Scenario Simulator
  - Privacy-first local UK Bank Statement Importer (HSBC, Chase, Revolut CSV/PDF) with duplicate fingerprinting and balance reconciliation
  - 3-tier Local-First AI Copilot (Phone On-Device Gemma 4 E2B/E4B & AICore → Mac Multi-Host Ollama → Active Cloud LLMs) with 100% editable Draft Cards, multimodal receipt scanning, biometric sign-in, and BYOK governance
- **`metrics`:**
  `{ "architecture": "Expo 55 + NestJS 11", "tables": "25+ RLS", "forecast_horizon": "24 Months", "ai_tiers": "Phone + Mac + Cloud", "tests": "127+ Passing" }`

---

#### Project 2: Multi-Tenant Fleet Routing & Maps Microservice
- **Source Repo:** `/Desktop/web2/google-tracking-maps-microservice` *(NDA-safe enterprise title)*
- **`project_type`:** `company` | **`status`:** `completed` | **`is_featured`:** `true` | **`priority`:** `11`
- **`start_date`:** `2026-05-12` | **`end_date`:** `2026-11-26`
- **`github_url`:** `null` *(private organization repo)* | **`live_url`:** `null`
- **Summary (`description`):**
  > Centralized, multi-tenant NestJS 11 spatial computing, Vehicle Routing Problem (VRP) optimization, and API cost-tracking microservice serving commercial fleet and logistics backends. Unifies Google Cloud Route Optimization API (`optimizeTours`), Google Routes API v2 sequential chunking, persistent Supabase geocoding caching, RS256 asymmetric machine-to-machine authentication, and live GBP tiered cost attribution per client tenant.
- **`technologies`:**
  `["NestJS 11", "TypeScript", "Google Routes API v2", "Google Route Optimization API (VRP)", "Google Geocoding API", "Supabase", "PostgreSQL", "RS256 RSA JWT", "Pino", "Swagger/OpenAPI", "PapaParse", "Jest"]`
- **`features`:**
  - Enterprise Vehicle Routing Problem (VRP) solver via Google Cloud `optimizeTours` supporting 100+ stops per vehicle and 1,000+ daily stops with depot, vehicle capacity, and shift constraints
  - Google Routes API v2 (`computeRoutes`) sequential multi-chunk waypoint batching (24-stop parallel chunks) with continuous road polyline stitching
  - Persistent Supabase geocoding cache (`geocoded_addresses`) with concurrency throttling and in-memory fallback to eliminate duplicate Google API charges
  - Multi-tenant RS256 Asymmetric RSA JWT machine-to-machine guard (`JwtRsaGuard`) with dynamic multi-key public key loading
  - Dynamic GBP (£) tiered volume pricing engine and non-blocking Supabase audit ledger (`mapping_api_usage_logs`) attributing every call to its requesting tenant
  - Direct JSON and multi-part CSV trade-dataset ingestion endpoints with full interactive Swagger/OpenAPI documentation and Pino request tracing
- **`metrics`:**
  `{ "daily_capacity": "1,000+ Stops", "route_latency": "~300ms", "auth": "4096-bit RS256", "billing": "Live GBP Ledger", "multi_tenant": "Yes" }`

---

#### Project 3: UK Recycling Operations & AI Transport Dispatch Platform
- **Source Repos:** `/Desktop/web2/ws-management-backend` & `/Desktop/web2/ws-management-frontend` *(NDA-safe enterprise case study — client & council names anonymized)*
- **`project_type`:** `company` | **`status`:** `completed` | **`is_featured`:** `true` | **`priority`:** `12`
- **`start_date`:** `2026-04-28` | **`end_date`:** `2026-12-08`
- **`github_url`:** `null` *(private organization repo)* | **`live_url`:** `null`
- **Summary (`description`):**
  > Enterprise full-stack waste management, fleet dispatch, and site compliance platform built for a major UK recycling operator serving 20+ Household Recycling Centres and Transfer Stations across multiple UK regions. Combines a React 19 + TypeScript operational command centre, tablet Site Manager Portal, NestJS 11 backend, 4-agent Gemini AI & VRPTW route planner, automated PostgreSQL threshold dispatch triggers, and digital Site Diary & weekly inspection reporting.
- **`technologies`:**
  `["React 19", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Leaflet", "NestJS 11", "Supabase", "PostgreSQL", "Google Gemini AI", "RS256 JWT", "ExcelJS", "jsPDF", "Nodemailer", "Pino", "Vitest", "Jest"]`
- **`features`:**
  - 4-Agent Gemini AI & VRPTW dispatch pipeline (`Allocation → Spatial → Temporal → Finalizer`) integrated via RS256 with a centralized fleet routing microservice
  - HGV vehicle-to-container physics enforcement (Hook Loaders, Wagon & Drag two-bin trailers, Bulkers) and legal ADR hazardous-waste driver gating
  - Disposal facility tipping-hour validation, daily visit caps, and UK BST/GMT timezone-safe nightly job archiving & historical grid snapshots
  - Tablet-optimized Site Manager Portal triggering automatic PostgreSQL collection jobs when containers cross occupancy thresholds
  - Multi-region operational job matrices with third-party collection tracking, printable load sheets, and interactive Leaflet site & container mapping
  - Digital Site Diary, Site Calendar & daily/weekly site inspection forms with 1-click CSV, combined 7-day PDF, and automated email exports
  - Multi-tenant 9-role RBAC & regional/site data siloing backed by 24 PostgreSQL tables, 31 migrations, and strict Row-Level Security
- **`metrics`:**
  `{ "sites": "20+ UK HRCs", "architecture": "Multi-Region SaaS", "tables": "24 + 31 Migrations", "tests": "348+ Automated", "roles": "9 RBAC Roles" }`

---

#### Project 4: Voice AI Legal Intake & CRM Platform (UK Law Firm)
- **Source Repo:** `/Desktop/web2/elite-law-production` *(NDA-safe enterprise case study — client firm name anonymized)*
- **`project_type`:** `company` | **`status`:** `completed` | **`is_featured`:** `true` | **`priority`:** `13`
- **`start_date`:** `2026-08-10` | **`end_date`:** `2026-11-03`
- **`github_url`:** `null` *(private organization repo)* | **`live_url`:** `null`
- **Summary (`description`):**
  > Production AI legal intake, real-time bidirectional Voice AI consultation, and CRM admin platform engineered for a UK SRA-regulated commercial law firm. Built with React 19, TypeScript, Tailwind CSS 4, NestJS 11, native WebSockets, Google Gemini Live API, and Supabase — featuring 16kHz/24kHz PCM audio streaming, automated WAV call recording, side-by-side multilingual transcript translation, prompt-injection guardrails, exact-second voice usage metering, and Microsoft Dynamics 365 CRM readiness.
- **`technologies`:**
  `["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "shadcn/ui", "NestJS 11", "WebSockets (ws)", "Google Gemini Live API", "Web Audio API (PCM/WAV)", "Supabase", "PostgreSQL", "Nodemailer", "Pino", "Vitest", "Jest"]`
- **`features`:**
  - Real-time bidirectional Voice AI legal intake assistant streaming 16kHz/24kHz PCM audio over native NestJS `WsAdapter` with mobile Screen Wake Lock resilience
  - Automated server-side PCM-to-WAV call recording uploaded to Supabase Storage with structured Gemini LLM case metadata extraction (practice area, urgency, summary, callback slot)
  - Side-by-side multilingual transcript translation in conversation audit logs with automated historical backfill tooling
  - Input/output prompt-injection & brand-compliance guardrails (leet-speak normalization and base64 obfuscation scanning)
  - Exact-second voice call metering (`bytes / 48000`) persisted to an immutable billing ledger preserving usage audits even after hard lead deletion
  - Customizable Lead Form Collector with automated instant Nodemailer lead & consultation-summary email alerts and Microsoft Dynamics 365 CRM / Copilot compatibility
  - Admin CRM Suite with server-side pagination, bulk purge, Knowledge Base scraping/management, Playground Voice/Text testing, Quick-Fix training loop, and SRA Transparency Rules + Cyber Essentials Plus compliance
- **`metrics`:**
  `{ "audio_pipeline": "16/24kHz PCM → WAV", "metering": "Exact-Second Ledger", "compliance": "SRA + Cyber Essentials+", "translation": "Side-by-Side Multilingual", "crm": "Dynamics 365 Ready" }`

---

#### Project 5: Commercial Waste Fleet Optimization & B2B Prospect Radar
- **Source Repos:** `/Desktop/web2/gaskells-production` *(NDA-safe enterprise case study — client name, depot street address & private portal URL omitted)*
- **`project_type`:** `company` | **`status`:** `completed` | **`is_featured`:** `true` | **`priority`:** `14`
- **`start_date`:** `2026-08-19` | **`end_date`:** `2026-11-02`
- **`github_url`:** `null` *(private organization repo)* | **`live_url`:** `null` *(private client portal)*
- **Summary (`description`):**
  > Full-stack commercial waste operations, Google Maps route optimization, and B2B Prospect Radar platform engineered for a large UK commercial waste operator managing 5,000+ customer sites, 30+ active trade rounds, and a 50+ HGV fleet across multiple regional hubs. Built with React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Google Maps JS API, NestJS 11, and Supabase — featuring sub-20ms CRM webhook ingestion, multi-depot route solving, unassigned-job clustering, and route-corridor lead discovery.
- **`technologies`:**
  `["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "shadcn/ui", "Google Maps JS API", "TanStack Table", "NestJS 11", "Supabase", "PostgreSQL", "RS256 JWT", "Pino", "Vitest", "Jest"]`
- **`features`:**
  - High-throughput CRM Webhook ingestion (`HTTP 202` in `<20ms`) normalizing daily commercial job batches across 5,000+ customer sites and 30+ active trade rounds
  - 1-click multi-stop Google Routes API v2 route optimization via RS256-authenticated calls to a centralized routing microservice with HGV/Eco profiles and toll/ferry avoidance
  - Dynamic multi-depot resolution across 5 regional UK hubs with interactive Google Map polylines, numbered SVG pins, and printable driver run sheets
  - Unassigned job clustering, pin stacking, urgent infill dispatch, and reversible undo workflows
  - Commercial Prospects Radar discovering nearby B2B leads along active collection corridors with Day/Round filtering, permanent `IGNORED` exclusion, and lead pipeline tracking
  - Full Customer Sites, Bins & Containers (1100L Eurobins, 660L, FEL, prepaid sacks), Fleet (50+ HGV trucks & regional depots), Webhooks, and Site Manager modules
- **`metrics`:**
  `{ "customer_sites": "5,000+", "active_rounds": "30+ Rounds", "fleet": "50+ HGV Trucks", "webhook_latency": "< 20ms (202)", "regions": "5 UK Hubs" }`

---

#### Project 6 *(Updated Existing Row)*: CV Website & Portfolio (v2)
- **Existing Row ID:** `610671d3-4da2-41a9-96bd-93ca1007a200`
- **`project_type`:** `personal` | **`status`:** `completed` | **`is_featured`:** `true` | **`priority`:** `4`
- **`start_date`:** `2024-12-01` | **`end_date`:** `2026-12-08`
- **`github_url`:** `https://github.com/Eduardo-byte/ed_cv_project` | **`live_url`:** `https://ed-cv-project.onrender.com`
- **Updated Summary (`description`):**
  > Full-stack personal CV, portfolio showcase, and admin management platform rebuilt on React 19, TypeScript, Tailwind CSS 4, Neo-Brutalist shadcn/ui, NestJS 11, and Supabase PostgreSQL. Features dynamic jsPDF CV generation, live filtered project showcase, rate-limited Nodemailer contact flow, Pino structured HTTP request/response tracing, Supabase JWKS + RBAC admin dashboard with full Projects CRUD, and full Jest/Vitest test coverage.
- **Updated `technologies`:**
  `["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "shadcn/ui", "NestJS 11", "Supabase", "PostgreSQL", "Pino", "Nodemailer", "jsPDF", "Vitest", "Jest"]`

---

## 5. API Contract & Frontend Route / Component Architecture

### 5.1 Backend REST API Surface (`ed-cv-project-microservice`, Global Prefix `/api/v1`)

| Domain | Method & Path | Guard / Rate Limit | Purpose |
| :--- | :--- | :--- | :--- |
| **Health** | `GET /api/v1/health` | `@Public()` | Full service status (`healthy \| degraded \| unhealthy`), DB + Email probe, uptime, heap memory |
| **Health** | `GET /api/v1/health/ready` | `@Public()` | Database readiness probe (`200` / `503`) |
| **Health** | `GET /api/v1/health/live` | `@Public()` | Liveness probe (keeps `.github/workflows/health-monitor.yml` green) |
| **Contact** | `POST /api/v1/contact` | `@Public()` + `@Throttle(5 / 15m)` | Validates `SendContactDto`, escapes HTML, sends email via Nodemailer |
| **Projects** | `GET /api/v1/projects` | `@Public()` | List projects with optional `type`, `status`, `featured`, `limit`, `offset` filters |
| **Projects** | `GET /api/v1/projects/featured` | `@Public()` | Featured projects ordered by priority & creation date |
| **Projects** | `GET /api/v1/projects/stats` | `@Public()` | Aggregate counts (`total`, `completed`, `inProgress`, `planned`, `archived`, `featured`, `company`, `personal`, `freelance`) |
| **Projects** | `GET /api/v1/projects/search?q=` | `@Public()` | Keyword search across title and description with optional `type` & `limit` |
| **Projects** | `GET /api/v1/projects/type/:type` | `@Public()` | Projects filtered by `company \| personal \| freelance` |
| **Projects** | `GET /api/v1/projects/:id` | `@Public()` | Single project by UUID (`ParseUUIDPipe`) |
| **Projects** | `POST /api/v1/projects` | `AuthGuard` + `@Roles('admin')` | Create new project (`CreateProjectDto`) |
| **Projects** | `PATCH /api/v1/projects/:id` | `AuthGuard` + `@Roles('admin')` | Partial update of project (`UpdateProjectDto`) |
| **Projects** | `DELETE /api/v1/projects/:id` | `AuthGuard` + `@Roles('admin')` | Delete project by UUID (`ParseUUIDPipe`) |
| **Users** | `GET /api/v1/users/me` | `AuthGuard` | Authoritative caller profile & role from `public.users` |
| **Users** | `GET /api/v1/users/all` | `AuthGuard` + `@Roles('admin')` | List workspace users |
| **Users** | `POST /api/v1/users/invite` | `AuthGuard` + `@Roles('admin')` | Invite new user via Supabase Admin SDK |
| **Users** | `DELETE /api/v1/users/:id` | `AuthGuard` + `@Roles('admin')` | Remove user |
| **Notifications** | `GET /api/v1/notification` | `AuthGuard` | Fetch current user's notifications |

### 5.2 Frontend Route & Modular Component Architecture (`ed_cv_project`, Every `.tsx` < 500 Lines)
- **`/` (`Home.tsx` — Public):** `PortfolioHeader`, `HeroSection` (`/your_image.jpeg`, Download CV PDF, View Projects, `SocialLinks`), `SkillsSection` (`SkillCard`), `AboutSection`, `ContactSection` (`ContactForm` + Quick Info + `SocialLinks`).
- **`/projects` (`Projects.tsx` — Public):** `PortfolioHeader`, `ProjectFilters` (Type, Status, Search, Refresh), `ApiActivityLog` (live NestJS → Supabase call telemetry), `ProjectCard` grid with explicit loading / error / empty states.
- **`/auth/*` (Template Auth):** `Login`, `Register`, `RequestPasswordReset`, `ResetPassword`, `AuthCallback` (authenticated users redirect to `/dashboard`).
- **`/dashboard/*` (Protected `DashboardLayout`):**
  - `/dashboard` (`Dashboard.tsx` — System Overview + Live Project Stats cards + Analytics)
  - `/dashboard/projects` (`DashboardProjects.tsx` — `ProjectTable` + `ProjectFormModal` for admin Create/Edit/Toggle Featured/Delete)
  - `/dashboard/settings` (`Settings.tsx` — `PersonalInfoSection` + `TeamSection`)

---

## 6. Unified Phased Roadmap, Milestones & Dependencies

Execution strictly follows **Part A (Rebuild) → Part B (Logger) → Part C (Supabase Push & Portfolio Updates)**, **one milestone at a time**, stopping for explicit confirmation after every milestone.

---

### PART A: FULL-STACK REBUILD ON OLIVIA TEMPLATE (Phases 1–5)

#### 🟢 Phase 1: Supabase Migrations & Local Config Baseline *(Target: `ed-cv-project-microservice/supabase`)* — *Done*
- [x] **Milestone 1.1: Supabase Config & Docs Setup (Preserving Live Link)**
  - Copy template `config.toml`, `INSTRUCTIONS.md`, `README.md`, and `SECURITY.md` into `ed-cv-project-microservice/supabase/` while preserving existing `supabase/.temp/` (`nmjrcisatahrigxedumx`).
- [x] **Milestone 1.2: Safe Non-Destructive Versioned SQL Migrations**
  - Create `20260615000000_create_users_table.sql`, `20260626103522_notification.sql`, `20260831000000_harden_user_roles.sql`, and `20261208000000_projects_baseline_and_rls.sql` (preserving all 6 existing rows in `public.projects`).
  - Verified with `supabase db push --remote --dry-run` (zero warnings, exit 0; remote push executes in Phase 7).

#### 🟢 Phase 2: Backend Rebuild on NestJS 11 Template *(Target: `ed-cv-project-microservice` | Depends on: Phase 1)* — *Done*
- [x] **Milestone 2.1: NestJS 11 Template Scaffold, Auth, Users & Notifications**
  - Replace legacy Express source files (`server.js`, `cluster.js`, `routes/`, `config/`, `middleware/`, `repositories/`, `services/`, `validators/`, `scripts/`, `database/`, `logs/`) with the NestJS 11 template (`src/main.ts` with `app.setGlobalPrefix('api/v1')` + multi-origin `FRONTEND_URL`, `AppModule`, `AuthModule`, `SupabaseModule`, `SupabaseAdminModule`, `UserModule`, `NotificationModule`, `AllExceptionsFilter`, `AGENTS.md`, `.agents/skills/`, Jest/ESLint/TS configs).
  - Preserve `.git/`, `.env`, `.github/workflows/health-monitor.yml`, `LICENSE`, `supabase/`, `docs/implement_logger.md`.
  - Add `nodemailer` + `@types/nodemailer` and Render-compatible `start:prod` / `prod` scripts to `package.json`; update `.env.example` and `.gitignore`.
  - **Gate:** `npm install && npm run build && npm test && npm run test:e2e` pass (`2` unit suites / `6` tests + `1` e2e suite).
- [x] **Milestone 2.2: `health` & `contact` Vertical Slices**
  - Build `health` domain (`controllers/health/`, `services/health/`, `repositories/health/`, `exceptions/health/`, `module/health/`) exposing `@Public()` `GET /api/v1/health`, `/ready`, `/live`.
  - Build `contact` domain (`models/contact.dto.ts`, `controllers/contact/`, `services/contact/`, `exceptions/contact/`, `module/contact/`) exposing `@Public()` `@Throttle(5 / 15m)` `POST /api/v1/contact` with Nodemailer Gmail SMTP and HTML entity escaping.
  - Register in `AppModule` + add `.spec.ts` unit tests for every file + e2e checks.
  - **Gate:** `npm run build && npm test && npm run test:e2e` pass (`8` unit suites / `31` tests + `1` e2e suite / `3` tests).
- [x] **Milestone 2.3: `project` Vertical Slice (Public Reads + Admin CRUD)**
  - Build `project` domain strictly following `nestjs-crud-domain` & `nestjs-role-guard`: `models/project.dto.ts`, `mappers/project/project.mapper.ts` (all 17 live columns), `exceptions/project/project.exception.ts`, `repositories/project/project.repository.ts`, `services/project/project.service.ts`, `controllers/project/project.controller.ts`, `module/project/project.module.ts`.
  - Register in `AppModule`; add `.spec.ts` unit tests for controller, service, repository, mapper, DTO + `test/project.e2e-spec.ts` verifying public GETs and `401`/`403` guard rejection on unauthenticated/non-admin writes.
  - **Gate:** `npm run build && npm test && npm run test:e2e` pass (`13` unit suites / `56` tests + `2` e2e suites / `8` tests).

#### 🟢 Phase 3: Frontend Rebuild Scaffold, Vitest & Service Layer *(Target: `ed_cv_project` | Depends on: Phase 2)* — *Done*
- [x] **Milestone 3.1: React 19 + TypeScript + Tailwind 4 + shadcn/ui Scaffold & Vitest Setup**
  - Replace legacy JS/HeroUI/MVP files (`src/models/`, `src/presenters/`, `src/config/`, `tailwind.config.js`, `postcss.config.js`, `vite.config.js`, `eslint.config.js`, `*.jsx`, `*.js`) with the Olivia React 19 + TS + Tailwind 4 + shadcn/ui + `oxlint` template while preserving `.git/`, `.env`, `public/your_image.jpeg`, `public/Eduardo_Brito_CV.pdf`, and `docs/PRD.md`.
  - Fix `src/App.css` so public portfolio routes scroll natively while `DashboardLayout` keeps its full-viewport internal scroll container.
  - Install `jspdf` + Vitest & React Testing Library (`vitest`, `@vitest/coverage-v8`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, `src/test/setup.ts`); update `index.html` and `.env.example`; add baseline `services/validate.service.test.ts`.
  - **Gate:** `npm install && npm run lint && npm run build && npm test` pass (`0` errors, `1` Vitest file / `4` tests).
- [x] **Milestone 3.2: Domain Types, Services, Validation, URL Safety & Typed CV PDF Generator**
  - Create `src/types/project.type.ts`, `src/types/contact.type.ts`, `src/types/portfolio.type.ts`.
  - Create `services/projects.service.ts` (`publicFetch` reads + `authFetch` admin writes) and `services/contact.service.ts` (`publicFetch` contact submission).
  - Extend `services/validate.service.ts` (`validateContactForm`, `detectSpam`), `src/lib/utils.ts` (`isSafeHttpUrl`, `formatProjectPeriod`), and create `src/lib/cvPdf.ts` (typed `jsPDF` CV generator + static PDF fallback).
  - Ship matching `*.test.ts` unit tests for every service and utility.
  - **Gate:** `npm run lint && npm run build && npm test` pass (`0` errors, `5` Vitest files / `23` tests).

#### 🟢 Phase 4: Public Portfolio Pages (`/` Home & `/projects`) & Obsidian Studio UI/UX *(Target: `ed_cv_project` | Depends on: Phase 3)* — *Done*
- [x] **Milestone 4.1: Public Home CV Page (`/`) & Portfolio Components**
  - Consulted `modern-web-guidance` (`forms`, `navbar`, `optimize-image-priority`) before authoring UI markup/CSS.
  - Built `src/components/portfolio/`: `PortfolioHeader.tsx`, `HeroSection.tsx`, `SkillsSection.tsx`, `SkillCard.tsx`, `AboutSection.tsx`, `ContactSection.tsx`, `ContactForm.tsx`, `SocialLinks.tsx` and composed `src/pages/Home.tsx` (wired `/` publicly in `src/App.tsx`, extracted shared `scrollToSection` into `src/lib/utils.ts`).
  - Shipped component & page tests (`Home.test.tsx`, `ContactForm.test.tsx`, `PortfolioHeader.test.tsx`, updated `utils.test.ts`).
  - **Gate:** `npm run lint && npm run build && npm test` pass (`0` errors, `8` Vitest files / `35` tests).
- [x] **Milestone 4.1b: Full Frontend "Obsidian Studio" UI/UX Redesign & Browser Audit**
  - Replaced all template monochrome wireframe styling across `index.html`, `vite.config.ts`, `src/App.css`, all 11 `src/components/ui/*` primitives, split-screen `AuthLayout` + all 5 auth pages (`/auth/*`), all public Home portfolio components, `DashboardLayout`, `Dashboard`, `AnalyticsMetrics`, `Settings`, `PersonalInfoSection`, `TeamSection`, `PageHeader`, `PageState`, and `App.tsx`.
  - Fixed CSP `connect-src` subpath blocking via clean origin injection in `vite.config.ts`, fixed sticky header scrolling (`overflow-x: clip`), removed `"NA NA"` fallback strings, and resolved all pre-existing `oxlint` warnings (`0` warnings / `0` errors).
  - Shipped `AuthPages.test.tsx` & `WorkspacePages.test.tsx` (`10` Vitest files / `42` tests passing) and visually verified every route (desktop `1440x900` + mobile `390x844`) live in Chrome via `/browser`.
  - **Gate:** `npm run lint && npm run build && npm test` pass + live `/browser` audit confirmed zero wireframe pages and zero CSP/console errors.
- [x] **Milestone 4.2: Public Projects Page (`/projects`) & Unified `App.tsx` Routing**
  - Built `src/components/portfolio/`: `ProjectCard.tsx`, `ProjectFilters.tsx`, `ApiActivityLog.tsx`, shared `PortfolioFooter.tsx` (reused by `Home.tsx`), and composed `src/pages/Projects.tsx` in the Obsidian Studio design with explicit loading, error (`toast.error` + Retry), and empty states.
  - Wired `/projects` publicly in `src/App.tsx` (`/` → `Home`, `/projects` → `Projects`, `/auth/*` → auth flow, `/dashboard/*` → protected `DashboardLayout`).
  - Shipped `ProjectCard.test.tsx` and `Projects.test.tsx` (`12` Vitest files / `46` tests passing) and visually verified live `/projects` against NestJS (`GET /api/v1/projects` + `/stats`) on desktop & mobile via `/browser`.
  - **Gate:** `npm run lint && npm run build && npm test` pass (`0` warnings, `0` errors) + live `/browser` verification passed.

#### 🟢 Phase 5: Admin Dashboard Projects CRUD (`/dashboard/projects`) & Rebuild Gate *(Target: `ed_cv_project` | Depends on: Phase 4)* — *Done*
- [x] **Milestone 5.1: Admin Projects Manager (`/dashboard/projects`) & Live Dashboard Overview**
  - Enabled **Projects** (`/dashboard/projects`) sidebar link in `DashboardLayout.tsx` and registered the nested route in `src/App.tsx`.
  - Built `src/pages/DashboardProjects.tsx` composing `src/components/projects/ProjectTable.tsx`, native `<dialog>` `src/components/projects/ProjectFormModal.tsx` (Create/Edit with `isSafeHttpUrl` validation), and `src/components/projects/DeleteProjectModal.tsx` (destructive confirmation with `autoFocus` on Cancel), plus one-click Featured toggle and non-admin read-only UX notice.
  - Added top-level `dialog:modal` & `dialog::backdrop` scroll containment in `src/App.css`.
  - Wired live `getProjectStats()` metrics into `src/pages/Dashboard.tsx` and `src/components/dashboard/AnalyticsMetrics.tsx` (`Total Projects`, `Completed`, `In Progress`, `Featured`).
  - Shipped `ProjectFormModal.test.tsx`, `DashboardProjects.test.tsx`, and updated `WorkspacePages.test.tsx`.
  - **Gate:** Full Part A rebuild gate passed across both repos (`ed_cv_project`: `0` lint warnings/errors, `build` clean, `14` Vitest files / `52` tests passed; `ed-cv-project-microservice`: `build` clean, `14` unit suites / `64` tests + `2` e2e suites / `8` tests passed).

---

### PART B: HIGH-FIDELITY PINO LOGGER & REQUEST TRACING MIDDLEWARE (Phase 6)

#### 🟢 Phase 6: Backend Pino Logger & HTTP Lifecycle Tracing *(Target: `ed-cv-project-microservice` | Spec: `docs/implement_logger.md` | Depends on: Phase 5)* — *Done*
- [x] **Milestone 6.1: Pino Core Logger Utility (`src/utils/logger.ts`) & Dependencies**
  - Installed `pino`, `pino-pretty`, `jsonwebtoken`, and dev `@types/jsonwebtoken`; synced `LOG_LEVEL`, `SERVICE_NAME=ed-cv-project-microservice`, and `MAX_LOG_BODY_LENGTH=500` into `.env` and `.env.example`.
  - Implemented `src/utils/logger.ts` (`singleLine: false`, `colorize: true`, `translateTime: 'SYS:standard'`, `logger` and `log` exports), cleanly disabling worker-thread transport under `NODE_ENV=test` / Jest so test runs exit with zero open handles.
- [x] **Milestone 6.2: Lifecycle Request Tracing Middleware (`src/middleware/request-logger.middleware.ts`) With Secret Redaction**
  - Implemented `requestLogger` (`requestId` via `crypto.randomUUID()`, `correlationId` from `x-correlation-id`, safe JWT/user `accountId` extraction, `REQUEST BEGIN/END` and `RESPONSE BEGIN/END` multi-line banners, `Duration` ms, `MAX_LOG_BODY_LENGTH` truncation, `http.STATUS_CODES` fallback).
  - Redacted sensitive headers (`authorization`, `cookie`, `set-cookie`, `x-api-key`, `proxy-authorization`, `x-auth-token`) and sensitive request/response body fields (`password`, `token`, `secret`, `apiKey`, Bearer strings) to `[REDACTED]`.
  - Mounted globally in `src/app.module.ts` via `NestModule.configure(MiddlewareConsumer)` so NestJS parses JSON/`rawBody` before `requestLogger` inspects `req.body`.
- [x] **Milestone 6.3: Logger Unit Test Suite & Live Terminal Banner Verification**
  - Created `test/middleware/request-logger.middleware.spec.ts` (4 tests covering tracing IDs, `res.send` interception & duration, truncation, secret redaction, and safe `accountId` extraction).
  - **Gate:** `npm run build && npm test && npm run test:e2e` passed (`15` unit suites / `68` tests + `2` e2e suites / `8` tests) + live `node dist/main` smoke test verified formatted multi-line banners, parsed JSON bodies, and `[REDACTED]` headers/passwords in stdout.

---

### PART C: SUPABASE LIVE UPDATES, PORTFOLIO CATALOG & FINAL VERIFICATION (Phase 7)

#### 🟢 Phase 7: Live Supabase Migrations Push, 5 New Portfolio Projects & CV Sync *(Depends on: Phase 6)* — *Done*
- [x] **Milestone 7.1: Live Supabase Migration Push & Admin Account Verification**
  - Pushed all 4 hardened Phase 1 migrations (`20260615000000_create_users_table.sql`, `20260626103522_notification.sql`, `20260831000000_harden_user_roles.sql`, `20261208000000_projects_baseline_and_rls.sql`) to live production Supabase (`nmjrcisatahrigxedumx`) via `supabase db push --remote --yes`.
  - Confirmed all **6 existing live projects** remained 100% intact, backfilled `public.users`, promoted `edbrito.luis@gmail.com` (`Eduardo Brito`) to `role = 'admin'`, `status = 'active'`, inserted a welcome notification in `public.notifications`, and verified live RLS + `chk_projects_github_url_scheme` enforcement (`anon` SELECT projects OK; `anon` INSERT projects / SELECT users / SELECT notifications blocked with `42501`; `javascript:` URL blocked with `23514`).
- [x] **Milestone 7.2: Seed 5 New NDA-Safe Portfolio Projects + Update CV Website Entry to v2**
  - Created and pushed idempotent migration `20261208000001_seed_new_portfolio_projects.sql` (`to_jsonb(...)` matching live `jsonb` columns) inserting the 5 flagship projects (priorities `95, 92, 90, 88, 86`: **Finance App**, **Multi-Tenant Fleet Routing & Maps Microservice**, **UK Recycling Operations & AI Transport Dispatch Platform**, **Voice AI Legal Intake & CRM Platform (UK Law Firm)**, **Commercial Waste Fleet Optimization & B2B Prospect Radar**) and updating `CV Website & Portfolio` (`610671d3-4da2-41a9-96bd-93ca1007a200`) to v2 (`completed`, priority `84`).
  - Verified live `GET /api/v1/projects` and `GET /api/v1/projects/stats` return all **11 projects** (`completed: 9`, `inProgress: 2`, `company: 7`, `personal: 4`, `featured: 11`) with all original rows preserved.
- [x] **Milestone 7.3: Sync Portfolio Copy, CV PDF Content & Final End-to-End Human QA**
  - Upgraded `src/lib/cvPdf.ts` (Obsidian/Indigo/Cyan executive styling + all 5 NDA-safe flagship projects including CV Website v2) and synced `src/types/portfolio.type.ts` (`React Native / Expo 55`, `Tailwind CSS 4`) + extended `src/lib/cvPdf.test.ts`.
  - Ran final automated quality gates across both repos (`ed_cv_project`: `0` lint warnings/errors, `build` clean, `14` Vitest files / `52` tests; `ed-cv-project-microservice`: `build` clean, `15` unit suites / `68` tests + `2` e2e suites / `8` tests — **128 total tests passing**).
  - Performed final live `/browser` smoke verification confirming all **11 live projects** (`11 / 9 / 2 / 11`), `"Gemini"` filtering (`3 of 11`) with single clear icon, `Download CV` PDF + toast, zero horizontal overflow, and zero console/CSP errors.
  - Documented the complete Render production deployment checklist in `docs/frontend-completed-tasks.md` and `docs/backend-completed-tasks.md`.

---

## 7. Testing Strategy & Zero-Regression Quality Gates

| Scope | Tooling | Mandatory Coverage | Command |
| :--- | :--- | :--- | :--- |
| **Backend Unit** | Jest (`*.spec.ts`) | Every Controller, Service, Repository, Mapper, DTO, and `requestLogger` middleware | `npm test` |
| **Backend E2E / Guards** | Jest + Supertest (`test/*.e2e-spec.ts`) | Public GET `/api/v1/projects` & `/health/live`, throttled `/contact`, `401`/`403` guard checks on project POST/PATCH/DELETE | `npm run test:e2e` |
| **Backend Build** | Nest CLI (`tsc`) | Zero TypeScript errors, clean `dist/main.js` bundle for Render | `npm run build` |
| **Frontend Lint & Build** | `oxlint` + `tsc -b` + Vite | Zero lint warnings/errors, strict TypeScript build | `npm run lint && npm run build` |
| **Frontend Unit & UI** | Vitest + React Testing Library | All services (`projects`, `contact`, `validate`), utilities (`utils`, `cvPdf`), and components/pages (loading, error, empty, happy paths) | `npm test` |
| **Human QA Log** | `docs/*-completed-tasks.md` | Plain-English browser verification steps written on **every single milestone** | Manual browser walkthrough |

---

## 8. Edge Cases, Deployment Parity & Risk Mitigation

1. **Zero Data Loss on Live Supabase (`nmjrcisatahrigxedumx`):** Existing `public.projects` already holds 6 live records. Every migration uses `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, and `WHERE NOT EXISTS` idempotent inserts — never `DROP TABLE` or `TRUNCATE`.
2. **GitHub Actions Health Monitor Continuity:** `.github/workflows/health-monitor.yml` hits `https://ed-cv-project-microservice.onrender.com/api/v1/health/live` every hour. Setting `app.setGlobalPrefix('api/v1')` and marking `HealthController` `@Public()` preserves 100% backward compatibility.
3. **Render Production Start Script:** NestJS compiles to `dist/main.js`. Keeping `"build": "nest build"`, `"start:prod": "node dist/main"`, and `"prod": "NODE_ENV=production node dist/main"` ensures Render boots smoothly (verify Render Build Command is `npm install && npm run build` and Start Command is `npm run start:prod` or `npm run prod`).
4. **Public Scroll vs. Fixed Dashboard Viewport:** Template `App.css` originally set `overflow: hidden !important;` on `html, body, #root`. Removing that global lock while keeping `h-screen w-screen overflow-hidden` on `DashboardLayout`'s root ensures `/` and `/projects` scroll natively (including `#skills`, `#about`, `#contact` anchor links) while `/dashboard/*` retains its crisp fixed shell.
5. **Logger Secret Safety & Jest Clean Exit (Phase 6):** `requestLogger` redacts `Authorization`, `Cookie`, `Set-Cookie`, `x-api-key`, and password/token fields before writing to stdout, and `src/utils/logger.ts` skips the `pino-pretty` worker thread under `NODE_ENV=test` so Jest never hangs on open handles.
6. **External URL XSS Prevention:** Every database-provided URL (`githubUrl`, `liveUrl`, `imageUrl`) passes through `isSafeHttpUrl()` (allowing only `http:` / `https:`) before rendering inside `<a href>` or `<img>`.
