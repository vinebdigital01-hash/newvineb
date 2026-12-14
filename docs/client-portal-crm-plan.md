# Vine B Digital: Client Portal + Admin CRM Implementation Plan (FINAL v1.1)

> Full agency operating system plan for vinebdigital.com. Scope: client portal, admin CRM,
> payments, email/WhatsApp/push automation, AI layer. Status: PLAN ONLY, implementation not
> started. No codebase changes made for this plan.

## 1. Context

The site today is a marketing site (Next.js 16.2, React 19, Tailwind v4, deployed on Vercel
from `origin/main`). What already exists:

- Leads flow into Firestore `leads` collection (`src/app/api/lead/route.ts`) with Turnstile
  verification, Telegram alert, and a branded Resend client auto-reply email.
- Daily GitHub Actions autopilot (`.github/workflows/seo-autopilot.yml`) with Resend status email.
- Cal.id booking webhook (`src/app/api/webhooks/cal/route.ts`).
- Analytics pipeline (`scripts/fetch-analytics.mjs`, GSC + GA4 CSVs) and Gemini API usage
  (`GEMINI_API_KEY` in workflow secrets).

What is missing: authentication, payments, WhatsApp API, client-facing status view, CRM,
invoicing, and automations. This plan adds all of it.

## 2. Confirmed decisions

| Decision | Choice |
| --- | --- |
| Backend | Firebase full stack: Auth (email+password + email link), Firestore, Storage, FCM push |
| Payments | Razorpay first (Orders + Subscriptions + UPI Autopay + UPI QR). Cashfree phase 2 behind same adapter |
| WhatsApp | Meta WhatsApp Cloud API direct (no aggregator, no monthly fee) |
| UI | Client portal: light SaaS theme. Admin CRM: dark brand theme (#06080F, #22D3EE) |
| Premium features | All 16 selected (see section 7) |

## 3. Target route structure

```
src/app/
  layout.tsx                 # minimal shell: fonts + globals only
  robots.ts / sitemap.ts     # + add '/portal/' to disallow list
  (marketing)/               # route group: ALL existing pages move here
    layout.tsx               # Header, Footer, BookingModalProvider, SmoothScroll,
                             # WhatsAppButton, ConsentBanner, MobileBottomNav,
                             # AnalyticsScripts, AgencyStructuredData
    page.tsx, our-services/, projects/, blog/, contact-us/, start/,
    locations/, tools/, case-studies/, about-us/, legal pages/
  portal/                    # CLIENT PORTAL (light theme)
    layout.tsx               # sidebar/topbar chrome + server-side session check
    login/page.tsx, dashboard/, services/, projects/, proposals/, tasks/,
    invoices/, documents/, meetings/, support/, vault/, reports/,
    notifications/, settings/
  admin/                     # ADMIN CRM (dark theme)
    layout.tsx
    login/page.tsx, dashboard/, leads/, clients/, clients/new/ (onboarding wizard),
    projects/, proposals/, invoices/, payments/, documents/, support/,
    meetings/, automations/, team/, insights/
  api/
    auth/{session,logout,invite-accept}/route.ts
    payments/razorpay/{order,verify}/route.ts
    webhooks/{razorpay,whatsapp,meta-leads,cal}/route.ts
    cron/run-automations/route.ts
    lead/route.ts            # existing, extended with CRM stage + drip enrollment
src/proxy.ts                 # session cookie guard for /portal/* and /admin/*
```

Note: Next.js 16 renamed middleware to proxy (`src/proxy.ts`, Node.js runtime by default, so
firebase-admin `verifySessionCookie` works inside it). Defense in depth: layouts and every API
route re-verify the session server-side; proxy is only the first gate.

## 4. UI/UX design system ($10k standard, zero generic-AI look)

### 4.1 Anti-generic principles (yeh rules har component pe lagu)

1. **Brand-first, template-nahi:** existing cyan/blue identity extend karna (#22D3EE, #2563EB,
   brand gradient 135deg #2563EB to #0891B2 jo site pe already hai). Koi template purple,
   koi default-Tailwind-blue, koi "AI slop" gradient banners nahi.
2. **Typography-led design:** Plus Jakarta Sans (display/headings) + Inter (body) +
   JetBrains Mono SIRF numbers, IDs, invoice numbers, timestamps ke liye with
   `tabular-nums` (numbers align honge, financial product feel aayega). Section labels
   uppercase 11px with 0.08em tracking.
3. **Border-first elevation (admin dark):** depth borders se (rgba white 8-12%), glow
   shadows sirf primary CTA pe. Portal light me soft shadows allowed.
4. **8pt spacing grid**, 4px micro-steps. Koi random margins nahi.
5. **Density with breathing room:** admin compact (40px table rows, 36px inputs), portal
   comfortable (44px touch targets, generous cards).
6. **Real data everywhere:** koi lorem ipsum nahi, koi fake numbers nahi (AGENTS.md rule 1).
   Empty states design kiye honge, placeholder nahi.
7. **No emoji as icons, no clipart, no glassmorphism overuse, no center-everything layout.**
   Icons: lucide-react only, consistent 1.5px stroke.
8. **Motion with purpose:** har animation ek information deta hai (arrival, state change,
   feedback). Decoration animation nahi hogi.
9. **Accessibility AA:** contrast, focus-visible ring har interactive element pe, aria labels,
   `prefers-reduced-motion` respected.

### 4.2 UI libraries to install (Phase 1 me, exact packages)

| Package | Purpose | Kyun generic-look se bachata hai |
| --- | --- | --- |
| `@radix-ui/react-dialog`, `dropdown-menu`, `popover`, `tooltip`, `tabs`, `switch`, `avatar`, `select`, `checkbox` | Headless accessible primitives | Behavior Radix deta hai, LOOK humara custom hota hai (shadcn default styling use nahi karenge) |
| `@tanstack/react-table` | Data grids: sorting, filtering, column pinning | Excel-grade tables, plain HTML table nahi |
| `@dnd-kit/core`, `@dnd-kit/sortable` | Kanban drag-drop | Smooth reorder + optimistic updates |
| `cmdk` | Command palette (Ctrl/Cmd+K) | $10k product signature: keyboard-first admin |
| `sonner` | Toasts | Polished feedback, browser alert nahi |
| `vaul` | Mobile bottom sheets | App-like portal on phone |
| `@number-flow/react` | Animated number counters | Stats card me numbers count-up hote hain |
| `react-hook-form` + `zod` (zod shared with API validation) | Forms with validation | No sloppy uncontrolled forms |
| `date-fns` | IST date formatting, relative times | "3 din baad due" type human dates |
| `@tiptap/react`, `@tiptap/starter-kit` | Rich text editor | Task comments + proposal section editor |

Already installed aur reuse honge: `framer-motion` (motion), `recharts` (charts),
`lucide-react` (icons), `clsx` + `tailwind-merge` (`cn()`).

### 4.3 Design tokens (globals.css `@theme` extension)

**Portal light tokens:** bg `#F8FAFC`, surface `#FFFFFF`, text `#0F172A`, muted `#64748B`,
border `#E2E8F0`, accent `#0891B2`, accent-2 `#2563EB`, success `#059669`, warning `#D97706`,
danger `#DC2626`, shadow `0 1px 2px rgba(2,6,23,0.05)` + `0 8px 24px rgba(2,6,23,0.06)`.

**Admin dark tokens:** bg `#06080F`, surface `#0B0F1A`, elevated `#0D111C`, text `#E2E8F0`,
muted `#64748B`, border `rgba(255,255,255,0.08)` (hover `0.12`), accent `#22D3EE`,
accent-2 `#2563EB`, gradient CTA `linear-gradient(135deg,#2563EB,#0891B2)`.

**Shared:** radius 8/12/16/24/pill; status colors: paid/paid-success `#059669`, pending/in-progress
`#D97706`, overdue/danger `#DC2626`, draft/inactive slate; focus ring `#22D3EE` 2px offset 2px.
Type scale: 12/13/14/16/20/24/30. Labels uppercase 11px tracking 0.08em. Mono tabular for
ALL numeric columns.

### 4.4 Primitive components (`src/components/ui/*`) — har ek ki spec

- **Button:** variants `primary` (gradient, white text, glow shadow on hover), `secondary`
  (border white/12 dark, slate border light), `ghost`, `danger` (red outline, red fill on
  hover), `icon` (square 36px). Sizes 32/36/44. Loading me spinner + text dim, double-click
  disable. Press scale 0.98.
- **Input/Textarea/Select:** top-label (11px uppercase muted), 1px border, focus pe accent
  border + subtle ring, error state red border + 12px error text below, helper text slot.
  Select me custom chevron, native dropdown.
- **FormField:** label + hint + error + required marker ka wrapper, react-hook-form integrated.
- **Card:** header (title + optional action)/body/footer pattern; interactive variant pe
  hover border-accent + translateY(-1px); flat variant for nested.
- **StatusPill:** dot + label (paid, pending, overdue, draft, in-progress, signed); har
  status ka fixed color token; sirf ye pill use honge status ke liye, inconsistent colors
  kabhi nahi.
- **Tabs:** admin me underline style (2px accent underline slide animation), portal me
  segmented control (pill container, active white bg).
- **DataTable (TanStack):** sticky header, sortable columns (chevron indicator), row hover,
  dense 40px rows, column filter chips, status filter multi-select, date-range filter,
  CSV export button, pagination footer (rows-per-page + page numbers), empty state with CTA,
  loading me skeleton rows. Numeric columns right-aligned mono tabular.
- **Modal (Radix Dialog):** backdrop `rgba(6,8,15,0.6)` + blur 4px, panel scale 0.96 to 1 +
  fade 200ms, focus trap, Esc close, header + body + footer (secondary left, primary right).
- **Drawer:** vaul bottom sheet mobile (drag handle, snap points), desktop me side sheet 480px
  detail panels ke liye (task detail, lead detail, invoice preview).
- **DropdownMenu/Tooltip/Popover:** Radix styled, 200ms fade+4px shift, tooltips 12px mono
  nahi, normal 12px.
- **Switch/Checkbox/Radio:** custom accent styling, 44px touch target wrapper.
- **Avatar:** image fallback initials (gradient bg from name hash), size 24/32/40, presence
  dot optional.
- **Skeleton:** shimmer animation, page-shaped variants (card skeleton, table skeleton,
  detail skeleton). Page-level spinners kabhi nahi.
- **Progress/Stepper:** thin 4px bar (accent fill); stepper numbered circles + connecting
  line (completed: filled + check, current: ring pulse, pending: muted).
- **Toast (sonner):** bottom-right desktop, top mobile; success/error/info variants with
  lucide icon; action button support; max 3 stacked.
- **EmptyState:** 40px lucide icon in tinted circle, 16px title, 13px muted description,
  primary CTA. Har page ka apna specific empty state (koi generic box nahi).
- **CommandPalette (cmdk, admin only):** Ctrl/Cmd+K, fuzzy search clients/invoices/projects/
  leads + quick actions ("New Invoice", "Add Client"); grouped results, keyboard nav, recent.
- **Breadcrumb + Pagination + ConfirmDialog (danger confirm me type-to-confirm for delete)
  + CopyButton (clipboard + check feedback).**

### 4.5 Portal components (`src/components/portal/*`)

- **PortalShell:** desktop topbar (logo left, nav center: Dashboard, Services, Projects,
  Invoices, More dropdown; right: notification bell with unread dot, avatar menu). Mobile:
  sticky bottom tab bar (5 items max + More sheet via vaul) + top bar me sirf logo + bell.
  Light theme, safe-area padding.
- **WelcomeHeader:** "Good morning, Sharma Clinic" + date (IST) + primary pending action ek
  line me.
- **PendingActionsStrip:** horizontal scroll chips (approve design, 2 invoices due, 1 ticket
  reply) with count badges; click pe relevant page.
- **KPI cards:** Services Active (count), Amount Due (INR mono), Documents (count), open me
  NumberFlow count-up.
- **ServiceCard:** service name + PUBLIC_SERVICES derived icon, status pill, value, renewal
  date, mini progress (project stage), chevron detail.
- **StatusTimeline (project stages):** horizontal desktop (5 stages: Discovery, Design,
  Development, Review, Live), vertical mobile; completed accent fill + check, current ring
  pulse, dates under each.
- **InvoiceRow/InvoiceDetail:** row (number mono, due date chip, amount right mono, status
  pill); detail (line items table, subtotal, GST breakdown, total block accent border,
  Pay Now CTA, payment history).
- **PayNowSheet (vaul):** tabs Razorpay Checkout / UPI QR; QR generate + download + amount
  display; Razorpay checkout opens inline modal; success pe confetti-free clean state change
  + toast + status pill flip.
- **DocumentViewer:** embedded PDF preview + download + "sent on" history list.
- **ProposalViewer + ESignBlock:** section-wise proposal with TOC; sign block me typed full
  name + consent checkbox + Sign button; signed state me green chip + timestamp + IP note.
- **TaskList/TaskDetailDrawer:** simple tasks for client (approval tasks, pending inputs);
  detail me description + attachment links + Approve/Request-change buttons.
- **TicketThread:** chat bubbles (client right accent, team left surface), role name +
  timestamp labels, attachment chips, composer (textarea + attach + send), status pill header.
- **ProofingCanvas:** image/screenshot preview, click-to-pin (numbered pins), pin click me
  popover comment thread, "Add comment" mode indicator, revision round badge.
- **MeetingCard/BookingSheet:** upcoming meeting + reschedule link; book sheet me Cal.id
  embed.
- **ReportViewer:** monthly report (GSC/GA4) metrics cards + traffic trend chart + top
  queries table, month switcher, PDF download.
- **NotificationCenter:** bell dropdown (recent 5) + full page (grouped Today/Earlier),
  unread dot, mark-all-read, per-type icons.
- **SettingsForm/NotificationPrefs/RefundRequestForm:** standard form patterns with
  save toast.

### 4.6 Admin components (`src/components/admin/*`)

- **AdminShell:** collapsible sidebar (72px collapsed, 240px expanded; sections: Overview,
  Sales, Delivery, Finance, Support, System) role-filtered per RBAC matrix; active item
  accent left-border + tinted bg; topbar: global search trigger (Ctrl+K), quick-add menu,
  notifications, profile. Dark theme.
- **StatCard:** uppercase label 11px, big number 24px mono NumberFlow count-up, delta chip
  (+12% green / -8% red), optional 7-day sparkline (recharts mini).
- **PipelineKanban (dnd-kit):** 6 stage columns (New, Contacted, Qualified, Proposal, Won,
  Lost), column header (name + count + value sum mono), lead cards drag with 200ms spring,
  optimistic reorder + API sync, drop-target highlight, WIP count.
- **LeadCard/LeadDetailDrawer:** card me name, company, budget band chip, source chip,
  service tag, days-in-stage; detail drawer me full info + phone/WhatsApp/email quick
  actions + activity timeline + Convert button (wizard pre-filled).
- **OnboardingWizard (4-step):** 1. Company & contact, 2. Services & fees (catalog picker
  with amounts + billing model + installments builder), 3. First invoice + portal invite
  review, 4. Confirm (summary card) -> fires onboarding sequence; stepper header, per-step
  validation, review me sab editable.
- **ClientTable (TanStack):** name+avatar, contact, services count, active projects, MRR,
  health score ring mini, last activity, row click detail.
- **ProjectBoard/TaskCard/TaskDetailDrawer:** project cards with stage + progress + team
  avatars; task board (Todo/In-progress/Review/Done columns, assignee avatar, due chip
  overdue red); detail drawer me description, Tiptap comments thread (team-only), attachments,
  time entries.
- **ProposalBuilder:** section list (reorder, add from template library), per-section rich
  editor (Tiptap), live preview toggle, pricing table block, Send sheet (client email
  confirm), status tracking chips (sent/viewed/signed) with timestamps.
- **InvoiceBuilder/InvoiceDetailPanel:** client picker, line items editor (add/remove/reorder,
  per-item amount mono), GST toggle + rate, notes, due date; detail panel me payments,
  timeline, resend invoice email button, record-offline-payment option (UPI/cash with note).
- **PaymentsTable/ExpenseForm:** payments (date, invoice mono, method chip, amount, provider
  badge), expenses (project picker, category, amount, receipt attach).
- **DocumentGenerator:** template select (onboarding letter, agreement, welcome kit) ->
  Tiptap edit with merge fields ({{client_name}} etc.) -> preview -> send (email + WhatsApp
  toggles) -> saved to documents + log.
- **SupportInbox/ReplyComposer:** ticket list (status + priority + AI triage tag), thread
  view like portal bubbles + internal notes (amber bg, team-only), composer with canned
  replies dropdown, status changer, assignee picker.
- **MeetingsTable:** upcoming/past tabs, Cal.id sync badge, notes quick-edit.
- **AutomationPanel:** automation rows (name, description, per-client toggle switches),
  sent log table (template, recipient, channel chip, status, time, Resend button), template
  preview viewer.
- **TeamManagement:** member table (role chip, assigned clients, last active), invite dialog
  (email + role), revoke with type-confirm.
- **InsightCharts (recharts custom):** MRR trend (area, gradient fill), Leads by source
  (bar), Conversion funnel (funnel-ish stacked), Revenue forecast (area with dashed future
  segment), Profit by client (horizontal bar). Custom tooltip (dark panel, mono values),
  minimal axis (muted 11px), brand colors only, real data labels.
- **HealthScoreRing:** SVG arc 0-100, color bands (green 70+, amber 40-69, red <40), score
  mono center, factors breakdown tooltip.
- **ActivityTimeline:** icon + actor + action + entity link + relative time (date-fns),
  grouped by day.
- **AIDraftEditor:** Gemini draft panel (generate -> editable Tiptap -> regenerate -> send),
  clear "AI draft, review before send" badge, never auto-send.

### 4.7 Motion spec (framer-motion)

- Durations: 120ms (micro: hovers, presses), 200ms (standard: modals, toasts, dropdowns),
  320ms (large: drawers, page transitions). Easing `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-quart).
- Springs: kanban drag (stiffness 400, damping 30).
- List entrances: stagger 40ms, fade + 8px rise. Page transitions: fade + 8px (no slide circus).
- `prefers-reduced-motion`: transforms off, opacity-only fallback.

### 4.8 UX patterns (consistent behavior rules)

- Skeletons page-shaped, spinners only inline actions. Optimistic updates on kanban + status
  changes with rollback on error.
- Keyboard-first admin: Ctrl/Cmd+K palette, Esc closes, Enter submits, arrow nav in lists.
- Mobile-first portal: bottom sheets for all detail views, sticky bottom action bar on
  invoice detail, 44px targets.
- Destructive actions: confirm dialog; deletes type-to-confirm. Money actions: double confirm.
- Forms: inline validation on blur, error summary top on submit fail, unsaved-changes guard
  on builder pages, draft autosave (localStorage) for proposal/invoice builders.
- Every list has: search + filters + export + empty state + pagination. Every detail has:
  breadcrumb/back + activity timeline.
- Copy tone: direct professional English, no exclamation marks, no em-dashes (repo rule),
  human dates ("due in 3 days"), INR formatting `₹1,23,456` (Indian grouping).

### 4.9 Where this lands in phases

Phase 1: tokens + primitives + shell skeletons (both themes). Phase 2: portal components.
Phase 3: admin components. Phase 4-8: finance/support/AI components follow their phases.
Design QA pass (spacing, contrast, states) in Phase 9.

## 5. Data model (Firestore)

Same Firebase project as the live site; new collections added alongside existing `leads`.
Rules are maintained in `firestore.rules` + `firestore.indexes.json` and pasted into the
Firebase console (no firebase.json in the repo today).

| Collection | Key fields |
| --- | --- |
| `users` | uid, name, email, phone, role (`owner`\|`sales`\|`developer`\|`manager`\|`client`), companyId, assignedCompanyIds (team ke liye: jin clients ko handle karte hain), notificationPrefs, fcmTokens[] |
| `companies` | name, contact person, phone, email, whatsapp, city, gstin, source (`online-lead`\|`offline`\|`walk-in`\|`referral`\|`call`), feePlan (advance %, installments, renewalDate), status, healthScore, notes |
| `services` | companyId, serviceRef (PUBLIC_SERVICES slug), billingModel, valueInr, startDate, renewalDate, status |
| `projects` | companyId, serviceRef, stage, timeline steps[], deliverables, approvals, teamIds |
| `tasks` | projectId, title, assigneeId, dueDate, status, comments[] |
| `proposals` | companyId, title, sections[], status (`draft`\|`sent`\|`viewed`\|`signed`\|`rejected`), signature {name, ip, signedAt} |
| `invoices` | companyId, projectId, number (FY-wise sequential), lineItems[], subtotal, gstRate, gstin, total, status (`draft`\|`sent`\|`viewed`\|`paid`\|`overdue`\|`cancelled`), dueDate, razorpayOrderId/SubscriptionId |
| `payments` | invoiceId, provider (`razorpay`\|`cashfree`), providerPaymentId, method, amount, paidAt |
| `expenses` | projectId, label, amountInr, date, category (profit margin input) |
| `documents` | companyId, type (`onboarding-letter`\|`agreement`\|`proposal`\|`report`\|`receipt`), title, storageUrl, sentAt |
| `credentials` | companyId, label, username, encryptedSecret (AES-256-GCM), accessLog[] |
| `change_requests` | companyId, projectId, description, quoteInr, status |
| `support_tickets` | companyId, subject, priority, category (AI triaged), status, assignedTo |
| `ticket_messages` | ticketId, authorRole, body, attachments (Storage URLs) |
| `meetings` | companyId, projectId, calIdEventId, scheduledAt, notes |
| `reports` | companyId, month, source (`gsc`\|`ga4`), metrics JSON, reportUrl |
| `notifications` | companyId, userId, title, body, read, channel, createdAt |
| `email_log` | template, recipient, companyId, status, resendMessageId, sentAt |
| `whatsapp_log` | template/direction, to, companyId, status, wamid, linkedTicketId, sentAt |
| `activities` | companyId, actorId, action, entity, meta (audit timeline) |
| `automations` | companyId, toggle map (drip, reminders, reports, whatsapp), updatedBy |
| `leads` | existing + `stage` (`new`\|`contacted`\|`qualified`\|`proposal`\|`won`\|`lost`), budgetBand, dripState, healthSignals |

Storage layout (Firebase Storage): `companies/{companyId}/uploads/` (client assets),
`companies/{companyId}/documents/` (letters, agreements, reports). Rules: only the owning
company's users + admin can read/write the company's prefix.

Backfill: existing `leads` docs get `stage: 'new'` default on first CRM read (one-time script
or lazy default), so current leads appear in the kanban immediately.

Auth model: custom claims (`role`, `companyId`) set via Admin SDK at invite time; invite link
possession doubles as email verification before the client sets a password; Firestore rules
scope every query by `companyId`.

### Team roles & permission matrix (agency side)

Admin panel ek flat login nahi hai; har team member ka apna role-based view hai. Sidebar,
pages, aur API routes sab role-check karte hain.

| Role | Kya dekh/sakta hai | Kya HIDDEN hai |
| --- | --- | --- |
| **Owner/Founder** (Neeraj) | Sab kuch: leads, clients, projects, invoices, payments, expenses, profit margins, automations, vault decrypt, team management, insights, settings | Kuch nahi |
| **Sales** | Leads pipeline, proposal builder + send, client list + contact info, meetings, follow-ups, apne clients ka invoice STATUS | Invoices ke amounts, payments, expenses, profit margins, credentials vault decrypt, automations config, team management |
| **Developer** | Assigned projects + task board, deliverables, visual proofing queue, apne projects ke tickets, project credentials (masked view) | Leads, sales pipeline, saare finances, doosre developers ke tasks (sirf apne assigned) |
| **Manager/Account lead** | Sab clients + projects overview, support inbox, meetings, approvals, documents send, team ke tasks monitor | Profit margins, expenses, credentials decrypt, automations config, team management |
| **Client** | Sirf apna portal (separate role, admin access kabhi nahi) | Admin panel poora |

Enforcement layers: (1) custom claim `role` har session me, (2) `requireRole([...])` helper
har admin page/layout/API route me, (3) sidebar nav role ke hisaab se filter hota hai,
(4) Firestore rules me sensitive collections (`invoices`, `payments`, `expenses`,
`credentials`) owner ke siwa deny by default. Vault decrypt sirf owner. Client portal me
client ko apna assigned account manager/developer ka naam dikhta hai, internal financials kabhi nahi.

## 6. Phases

### Phase 0: Route restructure + protection
1. Move all marketing pages into `src/app/(marketing)/` (git mv, mechanical), chrome moves to
   `(marketing)/layout.tsx`, root layout slims to fonts + globals.
2. `src/app/robots.ts`: add `'/portal/'` to `INTERNAL_DISALLOWED_PATHS` (line ~43; `/admin/`
   already there). Portal/admin layouts set `noIndex: true` metadata.
3. `src/proxy.ts`: guard `/portal/*` + `/admin/*` with Firebase session cookie; redirect to
   `/portal/login` or `/admin/login`; login/invite pages excluded via matcher.

### Phase 1: Auth + foundation
- `src/lib/firebase-admin.ts` (Admin SDK init), `src/lib/auth.ts` (session create/verify/destroy,
  `requirePortalSession()`, `requireAdminSession()`, `requireRole(['owner','sales'])`),
  `src/lib/crypto.ts` (AES-256-GCM vault), `src/lib/rate-limit.ts` (Upstash Redis based),
  `src/lib/validate.ts` (Zod schemas for every API route).
- Login pages (portal light, admin dark), invite-accept flow (admin invites client by email,
  client sets password via the invite link), Turnstile on login forms.
- **Firebase App Check** (reCAPTCHA v3) on Firestore/Storage/client API calls so scripted
  bots abuse nahi kar sakein.
- **2FA (TOTP) mandatory for owner**, optional for team (Firebase Auth second factor).
- `firestore.rules` + `firestore.indexes.json` (companyId-scoped, deny-by-default).
- Package installs: `firebase-admin`, `razorpay`, `zod`, `@upstash/ratelimit`, `@upstash/redis`,
  plus UI stack (section 4.2): Radix primitives, `@tanstack/react-table`, `@dnd-kit/*`, `cmdk`,
  `sonner`, `vaul`, `@number-flow/react`, `react-hook-form`, `date-fns`, `@tiptap/*`.
- FCM web push setup: `public/firebase-messaging-sw.js` service worker, token saved to user doc,
  portal asks notification permission right after first login.

### Phase 2: Client portal (light SaaS look)
White/#F8FAFC bg, white rounded-2xl cards, cyan/blue accents, Plus Jakarta Sans typography,
reuse `cn()` from `src/utils/cn.ts`. Pages per section 3. Mobile-first (clients mostly open on
phone). Pending-action strip on dashboard: approvals waiting, invoices due, tickets replied.
Client asset uploads go to Storage with progress + type/size validation. Portal footer links
the existing legal pages (privacy, terms, refund, delivery policy).

### Phase 3: Admin CRM (dark, data-dense)
Brand tokens from existing email template style in `src/app/api/lead/route.ts:175-192`
(#06080F bg, #0B0F1A cards, #22D3EE accents, border-white/12). Leads kanban with stage moves.
Task board, change-request inbox, support inbox. Sidebar aur pages role-aware hain (owner,
sales, developer, manager sabko alag menu, section 5 ki permission matrix ke hisaab se).
**Team management (owner only):** team members ko role ke saath invite karna, developers/sales
ko clients + projects assign karna, access instantly revoke karna (claims update), team ki
activity log dekhna.

**Client Onboarding Wizard (`/admin/clients/new`, core offline entry point):** admin manually
creates a client profile for anyone onboarded offline (walk-in, referral, phone call). Form
captures: company name, contact person, phone + WhatsApp number, email, city, GSTIN (optional),
services purchased (from PUBLIC_SERVICES catalog with amounts), billing model (one-time /
milestone / retainer), fee schedule (advance %, installments, renewal date), source label, and
notes. On save the system auto-seeds company + user + services + first project + invoice drafts
and fires the unified onboarding sequence (Phase 5). Won leads convert through the SAME wizard,
pre-filled from lead data, so online and offline clients get identical treatment.

### Phase 4: Payments + finance
- `src/lib/payments/types.ts` (adapter interface) + `razorpay.ts`.
- Routes: order create, checkout verify (HMAC), webhook (`payment.captured`, `invoice.paid`,
  `subscription.charged`, `subscription.halted`) with signature verification and replay-safe
  idempotency keys.
- One-time Orders + Retainer Subscriptions (UPI Autopay) + UPI QR per invoice (Razorpay
  QrCode API). Invoice: FY-wise numbering, GST fields (GSTIN reserved blank), branded
  print-optimized HTML (PDF via print CSS; pdf-lib upgrade later).
- Dunning: due-3 / due / +3 / +7 / +14 escalation per refund policy. Per-project expense
  entries for profit margin. Nightly revenue forecast (MRR + weighted pipeline, recharts area).

### Phase 5: Email + WhatsApp automation engine
- `src/lib/email/templates.ts`: branded templates matching existing dark style, no em-dashes.
  Catalog: portal invite, onboarding letter, welcome kit, proposal sent/signed, stage change,
  approval request, invoice sent, receipt, dunning, renewal T-7, report ready, ticket events,
  project completion + review request, lead drip (day 1 intro, day 3 case study, day 7 last call).
- **Unified onboarding sequence** (fires for offline-onboarded clients AND converted online
  leads, identical treatment): portal invite email -> client sets password -> onboarding letter
  (email + WhatsApp) -> fee schedule confirmation -> first invoice with Razorpay link + UPI QR
  -> document/asset checklist request. Every later reminder, report, and letter applies to them
  automatically because they are a normal `companies` record, not a special case.
- `src/lib/whatsapp.ts`: Meta Graph API template sends (utility templates: onboarding,
  invoice/reminder, status update, ticket update) + webhook verify/delivery logging.
  Inbound client WhatsApp messages are logged, matched to the company, and threaded into the
  admin support inbox (full 2-way chat UI is a later backlog item; v1 shows the thread and
  lets admin reply via approved templates or the normal WhatsApp app).
  Requires Meta Business verification + template approval; start with test number.
- Everything logged in `email_log` / `whatsapp_log`; admin resend buttons for every template
  (the "resend automated email" requirement); per-client automation toggles.
- Meta Lead Ads leadgen webhook + Google lead forms via scheduled Sheets/CSV fetch; phone
  normalized duplicate check; instant Telegram alert.

### Phase 6: Delivery experience
- Visual proofing: click-to-pin annotation on screenshots/previews, coordinates + comments
  stored, revision round counter, admin review queue.
- Credential vault: AES-256-GCM with `CREDENTIALS_MASTER_KEY`, admin-only decrypt, access log.
- Cal.id booking inside portal (extend existing `src/app/api/webhooks/cal/route.ts`), meetings
  auto-logged to project timeline.

### Phase 7: Scheduled automations
- Primary runner: GitHub Actions `.github/workflows/portal-automations.yml` (same pattern as
  existing autopilot) calling secured `/api/cron/run-automations` with `CRON_SECRET` header.
  `vercel.json` daily cron as backup (Hobby plan allows 1/day).
- Schedule in IST (Asia/Kolkata timezone per repo convention): reminder sweep daily 10:00 IST
  (04:30 UTC), forecast + health scores nightly 01:00 IST, AI owner digest Monday 09:30 IST,
  Telegram admin digest daily 20:00 IST.
- Jobs: payment reminder sweep, dunning escalation, renewal T-7, lead drip runner, Razorpay
  invoice re-sync, client health score (payment punctuality + response time + ticket mood +
  engagement, 0-100), forecast recompute, Google forms fetch, AI owner digest, Telegram digest.

### Phase 8: AI layer (Gemini, key already in workflow secrets)
- `src/lib/ai/gemini.ts`: proposal/onboarding letter/status update drafts (admin edits before
  send), AI ticket triage (urgent/billing/support + routing), weekly AI owner digest.
- Auto SEO/GA4 client reports: server-side GSC + GA4 API (service account) extending the
  `scripts/fetch-analytics.mjs` pattern, per-company property map, monthly branded report
  (clicks, impressions, top queries, traffic trend) delivered to portal + email/WhatsApp.

### Phase 9: Polish + seed + deploy
- `scripts/seed-portal.mjs`: demo company, project, invoice, proposal, ticket + one admin and
  one client test login for walkthrough.
- `.env.example` full update; secrets only in `.env.local` + Vercel env (never committed).
- Loading/empty states, framer-motion transitions, mobile pass, portal footer legal links.

## 7. Advanced security hardening (cross-cutting, anti-hacker)

Yeh section har phase pe lagu hota hai; goal hai ki koi loophole na bache: brute force,
injection, replay, IDOR, privilege escalation, XSS, CSRF, payment tampering, prompt injection,
supply chain. 

### 6.1 Identity & session security
- 2FA (TOTP) owner ke liye mandatory, team ke liye optional (Firebase Auth second factor).
- Session cookies: httpOnly + secure + sameSite=lax, 14-day TTL, har login pe rotation.
  Password change, role change, ya deactivation pe `revokeRefreshTokens` se instant logout
  sab devices se.
- Email enumeration protection: "user not found" vs "wrong password" ka same generic error.
- Login brute force: per-IP + per-email rate limit (Upstash Redis free tier), progressive
  delay, spike pe Telegram alert.

### 6.2 API hardening
- Zod strict validation HAR API route pe: unknown fields stripped, types enforced. Client
  data kabhi direct Firestore/API me flow nahi hogi bina validation ke.
- CSRF: same-origin check (Origin/Referer header) har mutating request pe + sameSite cookies.
- Rate limiting: public endpoints (lead, login) per-IP; portal/admin endpoints per-user
  (Upstash free tier).
- Errors: structured error codes only; stack traces ya internal messages client ko leak nahi.
- Webhooks (Razorpay, WhatsApp, Meta, Cal.id): HMAC signature verification
  (`X-Razorpay-Signature`, `X-Hub-Signature-256`), timestamp tolerance, replay protection
  (event id idempotency key ke saath store, duplicate silently drop).

### 6.3 Firestore/Storage rules (deny-by-default)
- Client SDK sirf apne company scope read kar sakta hai; sensitive collections (`invoices`,
  `payments`, `expenses`, `credentials`, `users`, `automations`, `email_log`, `whatsapp_log`)
  ka client write kabhi allowed nahi, sirf Admin SDK server routes.
- Rules me field-level validation (type, enum, required fields) taaki malformed docs na banein.
- `activities` audit log immutable: rules update/delete deny.
- Storage: file type whitelist (pdf, jpg, png, webp, docx, xlsx), 10MB cap per file,
  enforced content-type, short-TTL signed download URLs.
- Rules emulator test suite pehle deploy, baad me CI me.

### 6.4 Payments anti-fraud
- Amount KABHI client se nahi aata: Razorpay order ka amount server-side invoice doc se
  compute hota hai; client amount bheje ya badle toh reject.
- Checkout + webhook dono jagah signature verify; payment capture idempotent; duplicate
  webhook safe.
- Card data hum store nahi karte (PCI-DSS Razorpay pe rehta hai), sirf provider IDs.

### 6.5 Transport & headers
- Strict CSP (nonce-based) portal/admin pages ke liye + COOP/CORP headers; existing HSTS,
  nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy already `next.config.ts` me
  hain (unclear claim nahi, verified lines 23-58).
- Vercel Deployment Protection ON: preview URLs password-protected (portal previews public
  nahi honge).
- Proxy guard + server-side session re-verify dono (defense in depth, pehle se plan me).

### 6.6 Vault & crypto
- AES-256-GCM, master key sirf env me; decrypt endpoint owner-only + rate-limited + audited,
  aur HAR decrypt pe Telegram alert owner ko.
- Default display masked; key rotation procedure doc me likha hoga.

### 6.7 Audit, monitoring & anomaly alerts
- `activities` audit log har sensitive action pe (login, role change, invoice edit, vault
  access, automation toggle) with actor + IP + timestamp.
- Telegram alerts (existing bot pattern) on: failed-login spike, vault decrypt, role/claim
  change, webhook signature failure, payment amount mismatch, rules violation attempt spike.
- Firebase budget/usage alerts on; Firestore PITR (point-in-time recovery, 7-day) enable;
  weekly scheduled export to Storage bucket.

### 6.8 Supply chain, data compliance & AI safety
- `npm audit` CI me + Dependabot alerts; lockfile committed; secrets kabhi code me nahi
  (AGENTS.md rule 9).
- DPDP compliance: portal settings me client data export + delete request flow (existing
  privacy policy se aligned), email/whatsapp log retention 12 months.
- AI safety: client-submitted text Gemini ko sirf data ki tarah jaata hai, instruction ki
  tarah kabhi nahi (prompt injection guard, AGENTS.md rule 8); AI output sanitize hota hai
  (raw HTML render nahi); PII minimum necessary hi jaata hai.

## 8. Environment variables to add

```
FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY, FIREBASE_PROJECT_ID (exists)
RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET
WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_VERIFY_TOKEN
CRON_SECRET, CREDENTIALS_MASTER_KEY
NEXT_PUBLIC_FIREBASE_VAPID_KEY (FCM push)
UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN (rate limiting)
NEXT_PUBLIC_RECAPTCHA_SITE_KEY (App Check)
GEMINI_API_KEY (already used in workflows, add to Vercel env)
GOOGLE_SEARCH_CONSOLE_SERVICE_ACCOUNT (JSON, for client SEO reports)
RESEND_* (exists), TURNSTILE_SECRET_KEY (exists)
```

## 9. Premium feature matrix (all 17 selected)

| Area | Feature | Phase |
| --- | --- | --- |
| Sales | Proposal builder + e-sign approval | 3 |
| Sales | Lead nurture drip (day 1/3/7) | 5+7 |
| Sales | Meta/Google lead forms webhook ingestion | 5 |
| Sales | Client health score | 7 |
| Sales | Offline client onboarding wizard + unified onboarding sequence | 3+5 |
| Delivery | Task manager + comments | 3 |
| Delivery | Visual proofing (annotation) | 6 |
| Delivery | Encrypted credential vault | 6 |
| Delivery | Cal.id booking inside portal | 6 |
| Finance | GST invoice PDF + profit tracking | 4 |
| Finance | Late-fee dunning + UPI QR | 4 |
| Finance | Revenue forecasting | 4+7 |
| Finance | Change request to quote flow | 3+4 |
| AI/Reports | Auto SEO/GA4 client reports | 8 |
| AI/Reports | Gemini-drafted letters/proposals | 8 |
| AI/Reports | AI ticket triage | 8 |
| AI/Reports | Weekly AI owner digest | 7+8 |

## 10. Original requirements coverage check

| Aapki requirement | Kahan cover hai |
| --- | --- |
| Client dekhe kis service me kya chal raha hai, pending kya hai | Portal dashboard + services + projects (Phase 2) |
| Onboarding letter + saare letters/documents portal me | Documents generator + viewer (Phase 2+5) |
| All type of email automation | Template catalog + triggers (Phase 5) |
| Resend automated emails (admin) | email_log + resend buttons + toggles (Phase 5) |
| Automated payment reminders | Dunning sequence (Phase 4) + cron sweep (Phase 7) |
| WhatsApp (emails + WhatsApp dono) | Meta Cloud API sends + inbound threading (Phase 5) |
| Push notifications | FCM web push (Phase 1) + event triggers (Phase 7) |
| Razorpay + Cashfree | Razorpay Phase 4, Cashfree same adapter later (Phase 4 note) |
| CRM (leads, pipeline, clients) | Admin CRM kanban + wizard (Phase 3) |
| Case handling (support) | Tickets + threaded inbox + AI triage (Phase 3+8) |
| Insights (client + admin) | Admin insights dashboards (Phase 3) + client reports (Phase 8) |
| Offline onboarded clients ka full profile + sab automation | Onboarding wizard + unified sequence (Phase 3+5) |
| Admin team ke alag roles (owner, developers, sales, team) ka access | RBAC permission matrix (section 5) + team management (Phase 3) |
| Advanced security (hacker/cracker proofing, no loopholes) | Security hardening section 7 + har phase me enforcement |
| Advanced UI/UX, $10k look, no generic-AI design | Design system section 4 (tokens, primitives, domain components, motion, UX patterns) |
| Alag UI dono ke liye, $10k level | Light portal + dark CRM themes (Phase 2+3) |

## 11. Ship order and verification

Ship incrementally: Phase 0-1 (auth + restructure) -> 2-3 (portal + CRM core) -> 4 (payments)
-> 5 (email/WhatsApp) -> 6 (proofing/vault/meetings) -> 7 (cron) -> 8 (AI + reports) -> 9
(polish). After each phase: `npx tsc --noEmit`, `npm run lint`, manual smoke, Vercel preview
verify, then merge.

Verification checklist:
1. Marketing regression: `/`, `/our-services`, `/blog`, `/start`, `/sitemap.xml`, `/feed.xml` all 200.
2. Auth: seed admin + demo client; login/logout; proxy redirects; cross-company access blocked.
3. Offline onboarding E2E: admin creates a walk-in client via wizard -> invite + onboarding
   letter + invoice arrive (email + WhatsApp test) -> client logs in, sees everything.
4. Online E2E: proposal signed -> Razorpay test payment flips invoice to paid -> receipt email
   + WhatsApp + push fire -> logs written.
5. Cron dry-run via `/api/cron/run-automations` with secret; only eligible targets get reminders.
6. Vault decrypt fails for non-admin, access logged.
7. RBAC: sales login pe invoice amounts/expenses hidden, developer ko sirf assigned projects
   dikhte hain, manager ko margins hidden, owner ko sab kuch dikhta hai.
8. `robots.txt` disallows `/portal/`; noindex on portal/admin.
9. Security tests: tampered webhook signature rejected; client-modified payment amount
   rejected; rules emulator tests pass (cross-company + sensitive-collection writes denied);
   rate limit triggers on repeated failed logins; App Check blocks un-attested client calls;
   CSP headers present on portal/admin; vault decrypt se owner ko Telegram alert aata hai.
10. Live payments/WhatsApp enabled only after production keys; test/sandbox first.

## 12. Cost profile

Firebase Spark free tier + Vercel Hobby + Resend free tier + GitHub Actions: near-zero fixed
cost. Honest limits to watch: Resend free tier is ~100 emails/day, 3000/month, so once client
volume grows, Resend paid tier (~$20/mo) becomes the first paid upgrade. Variable costs:
Razorpay transaction fees, WhatsApp per-message (Meta rate card, verify before go-live),
optional Gemini usage. Cashfree added phase 2 on the same adapter.

## 13. Open questions (decide before Phase 4)

1. WhatsApp 2-way chat UI inside portal: v1 me admin support inbox thread hai (sends via
   templates + logs), full chat inbox baad ka backlog. Theek hai?
2. Client SEO reports ke liye GSC/GA4 service account access kab dena hai (Phase 8 se pehle
   hi chahiye hoga, property-wise access client ke GSC me add karna padega).
3. GSTIN: abhi blank reserved; agar GST registration ho jaaye to invoice format update ek
   config change hai.
