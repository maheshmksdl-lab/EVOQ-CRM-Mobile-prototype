# EVOQ CRM – Mobile screen inventory

Two kinds of entry: **R** = full route screen (own page in the prototype, own frame in Figma), **O** = overlay/state of a route (bottom sheet, dialog, drawer, or forced loading/error/empty state). All **R** screens are implemented in the prototype; **O** are implemented where stated. Figma status for every entry: **Not created** (see IMPLEMENTATION_REPORT §Figma).

Navigation model: bottom bar = Home, Leads, Deals, Tasks, More (opens drawer). Drawer = Dashboard, Leads, Deals, Contacts, Accounts, Tasks, Customer Comms, Reports, Settings, profile, sign out. App bar: menu/back, title, contextual actions, notifications bell. FAB = primary create action on list screens. Global search from the Dashboard app bar.

## A. Common / auth
| ID | Name | T | Purpose · primary action | Entry | States |
|---|---|---|---|---|---|
| AU-01 | Splash | R | Brand intro, auto-advance 1.8 s | App launch | – |
| AU-02 | Login | R | Sign in · **Sign in** | Splash, sign out | default, validation error, submitting |
| AU-03 | Register | R | Create account · **Create account** | Login | validation errors |
| AU-04 | Forgot password | R | Request reset link · **Send reset link** | Login | default, disabled, AU-05 |
| AU-05 | Check your email | O | Reset sent confirmation | AU-04 | success |
| GL-01 | Navigation drawer | O | All modules, Settings, profile, sign out | App bar menu, More | active item |
| GL-02 | Global search | R | Search leads + deals (all words must match) | Dashboard search icon | empty, no results, results |
| GL-03 | Notifications | R | Unread list · **Mark all read** | Bell | default, all-read, empty |
| GL-04 | Profile | R | Account, dark mode, sign out | Drawer profile card | – |

## B. Dashboard
| DB-01 | Dashboard | R | Banner quick stats, 4 KPIs, revenue trend, deals by stage, recent deals, activity | Home | default, loading, error |
|---|---|---|---|---|---|
| DB-02 | Dashboard switcher | O | Switch / manage dashboards | DB-01 chip | – |

## C. Leads (module colour amber)
| ID | Name | T | Purpose · primary action | Entry | States |
|---|---|---|---|---|---|
| LD-01 | Leads list | R | List + Board, search, status chips · **New lead** (FAB) | Bottom nav | default, loading, error, empty, no-results |
| LD-02 | Lead search | O | Inline search bar on LD-01 | LD-01 | typing, clear |
| LD-03 | Lead filter | O | Source / Rating / Owner · **Apply** | LD-01 | active-count badge |
| LD-04 | Lead sort | O | 9 sort keys, toggle direction | LD-01 | – |
| LD-05 | Fields shown | O | Choose card fields | LD-01 ⋮ | – |
| LD-06 | Lead detail | R | Overview/Timeline, status, notes, related · **Convert to deal** | LD-01 | default, not found |
| LD-07 | Lead timeline | O | Tab of LD-06 – stage history | LD-06 | – |
| LD-08 | New lead | R | Form · **Create lead** | FAB | validation |
| LD-09 | Edit lead | R | Form · **Save changes** | LD-06 | validation |
| LD-10 | Convert lead | R | Account + Contact + optional Deal · **Convert** | LD-06 | validation, LD-11 |
| LD-11 | Lead converted | O | Success state | LD-10 | success |
| LD-12 | Lead actions | O | Edit, Send email, Assign, Duplicate, Export, Delete | LD-06 ⋮ | – |
| LD-13 | Delete lead / Mark lost | O | Confirmation dialogs | LD-12, LD-06 | destructive |
| LD-14 | Change status / Assign | O | Pickers | LD-06 | – |

## D. Deals (violet)
| DL-01 | Deals list | R | Stage chips with counts, owner filter, sort · **New deal** | Bottom nav | default, loading, error, empty, no-results |
|---|---|---|---|---|---|
| DL-02 | Deal detail | R | Amount, stage path, advance/move, won/lost, notes · **Advance stage** | DL-01 | default |
| DL-03 | New deal | R | Form · **Create deal** | FAB | validation |
| DL-04 | Edit deal | R | Form | DL-02 | validation |
| DL-05 | Move stage | O | Stage picker with probability | DL-02 | – |
| DL-06 | Deal actions / delete / lost | O | Edit, Clone, Delete; confirmations | DL-02 ⋮ | destructive |
| DL-07 | Owner filter / Sort | O | Sheets | DL-01 | – |

## E. Contacts (blue)
| CT-01 | Contacts list | R | Search, sort · **New contact** | Drawer | default, loading, error, empty |
|---|---|---|---|---|---|
| CT-02 | Contact detail | R | Info, address, tasks, deals, notes, attachments · **Call/Email** | CT-01 | default |
| CT-03 | New contact | R | Form | FAB | validation |
| CT-04 | Edit contact | R | Form | CT-02 | validation |
| CT-05 | Contact actions / delete | O | Send email, Create task, Create deal, Delete | CT-02 ⋮ | destructive |

## F. Accounts (teal)
| AC-01 | Accounts list | R | Search, type chips · **New account** | Drawer | default, loading, error, empty |
|---|---|---|---|---|---|
| AC-02 | Account detail | R | Info, address, description, deals, contacts, tasks, notes, member accounts, attachments | AC-01 | default |
| AC-03 | New account | R | Form | FAB | validation |
| AC-04 | Edit account | R | Form | AC-02 | validation |
| AC-05 | Account actions / delete | O | Create deal, Add contact, Delete | AC-02 ⋮ | destructive |

## G. Tasks (pink)
| TK-01 | Tasks list | R | Status chips, search, sort, tick to complete · **New task** | Bottom nav | default, loading, error, empty |
|---|---|---|---|---|---|
| TK-06 | Task detail | R | Info, change status | TK-01 | default |
| TK-07 | Edit task | R | Form | TK-06 | validation |
| TK-08 | New task | R | Form (prefills contact / related-to when launched from a record) | FAB, record Tasks "Add" | validation |
| TK-09 | Task actions / delete | O | Mark completed, Edit, Delete | TK-06 ⋮ | destructive |
| TK-10 | Date picker | O | Calendar sheet (due, reminder, closing) | any date field | – |

## H. Reports, Comms, Settings
| RP-01 | Reports list | R | Search, pin/unpin · **New report** | Drawer | default, loading, error, empty |
|---|---|---|---|---|---|
| RP-02 | Report view | R | Rows as cards, refresh, export | RP-01 | default, refreshing |
| RP-03 | New report | R | Guided form (name, module, fields) | FAB | validation |
| RP-04 | Edit report | R | Same form | RP-02 ⋮ | validation |
| CM-01 | Customer Comms | R | "Coming soon" (mirrors web) | Drawer | – |
| ST-01 | Settings | R | 5 groups, searchable | Drawer | – |
| ST-personal | Personal settings | R | Name, phone, dark mode | ST-01 | – |
| ST-themes | Themes | R | 8 of the web's 12 themes; applies brand colour live | ST-01 | selected |
| ST-homepage | Dashboard customization | R | Activate/hide dashboards | DB-02, ST-01 | – |
| ST-users | Users | R | Read-only list of 3 owners | ST-01 | – |
| ST-organization, ST-roles, ST-permission, ST-email, ST-modules, ST-import, ST-export, ST-backup | Admin placeholders | R | "Managed on the web" screens | ST-01 | – |

## Totals
Route screens (R): **47** (AU 4, GL 3, DB 1, LD 5, DL 4, CT 4, AC 4, TK 4, RP 4, CM 1, ST 13 – see `src/screens/index.tsx`). Overlay/state entries (O): **22** listed above (sheets, dialogs, drawer, tabs and states of route screens); each is implemented in the prototype. Dark-mode and 6 device sizes apply to all.

**Deliberately not designed (no web equivalent):** Help & support, standalone Calls/Meetings/Pipeline/Campaign modules, Customer Comms content, user-role switching, offline mode.
