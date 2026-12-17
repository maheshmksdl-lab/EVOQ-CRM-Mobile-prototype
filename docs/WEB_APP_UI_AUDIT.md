# EVOQ CRM – Web application UI audit

**Source (read-only):** `D:\sdl\Evoq\evoq-apps\Evoq-crm-v1` (package name `social-dna-labs-crm`). Nothing in it was modified.
**Method:** read source for routes, layout/sidebar, dashboard, each module page, drawers, detail components, `lib/*`, `globals.css`. Audit date 2026-12-17.

## 1. Stack
Next.js 16 (App Router) · React 19 · Tailwind 4 (`@theme` tokens in `app/globals.css`) · MUI 6 + MUI X DataGrid · Phosphor icons (duotone) · Recharts · ReactFlow (report builder) · TanStack Query · Inter font. All data is client-side sample data (`lib/crmData.ts`, per-page arrays, `localStorage`); no backend calls were found.

## 2. Routes and pages (confirmed)
| Route | Purpose | Notes |
|---|---|---|
| `/login`, `/register`, `/forgot-password` | Auth | Forgot has a "Check your email" success state |
| `/` | Dashboard | Dashboard switcher (`Dashboard V1`, "Manage Dashboards" → `/settings?tab=homepage`) |
| `/leads`, `/leads/[id]` | Leads | List + Kanban views; drawers: New/Edit, Filters, Sort, Columns, Convert-to-Deal |
| `/deals`, `/deals/[id]` | Deals | Stage tabs, Grid + Kanban, New/Edit drawer |
| `/contacts`, `/contacts/[id]` | Contacts | DataGrid, column chooser, New/Edit drawer |
| `/accounts`, `/accounts/[id]` | Accounts | DataGrid, column chooser, New/Edit drawer |
| `/tasks`, `/tasks/[id]` | Tasks | List + Grid views, filter, sort, columns, New/Edit drawer |
| `/comms` | Customer Comms | **"This section is coming soon."** – a placeholder only |
| `/reports`, `/reports/[id]`, `/reports/[id]/edit`, `/reports/create` | Reports | List/grid, pin, sort, ReactFlow module-graph builder, preview |
| `/settings` | Settings | 5 groups, 12 sections (below) |
| `/home/[id]/edit` | Dashboard editor | Route exists; reached from Settings ▸ Dashboard Customization |

## 3. Navigation
Desktop: collapsible left sidebar (260px / 68px) + top header (logo, search, bell "3 unread notifications", theme toggle, profile menu with sign-out). Sidebar items (`components/layout/Sidebar.tsx`): Dashboard, Leads (badge 14), Deals, Contacts, Accounts, Tasks (badge 7), Customer Comms, Reports; Settings + profile card (PM SDL · Admin) at the bottom. Below 1024px the sidebar becomes an overlay drawer (280px). Global header search covers **Leads and Deals only** (`lib/crmSearch.ts`).

## 4. Business modules (confirmed): Leads, Deals, Contacts, Accounts, Tasks, Reports, Customer Comms (stub), Settings, Dashboard.
There is **no** separate Pipeline module (the pipeline is the Deals Kanban/stage tabs), **no** Calls/Meetings module (Calls/Meetings/Quotes/Emails are *Task types*), **no** Campaigns, Products or Quotes module. "Notes", "Attachments", "Emails", "Calls" exist only as related lists inside detail pages.

## 5. Per-module field and behaviour inventory
**Leads** – fields: Salutation, First/Last Name, Company, Title, Email, Phone, Mobile, Fax, Website, Skype ID, Secondary Email, Twitter, Lead Source, Lead Status, Industry, No. of Employees, Annual Revenue, Rating, Email Opt out, Lead Owner, Created, Modified. Required (drawer `Req`): First Name, Last Name, Company, Email. Statuses: New, Contacted, Qualified, In Progress, Lost, Unqualified. Ratings: Hot/Warm/Cold. Sources: Web, Referral, Cold Call, Advertisement, Trade Show, Word of Mouth, Partner, Other. Filter builder: column + operator (contains, doesn't contain, equals, doesn't equal, starts/ends with, is empty, is not empty) + value, over 12 columns. Sort: 11 columns. Detail: Overview/Timeline tabs, status progress bar with Qualified/Lost buttons, "Convert" button, More menu (Send Email, Assign to Team, Duplicate, Export as PDF, Delete), sections Personal Information / Contact Details / Lead Details, related Notes, Tasks, Calls, Emails, Attachments, Stage History. Convert drawer: creates Account + Contact (+ optional Deal: name, amount, closing date, stage), shows record owner, "Notify record owner", success state "Lead Converted!".
**Deals** – Name, Amount, Owner, Closing Date, Account, Stage, Type (Existing/New Business), Next Step, Probability (auto from stage), Lead Source, Expected Revenue, Contact, Description. Stages/probability: Qualification 10, Needs Analysis 20, Value Proposition 40, Identify Decision Makers 60, Proposal/Price Quote 75, Negotiation/Review 90 (drawer; Closed Won 100). Detail: stage path with Won/Lost buttons, Deal Information, Description, Notes, Attachments.
**Contacts** – Salutation, First/Last, Owner, Lead Source, Account, Email, Title, Phone, Department, Other/Home Phone, Mobile, Fax, Assistant, DOB, Asst Phone, Skype, Secondary Email, Twitter, Reporting To, address block (country, building, street, city, state, zip, lat/long). Detail: Contact Information, Address, Tasks, Notes, Attachments, Deals.
**Accounts** – Owner, Name, Phone, Fax, Website, Type (14 values), Industry, Rating, Annual Revenue, Employees, Description, address block. Detail: Account/Address/Description, Tasks, Notes, Attachments, Deals, Contacts, Member Accounts.
**Tasks** – Type (Task/Call/Email/Quote/Meeting), Subject, Due Date, Status (Todo/In Progress/Backlog/Completed), Priority (High/Medium/Low), Contact (Contact or Lead), Related to (Account/Deal/Contact/Lead), Reminder, Owner, Description, created/modified.
**Reports** – list with name, description, tags, last accessed, created by, pin/unpin; sample reports r1–r5; graph builder (modules Accounts/Contacts/Deals/Leads/Tasks with relationships) + preview modal.
**Dashboard** – banner with 4 quick stats (tasks due today, deals to follow up, meetings today, new leads this week), 4 KPI cards (Total Contacts, Active Leads, Open Deals, Booked Revenue) with sparkline and trend, Revenue trend (6 months), Deals by stage chart, Recent deals, Activity feed. KPI cards link to source reports.
**Settings** – General (Personal Settings, Users, Organization), Security Control (Roles, Permissions), Channels (Email), Customization (Modules and Fields, Dashboard Customization, Themes), Data Administration (Import, Export, Data Backup).
**Roles** – only "Admin" (PM SDL) is visibly identifiable; owners "PM SDL", "SE User 1", "Admin". Role/permission matrices live in Settings (not audited in depth).

**Required-field findings:** the web drawers mark required fields only for Leads (First Name, Last Name, Company, Email) and Accounts (Account Name). The Convert-to-Deal drawer stars Deal Name, Amount, Closing Date, Stage. New Deal / Contact / Task drawers mark none. The prototype's validation on Deal (name, amount, closing date, account), Contact (last name) and Task (subject, due date) is therefore a **mobile design proposal** to demonstrate error states, not a confirmed CRM rule — see QA report, open issue O-3.

## 6. Visual identity
Logo: `public/logo.png` (blue people mark + "CRM"), `logo-dark.png` (white wordmark). Font **Inter**. Primary `#1D4ED8` (brand-700); brand-50 `#EFF6FF`, 100 `#DBEAFE`, 500 `#3B82F6`, 600 `#2563EB`, 900 `#1E3A5F`; deep navy headings/sidebar `#0C2472`; border `#E3ECFC`; surface `#F9FBFF`; page `#EFF6FF`. Text: `#0F172A`/`#475569`/`#64748B`. Dark mode: bg `#000`, cards `#1C1C1E`/`#18181B`, border `#27272A`, text `#FAFAFA`/`#D4D4D8`/`#A1A1AA`. Module colours: Accounts `#14B8A6`, Contacts `#3B82F6`, Deals `#8B5CF6`, Leads `#F59E0B`, Tasks `#EC4899`. KPI pastel pairs: `#D6E4F9/#2F6FED`, `#D0E5E0/#238264`, `#FAE3D0/#B45F1B`, `#F5D9E1/#C74C78`. 12 selectable themes (EVOQ Classic default … Graphite) + custom brand theme. Type scale (`@theme`): display 28/36, h1 20/28, h2 16/24, body/label 14/20, caption 12/16, KPI 32/36 bold, field label 13/18, button 14/20, nav item 16/22. Radii: cards `rounded-2xl` (16), buttons 9px, inputs 10px. Focus ring 2px `#3B82F6`. Icons Phosphor duotone (20px nav). Keyframes: fade-in, slide-up.

## 7. Audit limitations (honest)
- Settings sub-panels (Roles, Permissions, Email, Modules and Fields internals, Import/Export/Backup, Dashboard editor steps) were read at title/structure level; their detailed fields were not catalogued. Mobile treatment of those is therefore limited (see traceability).
- Report-builder graph internals (edges, validators) were skimmed, not fully traced.
- Sample data in the web app contains placeholder junk values (e.g. `Leo $#$#$#`); the prototype uses cleaned names.
- No user-role–based UI differences were found beyond the Admin label.
