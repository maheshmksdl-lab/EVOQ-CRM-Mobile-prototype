# Components (as built in `prototype/src/components/ui.tsx` + `styles/app.css`)
Dimensions in dp (= CSS px). All colors reference tokens. Flutter mapping in `docs/FLUTTER_DESIGN_HANDOFF.md`.

| Component | Variants / states | Spec |
|---|---|---|
| **AppBar** | menu (root screens) · back (pushed) · actions | h 56, bg card, bottom border 1; title 18/700, optional 12px subtitle; icon buttons 44; bell with red count dot |
| **BottomNav** | 5 items; active/inactive; badge | h ≈ 64 + inset; icon 22 in 64×32 pill (active = brand-soft), label 11/600; badges on Leads (14) and Tasks (7) |
| **Drawer** | item default/active | w 84% (max 300), items h 48 r12, active = brand fill white text, count badge, footer Settings / profile card / sign out |
| **FAB** | extended | h 56, r18, brand fill, shadow; bottom 16, right 16 |
| **Button** | primary · outline · tonal · danger · ghost · sm · block · disabled | h 48 (sm 36), r12, 15/700; disabled 45% opacity |
| **Icon button** | default / pressed | 44×44 r12; pressed = brand-soft |
| **Card** | static · pressable · section card | r16, 1px border, pad 16; pressed = brand-soft |
| **Input** | default · focus · error · disabled · prefix (₹) · textarea | h 48 (area 96), r12, 1.5px border, focus border brand-500 + 3px 18% ring; label 13/500 above; helper/error 12 below; required asterisk red |
| **Select (dropdown)** | placeholder / value / error | looks like input + caret; opens bottom sheet list with check on selected |
| **DateField / DatePicker** | empty / set; calendar sheet | month nav, 7-col grid, 40dp day cells, Clear / Done |
| **Switch / Checkbox** | on / off | switch 46×28; checkbox 24 r7 |
| **SearchBar** | empty / typing (clear button) | h 44 r12 |
| **Chips** | selected / unselected; with count | h 34 r17, 13/600; horizontal scroll, no scrollbar |
| **Segmented** | 2 options | pad 4, items h 36 r9 |
| **Tabs** | 2 tabs | h 48, 3px brand underline |
| **Badge** | brand · success · warning · danger · info · neutral | h 22 r11, 12/600; used for lead status, deal stage, priority, rating, type |
| **Avatar** | sm 24 · md 40 · lg 64 | initials on deterministic colour |
| **Lead card** | – | avatar, name, company · source, status badge, rating badge, owner · date, call + email icon buttons (36) |
| **Deal card** | – | name, account · contact, amount, 7-segment stage path, stage badge, probability, close date, owner avatar |
| **Contact / Account / Task / Report cards** | task: tick circle, completed strike-through; report: pin toggle | as in `screens/*.tsx` |
| **Stage path** | done · current · future | 7 (deals) or 6 (leads) segments h 6 r3 |
| **KPI card** | 4 pastel pairs | r16, pad 14, icon, trend %, value 26/700, label, 76×28 sparkline |
| **Banner** | – | navy→blue gradient r20, 4 quick-stat tiles (2×2) |
| **Bar chart / H-bar** | – | revenue (6 bars) and deals-by-stage (6 rows) |
| **Timeline** | – | 2px rail, 12dp ring nodes |
| **Key-value grid** | empty value shows "—" | 2 columns, 12px key / 14px value |
| **Bottom sheet** | with footer actions | r24 top, grab handle, max 88% height, scrim 50% |
| **Dialog** | confirm / destructive | inset 24, r20, Cancel + action |
| **Action menu** | danger item | sheet of 52dp rows with icon |
| **Toast** | ok · error | bottom 92, r14, 2.6 s |
| **Empty state** | with CTA | 72 tile icon, title, body, button |
| **Skeleton** | list | shimmer cards |
| **Error state** | retry | red tile, "Try again" |
