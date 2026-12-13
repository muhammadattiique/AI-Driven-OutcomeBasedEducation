# FYP-1 Frontend Evaluation Playbook
### OBE Intelligence — PMAS-Arid Agriculture University, Rawalpindi

> **The single most important idea:** do **not** give a feature tour.
> Follow **one failing outcome** — *CS-601 CLO-3 at 64.2% against a 65% target* — through all three roles, from detection to intervention to accreditation evidence. That story is what separates a "nice screens" demo from an engineering evaluation.

---

## 0. Table of contents

1. [What examiners are actually scoring](#1-what-examiners-are-actually-scoring)
2. [Numbers and accounts to know cold](#2-numbers-and-accounts-to-know-cold)
3. [Pre-flight checklist](#3-pre-flight-checklist)
4. [The 8-minute live demo (exact script)](#4-the-8-minute-live-demo-exact-script)
5. [The 4-minute emergency demo](#5-the-4-minute-emergency-demo)
6. [Architecture in 90 seconds](#6-architecture-in-90-seconds)
7. [Code walkthrough: the 10 files to open if asked](#7-code-walkthrough-the-10-files-to-open-if-asked)
8. [Tech-stack defence](#8-tech-stack-defence)
9. [The AI story: what is real, what is mocked](#9-the-ai-story-what-is-real-what-is-mocked)
10. [Mock → live backend integration](#10-mock--live-backend-integration)
11. [Viva question bank (25 questions)](#11-viva-question-bank)
12. [Traps, honesty formula, and what not to claim](#12-traps-honesty-formula-and-what-not-to-claim)
13. [FYP-2 roadmap (shows maturity)](#13-fyp-2-roadmap)
14. [Troubleshooting table](#14-troubleshooting-table)
15. [Final 24-hour plan](#15-final-24-hour-plan)
16. [Appendix A — Route map](#appendix-a--route-map)
17. [Appendix B — Commands and environment](#appendix-b--commands-and-environment)
18. [Appendix C — One-page cheat sheet](#appendix-c--one-page-cheat-sheet)

---

## 1. What examiners are actually scoring

Most FYP-1 frontend rubrics reward the same things. Map each one to a specific moment in your demo.

| What they score | What they actually look for | Your proof (say/show this) |
|---|---|---|
| **Problem understanding** | Do you understand OBE, CLO/PLO, CQI, NCEAC — or did you just build screens? | The golden-thread story + correct use of CLO, PLO, Bloom, 65% KPI, SAR, CQI. |
| **Requirements coverage** | Are all three roles meaningfully implemented? | Admin, Instructor, Student each get a real workflow, not a placeholder. |
| **UI/UX quality** | Consistency, hierarchy, spacing, feedback, empty/loading/error states. | Design system (`saas-card`, `saas-btn-*`), skeletons, toasts, breadcrumbs, role accents. |
| **Architecture** | Separation of concerns, routing, state, services, reuse. | Provider stack, route guards, layouts, service layer, mock/live switch. |
| **Technical depth** | Non-trivial engineering, not just CRUD. | 3D outcome graphs, NLP parser UI, RAG copilot UI, predictive analytics, dynamic blueprint validation. |
| **Innovation** | Something beyond a typical CRUD dashboard. | Golden thread + AI copilot + 3D CLO/PLO graph + CQI loop. |
| **Demo quality** | Confidence, narrative, no dead ends, honest answers. | Rehearsed 8-minute script + prepared answers to hard questions. |
| **Individual contribution** | Can each member explain their part? | Each member owns 2–3 files/sections and can answer "why". |
| **FYP-2 feasibility** | Is the remaining work realistic? | Clear backend integration plan (section 10) + roadmap (section 13). |

**Where marks are usually lost:** demoing every menu item alphabetically, showing mock data as if it were real, freezing when asked "is this secure?", and having no answer for "what is left?".

---

## 2. Numbers and accounts to know cold

### Demo accounts (mock mode)

| Role | Email | Password | Lands on | Demo identity |
|---|---|---|---|---|
| **Instructor** | `ayesha.siddiqa@uaar.edu.pk` | `Obe@2026` | `/instructor/dashboard` | Dr. Ayesha Siddiqa |
| **Admin / HOD** | `hod.cs@uaar.edu.pk` | `Obe@2026` | `/admin/dashboard` | Dr. Tariq Mahmood |
| **Student** | `22-arid-0412@student.uaar.edu.pk` | `Obe@2026` | `/student/dashboard` | Hamza Raza Gillani |

- The login form is **pre-filled with the instructor account**. Just click **Sign In**.
- Role is resolved from the email in mock mode: contains `hod`/`admin` → Admin; `student`/`arid` → Student; otherwise Instructor. UI requires only a valid email and a password of at least 4 characters.
- Fastest demo path: **log in once, then use the workspace switcher at the bottom of the sidebar** (Admin / Faculty / Student). No re-login, no lost time.

### Numbers that must come out of your mouth without thinking

| Fact | Value |
|---|---|
| KPI threshold | **65%** |
| The gap (golden thread) | **CS-601 CLO-3 = 64.2%** — 0.8 points below target |
| CS-601 CLO attainments | CLO-1 84.5%, CLO-2 73.8%, **CLO-3 64.2%**, CLO-4 81.9% |
| Institution rollup | CLO **75.4%**, PLO **74.2%**, SAR readiness **84%** |
| Institution scale | **2,185 students**, **65 faculty** |
| Role portals | **3** (Admin/HOD, Instructor, Student) |
| CQI loop stages | **4** |
| Bloom tiers | **6** (C1 Remember → C6 Create) |
| NCEAC criteria shown | **6** (Criterion 4 CQI = 68%, "Action Needed") |
| At-risk examples | Zainab Tariq Qureshi (High, 86% confidence); Ali Hassan Kiyani (High, 91%) |
| Student profile | CGPA **3.42**; strongest **PLO-5 86%**; focus **PLO-4 62%**; CLO-3 **63%** |
| Student prediction | "Low-to-Moderate Watch", **87%** confidence, projected GPA **3.46** |
| Instructor load | **2** courses, **90** students, **4** active assessments |
| Accreditation percentages | C1 92, C2 88, C3 84, **C4 68**, C5 95, C6 81 |

### Build facts

- Production build succeeds: ~2,174 modules, ~11 s.
- Vendor code is manually split (`react-vendor`, `charts-vendor`, `icons-vendor`, `three-vendor`).
- Vite warns about chunks >500 kB (Three.js ~825 kB, charts ~458 kB, app ~483 kB). This is **not an error** — see the answer in section 8.
- The 3D stack is **lazy-loaded**, so it does not block first paint.

---

## 3. Pre-flight checklist

### Tonight (do this once)

- [ ] `cd frontend` → `npm ci` → `npm run build` → confirm it passes.
- [ ] Run the **production preview**, not the dev server: `npm run preview -- --port 4173`.
- [ ] Open `http://localhost:4173`, log in as instructor, click through the exact demo path once.
- [ ] Record a **backup screen recording** of the full 8-minute demo on your phone or OBS. If the laptop dies, you still have evidence.
- [ ] Put the three demo emails in a notes file / sticky note.
- [ ] Charge the laptop; pack the charger; bring a USB copy of `frontend/dist` + the repo.
- [ ] Test on the presentation aspect ratio. If the venue projector is 4:3, your 16:9 layout will letterbox — that is fine, but check nothing important is cut.
- [ ] Decide who speaks during which beat. One narrator is better than three people interrupting.

### 20 minutes before

- [ ] Close Slack/WhatsApp/Discord; enable **Do Not Disturb** (notifications appearing in a screen share is a bad look).
- [ ] Close all unrelated browser tabs.
- [ ] Browser zoom at **100%**; full screen (F11).
- [ ] One tab on the landing page, one tab already logged in as instructor.
- [ ] Terminal open in `frontend/` with the preview server running; font size enlarged so the URL is readable.
- [ ] If the room has no internet, the app still runs (all data is local). Only Google Fonts degrade to system fonts. Bring a mobile hotspot anyway — it takes 10 seconds to enable.
- [ ] Refresh both tabs **while visible** so count-up animations and charts initialise correctly (see troubleshooting).
- [ ] Keep the console closed. If you open DevTools to show "no errors", open it intentionally and close it.

---

## 4. The 8-minute live demo (exact script)

**Setup:** light theme, landing page open, instructor tab logged in and refreshed.

| Time | Where | Action | What you are proving |
|---|---|---|---|
| 0:00–0:45 | Landing | Slow scroll, stop at the live workspace panel | Problem, users, golden thread, tech in one breath |
| 0:45–1:30 | Login → Instructor dashboard | Sign in, point at KPIs | Auth flow + role routing + architecture |
| 1:30–3:30 | Instructor | CLOs → Blueprint → Marks → Analytics | The teaching loop and traceability |
| 3:30–4:15 | AI Assistant | Click a starter chip, show citations | AI depth without overclaiming |
| 4:15–6:00 | Admin | Dashboard → At-risk → Mapping → Accreditation → SAR preview → CQI | Governance and the closed loop |
| 6:00–7:15 | Student | Dashboard → Attainment → Radar → Prediction → Study Plan | Empathy and personalisation |
| 7:15–8:00 | Anywhere | Ctrl+K, dark mode flash, close | Craft + roadmap |

### Beat 0 — Landing (0:00–0:45)

**Do:** Start at the hero. Scroll once, slowly, and stop on the "live workspace" panel that shows CLO-3 at 64.2% and the CQI insight.

**Say:**

> "This is **OBE Intelligence**, built for PMAS-Arid Agriculture University. Every Pakistani university now has to run **Outcome-Based Education** and prove it to **NCEAC**: each course outcome must be mapped to programme outcomes, assessed, measured, and improved. Today that work lives in Excel sheets, Word files, and paper folders.
>
> Our frontend turns that into one closed-loop system across three roles — Admin/HOD, Instructor, and Student.
>
> I'll follow **one failing outcome**: **CS-601 CLO-3 at 64.2%, against a 65% target** — from detection, to intervention, to accreditation evidence."

**Point at:** 75.4% CLO, 74.2% PLO, CLO-3 64.2%, and the line "CLO-3 is 0.8% below the 65% KPI benchmark."

> "And these are the same figures the live workspace is seeded with — this panel previews the exact dataset I'm about to open."

### Beat 1 — Login and architecture (0:45–1:30)

**Do:** Click **Sign In**. The form is pre-filled. Click **Sign In** again. Land on the instructor dashboard.

**Say (while the 450 ms mock login resolves — do not stand silent):**

> "Authentication is a mock service behind the same interface as the real one. In production, the Spring Boot API returns a JWT; the frontend stores the session and the role claim drives the portal.
>
> The app composition is a provider stack: **Router → Theme → Toast → Auth → Notifications → ErrorBoundary → Routes**. Each route group has a layout: public marketing, auth, and the dashboard shell with sidebar, topbar, and command palette.
>
> `ProtectedRoute` checks authentication and role. If a student opens an admin URL, it redirects to **Access Denied** — I'll show that in a second."

**Point at:** the topbar breadcrumb, the role label "Instructor / Faculty", and the three workspace buttons at the bottom of the sidebar.

### Beat 2 — Instructor: the teaching loop (1:30–3:30)

**2a. Dashboard (20 s).** Point at the three KPIs.

> "Dr. Ayesha has **2 courses, 90 students, 4 active assessments**. This is her entire teaching load."

**2b. Course CLOs (35 s).** Sidebar → **Course CLOs**.

> "Each CLO has a Bloom level and mapped PLOs. CLO-1 is C2 Understand at 84.5%; CLO-2 is C4 Analyze; **CLO-3 is C6 Create at 64.2%**; CLO-4 is C5 Evaluate at 81.9%.
>
> The weak outcome is not a mystery — it is the highest cognitive level, and it is the one we will fix."

**2c. Assessment Blueprint (35 s).** Sidebar → **Assessment Blueprint**.

> "This is the traceability NCEAC asks for. Every question carries a CLO and a Bloom level, and the blueprint validates that the question marks sum exactly to the assessment total — 20 of 20 allocated here.
>
> That constraint lives in the UI, not in a spreadsheet macro. It is the difference between evidence and guesswork."

**2d. Marks Entry (30 s).** Sidebar → **Marks Entry**.

> "Question-wise marks with live totals and an explicit **Saved / Unsaved** state. Each cell is clamped to that question's maximum, so an invalid mark is impossible. **Save Draft** persists; **Submit Final** asks for confirmation and finalises the assessment."

*Optional micro-action (only if you have rehearsed it): change one cell, show the total update and the row flip to "Unsaved", then click Save Draft. Skip this if you are short on time — a mistake here costs more than it earns.*

**2e. Analytics (30 s).** Sidebar → **Course Analytics & Students**.

> "The same CLO-3 gap, now cohort-level, against the 65% line. The **At-Risk (4)** tab is the bridge to the admin story."

**Close the beat:**

> "That is the teaching loop: **define the outcome → map the assessment → capture marks → compute attainment → intervene**. Every screen you just saw is one step of that loop."

### Beat 3 — AI copilot (3:30–4:15)

**Do:** Sidebar → **AI Assistant**. Click a **starter chip** — do not type a long prompt live. Wait for the response (700 ms mock).

**Say:**

> "This is the RAG copilot. It is role-aware and course-aware: it knows we are in CS-601, and every answer carries **grounded citations**.
>
> Right now the response is generated by a deterministic mock that explicitly labels itself as simulated. The contract is a single POST to the FastAPI service — `/v1/rag/chat` — so switching to live LangChain retrieval is an environment flag, not a rewrite.
>
> In mock mode the assistant recommends allocating 40% of CLO-3 marks to structural trade-offs, 35% to requirement traceability, and 25% to interface clarity. That is the kind of Bloom-aligned guidance we want the real model to produce."

**Point at:** the citation chips under the answer and the "RAG Copilot online / Grounded citations" badges.

*If asked "is the AI real?":* "The UI, contracts, and prompt/context design are real. The model is mocked for FYP-1; the FastAPI service is FYP-2. I would rather show an honest mock than claim a model we have not connected."

### Beat 4 — Admin governance (4:15–6:00)

**Do:** Workspace switcher → **Admin**. You land on `/admin/dashboard`.

**4a. Dashboard (10 s).**

> "The HOD sees the institution rollup — **75.4% CLO, 74.2% PLO, 84% SAR readiness** — plus governance tasks and faculty activity."

**4b. At-Risk Students (20 s).** Sidebar → **At-Risk Students**.

> "**Zainab Tariq Qureshi** is flagged high risk at 86% confidence, **Ali Hassan Kiyani** at 91%. The last column matters more than the flag: the weak CLOs and a **suggested intervention**. Detection without a prescription is just a red badge."

**4c. CLO/PLO Mapping (20 s).** Sidebar → **CLO/PLO Mapping**.

> "Coverage is a graph problem: 10 active links across 7 CLOs and 8 PLOs, with 2 gaps. Click a node to trace weighted links, cycle a weight, or edit the matrix. There is a **2D fallback** for weak GPUs or projectors."

**4d. Accreditation (15 s).** Sidebar → **Accreditation & Reports**.

> "Six NCEAC criteria with evidence counts and compliance progress. Criterion 4 — the CQI loop — is at **68%, Action Needed**, exactly where our CLO-3 gap belongs."

**4e. SAR preview (20 s).** **SAR Reports** tab → pick **BS-SE** → **Generate SAR Preview**.

> "Generate compiles the live snapshot: **84% cycle readiness**, 3 of 6 criteria ready, **122 evidence files**, 7 open artifacts. Criterion 4 is weak because CS-601 CLO-3 is at **64.2% against 65%**, and the preview links that gap to the CQI plan, owner, and target date. Export is deliberately disabled — signed evidence storage and PDF/DOCX rendering are FYP-2."

**4f. CQI (20 s).** Click the **CQI Documentation** tab → **New CQI Objective** → complete the form → **Save CQI Item**.

> "An improvement objective with an owner, target date, and progress. This is the 'act' step: gap detected, assigned, tracked. In FYP-2 this writes to the backend and feeds the SAR evidence pack."

**Close the beat:**

> "Detection on the dashboard, diagnosis on the at-risk page, treatment in CQI, and evidence in the SAR workspace."

### Beat 5 — Student experience (6:00–7:15)

**Do:** Workspace switcher → **Student**.

**5a. Dashboard (15 s).**

> "Same data, completely different language. CGPA **3.42**, strongest outcome **PLO-5 at 86%**, focus area **PLO-4 at 62%**, and upcoming assessments."

**5b. My Attainment (15 s).** Sidebar → **My Attainment** → **PLO Attainment** tab.

> "Seven of eight PLOs are on or above the institutional benchmark."

**5c. Competency Radar (20 s).** Sidebar → **Competency Radar**. Click the **PLO-4** node.

> "The radar is a constellation: arc length is attainment, the tick is the 65% target, and orbit shows the CLOs feeding it. PLO-4 is at 62% — the one outcome below target — and the panel explains it in plain language."

**5d. Predictive Analytics (15 s).** Sidebar → **Predictive Analytics**.

> "The prediction is not a black box: **87% confidence**, projected GPA **3.46**, and contributing factors with signed impact — minus 6% from the Assignment 1 design rubric, plus 11% from quiz consistency, plus 5% from remedial engagement."

**5e. AI Study Plan (15 s).** Sidebar → **AI Study Plan**.

> "And here is the action: CLO-3 is at 68%, so the plan assigns a Clean Architecture playbook, a concrete refactoring exercise, and a 3-of-5 module progress bar. The student does not get a dashboard; they get a next step."

### Beat 6 — Craft and close (7:15–8:00)

**Do:** Press **Ctrl+K**, type `at risk`, press Enter — it jumps to the page. Then toggle dark mode once, back to light.

**Say:**

> "Keyboard-first navigation with a command palette, light and dark themes, role-specific accents, skeleton loaders, toasts, empty states, and focus rings. The 3D scenes are lazy-loaded, pause when off-screen, and fall back to CSS if WebGL is unavailable.
>
> To close: **three roles, one data model, a closed CQI loop, and a backend-ready service layer**. In FYP-2 we connect Spring Boot and FastAPI, harden auth, add tests, and deploy. Thank you — happy to go deeper into any layer."

**If the panel is silent, ask:** "Would you like me to start from the architecture, the OBE calculation, or the AI pipeline?"

---

## 5. The 4-minute emergency demo

If the panel is short on time or the projector fails, cut to this.

1. **Landing (20 s):** "OBE + NCEAC compliance, three roles, one failing CLO-3 at 64.2%."
2. **Instructor CLOs + Marks (60 s):** show CLO-3 at 64.2%, then the blueprint/marks traceability. "Marks only count if the question is mapped."
3. **AI Assistant (30 s):** click a chip, show citations. "RAG UI, mocked model, real contract."
4. **Admin at-risk + CQI (60 s):** two named high-risk students, suggested interventions, then the CQI modal. "Detection → prescription → tracked action."
5. **Student radar + study plan (45 s):** click PLO-4, then the study plan. "The student sees what to do next."
6. **Close (25 s):** "Backend-ready service layer; FYP-2 connects Spring Boot and FastAPI."

Total: **4:00**.

---

## 6. Architecture in 90 seconds

### The one diagram to draw on a whiteboard

```
main.jsx
  └─ <React.StrictMode>
       └─ App.jsx
            BrowserRouter
              ThemeProvider        (light/dark/system + FOUC-safe prepaint script)
                ToastProvider      (global feedback)
                  AuthProvider     (session, login, switchRole, a11y prefs)
                    NotificationProvider (role-filtered alerts)
                      ErrorBoundary
                        AppRoutes
                          ├─ PublicLayout   → /, /about, /features, ...
                          ├─ AuthLayout     → /auth/login, /auth/access-denied
                          ├─ ProtectedRoute(role) → DashboardLayout
                          │     ├─ Admin portal      /admin/*
                          │     ├─ Instructor portal /instructor/*
                          │     ├─ Student portal    /student/*
                          │     └─ Shared            /notifications, /profile, /settings, /help
                          └─ 403 / 404 fallbacks
```

### Six sentences that explain it

1. **Entry:** `main.jsx` mounts React in StrictMode and loads the single Tailwind CSS layer.
2. **Composition:** `App.jsx` nests providers in dependency order — router outermost, error boundary innermost so it can catch page failures.
3. **Routing:** `AppRoutes.jsx` is a declarative route map; each portal is a layout route with child pages.
4. **Authorization:** `ProtectedRoute` is a UX guard — unauthenticated users go to login, wrong-role users go to `/auth/access-denied`.
5. **Data:** pages call a **service module** (e.g. `adminService.getDashboardOverview()`), never Axios directly; the service chooses mock or live.
6. **Transport:** `httpClient.js` owns base URLs, timeouts, auth headers, error normalisation, and the 401 session-expired event.

### Why the provider order matters (an examiner favourite)

- `BrowserRouter` must be outermost because `AuthProvider` uses navigation? No — but pages below need routing context, and `ProtectedRoute` uses `useLocation`.
- `AuthProvider` sits above `NotificationProvider` because notifications are filtered by `user.role`.
- `ErrorBoundary` sits above `AppRoutes` but below the providers so a page crash does not destroy the theme/toast/auth state.

### Data flow of one page (use this to answer "how does it work?")

```
Page component
  → useEffect()
    → instructorService.getAnalytics(courseId)
      → USE_MOCK_DATA ? mockInstructorService.getAnalytics() : coreApiClient.get(...)
        → mock delay → data from obeData.js
  → setState(data)
    → StatCard / ChartCard / DataTable render
      → loading skeleton while pending, ErrorState on failure
```

**One line:** "Pages are dumb about transport; services are dumb about UI. That is the seam where the backend plugs in."

---

## 7. Code walkthrough: the 10 files to open if asked

Don't open all ten. Open the two or three relevant to the question. Each row gives the file, where to look, and the sentence to say.

| # | File | Point at | Say |
|---|---|---|---|
| 1 | `frontend/src/App.jsx` | The provider nesting | "Composition root: router, theme, toast, auth, notifications, error boundary, routes." |
| 2 | `frontend/src/routes/AppRoutes.jsx` | The three portal blocks | "Declarative route map: public, auth, three role portals, shared authenticated routes, 403/404." |
| 3 | `frontend/src/components/auth/ProtectedRoute.jsx` | Lines 10–23 | "Frontend guard for UX; real authorization is enforced by the backend. Comment says exactly that." |
| 4 | `frontend/src/services/api/httpClient.js` | `API_CONFIG` + interceptors | "One place for base URLs, timeouts, bearer token, error normalisation, 401 event. Mock/live is an env flag." |
| 5 | `frontend/src/services/admin/adminService.js` | A method that switches on mock | "Service modules are the anti-corruption layer: pages never know whether data is mock or live." |
| 6 | `frontend/src/mock/services/mockAdminService.js` | `getDashboardOverview()` | "Realistic seeded data with simulated latency, so loading states are exercised." |
| 7 | `frontend/src/pages/instructor/MarksAndGradebookPages.jsx` | Mark input + total + unsaved state | "Controlled inputs, max-mark validation, derived totals, explicit save state." |
| 8 | `frontend/src/components/visuals/LazyScene3D.jsx` | Feature detect + IntersectionObserver | "WebGL detection, dynamic import, pause off-screen, pause when tab hidden, low-quality mode, fallback." |
| 9 | `frontend/src/components/tables/DataTable.jsx` | Search/sort/pagination | "Reusable table: client-side filter, sort, pagination, empty state, accessible search label." |
| 10 | `frontend/src/styles/index.css` + `tailwind.config.js` | `saas-card`, focus rings, reduced motion | "Design tokens and component classes; dark mode is class-based; reduced-motion is honoured." |

### If they ask "show me something you're proud of"

Pick **one**:

- `LazyScene3D.jsx` — the engineering maturity story (lazy, paused, degraded, fallback).
- `MarksAndGradebookPages.jsx` — the domain-correctness story (question → CLO → attainment).
- `AppRoutes.jsx` — the information-architecture story (three portals, one guard).

Do not read code line by line. Highlight **one decision** per file.

---

## 8. Tech-stack defence

| Choice | Why it is the right call here | If they ask "why not X?" |
|---|---|---|
| **React 18** | Component model fits a dashboard-heavy, role-based product; huge ecosystem; team familiarity. | "Next.js would add SSR we do not need for an authenticated internal tool; it would also complicate the Spring Boot deployment split." |
| **Vite 6** | Instant HMR, native ESM, simple proxy/env handling, fast production build. | "CRA is deprecated; Webpack config would be overhead for a small team." |
| **Tailwind 3** | Design tokens + utility classes keep 40+ screens consistent; no CSS drift; dark mode trivial. | "CSS-in-JS would add runtime cost and a second styling model; plain CSS would drift across screens." |
| **React Router 6** | Nested layout routes map exactly to public/auth/portal/shared structure. | "A custom router would re-implement guards and nested layouts badly." |
| **Axios** | Interceptors for auth headers, error normalization, timeouts; two clients (core + AI). | "Fetch would need a wrapper to get the same interceptor behaviour." |
| **Recharts** | Declarative, responsive SVG charts; accessible text labels; theme-aware. | "D3 is lower-level; we would spend time rebuilding axes/tooltips instead of domain features." |
| **Three.js / R3F** | CLO/PLO graphs and competency constellations are genuinely 3D relationships; visual differentiation for FYP. | "It is lazy-loaded, paused off-screen, feature-detected, and has a fallback — it never blocks the app." |
| **Context API** | Global state is small: auth, theme, toasts, notifications. Server state lives in services. | "Redux would add boilerplate for four low-frequency stores; React Query is a candidate when the backend lands." |
| **Mock-first services** | UI and API can progress in parallel; every state (loading/error/empty) is exercised. | "We did not fake the UI; we built the contract first, then the mock behind it." |

### The chunk-size warning (prepare this answer)

> "Vite warns that the Three.js vendor chunk is ~825 kB. That is expected: Three.js is inherently large. We already split it into its own chunk and lazy-load it only when a 3D scene mounts, so it never blocks first paint. In FYP-2 we will add route-level lazy loading so the admin and student portals do not ship each other's code either."

---

## 9. The AI story: what is real, what is mocked

Be precise. Examiners reward calibration far more than hype.

| Capability | FYP-1 status | Live contract (FYP-2) |
|---|---|---|
| NLP syllabus parser | Full upload/parse UI + Bloom reference; extraction is mocked with realistic output | `POST /v1/nlp/parse-syllabus` (multipart PDF/DOCX) on FastAPI |
| AI question generator | Complete configuration UI; deterministic generated questions | `POST /v1/generate/questions` |
| AI rubric generator | UI + export-shaped data | `POST /v1/generate/rubric` |
| RAG copilot | Role-aware chat UI, course/CLO context, citations, starter prompts; deterministic mock | `POST /v1/rag/chat` with LangChain retrieval |
| Predictive risk | Full risk UI, confidence, contributing factors, intervention text; seeded predictions | Model service on FastAPI; features from attainment + assessment history |
| Attainment computation | Displayed from seeded data; blueprint/marks traceability is real UI logic | Spring Boot attainment engine over question-level marks |

### The trust-design story (say this unprompted — it earns marks)

> "We designed the AI layer to be auditable, not magical: every answer shows **citations**, the copilot is **role- and course-scoped**, and the interface labels simulated output as simulated. In an accreditation context, an ungrounded answer is worse than no answer."

### If they ask "how does the chatbot work under the hood?"

> "In mock mode it is a deterministic intent matcher: role plus keywords select a grounded response, so demos are reproducible. In live mode the same payload — message, role, context course — goes to the FastAPI RAG service, which retrieves course documents, reranks, and returns an answer with citation metadata. The frontend already renders that metadata."

---

## 10. Mock → live backend integration

This is the slide that proves FYP-2 is feasible.

### One switch

```env
# frontend/.env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_AI_API_BASE_URL=http://localhost:8000/api
VITE_USE_MOCK_DATA=false
```

### How the switch works

```js
// httpClient.js
USE_MOCK_DATA: import.meta.env.VITE_USE_MOCK_DATA !== 'false'
```

```js
// adminService.js (pattern used by every service)
getDashboardOverview() {
  return API_CONFIG.USE_MOCK_DATA
    ? mockAdminService.getDashboardOverview()
    : coreApiClient.get('/v1/admin/dashboard');
}
```

### What is already handled

- **Base URLs** for the Spring Boot core API (`:8080`) and FastAPI AI API (`:8000`).
- **Bearer token** attached from `sessionStorage` on every request.
- **Timeouts:** 15 s core, 30 s AI (long-running generation).
- **Response unwrapping:** interceptor returns `response.data` so pages get clean objects.
- **Error normalization:** every failure becomes `{ status, message, raw }`.
- **401 handling:** dispatches `obe:session-expired`; `AuthContext` clears the session.
- **UI states:** every data page has loading skeleton, error state with retry, and empty state.

### The sentence to say

> "The frontend is already shaped like the backend. Each page has a named service method, each method has a URL, and each URL has a mock. Connecting the backend is configuration plus contract verification — not a UI rewrite."

### Honest caveat

> "Two things still need real backend contracts: the attainment computation and the risk model. The frontend visualises them correctly today; the formulas and model live server-side in FYP-2."

---

## 11. Viva question bank

Answers are written to be spoken, not read. Learn the **bold** phrase in each.

### Product and domain

**1. What problem does this solve?**
> "Universities must run Outcome-Based Education and evidence it for NCEAC accreditation. Today that is spread across spreadsheets and paper. We unify the lifecycle — define outcomes, map assessments, capture marks, compute attainment, intervene, and compile SAR evidence — in one role-based platform."

**2. What is the difference between a CLO and a PLO?**
> "A **CLO** is a Course Learning Outcome — what a student can do at the end of one course. A **PLO** is a Programme Learning Outcome — the graduate-level competence. CLOs are mapped to PLOs with weights, so course evidence rolls up into programme attainment."

**3. What is the 65% threshold?**
> "It is the **KPI benchmark** for attainment. A CLO below 65% is flagged for CQI. Our golden-thread example is CLO-3 at 64.2% — just below the line, which is exactly the kind of near-miss a real department needs to catch."

**4. What is CQI?**
> "Continuous Quality Improvement: the closed loop of **Plan–Do–Check–Act**. We detect a weak outcome, assign an owner and action plan, track progress, and feed the evidence into the next SAR cycle."

**5. How does the system help with NCEAC?**
> "It maps outcomes to criteria, tracks evidence completeness per criterion, flags missing artefacts, and produces a SAR preview. Criterion 4 — CQI — is the clearest demonstration because it links a weak CLO to a tracked improvement action."

### Architecture

**6. Walk me through the frontend architecture.**
> "Single-page React app bootstrapped by Vite. `App.jsx` composes providers: Router, Theme, Toast, Auth, Notifications, ErrorBoundary. `AppRoutes` declares public, auth, and three role portals, each wrapped in a layout and a role guard. Pages call service modules; services switch between mock data and Axios clients. Styling is Tailwind with shared component classes."

**7. Why Context instead of Redux?**
> "Our global state is small and low-frequency: session, theme, toasts, notifications. Redux would add ceremony without solving a problem. Server state lives in the service layer, and when the backend lands we will evaluate React Query for caching and invalidation."

**8. How does role protection work?**
> "`ProtectedRoute` reads `user` and `isAuthenticated` from `AuthContext`. No session → redirect to login with the attempted path. Wrong role → `/auth/access-denied`. It is explicitly a UX guard; the backend enforces authorization on every endpoint."

**9. How would a new developer add a page?**
> "Create the page component, add a service method, register the route under the right layout in `AppRoutes.jsx`, add the sidebar entry in `Sidebar.jsx`, and reuse `PageHeader`, `StatCard`, `DataTable`, and the state components. No new plumbing."

**10. How do you handle loading, empty, and error states?**
> "Every data page follows the same pattern: local `loading`/`error`/`data` state, a shared `LoadingSkeleton`, `ErrorState` with retry, and `EmptyState` for zero records. Mock services add latency so the states are actually exercised in development."

**11. Why Vite?**
> "Fast native-ESM dev server, instant HMR, simple env handling, and a production build with manual chunking. It also pre-bundles the Three.js stack to avoid the 'outdated optimize dep' reload on first 3D visit."

### Data and backend

**12. Is this real university data?**
> "**No — it is realistic seeded demo data.** The workflows, calculations, and contracts are real; the records are representative. We label the product as demo mode and will not present seeded numbers as institutional truth."

**13. How would you connect the backend?**
> "Set `VITE_USE_MOCK_DATA=false`, point the two base URLs at Spring Boot and FastAPI, and verify each service contract. Auth returns a JWT; the interceptor attaches it; 401 clears the session. The UI does not change."

**14. Where does business logic live?**
> "Domain computation — attainment, risk scoring, SAR generation — belongs on the server. The frontend owns presentation, validation, traceability UX, and orchestration. We deliberately kept formulas out of components."

**15. How would this scale to 10,000 students?**
> "Paginate and filter server-side, move the heavy tables to virtualised lists, cache reference data, add route-level code splitting, and push attainment computation to scheduled backend jobs. The service layer already isolates those changes from the UI."

### AI

**16. Which AI features are actually implemented?**
> "The **interfaces and contracts** are implemented: parser UI, question/rubric studio, RAG copilot with citations, predictive risk views. The models are mocked for FYP-1. The FastAPI service and retrieval pipeline are FYP-2."

**17. How does the RAG copilot avoid hallucination?**
> "Retrieval is scoped to the selected course and CLO, answers must carry citations, and the UI distinguishes grounded context from general guidance. In production we will also show retrieval confidence and refuse when evidence is missing."

**18. How does the NLP parser classify Bloom levels?**
> "It extracts action verbs and maps them to the six Bloom tiers — for example 'design' to C6, 'analyse' to C4 — then asks the instructor to verify. The human-in-the-loop step is deliberate because syllabus language is ambiguous."

**19. Is the risk prediction a real model?**
> "Not yet. The UI shows the full decision surface — confidence, contributing factors, suggested intervention — but the scores are seeded. FYP-2 trains on historical attainment and assessment data and exposes the same contract."

### UI/UX and quality

**20. How did you keep 40+ screens consistent?**
> "A small design system: Tailwind tokens, `saas-card`, `saas-btn-primary/secondary`, `PageHeader`, `StatCard`, `DataTable`, `StatusBadge`, and shared state components. Role accents come from one `getRoleAccent` function, so colour is systematic, not ad hoc."

**21. Is it responsive?**
> "Yes: the sidebar becomes a drawer under `lg`, grids collapse from four to two to one column, tables scroll horizontally, and the topbar collapses search to an icon. We tested at mobile, tablet, and 1366×768 projector width."

**22. What about accessibility?**
> "Focus-visible rings, semantic landmarks and nav labels, ARIA labels on icon-only buttons and 3D scenes, table headers, reduced-motion support, a larger-text preference, and keyboard-first navigation. We do not claim WCAG certification — we claim deliberate coverage."

**23. Isn't Three.js overkill?**
> "For a plain dashboard, yes. Here the CLO/PLO matrix and competency constellation are genuinely relational data, and the 3D view makes gaps explorable. It is lazy-loaded, paused off-screen, quality-adapted to weak devices, and always degrades gracefully — a 2D view where it matters, a CSS fallback on the hero."

**24. What is your performance budget?**
> "Fast first paint on the marketing site; 3D never blocks it; route chunks are split; charts render after data; skeletons prevent layout shift. The remaining cost is the Three.js vendor chunk, which is isolated and lazy."

**25. What testing do you have?**
> "**No automated suite yet — that is a known gap.** We did systematic manual smoke testing across roles and states. FYP-2 adds Vitest + React Testing Library for components and Playwright for the three critical flows: login/role guard, marks entry, and CQI creation."

### Process and contribution

**26. What was the hardest part?**
> "Keeping the domain honest: mapping every question to a CLO and Bloom level, then making attainment traceable without putting formulas in the UI. The second hardest was the 3D layer — making it degrade gracefully instead of hurting the demo."

**27. What is left for FYP-2?**
> "Spring Boot APIs and PostgreSQL, FastAPI AI services, real attainment and risk computation, evidence upload and SAR export, automated tests, route-level splitting, and deployment."

**28. Why no TypeScript?**
> "Team velocity for FYP-1. The service contracts and data shapes are consistent, and we would migrate incrementally — starting with the service layer — rather than a risky big-bang rewrite."

**29. Did you use a template?**
> "No. The layout, design system, domain model, and interactions were built for this project. We used standard libraries — React, Tailwind, Recharts, Three.js — not a dashboard template."

**30. How do you know the frontend works if the backend is not connected?**
> "Because every screen is exercised against a mock that returns the same shapes and latency as the planned API, including error and empty paths. The backend switch is a flag, not a rewrite."

---

## 12. Traps, honesty formula, and what not to claim

### The honesty formula (memorise this shape)

> **"Right now X is mocked because Y. The contract is Z. In FYP-2 we will W."**

Examples:

- "Right now the risk scores are seeded because the model needs historical data. The contract is a FastAPI prediction endpoint. In FYP-2 we train and serve it."
- "Right now auth is a frontend mock because the Spring Boot service is not connected. The contract is a JWT login endpoint. In FYP-2 the backend enforces every role claim."
- "Right now SAR export is a preview because we need signed evidence storage. The contract is a report-generation job. In FYP-2 it produces PDF/DOCX."

This answer turns a weakness into evidence of planning.

### Do not claim

| Don't say | Say instead |
|---|---|
| "The AI does everything." | "AI-assisted, human-verified, with citations." |
| "This is real student data." | "Realistic seeded demo data; workflows are real." |
| "It is secure because routes are protected." | "The frontend guard is UX; the backend enforces authorization." |
| "Real-time analytics." | "Live-updating views over the current dataset; streaming is FYP-2." |
| "Production-ready." | "A frontend-complete vertical slice with a backend-ready contract." |
| "We built a machine-learning model." | "We built the full prediction UX; the model is FYP-2." |
| "We copied a template." | Never. It is also not true. |

### Demo don'ts

- Don't demo a page you have not clicked in the last 24 hours.
- Don't type long free-text prompts into the chatbot; use the starter chips.
- Don't open DevTools unless asked; if you do, keep it to the Console or Network tab for 10 seconds.
- Don't switch to dark mode on a washed-out projector. Flash it, then return to light.
- Don't read code line by line. Point at one decision.
- Don't blame teammates, the backend, or "the demo gods".
- Don't refresh unnecessarily — but if KPIs read **0**, refresh once (see troubleshooting).
- Don't end with "that's it". End with the roadmap sentence.

### If something breaks mid-demo

Use the **freeze-and-narrate** move:

> "The dev server just hiccupped — while it reloads, the important point is [architecture/domain point]. I also have a recording of this flow."

Then refresh once. If it fails again, switch to the recording and keep talking. Composure is marked.

---

## 13. FYP-2 roadmap

Say this in 30 seconds; it signals maturity and scope control.

1. **Backend core:** Spring Boot REST APIs, PostgreSQL schema, JWT auth, role enforcement, attainment engine.
2. **AI service:** FastAPI + LangChain RAG over course documents, Bloom classifier, question/rubric generation, risk model.
3. **Evidence and accreditation:** file storage, signed evidence artefacts, SAR PDF/DOCX generation, CQI history.
4. **Quality:** Vitest + React Testing Library, Playwright for three critical flows, CI on every push.
5. **Performance:** route-level lazy loading, server-side pagination, chart memoisation, bundle budget.
6. **Delivery:** Docker, Nginx, environment separation, seed/demo mode, basic observability.

> "FYP-1 proves the product and the contract. FYP-2 proves the system."

---

## 14. Troubleshooting table

| Symptom | Likely cause | Fix |
|---|---|---|
| Blank white page | Dev server not running / compile error | Check terminal; `npm run dev`; hard refresh `Ctrl+Shift+R` |
| `localhost:5173` refused | Server not started or port changed | Read terminal for the actual port (Vite falls back to 5174) |
| KPIs show **0** | Page mounted while the tab was hidden; count-up animation never ran | Refresh the page while it is visible |
| Charts empty but text present | Container had zero width while hidden | Resize the window or refresh |
| 3D scene missing | WebGL disabled, remote desktop, weak GPU | Use the **2D** toggle (Mapping, Competency Radar) — the data is identical |
| Fonts look different | No internet for Google Fonts | Accept system fallback or enable a mobile hotspot |
| Login rejected | Email format invalid or password < 4 chars | Use the demo accounts; any password ≥ 4 chars works in mock |
| Student page shows a different name | You changed the demo email but mock returns the seeded student | Use `22-arid-0412@student.uaar.edu.pk` or the workspace switcher |
| "Access Denied" | Correct behaviour: wrong role for that portal | Switch role or use the role's own URL |
| Notifications show 0 | Page captured before the 150 ms mock fetch | Wait a beat; they populate |
| Build warning about chunk size | Three.js/charts vendor chunks > 500 kB | Not an error; explain lazy loading (section 8) |

---

## 15. Final 24-hour plan

### Tonight (60–90 minutes)

- [ ] Run the production preview and do the full 8-minute script **twice**, out loud, with a timer.
- [ ] Mark the three moments you stumbled; rehearse only those.
- [ ] Read the 25 Q&A answers aloud once. You are training recall, not reading.
- [ ] Record the backup video.
- [ ] Write the three accounts and the golden-thread sentence on a card.

### Morning (20 minutes)

- [ ] `npm run preview` and open both tabs.
- [ ] Verify the golden thread numbers: **64.2 / 65 / 84 / 3.42 / 87%**.
- [ ] Verify the student at-risk names and CQI modal.
- [ ] Disable notifications, set 100% zoom, full screen.
- [ ] Breathe. You know this system better than anyone in the room.

### The first 10 seconds

Smile, open the landing page, and say:

> "Every university in Pakistan now has to prove Outcome-Based Education to NCEAC. Today that proof lives in spreadsheets. We built the system that closes the loop — and I'll follow one failing outcome through all three roles."

That sentence buys you the room.

---

## Appendix A — Route map

### Public
`/` · `/about` · `/features` · `/how-it-works` · `/contact` · `/faq` · `/privacy` · `/terms`

### Auth
`/auth/login` · `/auth/access-denied`

### Admin (`/admin`)
`dashboard` · `departments` · `programs` · `courses` · `semesters` · `clos` · `plos` · `mappings` · `users` · `at-risk-students` · `accreditation-reports`

### Instructor (`/instructor`)
`dashboard` · `courses` · `courses/:courseId` · `syllabus-parser` · `clos` · `blueprints` · `assessments` · `marks-entry` · `gradebook` · `analytics` · `ai-question-generator` · `assistant`

### Student (`/student`)
`dashboard` · `courses` · `attainment` · `competency-radar` · `assessments` · `predictions` · `study-plan` · `ai-tutor`

### Shared (any authenticated role)
`/notifications` · `/profile` · `/settings` · `/settings/appearance` · `/help` · `/403` · `/404`

Legacy paths redirect to canonical ones (e.g. `/admin/cqi` → `/admin/accreditation-reports`, `/student/grades` → `/student/assessments`).

---

## Appendix B — Commands and environment

```bash
cd frontend
npm ci
npm run dev                 # development, http://localhost:5173
npm run build               # production build
npm run preview -- --port 4173   # serve the production build (recommended for the demo)
```

### Environment (`frontend/.env`)

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_AI_API_BASE_URL=http://localhost:8000/api
VITE_USE_MOCK_DATA=true
VITE_APP_NAME=OBE Intelligence
```

`VITE_USE_MOCK_DATA` defaults to **true** unless explicitly set to `false`.

### Project shape

```
frontend/
  src/
    components/    ui, charts, tables, navigation, visuals, auth, common
    context/       Auth, Theme, Toast, Notification
    layouts/       Public, Auth, Dashboard
    pages/         public, auth, admin, instructor, student, shared
    routes/        AppRoutes.jsx
    services/      api client + domain services
    mock/          data + mock services
    styles/        index.css (design system)
    constants/     roles, routes, Bloom, thresholds
    hooks/         useCountUp, useRoleAccent
    utils/         helpers
```

---

## Appendix C — One-page cheat sheet

**Golden thread:** CS-601 CLO-3 = **64.2%** vs **65%** → CQI → student study plan → SAR evidence.

**Accounts**
- Instructor: `ayesha.siddiqa@uaar.edu.pk` / `Obe@2026`
- Admin: `hod.cs@uaar.edu.pk` / `Obe@2026`
- Student: `22-arid-0412@student.uaar.edu.pk` / `Obe@2026`

**Pitch:** "Three roles, one data model, closed CQI loop, backend-ready service layer."

**Architecture:** Router → Theme → Toast → Auth → Notifications → ErrorBoundary → Routes.

**Data seam:** page → service → mock or Axios (`VITE_USE_MOCK_DATA`).

**Honesty line:** "Right now X is mocked because Y. The contract is Z. In FYP-2 we will W."

**Close:** "FYP-1 proves the product and the contract. FYP-2 proves the system."

**If stuck:** refresh once, narrate the architecture, fall back to the recording.
