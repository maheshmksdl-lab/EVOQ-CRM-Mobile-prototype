# Colors
Source: `Evoq-crm-v1/app/globals.css`, `lib/themes.ts`, `lib/ui.ts`. Machine-readable: `design-tokens.json`.

| Role | Light | Dark |
|---|---|---|
| Primary (buttons, active nav) | `#1D4ED8` | `#1D4ED8` (web uses `#27272A` fill in graphite/dark buttons; mobile keeps brand blue for contrast) |
| Primary hover/pressed | `#2563EB` / `#0C2472` | – |
| Accent | `#3B82F6` | `#60A5FA` |
| Secondary tint | `#DBEAFE` | `#1A2540` |
| Background | `#EFF6FF` | `#000000` |
| Surface | `#F9FBFF` | `#0F0F0F` |
| Card | `#FFFFFF` | `#1C1C1E` |
| Border | `#E3ECFC` | `#27272A` |
| Text primary / heading | `#0F172A` / `#0C2472` | `#FAFAFA` / `#F4F4F5` |
| Text secondary / tertiary | `#475569` / `#64748B` | `#D4D4D8` / `#A1A1AA` |
| Success / Warning / Error / Info | `#238264` / `#B45309` / `#DC2626` / `#2563EB` | `#34D399` / `#FBBF24` / `#F87171` / `#60A5FA` |

Lead status → badge: New=info, Contacted=brand, Qualified=success, In Progress=warning, Lost=error, Unqualified=neutral. Deal stage: Qualification=neutral, Negotiation/Review=warning, Closed Won=success, others brand. Priority: High=error, Medium=warning, Low=neutral. Module accents and KPI pastel pairs are in the tokens file. Themes: 8 of the web's 12 swap `primary/accent/secondary` only.

Contrast: white on `#1D4ED8` ≈ 6.7:1; `#64748B` on white ≈ 4.8:1 (AA for text ≥ 14px). Dark-mode contrast was inspected visually only (see QA O-5).
