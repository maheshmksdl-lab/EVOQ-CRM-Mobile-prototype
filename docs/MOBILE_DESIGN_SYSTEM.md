# EVOQ CRM – Mobile design system

Principles: keep the EVOQ CRM identity (Inter, brand blue `#1D4ED8`, navy headings, pale-blue surfaces, 16px card radius, Phosphor duotone-style icons); mobile-first single column; 48dp targets; bottom sheets instead of side drawers/popovers; cards instead of tables; one primary action per screen; light and dark.

Details live in `design-system/`: [colors](../design-system/colors.md) · [typography](../design-system/typography.md) · [spacing](../design-system/spacing.md) · [components](../design-system/components.md) · [design-tokens.json](../design-system/design-tokens.json).

## Web → mobile adaptations
| Web pattern | Mobile pattern |
|---|---|
| Sidebar 260px | Bottom nav (4 + More) + drawer |
| DataGrid | Cards with badges |
| Right-hand create/edit drawer | Full-screen form with sticky Cancel / Save |
| MUI Select | Bottom-sheet picker |
| MUI popover menus | Action sheet |
| Kanban columns | Stage chips with counts (Deals), status chips (Leads) |
| Filter-builder rows | Chip-based filter sheet (Partial, see traceability #13) |
| Tooltips | Visible labels / aria-labels |
| Header search ⌘K | Search icon → full screen |

## Accessibility
Icon-only buttons carry `aria-label`; active chips use `aria-selected`; switches use `role=switch`; dialogs `role=alertdialog`; 48dp targets; status never colour-only (text badge). Not verified: screen-reader traversal on devices, dynamic type up to 200% (see QA).

## Known deviations from web tokens
Buttons 15/700 on 48dp (web 14/500, 9px radius → 12px); KPI value 26 (web 32); inputs 12px radius (web 10px). Reasons: touch ergonomics and 2-up KPI grid.
