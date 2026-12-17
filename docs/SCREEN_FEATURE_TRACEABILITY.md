# Screen ↔ feature traceability

Legend – **Full**: present in prototype as in web. **Adapted**: same function, mobile pattern. **Partial**: reduced. **Excluded**: reason given. "Web source" = file in `Evoq-crm-v1`.

| # | Confirmed web feature | Web source | Mobile screen(s) | Prototype interaction | Status |
|---|---|---|---|---|---|
| 1 | Login / Register / Forgot password + success | `app/login`, `register`, `forgot-password` | AU-02, AU-03, AU-04, AU-05 | validation, show/hide password, send link | Full |
| 2 | Sidebar nav (8 modules, badges 14/7, Settings, profile, sign out) | `components/layout/Sidebar.tsx` | Bottom nav + GL-01 drawer | all items navigate; badges shown | Adapted |
| 3 | Header search (leads + deals) | `AppHeader`, `lib/crmSearch.ts` | GL-02 | live multi-word search → detail | Full |
| 4 | Notification bell (3 unread) | `AppHeader` | GL-03 | mark all read, tap-through | Adapted (list content is a mobile expansion) |
| 5 | Theme light/dark toggle, profile menu, sign out | `AppHeader` | GL-04, ST-personal | dark mode switch, sign out | Full |
| 6 | Dashboard banner + 4 quick stats | `app/page.tsx` | DB-01 | stats navigate to modules | Full |
| 7 | 4 KPI cards with trend + sparkline | `KPICard` | DB-01 | tap → module (web: source report link) | Adapted |
| 8 | Revenue chart, Deals-by-stage chart | `RevenueChart`, `DealStageChart` | DB-01 | static bars (no tooltips) | Adapted |
| 9 | Recent deals, Activity feed | `RecentDeals`, `ActivityFeed` | DB-01 | deal card → DL-02 | Full |
| 10 | Dashboard switcher / Manage Dashboards | `app/page.tsx` | DB-02, ST-homepage | pick, activate | Partial (no create/share/filters/lock wizard) |
| 11 | Leads list: List + Kanban | `app/leads`, `LeadKanbanView` | LD-01 (List / Board) | segmented switch, status chips | Adapted (board = status chips, not columns) |
| 12 | Leads search | `app/leads` | LD-02 | live | Full |
| 13 | Leads filter builder (column/operator/value) | `FiltersDrawer` | LD-03 | Source/Rating/Owner chips | **Partial** – operator builder not reproduced |
| 14 | Leads sort (11 columns) | `SortPopover` | LD-04 | 9 keys, toggle direction | Partial (Industry/Annual revenue sort omitted from the sheet; keys not in card data) |
| 15 | Leads column chooser | `ColumnsDrawer` | LD-05 | toggles listed (card fields) | Adapted (state kept, card fields fixed) |
| 16 | Lead create / edit (all fields) | `NewLeadDrawer` | LD-08, LD-09 | validation of First, Last, Company, Email | Partial (Fax, Skype, Secondary Email, Twitter omitted) |
| 17 | Lead detail Overview/Timeline | `LeadDetail` | LD-06, LD-07 | tabs | Full |
| 18 | Status path + Qualified/Lost | `LeadDetail` | LD-06, LD-14 | thumbs up/down, status picker, lost confirm | Full |
| 19 | Convert to deal (account, contact, deal, owner, success) | `ConvertToDealDrawer` | LD-10, LD-11 | creates records locally; appears in lists | Full (separate "contact name" field & notify-owner checkbox omitted) |
| 20 | Lead more menu (Send Email, Assign, Duplicate, Export PDF, Delete) | `LeadDetail` | LD-12 | assign changes owner; duplicate; delete confirm | Full (email/PDF are toasts) |
| 21 | Lead notes, tasks, calls, emails, attachments, stage history | `LeadDetail` | LD-06 sections | add note works; others display | Partial (attach is a toast; no call-log form) |
| 22 | Deals stage tabs, owner/sort, grid + Kanban | `app/deals`, `DealKanbanView` | DL-01 | stage chips with counts | Adapted |
| 23 | Deal create / edit (13 fields, auto probability) | `NewDealDrawer` | DL-03, DL-04 | probability + expected revenue auto | Full |
| 24 | Deal detail: stage path, Won/Lost, info, notes, attachments | `DealDetail` | DL-02, DL-05, DL-06 | move/advance stage, won, lost, clone, delete | Full |
| 25 | Contacts list, column chooser, sort | `app/contacts` | CT-01 | search, sort | Partial (column chooser n/a on cards) |
| 26 | Contact create/edit | `NewContactDrawer` | CT-03, CT-04 | form | Partial (Other/Home phone, Fax, Assistant, DOB, Skype, Twitter, street/zip/lat-long omitted) |
| 27 | Contact detail + related | `ContactDetail` | CT-02, CT-05 | call/email, tasks, deals, notes | Full |
| 28 | Accounts list, create/edit, detail + related | `app/accounts`, `AccountDetail` | AC-01…AC-05 | type chips, forms, related lists | Partial (Fax, street/zip/lat-long omitted) |
| 29 | Tasks list/grid, filter, sort, columns | `app/tasks` | TK-01 | status chips, sort, tick to complete | Partial (column filter builder omitted) |
| 30 | Task create/edit/detail | `NewTaskDrawer`, `TaskDetail` | TK-06…TK-10 | prefill from record, date picker | Full |
| 31 | Calls/Meetings/Quotes/Emails | Task `type` | TK-08 type picker | – | Full (as task types only — no separate module exists) |
| 32 | Reports list, search, sort, pin | `app/reports` | RP-01 | pin toggles | Partial (sort not exposed) |
| 33 | Report view / preview | `reports/[id]`, `ReportPreviewModal` | RP-02 | refresh, rows as cards | Adapted |
| 34 | Report builder (ReactFlow graph) | `ModuleGraphBuilder` | RP-03, RP-04 | name, module, fields | **Partial** – graph/relationships/filters are web-only |
| 35 | Customer Comms | `app/comms` | CM-01 | – | Full ("coming soon" in web too) |
| 36 | Settings: Personal, Users | `app/settings` | ST-personal, ST-users | save toast | Partial |
| 37 | Settings: Themes (12 + custom) | `ThemesPanel` | ST-themes | 8 themes applied live | Partial (4 themes + custom builder omitted) |
| 38 | Settings: Organization, Roles, Permissions, Email, Modules and Fields, Import, Export, Backup | `app/settings` | 8 placeholder screens | "Open on web" | **Excluded from mobile UI** – not audited in depth; drag-and-drop/admin heavy; revisit with product owner |
| 39 | Related-record navigation (Account ↔ Contacts ↔ Deals ↔ Tasks) | `lib/moduleRelationships.ts` | detail screens | taps navigate across | Full |
| 40 | Global tablet/mobile overlay drawer | `Sidebar.tsx` | GL-01 | open/close/scrim | Full |

## Mobile additions (not in web — flagged, not business logic)
Splash (AU-01), bottom navigation, FAB, notification list content, call/email quick actions that only toast, device/state preview controls (workspace chrome, not part of the app).
