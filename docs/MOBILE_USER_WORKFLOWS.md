# EVOQ CRM – Mobile user workflows

Only workflows supported by the web CRM are included. Each lists start → actions → screens → decisions → confirmations → feedback → outcome. All are runnable in the prototype.

## W1 Create a lead
Start: Leads list FAB. Screens: LD-01 → LD-08 → LD-06. Actions: fill Salutation…Annual revenue; **Create lead**. Decision: required fields valid? (First, Last, Company, Email). Feedback: inline errors + error toast; success toast "Lead created". Outcome: new lead opens in detail and is first in list.
```mermaid
flowchart LR A[LD-01 Leads] -->|FAB| B[LD-08 New lead] -->|Create| C{valid?}
C -- no --> B
C -- yes --> D[LD-06 Lead detail + toast]
```

## W2 View, update, assign, qualify, lose a lead
Start: LD-01 card. LD-06 → thumbs-up (Qualified) / status picker (LD-14) / thumbs-down → confirm dialog (LD-13) / ⋮ → Assign to team → owner sheet. Feedback: toast "Stage updated to …", progress bar fills. Outcome: list badge and counts update.

## W3 Convert a lead
LD-06 **Convert to deal** → LD-10. Toggle "Create a new deal" (name, amount, closing date via date picker, stage). Decision: deal fields valid if toggle on. **Convert** → LD-11 success → open Account or back to list. Outcome: lead marked Qualified/converted (button disabled), new Account, Contact and (optionally) Deal exist in their lists.
```mermaid
flowchart LR A[LD-06] --> B[LD-10 Convert] --> C{Create deal?}
C -- yes --> D[validate deal fields] --> E[LD-11 Success]
C -- no --> E --> F[AC-01 / LD-01]
```

## W4 Create and manage customers (Accounts) and contacts
AC-01 FAB → AC-03 (Account name required) → AC-02 detail with related Deals, Contacts, Tasks, Notes. From AC-02 ⋮ → Add contact → CT-03. Contact detail: Call / Email quick actions, Create task, Create deal, delete with confirmation.

## W5 Create a deal and move it through the pipeline
DL-01 FAB → DL-03 (probability and expected revenue auto-fill from stage) → DL-02. **Advance to next stage** or **Move stage** (DL-05, shows probability) or ✓ Won / ✗ Lost (confirm). Outcome: stage chip, path bar, probability and list counts update.
```mermaid
stateDiagram-v2
 [*] --> Qualification: 10%
 Qualification --> NeedsAnalysis: 20%
 NeedsAnalysis --> ValueProposition: 40%
 ValueProposition --> DecisionMakers: 60%
 DecisionMakers --> Proposal: 75%
 Proposal --> Negotiation: 90%
 Negotiation --> ClosedWon: 100%
```

## W6 Schedule a follow-up / create a task, call or meeting
TK-01 FAB, or "Add" in a Lead/Contact/Account Tasks section (prefills Contact / Related to) → TK-08: Type (Task, Call, Email, Quote, Meeting), Subject, Due date (picker), Status, Priority, Reminder. Tick the circle on a card to complete; detail → Change status. Decision: subject and due date present (mobile validation proposal).

## W7 Add notes and review interaction history
Record detail → Notes section → type → **Add** (toast, appears immediately). Lead Timeline tab shows stage history; Deal/Contact/Account show related tasks and deals.

## W8 Search and filter
Global: Dashboard search icon → GL-02 (leads + deals). Per list: search bar, status/stage/type chips, Filter and Sort sheets; "No results" state offers Clear filters.

## W9 Review performance
Dashboard KPIs, revenue and stage charts → Reports list → report view (rows as cards, Refresh).

## W10 Reports: create / edit / pin
RP-01 pin icon; FAB → RP-03 (name, module Deals or Accounts, fields) → RP-02. Relationships and filters are web-only (graph builder).

## W11 Personalise
ST-themes applies a brand colour live; Profile/Personal settings dark-mode switch.

## Failure and edge paths covered
Invalid form → inline errors + red toast; delete/lost → confirmation dialog; missing phone/email on call/email → error toast; empty lists → empty state with CTA; forced loading/error/empty via workspace toggle.
