# Typography
Font **Inter** (variable, bundled locally in the prototype). Flutter: add Inter as an asset font.

| Style | Size/Line | Weight | Use |
|---|---|---|---|
| display | 28/36 | 600 | Auth heading (24 used on login) |
| appBarTitle | 18/24 | 700 | App bar |
| h1 | 20/28 | 600 | Banner heading |
| h2 | 16/24 | 600 | Section titles |
| title | 15/20 | 600 | Card titles, names |
| body | 14/20 | 400 | Body text, values |
| label | 14/20 | 500 | Menu items |
| fieldLabel | 13/18 | 500 | Form labels |
| button | 15/20 | 700 | Buttons (web is 14/500; raised for touch) |
| caption | 12/16 | 400 | Meta, helper, error |
| sectionLabel | 12/16 | 700, +0.08em, caps | Form/section dividers |
| kpi | 26/32 | 700 | KPI value (web 32/36) |

Numeric data: use tabular figures (`FontFeature.tabularFigures()`); currency is INR with Indian grouping (`₹5,00,000`), compact `₹234.8k` on KPI.
