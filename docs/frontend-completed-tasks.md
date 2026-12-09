# Frontend Completed Tasks Log (`ed_cv_project`)

Chronological log of completed frontend milestones for the CV & Portfolio Platform v2 rebuild.

---

## 2026-12-08 — Phase 3 (Milestone 3.1): Rebuild Frontend Scaffold onto React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui + Vitest

### What Changed
- Replaced legacy React 18 / JavaScript / HeroUI / MVP files (`src/`, `tailwind.config.js`, `postcss.config.js`, `vite.config.js`, `eslint.config.js`, `public/vite.svg`) in `ed_cv_project` with the Olivia **React 19 + TypeScript + Vite + Tailwind CSS 4 + shadcn/ui + `oxlint`** template while preserving `.git/`, `.env`, `.gitattributes`, `docs/PRD.md`, `public/your_image.jpeg`, and `public/Eduardo_Brito_CV.pdf`.
- Configured the project and Vitest testing runner per `.agents/skills/react-testing/SKILL.md`:
  - `package.json` — React 19, TypeScript, Tailwind CSS 4, `lucide-react`, `recharts`, `sonner`, `jspdf`, `oxlint`, plus Vitest + React Testing Library (`test`, `test:watch`, `test:cov`).
  - `vite.config.ts` — Vite React + Tailwind 4 plugins, `@` alias, and `test` config (`jsdom`, `globals: true`, `setupFiles: './src/test/setup.ts'`).
  - `src/test/setup.ts` — Registers `@testing-library/jest-dom/vitest`.
  - `tsconfig.app.json` — Typechecks both `src` and `services` cleanly while excluding test files from production `tsc -b`.
  - `src/App.css` — Replaced the template's global `overflow: hidden !important` with `min-height: 100vh; overflow-x: hidden; scroll-behavior: smooth` so public portfolio pages scroll natively while `DashboardLayout` keeps its full-viewport shell.
  - `index.html` — Updated page title to `Eduardo Brito — Full Stack Developer` and kept the dynamic CSP meta tag (`%VITE_BACKEND_URL%`, `%VITE_SUPABASE_URL%`).
  - `.env.example` — Updated to the three public client variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_KEY`, `VITE_BACKEND_URL`).
  - `services/validate.service.test.ts` — Baseline Vitest test suite covering email, registration, and password reset validation.

### Verification Performed
- `npm install`: installed cleanly (578 packages).
- `npm run lint` (`oxlint`): **0 errors**.
- `npm run build` (`tsc -b && vite build`): **0 errors**, compiled production bundle in 216ms.
- `npm test` (`vitest run`): **1 test file passed, 4 tests passed**.

### Backend Impact
- None (also fixed backend `src/main.ts` to read `FRONTEND_URL`/`PORT`/`NODE_ENV` via `ConfigService` after `NestFactory.create`, and updated `src/db/supabase.connection.ts` to accept `SUPABASE_KEY` or `SUPABASE_SERVICE_ROLE_KEY` with a clear startup error naming the missing key).

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. In `ed_cv_project/.env`, make sure these three public variables are set:
   - `VITE_SUPABASE_URL=<same SUPABASE_URL as your backend .env>`
   - `VITE_SUPABASE_KEY=<same SUPABASE_ANON_KEY as your backend .env>`
   - `VITE_BACKEND_URL=http://localhost:3001/api/v1`
2. Start the frontend dev server with `npm run dev` in `ed_cv_project` and open `http://localhost:5173` in your browser.
3. Confirm the browser tab title reads **Eduardo Brito — Full Stack Developer** and the sharp Neo-Brutalist **Login** page renders cleanly with black borders, offset shadows, and no console errors.
4. Click **Register** (`/auth/register`) and **Forgot Password** (`/auth/request-password-reset`) to confirm client-side navigation and form validation toasts work cleanly.
5. *(Note)* The public Home CV (`/`) and Projects (`/projects`) pages will replace the default `/` redirect in **Phase 4 (Milestones 4.1 & 4.2)** right after we add the typed domain services and CV PDF utility in **Milestone 3.2**.

---

## 2026-12-08 — Phase 3 (Milestone 3.2): Domain Types, Services, Validation, URL Safety & Typed CV PDF Generator

### What Changed
- Created shared TypeScript types aligned 1:1 with backend NestJS DTOs:
  - `src/types/project.type.ts` (`Project`, `ProjectStats`, `ProjectFilters`, `CreateProjectPayload`, `UpdateProjectPayload`, `PROJECT_TYPES`, `PROJECT_STATUSES`, display labels)
  - `src/types/contact.type.ts` (`ContactPayload`, `ContactResponse`, `ContactFieldErrors`, `ContactValidationResult`, `CONTACT_LIMITS`)
  - `src/types/portfolio.type.ts` (`PROFILE_INFO`, `SOCIAL_PROFILES`, `ABOUT_PARAGRAPHS`, `SKILL_CATEGORIES`, `PORTFOLIO_ROUTES` — zero emojis, updated with NestJS 11, React 19, Local-First AI, and VRP skills)
- Built typed domain service modules under `services/` (zero inline `fetch` in components):
  - `services/projects.service.ts` (`getAllProjects`, `getProjectById`, `getFeaturedProjects`, `getProjectsByType`, `searchProjects`, `getProjectStats` via `publicFetch`; `createProject`, `updateProject`, `deleteProject` via `authFetch`)
  - `services/contact.service.ts` (`sendContactMessage` validating/normalizing input before calling `publicFetch('/contact', ...)`)
  - Extended `services/validate.service.ts` with `validateContactForm`, `normalizeContactPayload`, and `detectSpam`
- Built security and PDF utilities under `src/lib/`:
  - `src/lib/utils.ts` — added `isSafeHttpUrl` (blocks `javascript:`, `data:`, and non-http(s) XSS links) and `formatProjectPeriod` (UTC en-GB `Mon YYYY - Mon YYYY / Present`)
  - `src/lib/cvPdf.ts` — strongly-typed `jsPDF` generator (`generateProfessionalCV`, `downloadGeneratedCV`, `downloadStaticCV`)
- Shipped comprehensive Vitest unit tests:
  - `services/projects.service.test.ts`
  - `services/contact.service.test.ts`
  - `services/validate.service.test.ts`
  - `src/lib/utils.test.ts`
  - `src/lib/cvPdf.test.ts`

### Verification Performed
- `npm run lint` (`oxlint`): **0 errors**.
- `npm run build` (`tsc -b && vite build`): **0 errors**, built in 107ms.
- `npm test` (`vitest run`): **5 test files passed, 23 tests passed**.

### Backend Impact
- None. All frontend service contracts match the Phase 2 NestJS endpoints (`/api/v1/projects*`, `/api/v1/contact`) field-for-field.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Because Milestone 3.2 builds the invisible data/service/PDF foundation used by the upcoming Phase 4 & 5 pages, first run `npm test` in `ed_cv_project` to confirm all 23 unit tests pass across projects API calls, contact validation/spam blocking, XSS URL filtering, and CV PDF generation.
2. Start the frontend (`npm run dev`) and open `http://localhost:5173` — confirm the existing auth views still load with zero runtime or console errors.
3. Once **Phase 4 (Milestones 4.1 & 4.2)** connects these services into the new Neo-Brutalist Home (`/`) and Projects (`/projects`) pages, you will be able to click **Download CV** to download the generated `Eduardo_Brito_CV.pdf`, submit the **Contact Form** (testing validation, spam blocking, and email delivery), and filter/search live Supabase projects directly in the browser.


---

## 2026-12-08 — Phase 4 (Milestone 4.1): Public Home CV Page (`/`) & Neo-Brutalist Portfolio Components

### What Changed
- Built the complete modular Neo-Brutalist public portfolio component suite under `src/components/portfolio/` (zero emojis, `lucide-react` icons, `border-2 border-black`, offset shadows, accessible keyboard & screen-reader patterns guided by **Modern Web Guidance**):
  - `src/components/portfolio/PortfolioHeader.tsx` — sticky navigation bar with `<nav aria-label="Primary">`, `aria-current="page"` indicator, smooth anchor links (`Skills`, `About`, `Contact`), **Download CV** PDF trigger, context-aware **Admin** / **Dashboard** link, and mobile drawer menu (`aria-expanded`, `aria-controls`, `Escape` key close).
  - `src/components/portfolio/HeroSection.tsx` — portrait photo (`/your_image.jpeg` with `fetchPriority="high"` and explicit dimensions for LCP/CLS), role/location badges, tagline, **View Projects** CTA, **Download CV** button, compact `SocialLinks`, and 3-column quick highlights strip.
  - `src/components/portfolio/SkillCard.tsx` & `src/components/portfolio/SkillsSection.tsx` — 4-column responsive technical skills grid (`Frontend`, `Backend & Architecture`, `Database & Cloud`, `AI, Maps & Blockchain`) using `shadcn/ui` `Card` and `Badge` primitives.
  - `src/components/portfolio/AboutSection.tsx` — concise professional narrative card with location and scheme-validated LinkedIn link.
  - `src/components/portfolio/SocialLinks.tsx` — horizontal/vertical social buttons with `isSafeHttpUrl` + `mailto:` scheme validation.
  - `src/components/portfolio/ContactForm.tsx` & `src/components/portfolio/ContactSection.tsx` — accessible contact form (`noValidate`, explicit `<Label htmlFor>`, `autoComplete`, `text-base` inputs, accessible honeypot, blur/submit validation, focus-first-invalid-field, `aria-invalid`/`aria-describedby`/`aria-live`, `0/5000` counter, `sonner` toasts) paired with vertical `SocialLinks` and Quick Info card.
- Composed `src/pages/Home.tsx` (< 60 lines) with hash-scroll support (`/#skills`, `/#about`, `/#contact`) and footer.
- Extracted shared `scrollToSection` into `src/lib/utils.ts` to avoid duplication between `PortfolioHeader` and `Home`.
- Updated `src/App.tsx` so `/` renders `<Home isAuthenticated={Boolean(session)} />` publicly while `/auth/login`, `/auth/register`, and `/auth/request-password-reset` redirect signed-in users to `/dashboard`.
- Cleaned up `%VITE_*%` comment placeholder in `index.html` to eliminate the Vite HTML build warning.
- Added React Testing Library & Vitest test suites:
  - `src/components/portfolio/ContactForm.test.tsx` (5 tests)
  - `src/components/portfolio/PortfolioHeader.test.tsx` (4 tests)
  - `src/pages/Home.test.tsx` (1 test)
  - Extended `src/lib/utils.test.ts` (+2 tests for `scrollToSection`)

### Verification Performed
- `npm run lint` (`oxlint`): **0 errors** (0 warnings in all new/modified files).
- `npm run build` (`tsc -b && vite build`): **0 errors**, built cleanly in 196ms.
- `npm test` (`vitest run`): **8 test files passed, 35 tests passed**.

### Backend Impact
- None. `ContactForm` submits directly to the existing public NestJS endpoint `POST /api/v1/contact` built in Milestone 2.2.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Start the backend (`npm run start:dev` in `ed-cv-project-microservice`, running on port `3001`) and the frontend (`npm run dev` in `ed_cv_project`, running on port `5173`).
2. Open `http://localhost:5173/` in your browser while signed out:
   - Confirm the public **Home CV** page loads immediately (no forced redirect to login) with your portrait photo (`/your_image.jpeg`), Neo-Brutalist black borders, and crisp shadows.
   - Verify the header shows **Home** highlighted as the active page, **Skills**, **About**, **Projects**, **Contact**, **Download CV**, and **Admin**.
3. Test anchor navigation & CV download:
   - Click **Skills**, **About**, and **Contact** in the header and verify the page scrolls smoothly to each section without hiding section titles under the sticky header.
   - Click **Download CV** (either in the header or hero) and verify `Eduardo_Brito_CV.pdf` downloads cleanly and a confirmation toast appears.
4. Test mobile navigation:
   - Resize the browser below 768px (or toggle DevTools mobile view), click the hamburger menu button, confirm all nav links + **Download CV** + **Admin** appear, and press `Escape` (or click the `X` button) to close the menu.
5. Test the Contact Form end-to-end:
   - Click **Send Message** with empty fields: verify inline red validation errors appear beneath Name, Email, and Message and keyboard focus jumps directly to the **Your Name** field.
   - Enter an invalid email (e.g. `test@bad`), press `Tab` to blur, confirm the email error appears, then type a valid email and confirm the error clears immediately.
   - Fill in a valid Name, Email, optional Subject, and Message (10+ characters) and click **Send Message**: verify the button shows **Sending Message...** briefly, then either shows the success toast + resets the form (when Gmail SMTP creds are configured in backend `.env`) or surfaces a clean human-readable error banner + error toast without crashing.
6. Verify **Admin** link:
   - Click **Admin** in the top-right header and confirm it navigates to `/auth/login`.
   - *(Note)* Clicking **View Projects** or **Projects** will temporarily fall back to `/` until `/projects` is built and wired in the very next milestone (**Milestone 4.2**).


---

## 2026-12-08 — Phase 4 (Milestone 4.1b): Full Frontend "Obsidian Studio" UI/UX Redesign & Live Browser Audit

### What Changed
- Replaced the monochrome Olivia template wireframe look (`Preview Layout`, `WIREFRAME_SPEC`, `OLIVIA AI`, stark black/white boxes) across the **entire** frontend with the bold, cohesive **Obsidian Studio (Electric Indigo & Cyan)** design system:
  - **Typography, Tokens & CSP (`index.html`, `vite.config.ts`, `src/App.css`):**
    - Loaded **Space Grotesk** (display), **Plus Jakarta Sans** (UI/body), and **JetBrains Mono** (technical accents), enabled `color-scheme: dark`, `oklch`/`oklab` gradient interpolation tokens, reduced-motion-safe ambient aurora glows, Forced Colors Mode fallbacks, and switched `overflow-x: hidden` to `overflow-x: clip` so sticky headers stay pinned on scroll.
    - Added a Vite `cspOriginsPlugin` in `vite.config.ts` that extracts clean origins from `VITE_BACKEND_URL` and `VITE_SUPABASE_URL` into `<meta http-equiv="Content-Security-Policy">`'s `connect-src`, resolving CSP blocking of `/api/v1/*` subpaths.
  - **UI Primitives (`src/components/ui/`):** Redesigned `button.tsx`, `card.tsx`, `badge.tsx`, `input.tsx`, `textarea.tsx`, `label.tsx`, `select.tsx`, `tabs.tsx`, `drawer.tsx`, `dropdown.tsx`, and `sonner.tsx` with rounded obsidian glass surfaces, high-contrast WCAG AA borders/focus rings, and electric indigo/cyan/emerald/amber/violet/rose semantic accents.
  - **Split-Screen Studio Auth Flows (`src/components/AuthLayout.tsx`, `src/pages/Login.tsx`, `Register.tsx`, `RequestPasswordReset.tsx`, `ResetPassword.tsx`, `AuthCallback.tsx`):**
    - Built a 2-column desktop split layout pairing an atmospheric Portfolio Studio brand showcase panel with elevated glass-obsidian auth cards and top gradient accents.
    - Removed all wireframe labels, fixed `Login`/`AuthCallback` post-auth redirects to `/dashboard`, and fixed `Register`'s sign-in link to `/auth/login`.
  - **Public Home Portfolio (`src/components/portfolio/*`, `src/pages/Home.tsx`):**
    - Upgraded `PortfolioHeader`, `HeroSection` (gradient-framed portrait + availability badge + atmospheric spotlight), `SkillsSection`/`SkillCard` (4 color-coded bento cards), `AboutSection` (editorial 2-column overview + Career Trajectory rail), `SocialLinks`, `ContactForm`, `ContactSection`, and `Home` footer.
  - **Admin Dashboard, Settings & Shared Shells (`DashboardLayout.tsx`, `Dashboard.tsx`, `AnalyticsMetrics.tsx`, `Settings.tsx`, `PersonalInfoSection.tsx`, `TeamSection.tsx`, `PageHeader.tsx`, `PageState.tsx`, `App.tsx`):**
    - Replaced `OLIVIA AI_BASE_v1` and `"This is dashboard..."` placeholders with Eduardo Brito Portfolio Admin branding, a "View Public Site" sidebar shortcut, gradient welcome banner, color-coded metric cards, pill tabs, password visibility toggles, and an accessible scrollable team table.
    - Eliminated literal `"NA NA"` fallback strings in `App.tsx`/`Dashboard.tsx` and resolved all pre-existing `oxlint` warnings across the entire repo (`0` warnings, `0` errors).
- Added React Testing Library suites:
  - `src/pages/AuthPages.test.tsx` (4 tests)
  - `src/pages/WorkspacePages.test.tsx` (3 tests)

### Verification Performed
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** across all 68 files.
- `npm run build` (`tsc -b && vite build`): **0 errors** (verified `dist/index.html` injects clean `connect-src` origins).
- `npm test` (`vitest run`): **10 test files passed, 42 tests passed**.
- **Live `/browser` Visual & Functional Audit (`http://localhost:5173/`):** Verified desktop (`1440x900`) and mobile (`390x844`) across `/`, `/auth/login`, `/auth/register`, `/auth/request-password-reset`, `/auth/reset-password`, `/auth/callback`, `/dashboard`, and `/dashboard/settings` — confirmed zero wireframe remnants, sticky header pinned at `top: 0` while scrolling, zero horizontal overflow, working contact validation & mobile drawer, and zero CSP/console errors.

### Backend Impact
- None. Unblocking CSP `connect-src` on the frontend now lets authenticated calls to `http://localhost:3001/api/v1/users/me` and `/api/v1/notification` reach the NestJS backend cleanly.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Make sure the backend (`npm run start:dev` in `ed-cv-project-microservice`) and frontend (`npm run dev` in `ed_cv_project`) are both running.
2. Open `http://localhost:5173/` in Chrome:
   - Confirm the page renders in the deep **Obsidian Studio** dark palette with Space Grotesk headings, electric indigo/cyan buttons, your gradient-framed portrait (`/your_image.jpeg`), color-coded Skills bento cards, the 2-column About + Career Trajectory section, and the glass Contact Form.
   - Scroll down to **Get In Touch** and confirm the frosted-glass top navigation bar stays pinned cleanly at the top of the screen.
   - Click **Send Message** with empty fields to verify rose inline errors appear and focus jumps to **Your Name**.
   - Resize the window to mobile width (~390px) and test opening/closing the hamburger menu (and pressing `Escape`).
3. Visit every Auth page via the UI links:
   - Click **Admin** in the top bar (`/auth/login`) and verify the split-screen Studio layout, password show/hide eye button, and zero `Preview Layout` / `WIREFRAME_SPEC` text.
   - Click **Create an account** (`/auth/register`), verify the form and click **Sign in** to confirm it returns to `/auth/login`.
   - Click **Forgot password?** (`/auth/request-password-reset`) and also open `/auth/reset-password` and `/auth/callback` directly to confirm every auth screen shares the exact same cohesive Obsidian Studio look.
4. Sign in with your Supabase account to inspect the protected workspace:
   - Open `/dashboard` and verify the dark obsidian sidebar (`Eduardo Brito · Portfolio Admin`), gradient welcome banner (showing your name or email handle instead of `"NA NA"`), 3 color-coded metric cards, notification bell slide-over drawer, account dropdown menu, and **View Public Site** shortcut.
   - Click **Settings** (`/dashboard/settings`) and verify the side-by-side **Personal Information** and **Change Password** glass cards (and the **Team Management** tab if signed in as an `admin`).
   - Open Browser DevTools → **Console** and confirm there are **0 CSP violations** when loading `/`, `/auth/*`, `/dashboard`, and `/dashboard/settings`.


---

## 2026-12-08 — Phase 4 (Milestone 4.2): Public Projects Page (`/projects`), Filter/Search Controls & Live API Telemetry

### What Changed
- Built the complete Obsidian Studio public `/projects` showcase under `src/components/portfolio/` and `src/pages/`:
  - `src/components/portfolio/ProjectCard.tsx` — semantic `<article>` card with type-coded top gradient (`Company`, `Personal`, `Freelance`), status & featured icon badges, formatted timeline (`formatProjectPeriod`), metrics grid, tech stack pill list, native `<details>` **Key Highlights** disclosure, scheme-validated external links (`isSafeHttpUrl` blocking `javascript:`/`data:` URLs), and private enterprise case study indicator when repos are confidential.
  - `src/components/portfolio/ProjectFilters.tsx` — semantic `<search>` bar with search input (`[&::-webkit-search-cancel-button]:hidden` + custom clear button), category pills (`All`, `Company`, `Personal`, `Freelance`), status dropdown, featured toggle, refresh button, reset filters button, and `aria-live="polite"` result counter.
  - `src/components/portfolio/ApiActivityLog.tsx` — collapsible native `<details>` telemetry bar displaying live NestJS API requests, endpoints, durations in `ms`, counts, and timestamps.
  - `src/components/portfolio/PortfolioFooter.tsx` — extracted shared Obsidian Studio footer used by both `Home.tsx` and `Projects.tsx`.
  - `src/pages/Projects.tsx` — modular page composing `PortfolioHeader`, atmospheric hero with 4 live stat tiles (`Total Projects`, `Completed`, `In Progress`, `Featured`), `ProjectFilters`, `ApiActivityLog`, responsive 2-column project grid, explicit loading/error/empty states, and `PortfolioFooter`.
- Wired public `<Route path="/projects" element={<Projects isAuthenticated={Boolean(session)} />} />` in `src/App.tsx`.
- Shipped Vitest + React Testing Library test suites:
  - `src/components/portfolio/ProjectCard.test.tsx` (2 tests — metadata/links + XSS `javascript:`/`data:` URL blocking)
  - `src/pages/Projects.test.tsx` (2 tests — live loading/filtering/search/empty/reset + error/retry flow)

### Verification Performed
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** across 75 files.
- `npm run build` (`tsc -b && vite build`): **0 errors**.
- `npm test` (`vitest run`): **12 test files passed, 46 tests passed**.
- **Live `/browser` Verification (`http://localhost:5173/projects`):** Verified desktop (`1440x900`) and mobile (`390x844`) against the live NestJS API (`GET /api/v1/projects` & `/stats` returning `200 OK`, rendering all 6 live Supabase projects, filtering by `Company` + `Crypto`, resetting, expanding `Key Highlights` & `Live NestJS API Activity`, sticky header pinned at `top: 0`, zero horizontal overflow, zero console/CSP errors).

### Backend Impact
- None. Consumes the existing `@Public()` NestJS endpoints `GET /api/v1/projects` and `GET /api/v1/projects/stats` built in Milestone 2.3.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Ensure both the NestJS backend (`npm run start:dev` on port `3001`) and frontend (`npm run dev` on port `5173`) are running.
2. Open `http://localhost:5173/` and click **View Projects** (or **Projects** in the top navigation bar) to open `http://localhost:5173/projects`:
   - Confirm **Projects** is highlighted in the sticky top bar and the page loads publicly without asking you to sign in.
   - Confirm the 4 summary stat cards (`Total Projects`, `Completed`, `In Progress`, `Featured`) match the live project cards rendered below.
3. Test filtering, search, and accordions:
   - Click **Company**, **Personal**, and **Freelance** filter pills and verify the cards and `"Showing X of Y projects"` counter update immediately.
   - Change the **Status** dropdown (e.g., **Completed** vs **In Progress**) and toggle the **Featured** button.
   - Type a keyword or technology (e.g., `Crypto`, `NestJS`, or `React`) in **Search Projects**, then click the `×` clear icon or **Reset** to restore all projects.
   - Type gibberish (e.g., `zzz999`) to verify the clean **No matching projects found** empty state and click **Clear Filters**.
   - Click **Key Highlights** on any card to expand the feature list, and click **Live NestJS API Activity** to inspect the live request duration and count.
4. Test the Refresh & Error states:
   - Click the circular refresh icon in the filter bar and confirm a new entry appears in **Live NestJS API Activity**.
   - *(Optional)* Stop the backend briefly and click refresh to verify the error toast and **Try Again** retry state appear cleanly without crashing; restart the backend and click **Try Again** to confirm recovery.


---

## 2026-12-08 — Phase 5 (Milestone 5.1): Admin Dashboard Projects CRUD Manager (`/dashboard/projects`), Live Overview Stats & Part A Rebuild Gate

### What Changed
- Built the complete Admin Projects CRUD workflow in the Obsidian Studio design under `src/components/projects/` and `src/pages/`:
  - `src/components/projects/ProjectFormModal.tsx` — accessible native `<dialog>` modal (`showModal()`) supporting Create & Edit for all project fields (`title`, `description`, `projectType`, `status`, `priority`, `isFeatured`, `startDate`, `endDate`, comma-separated `technologies`, line-separated `features`, `Key: Value` `metrics`, `githubUrl`, `liveUrl`, `imageUrl`) with inline validation and `isSafeHttpUrl` XSS URL blocking.
  - `src/components/projects/DeleteProjectModal.tsx` — native `<dialog>` destructive confirmation modal (`closedby="any"`, `autoFocus` on Cancel) guarding permanent deletion.
  - `src/components/projects/ProjectTable.tsx` — accessible scrollable table (`role="region"`, `tabIndex={0}`) with type/status icon badges, priority column, admin one-click Featured star toggle, and Edit/Delete actions (gracefully rendering `Read only` badges for non-admin accounts).
  - `src/pages/DashboardProjects.tsx` — protected manager composing `PageHeader`, `<search>` filter/type bar, `ProjectTable`, modals, non-admin read-only banner, and explicit loading/error/empty states wired to `getAllProjects`, `createProject`, `updateProject`, and `deleteProject`.
- Enabled the **Projects** (`/dashboard/projects`) sidebar link in `src/components/DashboardLayout.tsx` and registered the nested route in `src/App.tsx`.
- Wired real live `getProjectStats()` data into `src/pages/Dashboard.tsx` and `src/components/dashboard/AnalyticsMetrics.tsx` (4 live KPI cards: `Total Projects`, `Completed`, `In Progress`, `Featured` + **Manage Projects** CTA).
- Added native `dialog:modal` and `dialog::backdrop` scroll containment (`overscroll-behavior: contain`, `overflow: hidden`) and dark frosted backdrop styling in `src/App.css`.
- Added and updated Vitest + RTL tests:
  - `src/components/projects/ProjectFormModal.test.tsx` (3 tests)
  - `src/pages/DashboardProjects.test.tsx` (3 tests)
  - Updated `src/pages/WorkspacePages.test.tsx` to cover live `getProjectStats()` metrics & `/dashboard/projects` CTA.

### Verification Performed (Part A Full-Stack Rebuild Gate)
- **Frontend (`ed_cv_project`):**
  - `npm run lint` (`oxlint`): **0 warnings, 0 errors** (81 files).
  - `npm run build` (`tsc -b && vite build`): **0 errors**.
  - `npm test` (`vitest run`): **14 test files passed, 52 tests passed**.
- **Backend (`ed-cv-project-microservice`):**
  - `npm run build` (`nest build`): **0 errors**.
  - `npm test` (`jest`): **14 test suites passed, 64 tests passed**.
  - `npm run test:e2e`: **2 test suites passed, 8 tests passed**.

### Backend Impact
- None. Consumes the existing NestJS `ProjectController` endpoints (`GET /api/v1/projects`, `GET /api/v1/projects/stats`, and `@Roles('admin')` `POST` / `PATCH` / `DELETE /api/v1/projects`).

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Start both servers (`npm run start:dev` in `ed-cv-project-microservice` on port `3001`, and `npm run dev` in `ed_cv_project` on port `5173`).
2. Sign in at `http://localhost:5173/auth/login` with your Supabase account:
   - On `http://localhost:5173/dashboard`, confirm the 4 **Portfolio Metrics** cards load live counts directly from your Supabase `public.projects` table (`Total Projects: 6`, `Completed: 3`, `In Progress: 3`, `Featured: 6`) with the type breakdown (`3 company · 3 personal · 0 freelance`).
   - Confirm the **Projects** item in the left sidebar is now active/clickable (no `"Soon"` badge) and click **Projects** (or **Manage Projects**).
3. On `http://localhost:5173/dashboard/projects`:
   - Confirm all 6 live projects appear in the scrollable catalog table with Type, Status, Priority, and Featured columns.
   - Test searching (e.g. type `Olivia`) and filtering by project type (`Company`, `Personal`, `Freelance`), then clear filters.
   - Click **Public Page** to confirm seamless switching to `/projects`.
4. Test Admin CRUD controls (once **Phase 7** pushes `public.users` and confirms your `admin` role):
   - *(Before Phase 7)* You will see the amber **read-only mode** notice because `public.users` has not been pushed yet — confirm Edit/Delete/Add buttons are safely hidden.
   - *(After Phase 7 with `admin` role)* Click **Add Project**, test invalid URL rejection (`javascript:alert(1)` shows an inline rose error), create a test project, click the Featured star to toggle it, click **Edit** to update a field, and click **Delete** → confirm the Delete modal focuses **Cancel** by default and deletes cleanly when clicking **Delete Project**.


---

## 2026-12-08 — Phase 7 (Milestone 7.3): CV PDF & Portfolio Copy Sync, Final End-to-End QA & Render Deployment Checklist

### What Changed
- Upgraded `src/lib/cvPdf.ts` with Obsidian/Indigo/Cyan executive PDF styling (`#0F172A` banner, indigo/cyan accent bar, indigo skill rating dots) and added the **CV Website & Portfolio Platform v2** entry alongside the 4 other NDA-safe flagship projects.
- Synced `src/types/portfolio.type.ts` Frontend skills (`React Native / Expo 55`, `Tailwind CSS 4`) and extended `src/lib/cvPdf.test.ts` to assert NDA-safe flagship highlights appear in the generated PDF.
- Marked all Phases 1–7 complete in `docs/PRD.md`.

### Final Full-Stack Verification
- **Frontend (`ed_cv_project`):**
  - `npm run lint` (`oxlint`): **0 warnings, 0 errors** (81 files)
  - `npm run build` (`tsc -b && vite build`): **0 errors**
  - `npm test` (`vitest run`): **14 test files passed, 52 tests passed**
- **Backend (`ed-cv-project-microservice`):**
  - `npm run build` (`nest build`): **0 errors**
  - `npm test` (`jest`): **15 test suites passed, 68 tests passed**
  - `npm run test:e2e`: **2 test suites passed, 8 tests passed**
- **Combined Total:** **128 automated tests passing across both repos**.
- **Final Live `/browser` QA (`http://localhost:5173`):**
  - `/projects`: All **11 live projects** rendered (`Total: 11`, `Completed: 9`, `In Progress: 2`, `Featured: 11`), `"Gemini"` filtered cleanly to `3 of 11` with a single clear button, zero console/CSP errors, zero overflow.
  - `/`: Updated skill badges (`React Native / Expo 55`, `Tailwind CSS 4`) verified, and clicking **Download CV** generated & downloaded `Eduardo_Brito_CV.pdf` with the confirmation toast and zero errors.

### Render Production Deployment Checklist (Before Pushing Both Repos)
1. **Backend Service (`ed-cv-project-microservice` on Render):**
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm run prod` (or `npm run start:prod`)
   - **Required Environment Variables:**
     - `NODE_ENV=production`
     - `PORT=3001` (or Render's injected `PORT`)
     - `FRONTEND_URL=https://ed-cv-project.onrender.com`
     - `SUPABASE_URL=https://nmjrcisatahrigxedumx.supabase.co`
     - `SUPABASE_KEY=<Supabase service_role key>`
     - `EMAIL_USER=<Gmail address>`
     - `EMAIL_PASS=<Gmail App Password>`
     - `LOG_LEVEL=info`
     - `SERVICE_NAME=ed-cv-project-microservice`
     - `MAX_LOG_BODY_LENGTH=500`
2. **Frontend Static Site (`ed_cv_project` on Render):**
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
   - **Rewrite Rule:** `/*` → `/index.html` (Rewrite — required for React Router `/projects`, `/auth/*`, `/dashboard/*` direct loads!)
   - **Required Environment Variables (Vite build-time):**
     - `VITE_SUPABASE_URL=https://nmjrcisatahrigxedumx.supabase.co`
     - `VITE_SUPABASE_KEY=<Supabase public anon key>`
     - `VITE_BACKEND_URL=https://ed-cv-project-microservice.onrender.com/api/v1`
3. **Supabase Dashboard Auth URLs:**
   - Ensure `https://ed-cv-project.onrender.com` is listed as Site URL / Additional Redirect URLs (`https://ed-cv-project.onrender.com/auth/callback`, `https://ed-cv-project.onrender.com/auth/reset-password`).

### How to Test on the Frontend as a Software User (Final End-to-End Human QA Walkthrough)
1. **Public Home CV (`/`):** Open `http://localhost:5173/`, verify your portrait, updated **Skills & Technologies** (`React Native / Expo 55`, `Tailwind CSS 4`), **About Me** & **Career Trajectory**, click **Download CV** and open the downloaded `Eduardo_Brito_CV.pdf` to inspect the refreshed Obsidian/Indigo header and 5 NDA-safe flagship projects, and submit a test message in **Get In Touch**.
2. **Public Projects Showcase (`/projects`):** Click **View Projects** and confirm all **11 live projects** load (`11 / 9 / 2 / 11`), test searching (`Gemini`, `VRP`, `Ollama`), type pills (`Company`, `Personal`), **Key Highlights** disclosure, **Live NestJS API Activity** log, and **Live Demo** / **Source Code** links on **CV Website & Portfolio**.
3. **Auth & Admin Command Center (`/auth/login` → `/dashboard` → `/dashboard/projects` → `/dashboard/settings`):**
   - Sign in as `edbrito.luis@gmail.com` and verify **Welcome back, Eduardo Brito**, **ROLE: ADMIN**, live **Portfolio Metrics** (`11 total · 7 company · 4 personal`), and the Notifications bell drawer.
   - Open **Projects** (`/dashboard/projects`) and test creating, editing, toggling Featured, and deleting a temporary test project — verify the change appears immediately on `/projects`.
   - Open **Settings** (`/dashboard/settings`) and verify both **Personal Info** and **Team Management** tabs load cleanly with zero console or CSP errors.


---

## 2026-12-08 — Enhancement: Executive Two-Page Designer CV PDF Generator (`src/lib/cvPdf.ts`)

### What Changed
- Completely redesigned `src/lib/cvPdf.ts` into a balanced, ATS-friendly, print-safe **Executive 2-Page Designer CV** matching the Obsidian Studio brand:
  - **Midnight Obsidian Header (`#0F172A`) + Electric Indigo/Cyan Signature Accent Bar** with crisp white typography, role subtitle, contact bar, and clickable header link chips (`Portfolio`, `GitHub`, `LinkedIn`).
  - **Circular Portrait Embedding (`loadCircularPortraitDataUrl`):** Automatically crops `/your_image.jpeg` on an off-screen HTML5 Canvas inside a smooth Indigo → Cyan → Emerald halo ring and embeds it into the PDF header (with a mathematically centered `EB` indigo monogram fallback if offline/blocked).
  - **4-Tile Executive Impact KPI Strip:** `5+ Years`, `11+ Systems`, `5,000+ Sites`, and `Full-Stack TS`.
  - **Asymmetric Two-Column Executive Layout:**
    - **Left Sidebar (Page 1):** Clickable Contact & Links, grouped **Technical Stack** rounded pill chips (`Frontend & Mobile`, `Backend & Security`, `Data & Cloud`, `AI & Spatial APIs`), and sleek rounded **Core Strengths** progress bars.
    - **Right Main Column (Page 1):** Left-accented **Executive Profile** callout and a vertical-timeline **Employment History** with period pills and hanging-indent wrapped bullets.
    - **Page 2:** **Education**, pill-badged **Languages** (`English · Fluent`, `Portuguese · Native`, `Spanish · Conversational`), and **Engineering Standards** in the sidebar paired with 6 bordered **Selected Flagship Projects & Case Studies** cards (with color-coded Personal/Enterprise badges, stack lines, key outcomes, and clickable public links).
  - **Automatic Page Footers:** `Eduardo Brito · Full Stack Software Engineer · edbrito.luis@gmail.com` and `Page 1 of 2` / `Page 2 of 2`.
- Updated `PortfolioHeader.tsx` and `HeroSection.tsx` to `await downloadGeneratedCV()`.
- Updated `src/lib/cvPdf.test.ts` (3 tests) and `src/components/portfolio/PortfolioHeader.test.tsx`.

### Verification Performed
- Generated a real 2-page A4 preview PDF via Vite SSR + `jsPDF` and visually inspected **both rendered pages** to verify alignment, margins, card spacing, pill wrapping, KPI tiles, and zero overlap or orphan headings.
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** (81 files).
- `npm run build` (`tsc -b && vite build`): **0 errors**.
- `npm test` (`vitest run`): **14 test files passed, 53 tests passed**.

### Backend Impact
- None. CV generation runs 100% client-side in the browser.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Open `http://localhost:5173/` in Chrome (make sure `npm run dev` is running).
2. Click **Download CV** (either in the top sticky header or in the Hero card) and confirm the toast `"Your CV PDF download has started."` appears cleanly.
3. Open the downloaded **`Eduardo_Brito_CV.pdf`** in macOS Preview or Chrome:
   - **Page 1:** Confirm the dark obsidian header includes your circular-cropped portrait photo (`/your_image.jpeg`) with the indigo/cyan gradient ring, crisp contact line, clickable link chips, 4 KPI highlight tiles, Technical Stack rounded pills, Core Strengths progress bars, Executive Profile callout, and the vertical-timeline Employment History.
   - **Page 2:** Confirm the 6 bordered Flagship Project cards (all 5 newly added NDA-safe projects + CV Website v2), Education, Languages (`Fluent`, `Native`, `Conversational`), Engineering Standards, and crisp `Page 1 of 2` / `Page 2 of 2` footers.
   - Click the Portfolio, GitHub, LinkedIn, and Email links inside the PDF to verify they open directly from the PDF viewer.

---

## 2026-12-08 — Olivia AI ("Julia") Training Update & Chat Widget Re-Deployment (`index.html`)

### What Changed
- **Olivia Network AI Playground (`a8d6e672-d12c-42bd-80bf-53f9cd9cceb1` — `Julia`, `Content Guidelines` tab):**
  - Replaced **Your company services** with Eduardo Brito's up-to-date 2026 CV profile, core TypeScript/React 19/NestJS 11/Supabase RLS/Gemini AI/Google VRP/Local-First AI stack, UK Bournemouth location, spoken languages, and availability.
  - Deleted all **12 legacy guidelines** (removing outdated `React Component Library`, Express/HeroUI CV v1, and duplicate bio/freelance rules) and added **10 clean, structured guidelines** covering all **11 live portfolio projects** (NDA-safe enterprise case studies + public repos), verified social & portfolio URLs, 24-hour contact form reply expectations, Download CV & education facts, coding advisor behavior, and strict formatting/anti-prefix/anti-`"Eduardo Biz"` rules.
  - Saved via **Save Changes** (`200 OK` across all 3 PATCH endpoints) and verified exact persistence via `GET /api/v2/chat/read/a8d6e672-d12c-42bd-80bf-53f9cd9cceb1`.
- **Frontend Chat Widget Re-Deployment (`ed_cv_project/index.html`):**
  - Re-embedded the official Olivia Network AI Classic Chat Widget script (`https://chat.olivianetwork.ai/static/js/chat-widget-life.js?clientId=0c3d3d23-a177-4c5a-8963-905db04a9bbb&chatId=a8d6e672-d12c-42bd-80bf-53f9cd9cceb1`) with `referrerpolicy="strict-origin-when-cross-origin"`.
  - Updated `<meta http-equiv="Content-Security-Policy">` to explicitly allow only the verified Olivia Shadow DOM widget script, style, font, image (`blob:`), and API/WebSocket origins without opening wildcards.

### Verification Performed
- **Live Olivia AI Playground Test Chat (`Test your Agent`):** Ran 3 live test prompts (`200 OK` on every response):
  1. Flagship AI & full-stack projects → accurately cited Couples Finance App (local-first AI copilot), multi-tenant fleet routing microservice, UK recycling 20+ sites AI dispatch, voice AI legal intake CRM, commercial waste fleet tools, and `https://ed-cv-project.onrender.com/projects` with zero NDA client leaks.
  2. GitHub, projects, and hiring response speed → accurately shared `https://github.com/Eduardo-byte`, `https://ed-cv-project.onrender.com/projects`, and 24-hour contact form reply.
  3. NestJS + Supabase security tip → gave practical RLS + NestJS Guards advice and offered Eduardo's help with zero speaker prefixes or banned phrases.
- **Frontend Build & Automated Tests (`ed_cv_project`):**
  - `npm run lint` (`oxlint`): **0 warnings, 0 errors**.
  - `npm run test` (`vitest run`): **14 test files passed, 53 tests passed**.
  - `npm run build` (`tsc -b && vite build`): **0 errors**.
- **Live Chrome Production Preview QA (`http://localhost:4173/`):**
  - Confirmed **0 CSP violations**, all 5 Olivia widget endpoints returned `200 OK`, the `#335CEB` floating chat launcher mounted cleanly in the bottom-right corner over Obsidian Studio, and clicking it smoothly opened the `Eduardo Brito · Julia` chat panel.

### Backend Impact
- None. The Olivia AI widget talks directly to Olivia Network AI's API gateway from the browser without touching `ed-cv-project-microservice`.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Push the updated `ed_cv_project` commit to `main` (and wait for Render to finish deploying), or run `npm run dev` locally and open `http://localhost:5173/` (or live `https://ed-cv-project.onrender.com/`).
2. Look in the **bottom-right corner** of the dark Obsidian Studio portfolio page — confirm the circular blue (`#335CEB`) chat button appears cleanly without overlapping any page controls.
3. Click the blue chat button to open the **`Eduardo Brito · Julia`** chat panel:
   - Enter your name and email on the pre-chat form (or skip if you toggle off **Lead capture form** in Olivia Playground → **AI Configuration**) and click **Start Chatting**.
4. Ask Julia 3 quick questions to confirm her updated training live on your portfolio:
   - *"What are Eduardo's latest AI and full-stack projects?"* → confirm she highlights your 2026 flagship builds (Finance App, Fleet VRP, UK Recycling AI Dispatch, Voice AI Legal Intake, Commercial Waste Radar) without leaking private client names.
   - *"Where can I see Eduardo's GitHub and projects?"* → confirm she returns `https://github.com/Eduardo-byte` and `https://ed-cv-project.onrender.com/projects` and mentions replying within 24 hours via the contact form.
   - *"Any quick tip for NestJS + Supabase security?"* → confirm she gives practical coding advice and mentions Eduardo can help build it.
5. Open Chrome DevTools → **Console** and confirm there are **zero Content-Security-Policy (CSP) errors**.

---

## 2026-12-09 — CV Enhancement Task 1: Dedicated `/cv` Interactive Web CV & Live PDF Preview Page

### What Changed
- **Single Source of Truth for CV Content:**
  - Created `src/types/cv.type.ts` extracting all executive CV types and data constants (`CV_KPI_HIGHLIGHTS`, `CV_EXPERIENCE_ENTRIES`, `CV_FLAGSHIP_PROJECTS`, `CV_SKILL_GROUPS`, `CV_CORE_PROFICIENCIES`, `CV_LANGUAGES`, `CV_EDUCATION_ENTRIES`, `CV_ENGINEERING_STANDARDS`) so the web CV and generated 2-page PDF always stay 100% synchronized.
  - Updated `src/lib/cvPdf.ts` to import directly from `src/types/cv.type.ts` and exported `createGeneratedCVBlob()` for lazy in-browser PDF previews.
- **Modular `/cv` Route & Components:**
  - Created `src/components/cv/CvSidebar.tsx` (Technical Stack pills, Core Strengths accessible `role="progressbar"` bars, Education, Languages, Engineering Standards).
  - Created `src/components/cv/CvWebDocument.tsx` (Obsidian Studio Executive Web CV sheet with portrait halo, 4 KPI tiles, Executive Profile, vertical-timeline Employment History, 6 Flagship Projects with NDA-safe badges and validated `isSafeHttpUrl` links, and clean `print:` utility classes).
  - Created `src/components/cv/CvPdfViewer.tsx` (lazy live `Blob` PDF preview inside a scrollable `<iframe title="Eduardo Brito Executive CV PDF Preview">` with explicit loading, error + retry, Open in New Tab fallback, Download PDF button, and `URL.revokeObjectURL` cleanup).
  - Created `src/pages/CVPreview.tsx` composing `PortfolioHeader`, accessible view-mode tabs (`Interactive CV` / `Live PDF Preview` with `role="tablist"`, `aria-selected`, non-color bottom underline indicator, and keyboard `ArrowLeft`/`ArrowRight`/`Home`/`End` support), `Print` + `Download PDF` actions, unique `document.title` (`CV & Resume | Eduardo Brito`), and `PortfolioFooter`.
- **Routing, Navigation & Hardened CSP:**
  - Added `CV: '/cv'` to `PORTFOLIO_ROUTES` (`src/types/portfolio.type.ts`), registered `/cv` in `src/App.tsx`, added **CV** link to `PortfolioHeader.tsx` & `PortfolioFooter.tsx`, and added **Preview CV** CTA button to `HeroSection.tsx`.
  - Added `frame-src 'self' blob:;` to `index.html` `<meta http-equiv="Content-Security-Policy">` so the client-generated `blob:` PDF preview renders with zero CSP violations.
- **Automated Tests:**
  - Extended `src/lib/cvPdf.test.ts` (4 tests, adding `createGeneratedCVBlob()` verification) and created `src/pages/CVPreview.test.tsx` (4 tests covering Web CV rendering, keyboard tab navigation, live `blob:` iframe + `URL.revokeObjectURL` cleanup, retryable error state, and Download PDF).

### Verification Performed
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** (87 files).
- `npm run test` (`vitest run`): **15 test files passed, 58 tests passed**.
- `npm run build` (`tsc -b && vite build`): **0 errors**.
- **Live Chrome Production Preview QA (`http://localhost:4173`):**
  - Desktop (`1440×900`): Confirmed uniform Hero CTA row (`View Projects`, `Preview CV`, `Download CV`), header **CV** active state (`aria-current="page"`), `document.title = "CV & Resume | Eduardo Brito"`, crisp portrait & 2-column Interactive CV layout, and live 2-page PDF rendered in Chrome's PDF viewer with **0 CSP violations**, **0 JS errors**, and **0 warnings**.
  - Mobile (`390×844`): Confirmed clean single-column responsive stacking with `scrollWidth === innerWidth` (**0 horizontal overflow**).

### Backend Impact
- None. Both the Interactive Web CV and Live PDF Preview run 100% client-side in the browser.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Run `npm run dev` in `ed_cv_project` and open `http://localhost:5173/` (or push to `main` and open `https://ed-cv-project.onrender.com/`).
2. On the Home page:
   - Confirm **CV** appears in the top navigation bar (between **Projects** and **Contact**) and **Preview CV** sits neatly beside **View Projects** and **Download CV** in the Hero card.
3. Click **Preview CV** (or **CV** in the top nav) to open `/cv`:
   - Confirm the browser tab title changes to **`CV & Resume | Eduardo Brito`** and **CV** is highlighted in the header.
   - Scroll through the **Interactive CV** view and verify your circular portrait, 4 KPI tiles (`5+ Years`, `11+ Systems`, `5,000+ Sites`, `Full-Stack TS`), Technical Stack pills, Core Strengths progress bars, Employment History timeline (3 roles), Education, Languages, Engineering Standards, and 6 Flagship Projects all display cleanly.
4. Click the **Live PDF Preview** tab (or focus **Interactive CV**, press **Right Arrow**, and press **Enter**):
   - Confirm your actual 2-page A4 Executive PDF loads inside the embedded viewer with zero console or CSP errors.
   - Click **Open in New Tab** to confirm the PDF opens cleanly in its own browser tab (especially handy on mobile), and click **Download PDF** to verify `Eduardo_Brito_CV.pdf` downloads with the green confirmation toast.
5. Click **Print** (in the top card) to verify the browser print dialog previews a clean printable CV without the site header, footer, or toolbar buttons.
6. Test on a mobile screen width (or Chrome DevTools mobile emulation at `390px`) to confirm everything stacks cleanly with zero horizontal scrolling.

---

## 2026-12-09 — CV Enhancement Task 2: Featured Flagship Projects Preview Strip on Home (`/`)

### What Changed
- **Shared Metric Formatting Utility:**
  - Extracted `formatMetricLabel(key: string): string` into `src/lib/utils.ts` and replaced the private copy in `src/components/portfolio/ProjectCard.tsx` (eliminating duplication across both project cards).
  - Added unit tests for `formatMetricLabel` in `src/lib/utils.test.ts`.
- **Presentational Featured Showcase Component:**
  - Created `src/components/portfolio/FeaturedProjectsSection.tsx` displaying a responsive 3-column flagship showcase directly on `/` with live stats pill (`11 Live Systems · 9 Completed`), dynamic **`View all N projects`** CTA linking to `/projects`, type-colored top accent bars, clamped summaries, up to 2 impact metric tiles per card, up to 4 tech chips + `+N more` overflow badge, safe external links (`isSafeHttpUrl`) vs NDA-safe private enterprise badge, and explicit **loading** (3 pulsing skeleton cards), **retryable error**, and **empty** UI states.
- **Route-Level Data Wiring:**
  - Updated `src/pages/Home.tsx` to load `getFeaturedProjects(3)` and `getProjectStats()` in parallel with stale-request cancellation (`activeRequestRef`), explicit retry error toasting (`toast.error`), and zero synchronous `setState` inside `useEffect` (0 `oxlint` warnings).
  - Placed `<FeaturedProjectsSection />` directly below `<HeroSection />` so visitors immediately see real production work within the first scroll.
- **Automated Tests:**
  - Created `src/components/portfolio/FeaturedProjectsSection.test.tsx` (4 tests covering loading skeletons, retryable error alert, empty state, metric tiles, `+N more` tech pill, safe link rendering, and `javascript:` URL blocking).
  - Updated `src/pages/Home.test.tsx` (2 tests verifying live featured project loading, Preview CV `/cv` link, and retry failure toast).

### Verification Performed
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** (89 files).
- `npm run test` (`vitest run`): **16 test files passed, 64 tests passed**.
- `npm run build` (`tsc -b && vite build`): **0 errors**.
- **Live Chrome QA against local NestJS (`:3001`) + Supabase (`http://localhost:5173/`):**
  - `GET /api/v1/projects/featured?limit=3` and `GET /api/v1/projects/stats` returned `200 OK`.
  - Desktop (`1440×900`): All 3 top flagship cards (**Finance App**, **Multi-Tenant Fleet Routing & Maps Microservice**, **UK Recycling Operations & AI Transport Dispatch Platform**) aligned at identical heights (`368×477px`) with `11 Live Systems · 9 Completed`, `View all 11 projects` navigating cleanly to `/projects`, **0 overlaps**, **0 horizontal overflow**, **0 CSP violations**, and **0 JS/network errors**.
  - Mobile (`390×844`): Clean single-column vertical stack with **0 overlaps** and **0 horizontal overflow**.

### Backend Impact
- None. Reuses the existing public `GET /api/v1/projects/featured?limit=3` and `GET /api/v1/projects/stats` endpoints in `ed-cv-project-microservice`.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Ensure your local NestJS backend (`http://localhost:3001`) and frontend (`http://localhost:5173`) are running (or deploy `ed_cv_project` to Render and open `https://ed-cv-project.onrender.com/`).
2. Open `/` and scroll just below the Hero card to the new **Selected Flagship Systems** section:
   - Confirm the live badge displays **`11 Live Systems · 9 Completed`** and the top-right button reads **`View all 11 projects`**.
   - Confirm your top **3 flagship projects** appear side-by-side on desktop (with equal card heights, impact metric tiles, tech stack badges + `+N more`, a working **Source** button on Finance App, and **Private enterprise case study** lock labels on NDA enterprise systems).
3. Click **`View all 11 projects`** and confirm it takes you smoothly to `/projects` showing all 11 builds.
4. Resize the browser to mobile width (`~390px`) on `/` and confirm the 3 featured cards stack cleanly into a single column with zero horizontal scrolling.
5. *(Optional error-state check)* Temporarily stop the backend and refresh `/` — confirm a clean plain-English error card appears with **Try Again** and **Open Projects Page** buttons instead of a blank or broken section.

---

## 2026-12-09 — CV Enhancement Task 3: Interactive Experience Timeline, Education, Languages, Engineering Standards & Instant Route `ScrollToTop`

### What Changed
- **Interactive Experience Timeline (`src/components/portfolio/ExperienceTimeline.tsx`):**
  - Replaced the legacy 1-line company list with a full vertical experience timeline backed by `CV_EXPERIENCE_ENTRIES` (`src/types/cv.type.ts`), keeping `/` 100% synchronized with `/cv` and the generated PDF.
  - Built using native non-exclusive `<details>` / `<summary>` disclosures (no heading elements inside `<summary>`, chevron positioned directly beside the role title with motion-safe rotation, mobile-friendly stacked date badges, current role **Olivia Network AI** open by default) plus a synchronized **Expand all / Collapse all** button (`aria-expanded`).
- **Education, Languages & Engineering Standards (`src/components/portfolio/EngineeringStandardsStrip.tsx`):**
  - Added balanced **Education & Certifications** (`CV_EDUCATION_ENTRIES`) and **Spoken Languages** (`CV_LANGUAGES`) cards plus a 4-pillar **Engineering Standards** (*How I Build*) strip (`Security & RLS First`, `Layered TypeScript`, `Automated Testing`, `Pino Observability`).
- **Upgraded `AboutSection` & Instant Route `ScrollToTop`:**
  - Updated `src/components/portfolio/AboutSection.tsx` to include a direct **Full Interactive CV** link (`/cv`) in the Engineering Overview card and compose `<ExperienceTimeline />` and `<EngineeringStandardsStrip />`.
  - Added `<ScrollToTop />` (`useLayoutEffect` + `window.scrollTo({ top: 0, left: 0, behavior: 'instant' })`) to `src/App.tsx` so navigating between routes from a scrolled page (e.g., `/#about` → `/cv` or `/projects`) snaps instantly to the top without fighting `html { scroll-behavior: smooth }`.
- **Automated Tests:**
  - Created `src/components/portfolio/AboutSection.test.tsx` (2 tests covering Engineering Overview, `/cv` link, Education, Languages, Engineering Standards, initial expanded current role, individual `<details>` toggle, and synchronized **Expand all / Collapse all** state).

### Verification Performed
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** (92 files).
- `npm run test` (`vitest run`): **17 test files passed, 66 tests passed**.
- `npm run build` (`tsc -b && vite build`): **0 errors**.
- **Live Chrome QA (`http://localhost:5173/`):**
  - Desktop (`1440×900`): Verified all 3 experience entries, initial expanded current role, **Expand all** / **Collapse all** & single-item toggle behavior, Education, Languages, 4-pillar Engineering Standards, **0 DOM overlaps**, **0 horizontal overflow**, **0 CSP violations**, and **0 JS/network errors**.
  - Route transition QA: Clicking **Full Interactive CV** while scrolled down at `#about` (`scrollY: 2413`) snapped instantaneously to `scrollY: 0` on `/cv`.
  - Mobile (`390×844`): Clean single-column stacking, readable uncramped role titles with date pills stacked underneath, and **0 horizontal overflow**.

### Backend Impact
- None. All timeline, education, languages, and standards data reuse the client-side single source of truth in `src/types/cv.type.ts`.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Open `http://localhost:5173/` (or your deployed Render URL once pushed) and scroll down to the **About Me** section.
2. Inspect the **Experience Timeline** card on the right:
   - Confirm **Full Stack Software Developer · Olivia Network AI (`Aug 2023 - Present`)** starts expanded showing your 5 key achievements, while **Profit Quant** and **WiseGuys Protection Ltd** start neatly collapsed.
   - Click **Expand all** and confirm all 3 roles open together and the button switches to **Collapse all**; click any single role header to close just that role and confirm the button flips back to **Expand all**.
3. Scroll slightly further inside **About Me** and confirm **Education & Certifications**, **Spoken Languages** (`English · Fluent`, `Portuguese · Native`, `Spanish · Conversational`), and the 4 **Engineering Standards** cards display cleanly.
4. Click **Full Interactive CV** inside the Engineering Overview card while scrolled down on `/` — confirm `/cv` opens instantaneously at the very top of the page (no awkward scrolling animation from the middle of the page).
5. Resize your browser window to phone width (`~390px`) on `/#about` and confirm all cards stack cleanly with readable job titles, neatly stacked dates, and zero horizontal scrolling.

---

## 2026-12-09 — CV Enhancement Task 4: Project Case-Study Detail Drawer (Native `<dialog>`)

### What Changed
- **Architecture & Engineering Case-Study Registry (`src/types/caseStudy.type.ts`):**
  - Added typed `ArchitectureStage` and `ProjectCaseStudyDetail` plus `getCaseStudyDetails(projectTitle)` providing **Problem & Business Context**, 4-stage **Architecture Flow** pipelines, and **Key Engineering Decisions** for all 6 flagship builds (Finance App, Multi-Tenant Fleet Routing & Maps Microservice, UK Recycling Operations & AI Transport Dispatch, Voice AI Legal Intake & CRM, Commercial Waste Fleet Optimization & B2B Prospect Radar, CV Website & Portfolio v2), with graceful fallback to live Supabase fields for any other or newly added projects.
- **Native Modal `<dialog>` Slide-Over Drawer (`src/components/portfolio/ProjectCaseStudyModal.tsx`):**
  - Built a right-anchored Obsidian Studio slide-over using native `<dialog>` opened via `showModal()`, `closedby="any"` + pointer-outside light-dismiss fallback for Safari, `aria-labelledby`, `<h1>` dialog title, `autoFocus` Close button, sticky header & footer, full formatted metric tiles, 4-stage visual Architecture Flow grid, Key Engineering Decisions, full Key Capabilities & Tech Stack, safe external links (`isSafeHttpUrl`) vs NDA-safe confidentiality notice, and a **"Discuss a similar build"** CTA linking to `/#contact`.
- **Wired Across `/` Home & `/projects`:**
  - Added disambiguated **Case Study** buttons (`aria-label="Case Study: <title>"`) to `src/components/portfolio/ProjectCard.tsx` and `src/components/portfolio/FeaturedProjectsSection.tsx`, wired cleanly to `<ProjectCaseStudyModal />` in `src/pages/Projects.tsx` and `src/pages/Home.tsx`.
- **Automated Tests:**
  - Created `src/components/portfolio/ProjectCaseStudyModal.test.tsx` (2 tests verifying native `showModal()`, enriched NDA architecture flow & engineering decisions, custom project fallback, `javascript:` URL blocking, close handling, and `/#contact` CTA) and extended `src/components/portfolio/ProjectCard.test.tsx` (3 tests).

### Verification Performed
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** (95 files).
- `npm run test` (`vitest run`): **18 test files passed, 69 tests passed**.
- `npm run build` (`tsc -b && vite build`): **0 errors**.
- **Live Chrome QA (`http://localhost:5173/` and `http://localhost:5173/projects`):**
  - Desktop (`1440×900`): Verified right-anchored modal `<dialog>` (`672×900px`) with blurred backdrop across **Multi-Tenant Fleet Routing & Maps Microservice**, **Voice AI Legal Intake & CRM**, and **Finance App** — 4-stage Architecture Flow rendered with **0 overlaps**, and all 3 dismissal paths (`Escape`, Close `X`, backdrop click) closed cleanly and restored focus to the originating button.
  - Mobile (`390×844`): Drawer spanned full `390px` width cleanly with sticky header/footer, smooth internal scroll, and **0 horizontal overflow**.
  - **0 JS errors**, **0 console warnings**, **0 CSP violations**, **0 failed requests**.

### Backend Impact
- None. Uses the existing live project payloads from `GET /api/v1/projects` and `GET /api/v1/projects/featured`.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Open `http://localhost:5173/` and scroll to **Selected Flagship Systems**, or open `http://localhost:5173/projects`.
2. Click **Case Study** on **Multi-Tenant Fleet Routing & Maps Microservice** (or **Voice AI Legal Intake & CRM Platform**):
   - Confirm a sleek right-side drawer slides over a blurred dark backdrop showing the full **System Overview**, **Impact Metrics**, **Problem & Business Context**, 4-step **Architecture Flow**, **Key Engineering Decisions**, **Key Capabilities**, full **Technology Stack**, and the NDA-safe footer badge beside **Discuss a similar build**.
3. Test all 3 ways to close the drawer:
   - Press **`Escape`** on your keyboard,
   - Open another card's **Case Study** and click the **`X`** button in the top right,
   - Open **Finance App**'s **Case Study** and click outside on the blurred left backdrop.
4. Click **Discuss a similar build** inside any Case Study drawer and confirm it closes the drawer and scrolls straight to the **Get In Touch** contact form on `/`.
5. Resize your browser to phone width (`~390px`) and open a Case Study drawer — confirm it fits cleanly edge-to-edge with smooth scrolling inside and zero horizontal overflow.

---

## 2026-12-09 — CV Polish: Removed Education & Certifications Across Home, `/cv`, and Executive PDF

### What Changed
- **Shared CV Data (`src/types/cv.type.ts`):** Removed `EducationEntry` and `CV_EDUCATION_ENTRIES`.
- **Home Page (`src/components/portfolio/EngineeringStandardsStrip.tsx`):** Removed the **Education & Certifications** card and expanded **Spoken Languages** into a clean full-width 3-column row (`English · Fluent`, `Portuguese · Native`, `Spanish · Conversational`) above the 4-pillar **Engineering Standards** grid.
- **Interactive `/cv` Page (`src/components/cv/CvSidebar.tsx`):** Removed the **Education** card from the CV sidebar so the focus stays on **Technical Stack**, **Core Strengths**, **Languages**, and **Engineering Standards**.
- **Executive 2-Page PDF (`src/lib/cvPdf.ts`):** Removed the Page 2 **Education** block and added a crisp **Availability** card below **Languages** and **Engineering Standards** to keep Page 2 visually balanced.
- **Automated Tests:** Updated `src/components/portfolio/AboutSection.test.tsx` and `src/pages/CVPreview.test.tsx` to assert Education is no longer rendered.

### Verification Performed
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** (95 files).
- `npm run test` (`vitest run`): **18 test files passed, 69 tests passed**.
- `npm run build` (`tsc -b && vite build`): **0 errors**.
- **Live Chrome QA (`http://localhost:5173/#about` and `http://localhost:5173/cv`):**
  - Confirmed `0` occurrences of `"Education & Certifications"`, `"Zero To Mastery"`, or `"Dom Manuel"` across `/` and `/cv`.
  - Confirmed clean full-width Spoken Languages row, uniform 4-pillar Engineering Standards grid, 4-card `/cv` sidebar, and clean 2-page PDF preview with **0 CSP violations**, **0 console errors**, and **0 horizontal overflow**.

### Backend Impact
- None.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Open `http://localhost:5173/#about` and scroll past the **Experience Timeline**:
   - Confirm **Education & Certifications** is gone and **Spoken Languages** spans cleanly across 3 balanced pills above the 4 **Engineering Standards** cards.
2. Open `http://localhost:5173/cv`:
   - Confirm the left sidebar shows only **Technical Stack**, **Core Strengths**, **Languages**, and **Engineering Standards** (no **Education** card).
3. Switch to **Live PDF Preview** (or click **Download PDF**) and scroll to Page 2:
   - Confirm Page 2's sidebar shows **Languages**, **Engineering Standards**, and **Availability** cleanly with no Education section.

---

## 2026-12-09 — CV Enhancement Task 5: Full-Stack Admin Contact Inbox (`/dashboard/messages`), Footer Live API Health Pill, Upwork Links & Acronym Polish

### What Changed
- **Services, Types & Cached Health Hook:**
  - Extended `src/types/contact.type.ts` (`ContactMessage`, `ContactDeliveryProvider`, `DeleteContactMessageResponse`) and `services/contact.service.ts` (`getContactMessages`, `deleteContactMessage` via `authFetch`) + `services/contact.service.test.ts`.
  - Created `services/health.service.ts` (`getApiLiveness`) + `services/health.service.test.ts` and `src/hooks/useApiHealth.ts` + `src/hooks/useApiHealth.test.ts` (session-cached liveness check preventing repeated `/health/live` calls across route transitions).
  - Updated `src/lib/utils.ts` + `src/lib/utils.test.ts` so `formatMetricLabel` preserves uppercase engineering acronyms (`AI`, `API`, `CRM`, `E2E`, `GBP`, `JWT`, `PDF`, `RLS`, `SRA`, `UI`, `UK`, `URL`, `VRP`, `WAV` — e.g. `ai_tiers` → `AI Tiers`).
- **Admin Contact Inbox (`/dashboard/messages`):**
  - Created `src/components/messages/DeleteMessageModal.tsx` (native `<dialog>` focusing **Cancel** by default), `src/components/messages/MessageDetailCard.tsx` (delivery status badge, validated `mailto:` reply CTA, plain-text body, delete button), and `src/pages/DashboardMessages.tsx` + `src/pages/DashboardMessages.test.tsx` (search filter, refresh, 2-pane reader, explicit loading/error/empty/non-admin states).
  - Registered `/dashboard/messages` in `src/App.tsx`, added `DASHBOARD_MESSAGES` to `src/types/portfolio.type.ts`, and added **Messages** to the admin sidebar in `src/components/DashboardLayout.tsx`.
- **Footer Live Status Pill & Upwork Profile Links:**
  - Updated `src/components/portfolio/PortfolioFooter.tsx` + `PortfolioFooter.test.tsx` with a live pulsing green **`API Online · NestJS 11`** status badge (`role="status"`) backed by `useApiHealth()`.
  - Added Eduardo's **Upwork** freelancer URL to `SOCIAL_PROFILES` (`src/types/portfolio.type.ts`), `src/components/portfolio/SocialLinks.tsx` (Hero + `#contact`), and `src/components/cv/CvWebDocument.tsx` (`/cv` header).

### Verification Performed
- **Backend (`ed-cv-project-microservice`):** `npm run build` (**0 errors**), `npm test` (**17 suites / 80 tests**), `npm run test:e2e` (**2 suites / 9 tests**).
- **Frontend (`ed_cv_project`):** `npm run lint` (**0 warnings, 0 errors** on 104 files), `npm run test` (**22 test files / 77 tests passed**), `npm run build` (**0 errors**).
- **Combined Total:** **166 automated tests passing across both repositories**.
- **Live Chrome QA (`http://localhost:5173/` & `/cv` & `/dashboard/messages`):**
  - Verified Upwork link (`target="_blank" rel="noopener noreferrer"`) in Hero, `#contact`, and `/cv` header.
  - Verified pulsing green **`API Online · NestJS 11`** footer pill (`GET /api/v1/health/live [200]`) across desktop (`1440×900`) and mobile (`390×844`).
  - Verified **`AI Tiers`** uppercase acronym inside Finance App's Case Study drawer.
  - Verified `/dashboard/messages` redirects unauthenticated visitors cleanly to `/auth/login`.
  - **0 JS errors**, **0 CSP violations**, **0 horizontal overflow**.

### Backend Impact
- Paired with new `@Roles('admin')` `GET /api/v1/contact/messages` and `DELETE /api/v1/contact/messages/:id` endpoints in `ed-cv-project-microservice` (logged in `ed-cv-project-microservice/docs/backend-completed-tasks.md`).

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Ensure both backend (`ed-cv-project-microservice`) and frontend (`ed_cv_project`) are running locally (or pushed to Render).
2. **Public Polish Checks (`/` and `/cv`):**
   - On `/`, confirm the **Upwork** icon appears in the Hero social row and the full **Upwork** button appears in **Get In Touch**; click it to verify it opens your Upwork profile in a new tab.
   - Scroll to the footer on `/` and `/cv` and confirm the pulsing green **`API Online · NestJS 11`** pill displays cleanly.
   - Open **Case Study** on **Finance App** and confirm the metric tile reads **`AI Tiers`** (uppercase `AI`).
3. **Admin Contact Inbox (`/dashboard/messages`):**
   - Submit a test message via the Contact Form on `/`.
   - Sign in at `/auth/login` as `edbrito.luis@gmail.com` and click **Messages** in the left dashboard sidebar.
   - Confirm your test inquiry appears in the left list with sender name, subject, date, and delivery badge (`Emailed` / `Saved`), click it to read the full body on the right, test filtering with the search box, click **Reply via Email**, and test deleting the test message via the **Delete** confirmation modal.

---

## 2026-12-09 — Feature: Cadence Branding & Android App (`.apk`) Download Buttons

### What Changed
- **APK Download URL Helpers (`src/lib/utils.ts` + `src/lib/utils.test.ts`):**
  - Added `isApkDownloadUrl`, `extractDownloadFilename`, and `resolveProjectDownloadUrl` so `.apk` URLs safely validate `http(s):`, extract clean filenames (`cadence.apk`), and automatically point `/downloads/*` links at `VITE_BACKEND_URL` (working seamlessly in both local dev on `:3001` and Render production).
- **Download App (APK) CTAs Across Portfolio & CV:**
  - Updated `src/components/portfolio/ProjectCard.tsx`, `src/components/portfolio/FeaturedProjectsSection.tsx`, and `src/components/portfolio/ProjectCaseStudyModal.tsx` to render a primary **`Download App (APK)`** button (`Smartphone` + `Download` icons, `download="cadence.apk"`) instead of generic `"Live Demo"` whenever a project's `liveUrl` is a safe `.apk` download.
  - Updated `src/types/cv.type.ts`, `src/components/cv/CvWebDocument.tsx`, and `src/types/caseStudy.type.ts` to showcase **`Cadence — Couples Financial Planning & Local-First AI Copilot`** with an inline emerald **`Download Android App (APK)`** chip on `/cv` and full Case Study matcher support for `'cadence'`.
- **Automated Tests:**
  - Extended `src/lib/utils.test.ts` (11 tests), `src/components/portfolio/ProjectCard.test.tsx` (4 tests), `src/lib/cvPdf.test.ts` (4 tests), and `src/pages/CVPreview.test.tsx` (4 tests).

### Verification Performed
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** (104 files).
- `npm run test` (`vitest run`): **22 test files passed, 80 tests passed**.
- `npm run build` (`tsc -b && vite build`): **0 errors**.
- **Live Chrome QA (`http://localhost:5173/`, `/projects`, `/cv` at `1440×900` & `390×844`):**
  - Confirmed **Cadence — Couples Financial Planning & Local-First AI Copilot** renders cleanly at the top of Home Featured Systems, `/projects`, and `/cv`.
  - Confirmed **`Download App (APK)`** (`href="http://localhost:3001/api/v1/downloads/cadence.apk"`, `download="cadence.apk"`) renders cleanly across Home, `/projects`, the Cadence Case Study drawer (with its 4-stage Local-First AI flow and `AI Tiers` metric), and `/cv` (`Download Android App (APK)`).
  - **0 JS errors**, **0 CSP violations**, **0 failed requests**, **0 horizontal overflow**.

### Backend Impact
- Consumes the new `@Public() GET /api/v1/downloads/cadence.apk` streaming endpoint in `ed-cv-project-microservice` and the updated live Supabase project row (`20261209000000_update_cadence_project_and_apk.sql`).

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Open `http://localhost:5173/` (or `https://ed-cv-project.onrender.com/` once pushed) and scroll to **Selected Flagship Systems**:
   - Confirm the first flagship card is titled **`Cadence — Couples Financial Planning & Local-First AI Copilot`** and displays **`Download App (APK)`** beside **Source** and **Case Study**.
   - Click **`Download App (APK)`** and verify your browser downloads **`cadence.apk`** (~78 MB) cleanly.
2. Click **Case Study** on **Cadence** and confirm the slide-over drawer shows the 4-stage Local-First AI Architecture Flow, `AI Tiers` metric, and the **`Download App (APK)`** button in the drawer footer.
3. Open `/projects` and `/cv` and confirm **Cadence** displays its **`Download App (APK)`** / **`Download Android App (APK)`** download button cleanly on both desktop and mobile widths.

---

## 2026-12-09 — Fix: Sync Cadence APK Links to Permanent GitHub Releases CDN

### What Changed
- Updated `downloadUrl` for **Cadence** in `src/types/cv.type.ts` to `https://github.com/Eduardo-byte/ed-cv-project-microservice/releases/latest/download/cadence.apk` so `/cv` downloads directly from GitHub's global CDN (matching live Supabase `public.projects`).
- Added `rel="noopener noreferrer"` to APK download anchors in `ProjectCard.tsx`, `FeaturedProjectsSection.tsx`, `ProjectCaseStudyModal.tsx`, and `CvWebDocument.tsx`.
- Extended `src/lib/utils.test.ts` to verify GitHub Releases `.apk` URLs pass untouched through `resolveProjectDownloadUrl`.

### Verification Performed
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** (104 files).
- `npm run test` (`vitest run`): **22 test files passed, 80 tests passed**.
- `npm run build` (`tsc -b && vite build`): **0 errors**.

### Backend Impact
- Paired with `ed-cv-project-microservice` removing `public/cadence.apk`, ignoring `public/*.apk`, pushing `20261209000001_point_cadence_to_github_releases.sql`, and updating `/api/v1/downloads/cadence.apk` to `302` redirect to GitHub Releases.

### How to Test on the Frontend as a Software User (Human QA Walkthrough)
1. Open `http://localhost:5173/`, `/projects`, and `/cv` (or your live Render URL once pushed).
2. Click **`Download App (APK)`** on **Cadence** (or **`Download Android App (APK)`** on `/cv`) and confirm your browser downloads the **131 MB `cadence.apk`** cleanly from GitHub Releases (`v1.0.0`) with zero errors.
3. In future releases, simply upload a new `cadence.apk` asset under a new GitHub Release tag (`v1.0.1`, `v1.1.0`, etc.) on `Eduardo-byte/ed-cv-project-microservice` — your portfolio will automatically serve the newest APK with zero code changes.









