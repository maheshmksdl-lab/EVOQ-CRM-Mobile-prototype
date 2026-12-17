# EVOQ CRM – Flutter design handoff
Design specification only. **No Flutter/Dart code exists or is included.** Reference behaviour: the React prototype (`prototype/`, `npm run dev`, workspace at `http://localhost:5373`). Tokens: `design-system/design-tokens.json`.

## 1. Global conventions
- **Theme:** `ThemeData` light + dark from tokens; `ColorScheme.primary = #1D4ED8`; `useMaterial3: true`; Inter asset font; card `shape` r16 with 1dp outline; `FilledButton` min height 48, r12.
- **Navigation:** go_router-style stack. Root shell = `Scaffold` + `NavigationBar` (Home, Leads, Deals, Tasks, More). "More" opens a `Drawer`-style modal (modules, Settings, profile, sign out). Detail/forms are pushed routes without the bottom bar. Bell → Notifications. Route IDs = screen IDs in the inventory.
- **Safe areas:** `SafeArea` top for app bar, bottom inset added to `NavigationBar` and to sticky form footers (24dp bottom padding in design).
- **Lists:** `ListView.separated` (gap 12) in a `CustomScrollView`; pull-to-refresh recommended (not designed). Chip rows: horizontal `ListView`.
- **Forms:** `Form` + `TextFormField`; Selects open `showModalBottomSheet`; dates use `showDatePicker` styled to tokens (prototype shows a custom calendar sheet); sticky footer Cancel (outlined) / Save (filled); AppBar "Save" duplicates footer action.
- **Overlays:** `showModalBottomSheet` (r24, max 88%), `showDialog` for confirmations (destructive = error-coloured `FilledButton`), `SnackBar` (floating) for toasts.
- **States per list screen:** default, loading (skeleton shimmer), error (retry), empty (CTA), no-results (clear filters).

## 2. Component → Flutter mapping
| Design component | Flutter |
|---|---|
| Screen | `Scaffold` |
| AppBar | `AppBar` (h 56, title 18/700, `actions`) |
| Bottom nav | `NavigationBar` + `NavigationDestination`, `Badge` |
| Drawer | `Drawer` (width 84%/300) or modal side sheet |
| FAB | `FloatingActionButton.extended` |
| Buttons | `FilledButton`, `FilledButton.tonal`, `OutlinedButton`, `TextButton` |
| Icon button | `IconButton` (44) |
| Card | `Card` / `InkWell` + `Container` |
| Input | `TextFormField` + `InputDecoration` (filled, r12) |
| Dropdown | `InkWell` field → `showModalBottomSheet` list (or `DropdownMenu` on large) |
| Search | `SearchBar` / `TextField` |
| Chips | `ChoiceChip` in a horizontal `ListView` |
| Segmented | `SegmentedButton` |
| Tabs | `TabBar` + `TabBarView` |
| Badge | small `Container` r11 / `Chip` |
| Switch / Checkbox | `Switch` / `Checkbox` |
| Timeline | `ListView` + custom painter rail |
| Stage path | `Row` of `Expanded` rounded `Container`s |
| Charts | `fl_chart` or `CustomPainter` (bars, hbars, sparkline) |
| Key-value grid | `Wrap` / 2-col `GridView` (shrinkWrap) |
| Dialog | `AlertDialog` |
| Toast | `SnackBar` |
| Skeleton | shimmer `Container`s |
| Empty/error | centered `Column` |
| Avatar | `CircleAvatar` |

## 3. Screen specifications
Common: `Scaffold`; scroll body padding 16; section gap 12; card padding 16; typography per `typography.md`; light/dark colours per tokens; portrait only; widths 360–430dp fluid, no horizontal scroll except chip rows.

| ID | Scaffold config | Body | Interactions / notes |
|---|---|---|---|
| AU-01 | no app bar; gradient `Container` navy→blue | centered white logo tile 48dp high + tagline | auto-advance 1.8 s, tap to skip |
| AU-02 | no app bar | form column padded 24; logo 40dp | show/hide password; link to AU-03/AU-04; submit shows 0.9 s progress label then root → DB-01 |
| AU-03/04 | AppBar back | form | inline validation; AU-04 swaps to success state |
| DB-01 | AppBar(menu, bell, search) + NavigationBar(Home) | scroll: dashboard chip, banner (2×2 stats), KPI 2×2 grid, revenue bars, stage hbars, 4 recent-deal cards, activity timeline | chip → switcher sheet; stats/KPIs navigate; deal card → DL-02 |
| GL-02 | AppBar back | search field autofocus; grouped results | multi-word AND match |
| GL-03 | AppBar back + "Mark all read" | notification cards with unread dot | tap → module |
| GL-04 | AppBar menu | avatar card, menu list, dark-mode switch, sign out | – |
| LD-01 | AppBar(menu, ⋮, bell) + NavigationBar(Leads) + FAB "New lead" | search, [List/Board segmented + Filter + Sort], status chips with counts, lead cards | ⋮ → action sheet (Fields shown, Export, Import); filters/sort sheets |
| LD-06 | AppBar(back, edit, ⋮) + `TabBar` | Overview: profile card with Call/Email; status card (✓/✗, 6-segment path, status picker); **Convert** button; Personal / Contact / Lead sections; Notes (add inline); Tasks, Calls, Emails, Attachments. Timeline tab | status changes immediate with SnackBar; Lost needs dialog; Delete needs dialog |
| LD-08/09 | AppBar(back, Save) + sticky footer | sections Lead information, Contact details, Lead details; 4 required fields | validation on submit; success → replace route with LD-06 |
| LD-10 | AppBar(back) + sticky footer | info card, "Create deal" switch card with 4 fields, owner card | on success show LD-11 inside same route |
| DL-01 | AppBar(menu) + NavigationBar(Deals) + FAB | search, [Owner, Sort] buttons, stage chips with counts, deal cards | – |
| DL-02 | AppBar(back, edit, ⋮) | amount card, stage card (✓/✗, 7-segment path, Move stage, Advance), info, description, notes, attachments | Move stage sheet lists stages with probability |
| DL-03/04 | as LD-08 | 13 fields; probability + expected revenue read-only | – |
| CT-01 | AppBar(menu, sort) + FAB | search + contact cards | – |
| CT-02 | AppBar(back, edit, ⋮) | profile card, info, address, tasks, deals, notes, attachments | – |
| CT-03/04 | as LD-08 | Contact information + Address sections | – |
| AC-01 | AppBar(menu) + FAB | search, type chips, cards | – |
| AC-02 | AppBar(back, edit, ⋮) | profile, info, address, description, deals, contacts, tasks, notes, member accounts, attachments | – |
| AC-03/04 | as LD-08 | Account, Address, Description | – |
| TK-01 | AppBar(menu, sort) + NavigationBar(Tasks) + FAB | search, status chips, task rows (tick, subject, type·due·related, badges) | tick toggles Completed |
| TK-06 | AppBar(back, edit, ⋮) | status card + Change status, info, description | – |
| TK-07/08 | as LD-08 | 10 fields; prefilled contact / related-to from launching record | – |
| RP-01 | AppBar(menu) + FAB | search, report cards with pin | – |
| RP-02 | AppBar(back, refresh, ⋮) | summary card, row cards (key-value) | refresh shows skeleton 0.9 s |
| RP-03/04 | as LD-08 | name, module, field checklist | – |
| CM-01 | AppBar(menu) | empty state "coming soon" | – |
| ST-01 | AppBar(menu) | search, 5 grouped lists | – |
| ST-personal / themes / homepage / users | AppBar(back) | forms / theme cards / switch / list | theme swaps `primary` only |
| ST-organization … ST-backup | AppBar(back) | empty state "managed on web" | placeholders |

## 4. Responsive behaviour
Compact (360): chips scroll; banner stats wrap 2×2 (already); KPI grid stays 2-up. Large (430): same layout, wider cards. No tablet/landscape design — **open item** (see QA).

## 5. Data formatting
INR Indian grouping; dates `dd MMM yyyy`; phone shown as stored; probability integer %.

## 6. Not specified / needs product input
Offline behaviour, push notification triggers, pull-to-refresh, real call/email intents, file/image attachment picker UX, destructive undo, permission-based hiding of actions.
