# Design QA report
Date 2026-12-17; Figma QA added and extended 2026-12-18. Scope: the React design prototype. Browser: the Claude desktop app's built-in browser (Chromium). **No real iOS/Android device or other browser was used.**

## Verified (evidence in this session)
| Check | Result |
|---|---|
| `npm run build` (`tsc --noEmit` + `vite build`) | Pass (twice, last after final CSS/UI fix) |
| Original CRM untouched | Pass – no file in `Evoq-crm-v1` modified today; its only pending change (`.gitignore`) is dated 2026-12-11 (pre-existing) |
| Horizontal overflow sweep: all 47 route screens at 360, 375 and 430 px wide (chip rows and bars excluded by design) | 0 issues |
| Scripted workflow: Leads search ("sara"), status chip, Filter sheet → Apply | Pass |
| Scripted workflow: Lead detail → Convert → validation errors → date picker → Convert → success → new Deal in Deals → Deal detail → Advance stage (toast + stage change) | Pass |
| Scripted workflow: Tasks → New task → validation → fill + date picker → create (list 8→9) → tick to complete (toast) | Pass |
| Drawer opens; Contacts via drawer; contact detail; New contact validation | Pass |
| Reports via drawer → report view; Customer Comms via drawer; Settings → Themes → "Fresh Mint" sets `--brand` | Pass |
| Dark mode switch applies `data-mode=dark` | Pass (visual spot-check on Leads list only) |
| Visual review of screenshots: Dashboard, Lead detail, Deal detail, Deals list, Leads (dark), Login | Reviewed; two layout bugs found and fixed (squashed banner/cards from flex shrink; `.empty` class collision stretching key-value rows) |

## Fixed during QA
1. Dashboard banner collapsed → `.scroll > * { flex-shrink: 0 }`.
2. Detail key-value rows stretched → class `.v.empty` clashed with empty-state class; renamed to `.v.none`.

## Not verified / not done
- Every sheet, dialog and action menu was exercised **functionally** (several), but not all were visually inspected at every device size.
- Dark mode not reviewed screen by screen; contrast not measured in dark.
- Keyboard focus order, screen-reader output, dynamic type, reduced motion: not tested.
- Small-height viewports (667 px) checked only for horizontal overflow, not for vertical crowding.
- iOS Safari / Android Chrome behaviour, the CSS `zoom` used by the workspace device frame (unsupported on older Firefox): not tested.
- Landscape and tablet: not designed.
- "Prototype-completed" ≠ "QA-approved": see tracker in IMPLEMENTATION_REPORT.

## Open issues
| ID | Severity | Issue |
|---|---|---|
| O-1 | Resolved (2026-12-18) with limits | Figma file now exists: https://www.figma.com/design/rwVcnsnsNSV5cq9Rf0xOU7/ – see Figma QA. Remaining: 3-page plan limit, one mode per collection, 4 dark sample screens, flows tested only to the depth listed in the Present-mode log |
| O-2 | Low | JS bundle 5.3 MB (Phosphor namespace import used for dynamic icon names); fine for a design prototype, fix before sharing publicly |
| O-3 | Medium | Validation rules on Deal/Contact/Task forms are mobile proposals; web marks no required fields there |
| O-4 | Medium | Lead "Board" is status chips, not true Kanban columns; no drag between stages (stage changes via buttons/pickers) |
| O-5 | Medium | Dark mode only spot-checked |
| O-6 | Medium | Filter builder, column chooser, report sort, 4 themes + custom theme, several optional fields not reproduced (see traceability "Partial") |
| O-7 | Medium | 8 Settings sub-screens are "managed on web" placeholders because they were audited shallowly |
| O-8 | Low | Notification content, Splash, bottom nav, FAB are mobile additions without web equivalents |
| O-9 | Low | Call / Email / Export / Attach actions only show toasts |
| O-10 | Low | Dashboard charts have no tooltips/interaction |

## Figma QA (2026-12-18, live file, Scripter audit + Present mode)
| Check | Result |
|---|---|
| Pages | 3 (plan cap); 1 Foundations & Components · 2 Screens · 3 States, Dark & Handoff |
| Inventory coverage | 47/47 route screens, 22/22 overlays, 3/3 states; all route screens 393×852 |
| Editability | 4,114 nodes on page 2: 1,176 instances, 1,291 text, 416 vector, **0 image fills, 0 detached instances** |
| Components | 35 sets, 164 variants, 67 icons; duplicates removed during QA |
| Tokens | 80 variables (Colors 47, Spacing 11, Radius 5, Sizes 17); 12 text + 3 effect styles; 2,565 variable-bound fills |
| Prototype | 296 linked nodes, 9 flows, 0 dangling; 1 frame without inbound link (LD-05) |
| Present mode | Flows list, splash timer, login→dashboard, drawer, leads→detail, tab swap, back, action sheet, delete dialog, cancel: pass |
| Layout | 9 texts beyond frame width, all in scrolling chip rows (by design); dashboard tile wrap fixed |
| Not covered | See "Not tested" below |

### Present-mode test log (real Figma prototype, 2026-12-18)
Method: Figma Present mode in Chrome, one click per step, ≥3 s wait between taps. "Pass" = the expected screen/overlay appeared.
| Flow | Steps actually tested | Result |
|---|---|---|
| Authentication | Splash auto-advances to Login (1.8 s); Forgot password → back; Create account → back; Sign in → Dashboard | Pass |
| Dashboard | Banner + 2×2 stat tiles render in Present mode; bell → Notifications → back; search → Search results → back; bottom nav Leads/Deals/Tasks/More(drawer)/Home | Pass |
| Leads | Drawer → Leads; card → detail; Timeline tab swap; back; ⋮ → action sheet → Delete → dialog → Cancel/close (earlier run) | Pass |
| Deals | Flow start → Deals list; card → Deal detail; back; "New deal" → form (validation state shown, footer button pinned); Create deal → Deal detail | Pass |
| Contacts | List; card → Contact detail; back; "New contact" form with pinned footer | Pass |
| Accounts | List; card → Account detail; back | Pass |
| Tasks | List; card → Task detail; back; "New task" form; Due date field → date-picker bottom sheet; scrim tap closes it; bottom-nav back to Dashboard | Pass |
| Reports | List; report → report view; back; "New report" form | Pass |
| Settings | List; Personal settings, Users, Organization, Roles, Permissions, Email channel each opened and back works | Pass |
**Failed / defects found in testing**
1. Bottom-nav taps made within ~1 s of a screen change were ignored (Smart-animate/MOVE transition still running). With ≥3 s between taps every tab worked; an audit of all root screens confirmed every nav item has a link except the 4 intentional self-links (Home on DB-01, Leads on LD-01, Deals on DL-01, Tasks on TK-01). Not a broken connection.
2. Device-size clones (360 and 430 wide): StatusBar/AppBar/BottomNav were fixed at 393 px, so at 360 the icons were clipped and at 430 the bars left a gap. **Fixed** (set to fill width); re-audit: 0 overflow except the horizontally scrolling chip row (by design).
3. Dashboard 2×2 tiles: verified correct in Present mode after the tile-width fix (design view also checked earlier).
**Visual checks done:** dark samples (Login, Leads, Lead detail, New lead) inspected — contrast and layout fine; device-size sheet (360/393/430) inspected after fix; form footers pinned in New deal/contact/task/report; chip rows scroll horizontally by design.
**Not tested (do not treat as passed):** Settings items other than the six above (Modules & fields, Dashboard customization, Themes, Home page, Import/Export/Backup, etc.); contact/account/deal ⋮ action menus and edit forms; Lead edit/convert and filter/sort sheets in Present mode; Reports edit and pin; the Customer Comms screen; scrolling inside long forms in Present mode; dark samples in Present mode; real devices. The sample login screen shows an error state ("Invalid email or password") by design of AU-02; it is not a broken state.
