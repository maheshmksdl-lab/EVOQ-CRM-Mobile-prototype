# Design QA report
Date 2026-12-17. Scope: the React design prototype. Browser: the Claude desktop app's built-in browser (Chromium). **No real iOS/Android device or other browser was used.**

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
| O-1 | **Blocker for acceptance #8, #9, #11** | No Figma file exists (see IMPLEMENTATION_REPORT) |
| O-2 | Low | JS bundle 5.3 MB (Phosphor namespace import used for dynamic icon names); fine for a design prototype, fix before sharing publicly |
| O-3 | Medium | Validation rules on Deal/Contact/Task forms are mobile proposals; web marks no required fields there |
| O-4 | Medium | Lead "Board" is status chips, not true Kanban columns; no drag between stages (stage changes via buttons/pickers) |
| O-5 | Medium | Dark mode only spot-checked |
| O-6 | Medium | Filter builder, column chooser, report sort, 4 themes + custom theme, several optional fields not reproduced (see traceability "Partial") |
| O-7 | Medium | 8 Settings sub-screens are "managed on web" placeholders because they were audited shallowly |
| O-8 | Low | Notification content, Splash, bottom nav, FAB are mobile additions without web equivalents |
| O-9 | Low | Call / Email / Export / Attach actions only show toasts |
| O-10 | Low | Dashboard charts have no tooltips/interaction |
