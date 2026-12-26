# Multi-Rail Cashier — Product-Story Case Study Brief

Two deliverables in one document:
- **Part A — Page Structure & UX Copy:** ready-to-publish structure and final English copy.
- **Part B — Agent Task Spec:** technical instructions, verified widget API, file hooks, and acceptance criteria an agent can execute without guessing.

**Core thesis (the accent):**
> **Protecting payment conversion without gambling with the player's money.**
> The widget is not presented as "67 screens I made." It is presented as *evidence for product decisions made under conflicting incentives*: operator revenue vs. player trust, conversion speed vs. double-charge risk, frictionless entry vs. AML/KYC compliance, promotional upsell vs. responsible play.

**Honesty guardrail for all copy:**
This is an independent, NDA-safe showcase with fictional brands and simulated data. Never invent employer names, team sizes, or measured business results (e.g., "+23% conversion"). Use **metric frameworks** (primary metric + guardrail metric) and clearly label metrics as *target metrics to validate with an operator*, not achieved outcomes.

---

# PART A — Page Structure & UX Copy

Target narrative arc for a Senior Product Designer hiring manager (5–7 min read, or 60-second skim):

1. Hero — What this product is, who it serves, and how success is measured.
2. Product context — Three structural tensions in Polish payments (why naive checkout UX fails).
3. Interactive Decision Walkthrough — ONE live widget proving 6 product decisions (the centerpiece).
4. Scale without forking — Compressed multi-brand token proof + Storybook (craft & scalability).
5. What happens next — Validation plan / A/B hypotheses + project facts and NDA notice.

Remove or fold:
- Old `01 Deposits` 3-card carousel + 4-tab stepper → absorbed into Walkthrough Decisions 1, 2, 3.
- Old `02 Withdrawals` 3-card carousel + 4-tab stepper → absorbed into Walkthrough Decisions 2, 5, 6.
- Old `04 Live Player Journeys` 3-mission studio → replaced by a compact "Open all 67 states" link + group counts below the Walkthrough.

---

## SECTION 0 — Hero

**Eyebrow**
`Fintech & iGaming Payments · Poland / EU · 2026`

**H1**
`Multi-Rail Cashier`

**Lead (replaces engineering-first lead)**
`A payment product for Polish operators that protects conversion when bank rails are slow, rules are strict, and money is in motion — delivered as one white-label system for three brands.`

**CTA row**
- Primary: `Try a payment failure` (scrolls to Decision Walkthrough, pre-selects Decision 03 — BLIK timeout, and focuses the "Simulate bank timeout" button)
- Secondary: `Open full 67-state sandbox ↗` (`https://anotnyui-cashier.vercel.app/?scenario=home-all-elements&brand=novabet&theme=light`, `target="_blank"`, `rel="noopener"`)

**Brand tabs (keep NovaBet / ArenaBet / VoltPlay, add product reason, not just vibe)**
- Tab label: `NovaBet` · Caption shown below tabs when active: `Casino-first operator · light theme · friendly pill geometry · emphasis on bonus clarity and saved BLIK.`
- Tab label: `ArenaBet` · Caption: `Sportsbook-first operator · dark high-contrast · sharp corners and condensed caps · built for speed before kickoff.`
- Tab label: `VoltPlay` · Caption: `Esports-native operator · forest-dark surfaces · lime accent with contrast-safe light links · late-night low-glare sessions.`

**Hero visual**
Keep the 3-phone trio (left: `deposit-blik`, center: interactive `home-all-elements`, right: `withdrawal-in-progress-both`), switching brand/theme instantly via `postMessage` (no iframe reload).

**Context strip (4 facts, directly under hero stage — replaces facts buried at page bottom)**
- `Role` — `Product strategy, UX/UI, and production React prototype`
- `Business model` — `B2B2C white-label: one cashier embedded by multiple gaming operators`
- `Market & rails` — `Poland (PLN): BLIK, Przelewy24, cards, Apple/Google Pay, Express Elixir payouts`
- `Status` — `Independent NDA-safe showcase with simulated balances and settlements`

**Metric model strip (3 compact cards, labeled "Target metrics — to be validated with an operator")**
- Card 1 value: `Deposit completion` · label: `Primary conversion metric` · note: `Share of started checkouts that settle — especially returning players using 1-tap repeat and cross-rail recovery.`
- Card 2 value: `Time to money` · label: `Efficiency metric` · note: `Time from cashier open to bank confirmation, and clicks needed to repeat a settled deposit.`
- Card 3 value: `0 duplicate debits` · label: `Trust guardrail (non-negotiable)` · note: `Paired with support tickets per 1,000 deposits and bonus-related withdrawal disputes.`

---

## SECTION 1 — Product Context

**Label**
`01 Product context`

**H2**
`A checkout is easy when the bank says yes. Hard when it says nothing.`

**Lead**
`On the surface, a cashier is a list of payment methods and a deposit button. Underneath, money moves asynchronously across banks, payment service providers, and anti-money-laundering rules. I designed around three tensions where good UI either saves revenue or quietly destroys it.`

**Three tension cards (text-only or icon-led — keep compact, ~1 screen total, not tall image carousels)**

1. **Kicker:** `ASYNC REALITY`
   **Title:** `Silence from the bank is not a failed payment`
   **Body:** `BLIK approvals happen inside a separate bank app and settle over webhooks. A timer expiring in our UI does not prove the bank rejected the charge. Treating timeout as failure invites a Retry tap — and a second debit.`

2. **Kicker:** `CONFLICTING INCENTIVES`
   **Title:** `Operators sell bonuses; players pay for fine print`
   **Body:** `Bonuses lift deposit size, but hidden rollover terms create disputes, chargebacks, and locked withdrawals. The product question is not whether to show the bonus — it is where the cost becomes impossible to miss before money is committed.`

3. **Kicker:** `RAILS & REGULATION`
   **Title:** `Payment methods have bad days. Compliance cannot be skipped.`
   **Body:** `Banks hit delays, cards hit daily velocity caps, and Polish AML rules require payouts back to a verified source. Resilient checkout design reroutes the payment instead of losing the sale — and tells players what is required before they reach a wall.`

---

## SECTION 2 — Interactive Decision Walkthrough (THE CENTERPIECE)

**Label**
`02 Product decisions, tested live`

**H2**
`Six decisions where conversion and trust pull in opposite directions`

**Lead**
`Each scenario runs on the real React prototype below. Switch decisions, inject real-world payment events, or swap the operator brand — the widget updates instantly without reloading.`

**Layout**
Two-column stage (left: decision list / active Decision Card; right: sticky live phone with state-machine strip above it and brand switcher in the phone toolbar).

**Left column — 6 selectable decision items (accordion or tab list):**
Labels shown in list:
1. `01 · Repeat & rail ranking` — `Speed for returning players`
2. `02 · Bonus consent` — `Upsell without withdrawal backlash`
3. `03 · BLIK timeout recovery` — `When the bank goes quiet` *(badge: `Core decision` — selected by default)*
4. `04 · Cross-rail recovery` — `When a payment method goes down`
5. `05 · AML, limits & deferred KYC` — `Defer the wall, not the facts`
6. `06 · Player protection & cancel windows` — `Designing friction where it belongs`

**Right column — persistent controls above the phone:**
- Brand segmented control: `NovaBet` | `ArenaBet` | `VoltPlay` (syncs brand + preset theme via `postMessage`, keeps active scenario)
- Theme toggle (for NovaBet light/dark; also synced to site theme by default)
- **Simulate event** button bar (2–3 contextual event buttons per decision, mapped below — phrased as real-world events, NOT internal state names)
- **State-machine strip:** horizontal nodes connected by arrows. Highlight the node(s) active for the current scenario; mark unreachable/disabled transitions dimly.

---

### Decision 01 — Repeat & rail ranking

- **Kicker:** `DECISION 01 · RETENTION & FRICTION`
- **Title:** `Make returning deposits one tap — but earn that shortcut first`
- **Summary line:** `Repeat shortcuts lift speed for known players and would only add clutter or misclicks for a first-time depositor.`

- **Tension**
  - *Business:* Faster checkout and one-tap repeats increase repeat-deposit conversion and average order frequency.
  - *Player:* Empty shortcuts on a first visit add noise; overly aggressive 1-tap payments risk accidental deposits.

- **Options considered**
  - *Option A — Show repeat strip to everyone:* Rejected. Empty or generic states push primary rails down the screen for first-time players.
  - *Option B — Saved card with CVV every time:* Rejected as default for verified cards. CVV re-entry drops mobile completion even when tokenized.
  - *Option C — Conditional repeat strip + verified 1-tap rail *(CHOSEN)*:* Repeat cards appear only once a deposit has settled; verified cards omit CVV while being transparent that the bank may still ask for confirmation (SCA).

- **Decision detail (bottom line)**
  `Local rails (BLIK, Przelewy24, Apple Pay) rank above generic international methods with plain-language subtitles. Repeat cards expand inline so the amount is confirmed before money moves.`

- **Metric / Guardrail**
  - Primary: `Returning-user deposit conversion · taps to repeat deposit`
  - Guardrail: `Accidental-deposit cancellations · payment authorization failure rate`

- **Live scenarios (default: `home-all-elements`)**
  - Scenario chips: `First visit & entry` (`home-all-elements`), `Settled repeat strip` (`deposit-repeat`), `Verified 1-tap card` (`card-verified-1tap`)
- **Simulate event buttons:** none needed beyond chips (user can toggle bonus in widget and expand Terms).
- **State-machine strip:** `Entry` → `Method selected` → `Amount confirmed` → `Bank confirmation` → `Settled` (active path highlights `Method selected` / `Amount confirmed`).

---

### Decision 02 — Bonus consent

- **Kicker:** `DECISION 02 · MONETIZATION VS. TRUST`
- **Title:** `Sell the bonus upfront — or pay for it in chargebacks later`
- **Summary line:** `Bonus opt-in increases deposit value, but buried wagering terms turn a promotion into a withdrawal dispute.`

- **Tension**
  - *Business:* Bonus opt-in lifts deposit amounts and unlocks promotional budgets.
  - *Player:* A player who tries to withdraw winnings and discovers a 5× wagering lock feels misled — and disputes the transaction.

- **Options considered**
  - *Option A — Pre-ticked bonus + Terms link in footer:* Rejected. Maximizes opt-in on paper, drives refund claims and support tickets.
  - *Option B — Full-page bonus interstitial before checkout:* Rejected. Breaks checkout momentum for players who simply want to deposit.
  - *Option C — Inline terms beside the toggle + pre-withdrawal cost warning *(CHOSEN)*:* Minimum deposit, multiplier, and expiry sit next to the opt-in; forfeiture cost is restated before a withdrawal amount is entered.

- **Decision detail**
  `Consent is contextual: terms live where the decision happens, and withdrawal screens quantify what is still being wagered rather than hiding behind a generic lock icon.`

- **Metric / Guardrail**
  - Primary: `Informed bonus opt-in rate · bonus-attached deposit value`
  - Guardrail: `Bonus-related withdrawal disputes · support contacts per 1k bonus deposits`

- **Live scenarios (default: `deposit-bonus`)**
  - Scenario chips: `Bonus & inline terms` (`deposit-bonus`), `Active rollover` (`bonus-active-rollover`)
- **Simulate event buttons:**
  - `Player asks for payout while bonus is active` → switches scenario to `withdrawal-active-bonus` (and updates active state-machine node to `Bonus rollover gate`).

- **State-machine strip:** `Bonus opt-in` → `Deposit credited` → `Rollover tracking` → `Bonus terms met → Free payout` (branch chip: `Early cashout → Forfeiture warning`).

---

### Decision 03 — BLIK timeout recovery (DEFAULT / HERO DECISION)

- **Kicker:** `DECISION 03 · ASYNC RECOVERY · CORE PRODUCT BET`
- **Title:** `A delayed bank answer is a state, not a failure`
- **Summary line:** `When BLIK confirmation stalls, the easiest way to "recover conversion" — a Retry button — is the one that can debit the player twice.`

- **Tension**
  - *Business:* Abandoning pending deposits loses immediate conversion; operators naturally push for a prominent Retry button after 30–60 seconds.
  - *Player:* A late bank webhook or an app-switch back from their bank can leave them charged twice for one intended deposit.

- **Options considered**
  - *Option A — Enable Retry after 30 seconds:* Rejected. Recovers some impatient clicks at the cost of duplicate debits and chargebacks.
  - *Option B — Mark timeout as "Payment failed":* Rejected. Technically false when settlement is still in flight; erodes trust when money arrives anyway.
  - *Option C — Single 2-minute approval window + background reconciliation *(CHOSEN)*:* Separate Waiting, Unknown (Checking), Confirmed, and Declined states. Retry unlocks **only** on an explicit bank decline or confirmed non-charge; webhook state is the source of truth, not the UI timer.

- **Decision detail**
  `Copy and one primary action do the heavy lifting: "Approve in your bank app" while pending, "Checking deposit status" when unknown, zero-charge confirmation when declined.`

- **Metric / Guardrail**
  - Primary: `Settled deposit recovery after bank delay` (recovered via webhook, not blind retry)
  - Guardrail: `Duplicate-debit rate (target: 0) · payment-dispute rate`

- **Live scenarios (default: `blik-pending`)**
  - Scenario chips: `Waiting (0:00–2:00)` (`blik-pending`), `Checking / Unknown` (`blik-unknown`), `Confirmed once` (`blik-success`), `Declined by bank` (`blik-failed-bank`)

- **Simulate event buttons (real-world event phrasing):**
  - `⏱ Bank hasn't answered after 2 minutes` → `blik-unknown`
  - `✅ Late webhook arrives: bank approved` → `blik-success` *(from Unknown state)*
  - `⛔ Bank declines: insufficient funds` → `blik-failed-funds`
  - `↩ Bank explicitly declined request` → `blik-failed-bank`

- **State-machine strip (full branching diagram — horizontal with two branches below main row on desktop, stacked nodes on mobile):**
  `Request sent` → `Waiting (120s window)` → splits into:
  - `Bank approves → Credited once` (nodes: `blik-pending` active on `Waiting`; `blik-success` active on `Credited once`)
  - `No answer yet → Checking (Unknown)` → `Late confirm → Credited once` OR `Confirmed not charged → Safe to retry` (`blik-unknown` active on `Checking`)
  - `Explicit decline → Retry unlocked` (`blik-failed-bank` and `blik-failed-funds` active here)
  - Visually mark a "Retry blocked" lock badge on `Waiting` and `Checking` edges.

---

### Decision 04 — Cross-rail recovery

- **Kicker:** `DECISION 04 · PAYMENT ORCHESTRATION & RESILIENCE`
- **Title:** `When a rail fails, keep the sale — don't restart the checkout`
- **Summary line:** `Payment methods degrade or hit limits. Checkout UI should route around failure instead of resetting the player's intent.`

- **Tension**
  - *Business:* PSP downtime, bank maintenance, and card velocity caps cause involuntary drop-off — a major share of lost deposits that a merchant otherwise cannot control.
  - *Player:* Re-entering amount, bonus choice, and card details on a fresh screen after a decline feels like starting a support ticket, not paying.

- **Options considered**
  - *Option A — Static rail list ordered by brand preference:* Rejected. Keeps promoting a degraded method above a healthy local one, sending players into a known failure.
  - *Option B — Generic "Payment failed, try again" error page:* Rejected. Throws away the entered amount and context, forcing a full restart.
  - *Option C — Provider-health-aware ranking + amount-preserving rail switch *(CHOSEN)*:* Degraded rails sink with an honest badge ("Slower — bank delays right now") or pause ("Daily cap reached"). If a card hits its velocity cap, the amount stays ready and BLIK is offered in one tap.

- **Decision detail**
  `Orchestration logic has a UI surface. Badges explain the constraint in human terms, and fallback is a horizontal switch of method — not a restart of intent.`

- **Metric / Guardrail**
  - Primary: `Cross-rail recovery rate (% of blocked attempts that settle on another rail)`
  - Guardrail: `Fallback-rail fee variance disclosed upfront (fees shown before confirm, never hidden)`

- **Live scenarios (default: `deposit-provider-health`)**
  - Scenario chips: `Provider health ranking` (`deposit-provider-health`)
- **Simulate event buttons:**
  - `⚠ P24 bank delays · card daily cap hit` → `deposit-provider-health`
  - `💳 Saved card hits velocity limit` → `deposit-card-block-velocity`
  - `🚫 Card unsupported for this transaction` → `deposit-card-block-unsupported`
  - `✅ Recover via Przelewy24` → `deposit-p24`

- **State-machine strip:** `Intent & amount set` → `Primary rail unavailable` (warning node) → `One-tap rail switch (amount kept)` → `Checkout resumes` → `Settled`.

---

### Decision 05 — AML, limits & deferred KYC

- **Kicker:** `DECISION 05 · COMPLIANCE ARCHITECTURE`
- **Title:** `Defer the KYC wall — never the information`
- **Summary line:** `Identity checks belong at the first payout, not the first deposit — but players should see every rule before typing an amount.`

- **Tension**
  - *Business:* KYC at signup depresses top-of-funnel conversion; unenforced closed-loop payouts create AML and fraud exposure.
  - *Player:* Hitting an unexpected identity wall or minimum-balance error *after* deciding to cash out feels like funds are being held hostage.

- **Options considered**
  - *Option A — Mandatory document upload at signup:* Rejected. Kills first-deposit conversion long before fraud risk materializes.
  - *Option B — Surprise KYC screen on tapping "Withdraw":* Rejected. Maximum frustration at the exact moment trust matters most.
  - *Option C — Deferred KYC with upfront payout rules *(CHOSEN)*:* Signup and deposit stay clean. Payout screens state closed-loop return-to-source, minimum (100 PLN), fees, arrival window, and a 3-step checklist (Personal details & PESEL, Photo ID, own Polish IBAN) **before** amount entry.

- **Decision detail**
  `Minimum validation happens early, net-of-fee caps prevent "Withdraw all" from failing balance checks, and closed-loop rules are written in plain language ("Withdrawals return to the same method used for your deposit").`

- **Metric / Guardrail**
  - Primary: `First-withdrawal completion rate · time from intent to submitted payout`
  - Guardrail: `AML closed-loop compliance (100% payouts to verified source) · KYC abandonment rate`

- **Live scenarios (default: `withdrawal-low-balance`)**
  - Scenario chips: `Min & closed-loop rule` (`withdrawal-low-balance`), `3-step KYC checklist` (`kyc-checklist`), `Own IBAN payout` (`withdrawal-bank`)
- **Simulate event buttons:**
  - `👤 Player without verified KYC requests first cashout` → `kyc-checklist`
  - `🏦 KYC verified — show saved bank destination` → `withdrawal-bank`

- **State-machine strip:** `Payout intent` → `Rules shown (fee · ETA · minimum)` → `KYC check (3 items)` → `Amount (net cap)` → `Review & confirm`.

---

### Decision 06 — Player protection & cancel windows

- **Kicker:** `DECISION 06 · SAFETY & OPERATIONS`
- **Title:** `Design friction where it protects, and remove it where it traps`
- **Summary line:** `Deposit limits exist for player safety; cancel windows exist to prevent regret. Both fail when status language is vague.`

- **Tension**
  - *Business:* Operators must meet responsible-gaming obligations and reduce support load from "Where is my money?" tickets — without making legitimate cashouts feel stalled.
  - *Player:* Reaching a daily limit needs a clear explanation, not a dead button; a queued payout needs to be distinguishable from one already sent to the bank.

- **Options considered**
  - *Option A — Generic "Limit exceeded" toast + disabled CTA:* Rejected. Gives no reset time or path to review personal limits.
  - *Option B — Single "Pending" status for all queued withdrawals:* Rejected. Players cannot tell whether Cancel works or their money is already at the bank — driving duplicate support requests.
  - *Option C — Explicit limit budgets + two-stage payout states *(CHOSEN)*:* Daily/weekly/monthly remaining budgets live in Play Limits with reset notes; payouts split "In review (cancelable)" from "Processing (locked to cancel)" so status alone tells the truth.

- **Decision detail**
  `Responsible-play limits are treated as a first-class account feature, not a hidden error, and cancel affordances disappear exactly when bank execution begins.`

- **Metric / Guardrail**
  - Primary: `Self-service payout tracking (fewer status-check tickets per 1,000 payouts)`
  - Guardrail: `Responsible-gaming limit enforcement (0 limit bypasses) · complaint rate on blocked cancellations`

- **Live scenarios (default: `withdrawal-in-progress-both`)**
  - Scenario chips: `Cancelable vs processing` (`withdrawal-in-progress-both`), `Daily limit nearly used` (`deposit-daily-limit`)
- **Simulate event buttons:**
  - `🛑 Daily 500 PLN deposit limit fully used` → `deposit-daily-limit-reached`
  - `📊 Open Play Limits budget sheet` → `deposit-responsible-limits`
  - `🔒 Payout already sent to bank (cancel locked)` → `withdrawal-in-progress-locked`

- **State-machine strip:** `Queued in review (Cancel allowed)` → `Sent to bank / Processing (Cancel locked)` → `Paid out` (parallel safety track below: `Deposit made → Approaching daily cap → Limit reached → Play Limits`).

---

### Below the Walkthrough — compact coverage + sandbox link

**Strip heading**
`Explore the full state inventory on your own`

**Copy**
`These six decisions are the spine. The full prototype covers 67 interactive states across 8 groups — every rail, outcome, bonus lock, and empty state.`

**Group counts (compact inline pills or dl)**
`Deposit 18` · `Outcomes 12` · `Withdrawal 12` · `Bonuses 6` · `History 6` · `Express 5` · `KYC 4` · `Empty 4`

**Buttons**
- Primary link (external): `Open full 67-state sandbox ↗` → `https://anotnyui-cashier.vercel.app/?scenario=home-all-elements&brand=novabet&theme=light`
- Secondary link (external): `Inspect components in Storybook ↗` → `https://anotnyui-cashier.vercel.app/storybook/`

---

## SECTION 3 — Scale Without Forking (compressed tokens)

**Label**
`03 Multi-brand system`

**H2**
`Built once for the operator — re-skinned without a fork`

**Lead**
`An operator adopts this cashier only if it feels like their brand and ships as one codebase. Semantic tokens separate what changes per brand (color, radius, display type) from product logic — so a payment fix lands once across all three operators.`

**Content**
- Keep the existing 3-tier pipeline (`ds-tier-grid`: Brand Primitives → Semantic Roles → Component Tree), slightly tightened copy if desired — content is already accurate.
- Keep the 4 spec tabs (`Brand Palettes`, `Semantic Contract`, `Tabular Typography`, `CSS Brand Override`) — they are already well-built proof of craft.
- Keep the Storybook banner (`149 Live Stories`) and 3 metric cards (`67 states`, `149 stories`, `3 × 2 brands`) — moved here from old Section 04 so they support the *engineering scale* claim instead of pretending to be business outcomes.
- Add one sentence bridging to tokens from the product story:
  `Token rule that protects players: status colors for success, pending, and decline never come from brand palettes. Every operator keeps distinct feedback semantics with accessible contrast in light and dark mode.`
  (This connects design-system craft back to product safety — a reviewer notices that detail.)

---

## SECTION 4 — Validation Plan & Project Facts (closing product note)

**Label**
`04 What I would test with an operator`

**H2**
`What this prototype proves — and what needs real traffic`

**Body copy (3 short hypothesis bullets, honest and specific)**
- **Hypothesis 1 — Reconciliation copy beats reassurance noise.** In an Unknown bank state, testing plain-language copy + explicit zero-double-charge guarantee ("We won't charge you twice — we're confirming with your bank") against standard spinner copy should reduce support chat initiation without increasing manual retries.
- **Hypothesis 2 — Early KYC checklist reduces, not increases, cashout abandonment.** Showing the 3-item checklist on payout entry (before amount) vs. after amount submission should lift completed submissions despite adding one information screen upfront.
- **Hypothesis 3 — Cross-rail prompts recover more than automatic rail switching.** Offering a one-tap suggested fallback (amount kept, player confirms) vs. silently rerouting to a pricier rail protects trust while recovering involuntary drop-off; fee differences must always be shown before confirming.

**Project facts aside (`cd-project-note` style, kept clean and honest)**
- `Role` — `Product strategy, UX/UI, design system, React implementation`
- `Deliverables` — `1 multi-rail cashier prototype · 67 scenarios · 149 Storybook stories · 3 brand themes (light & dark)`
- `Domain constraints` — `BLIK async settlement · PSD2 / SCA card flows · Polish AML closed-loop & KYC (PESEL, ID, IBAN) · responsible-gaming deposit limits`
- `Disclosure` — `Independent NDA-safe showcase. Fictional brands (NovaBet, ArenaBet, VoltPlay) and simulated balances demonstrate product decisions without exposing client work.`

---

# PART B — Agent Task Spec (Implementation Instructions)

## Task goal

Create a new standalone case-study page at **`work/cashier-product.html`** (do **not** overwrite `work/cashier.html` or `work/home-preview.html` — keep them untouched for comparison and rollback). It implements Part A above using the site's existing header/footer, CSS variables, and the live Vercel cashier widget.

## Verified environment & existing code (do not re-derive blindly)

- Static site, no build step for `work/*.html`. Local preview server is running at `http://localhost:8088` (serve repo root).
- Source reference: `work/cashier.html` (1632 lines).
  - `<head>` lines 62–68:
    - Fonts: Manrope + Geist Mono (Google Fonts)
    - `../assets/css/refresh-preview.css?v=13`
    - `../assets/cashier-slides/cashier-slides-host.css?v=20261223s1` (only needed if reusing `cashier-slides` — new page does **not** need `data-cashier-slide` or this bundle)
    - `../assets/css/cashier.css?v=20261223v13` (contains `.y-stage`, `.y-phone`, `.y-trio`, `.ds-*`, `.outcomes`, `.cd-*`, `.cd-project-note`, `.y-recovery-*` styles)
  - Nav + hero: lines 115–212 (`.y-stage[data-y-stage="brands"]`, `.y-trio`, brand buttons `.y-step-btn[data-brand]`).
  - Section 03 token markup (`ds-tier-grid`, `ds-spec-wrap`, `ds-links-grid`): lines 461–680 — **safe to copy verbatim** into the new page's Section 3 (keep `.tok-tab` / `.tok-panel` tabs working).
  - Shared inline script: lines 875 onward — one big IIFE. Key helpers inside it (re-implement small equivalents in your own isolated script rather than extracting the whole file):
    - `BASE = 'https://anotnyui-cashier.vercel.app/?embed=1&controls=0&footer=0'`
    - `getSiteTheme()` returns `'light'` or `'dark'` from `document.documentElement.dataset.theme` (verify exact logic at `work/cashier.html:879`).
    - `onSiteThemeChange(fn)` observes `<html data-theme>` mutations (verify at `work/cashier.html:884` — mirror it with a `MutationObserver` on `attributes`, `attributeFilter: ['data-theme']` so OS/site theme toggles update live iframes).
    - `.tok-tab` handler at `work/cashier.html:900` — if you copy that markup, include equivalent tab JS.
  - **Important:** the existing inline script binds by attribute selectors (`[data-y-stepper]`, `[data-cx-studio]`, `[data-y-stage]`, `.tok-tab`). For the new page, write your own clean, self-contained `<script>` (or `assets/js/cashier-decisions.js`) that only binds your own hooks:
    - Keep hero brand switching if you keep `data-y-stage="brands"`, or namespace everything new (`data-dw-*`) so only one handler ever runs per element. Do not attach two handlers to `.y-step-btn`.

## Verified widget URL & postMessage API

Widget origin: `https://anotnyui-cashier.vercel.app/`
Embed URL format (keep `embed=1` — `postMessage` handler is ONLY attached when `embed` is true):

```
https://anotnyui-cashier.vercel.app/?embed=1&controls=0&footer=0&scenario=<ID>&brand=<BRAND>&theme=<THEME>
```

Supported query params (verified in `widget-workspace/src/scenario-explorer.tsx:1035-1070`):
- `scenario`: scenario ID string (all IDs listed below verified to exist).
- `brand`: `novabet` | `arenabet` | `voltplay`
- `theme`: `light` | `dark` (brand preset defaults: NovaBet light, ArenaBet dark, VoltPlay dark — but any brand works in either theme via explicit `theme` param)
- `bonus`: `0`/`1` (initial only)
- `cards`: `0` | `2` | `10` (initial saved-cards count only)
- `os`: `ios` | `android`
- `width`: `375` | `560`

**Instant switching without reload (verified in `widget-workspace/src/scenario-explorer.tsx:1352-1374`):**
```js
iframe.contentWindow.postMessage({
  type: 'cashier-set',
  brand: 'novabet',        // optional: 'novabet' | 'arenabet' | 'voltplay'
  theme: 'light',          // optional: 'light' | 'dark'
  scenario: 'blik-unknown' // optional: must be a valid scenario ID
}, '*');
```
- This updates React state in place — **zero iframe reloads, no white flash**. Always use `postMessage` once the iframe has fired its first `load` event; use the URL `src` only for initial load.
- Fallback safety: if `postMessage` doesn't take effect within a timeout (e.g., cross-origin error or stale bundle deployed on Vercel that lacks the handler — though local code has it, **verify the deployed Vercel app responds to it during testing!**), fall back to setting `iframe.src` with updated query params. Test this explicitly in the browser: click from `blik-pending` to `blik-unknown` and assert the iframe's contentWindow doesn't reload (check via a frame-load counter incrementing only once).

All scenario IDs referenced in Part A are verified real IDs in `widget-workspace/src/scenario-explorer.tsx`:
- `home-all-elements`, `deposit-repeat`, `card-verified-1tap`
- `deposit-bonus`, `bonus-active-rollover`, `withdrawal-active-bonus`
- `blik-pending`, `blik-unknown`, `blik-success`, `blik-failed-bank`, `blik-failed-funds`
- `deposit-provider-health`, `deposit-card-block-velocity`, `deposit-card-block-unsupported`, `deposit-p24`
- `withdrawal-low-balance`, `kyc-checklist`, `withdrawal-bank`
- `withdrawal-in-progress-both`, `withdrawal-in-progress-locked`, `deposit-daily-limit`, `deposit-daily-limit-reached`, `deposit-responsible-limits`
- Hero side phones: `deposit-blik`, `withdrawal-in-progress-both`, center `home-all-elements`

Brand surface mapping (for hero `data-surface` and phone rim classes):
- `novabet` → `data-surface="blue"`, default theme `light`, rim/accent `#006EFF`
- `arenabet` → `data-surface="peach"`, default theme `dark`, rim/accent `#FF5500`
- `voltplay` → `data-surface="sage"`, default theme `dark`, rim/accent `#A3E635`

## Data-driven architecture for the Walkthrough

Store all 6 decisions in a single JS config array (`DECISIONS`), rendered or hydrated into static semantic HTML (prefer server-rendered/initial HTML for decision 03 default for SEO/no-JS readability, then JS enhances). Suggested object shape per item:

```js
{
  id: 'blik-timeout',
  num: '03',
  navLabel: 'BLIK timeout recovery',
  navSub: 'When the bank goes quiet',
  badge: 'Core decision',
  kicker: 'Decision 03 · Async recovery',
  title: 'A delayed bank answer is a state, not a failure',
  summary: '…',
  tensionBusiness: '…',
  tensionPlayer: '…',
  options: [
    { label: 'Enable Retry after 30 seconds', verdict: 'Rejected', why: '…' },
    { label: 'Mark timeout as failed', verdict: 'Rejected', why: '…' },
    { label: 'Single 2-minute window + reconciliation', verdict: 'Chosen', why: '…' }
  ],
  detail: '…',
  metricPrimary: '…',
  metricGuardrail: '…',
  defaultScenario: 'blik-pending',
  chips: [ { label: 'Waiting (0:00–2:00)', scenario: 'blik-pending' }, … ],
  simulate: [ { label: 'Bank hasn’t answered after 2 minutes', scenario: 'blik-unknown' }, … ],
  flow: { /* nodes + edges, activeNodeIds per scenario */ }
}
```

Behavior requirements:
1. **One live iframe** in the Walkthrough phone. Selecting a decision, chip, or Simulate button updates `iframe` via `cashier-set` and updates:
   - active states (`aria-selected` on decision tabs and chips; `.active` classes)
   - Decision Card text (`textContent` — never `innerHTML` with dynamic strings)
   - active state-machine nodes + status badge in the phone toolbar (e.g., `Status: Checking deposit status`)
2. **Deep-linking:** support URL hash `#decision-blik-timeout` (and other decision ids) on page load, and `history.replaceState` on selection so Anton can share a direct link to the BLIK timeout decision during interviews.
3. **Keyboard & A11y:**
   - Decision list is `role="tablist"` with `role="tab"`, `aria-selected`, `aria-controls` pointing to the Decision Card panel (`role="tabpanel"`), Left/Up and Right/Down arrow-key navigation, Home/End.
   - Simulate buttons are real `<button type="button">`. Announce scenario changes via a polite `aria-live` region (visually hidden) — e.g. `"Showing state: Checking deposit status"`.
   - State-machine diagram: build with HTML nodes + CSS connectors or inline SVG with `role="img"` + descriptive `aria-label`; provide visible text for node labels so it never relies on color alone.
4. **Sticky phone on desktop:** right column `position: sticky; top: 96px` while scrolling long decision cards, on viewports `>= 1024px`. On `< 1024px`, stack phone above or below card with no overlap and normal flow.

## CSS rules & fixing current visual bugs

Create one new stylesheet: `assets/css/cashier-decisions.css`, loaded after `assets/css/cashier.css`. Namespace every class with `dw-` so nothing collides with existing `.y-recovery-*` or `.cx-*` rules.

Must avoid the bugs visible on the current page:
- **No giant blank gap inside info cards:** do not stretch a card with `justify-content: space-between` across fixed tall heights with sparse content. Size card height to content (or align phone height to card naturally without hardcoded min-heights that exceed content).
- **No clipped phone bottom CTA:** in `.y-rec-phone` on the current page, `"Contact support"` is cut off. For the new walkthrough phone:
  - Set phone bezel inner screen to `aspect-ratio: 375 / 812` (or min-height `760px` at desktop width) with iframe `width: 100%; height: 100%; border: 0; display: block`.
  - If phone width shrinks, keep iframe height matched to scaled content: use `aspect-ratio: 375 / 812` on the iframe wrapper and `width:100%; height:100%` on iframe. Verify visually at **1440px, 1280px, and 390px viewport widths** that the bottom CTA button inside each scenario (`Home` bottom CTA, `Deposit … PLN` button, `Withdraw`/`Review` button, BLIK `Contact support` button) is **fully visible, not cut off**.
- Support light & dark site themes using existing CSS custom properties (`--surface`, `--text`, `--muted`, `--border` etc. — check computed variable names in `assets/css/cashier.css` / `refresh-preview.css` before using them, and provide fallbacks).

## Performance budget

- Maximum **5 iframes total** on the page: 3 in hero (eager) + 1 in Walkthrough (eager, switched via `postMessage`) + optional 1 in Section 3 (lazy via `IntersectionObserver`, `loading="lazy"`). Do **not** create an iframe per scenario or per decision.
- Do not include `cashier-slides.js` or `cashier-flow.js` (~860 KB bundles) on the new page unless a retained block strictly requires them. The new page uses native HTML/CSS/JS + live Vercel iframes.
- Every external link uses `target="_blank" rel="noopener"`.
- Update `<title>`, `<meta name="description">`, canonical (`https://antonyui.com/work/cashier-product`), and JSON-LD title to match the new page.

## Acceptance criteria (agent must verify all in a real browser before reporting done)

Use browser screenshots + small `evaluate` checks (avoid full-DOM snapshots to save context). Check at 1440×900 and 390×844:

1. Page loads at `http://localhost:8088/work/cashier-product.html` with zero JS console errors and zero 404s on local assets.
2. Hero renders all 3 phones fully (bottoms not awkwardly cut); clicking NovaBet / ArenaBet / VoltPlay updates the 3 phones without reloading iframe documents (`iframe load` event count does not increase on brand click) and updates surface color and brand caption.
3. Walkthrough defaults to Decision 03 (or starts on 03 if deep-linked to `#decision-blik-timeout`). Clicking all 6 decisions updates: nav active state, Decision Card title/options/metrics, state-machine active nodes, Simulate button set, and phone scenario — with **only 1 iframe load total**.
4. On Decision 03, clicking `Bank hasn’t answered after 2 minutes` switches the live phone to the Checking/Unknown screen and highlights the `Checking` node while marking Retry as blocked; clicking `Late webhook arrives` switches to Confirmed.
5. Site light/dark mode toggle updates Walkthrough iframe theme via `cashier-set` (and hero if NovaBet active).
6. No text overflow, overlapping sticky elements, clipped phone CTAs, or blank-card gaps at desktop and mobile widths. Mobile state-machine diagram scrolls horizontally cleanly or wraps without cutting labels.
7. Keyboard test: Tab into decision tabs, ArrowDown moves between decisions and updates the widget; all Simulate buttons reachable by Tab with visible focus rings.
8. Section 3 `.tok-tab` switching works (Brand Palettes / Semantic Contract / Tabular Typography / CSS Override).
9. Report back: summary of files created/changed, screenshot paths of Hero + Walkthrough (Decision 03 Checking state) + mobile view, and any deviations from the copy brief.


---

# PART C — Slider-First Presentation Mode (keeps the signature pastel UI)

> Use this as the primary visual direction for the Decision Walkthrough if you want the page to keep the look of the current carousel cards.

## Why keep the pastel slider cards

The cards rendered by `assets/cashier-slides/cashier-slides.js` are the strongest visual asset on the page:
- **Real React DOM, not screenshots:** crisp at any zoom, respects light/dark widget styles, zero cross-origin iframe spinners.
- **Highlight ring as a teaching tool:** the blue outline (`findHighlight`) points the reviewer's eye to the exact element being discussed. A wall of text never does that.
- **Editorial rhythm:** pastel `tone` canvas + colored mono kicker + bold 2-line title + 2-line summary is instantly recognizable.

What needs to change is **not** their look — it is **what sits next to them and how people navigate them**.

## Recommended layout: "Slider-First Decision Deck"

Replaces plain text steppers and (optionally) the horizontal carousels so cards 4–6 are not hidden off-screen.

```
┌────────────────────────────────────────────────────────────────────────────┐
│  [01 Repeat] [02 Bonus] [● 03 BLIK timeout] [04 Rail outage] [05 KYC] [06 Limits] │  ← numbered pill tabs (all 6 visible, 1 click each)
├────────────────────────────────────────────────────────────────────────────┤
│  PASTEL CANVAS STAGE (tone: lavender / ice / sand / mint / peach / rose)     │
│  01 · PRODUCT DECISION · BLIK TIMEOUT                          [↗ Live mode] │
│  A delayed bank answer is a state, not a failure                            │
│  ┌────────────────────────────────────┐ ┌────────────────────────────────┐ │
│  │  LIVE REACT UI PREVIEW (Shadow DOM │ │  THE PRODUCT BRIEF (frosted    │ │
│  │  card renderer — same as sliders,  │ │  white panel, 20px radius,     │ │
│  │  borderless white sheet on tint)   │ │  sits on pastel canvas)        │ │
│  │                                    │ │                                │ │
│  │   [ BLIK deposit widget ]          │ │  Tension                       │ │
│  │    blue highlight ring on:         │ │  Conversion wants Retry.       │ │
│  │    "Checking deposit status"       │ │  Player must not pay twice.    │ │
│  │                                    │ │                                │ │
│  │   [Simulate buttons below card     │ │  Options considered            │ │
│  │    or under Live mode toggle]      │ │  ✕ Retry after 30s → double debit│
│  │                                    │ │  ✓ Reconcile via webhook       │ │
│  │                                    │ │                                │ │
│  │                                    │ │  Metric / Guardrail            │ │
│  │                                    │ │  Recovery rate ↑ / Duplicates = 0│
│  └────────────────────────────────────┘ └────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────────┘
```

### Two modes inside the same pastel stage

- **Presentation mode (default):**
  Left side renders the card with the **local Shadow DOM React renderer** (no iframe, no bezel, blue highlight ring, `tone` background) — identical in polish to your current sliders, in a wider 2-column card so the Product Brief sits beside it on the same pastel canvas.
- **Interactive mode (toggled via `Try it live` button or `?mode=live` URL param):**
  Left side swaps to the single live Vercel iframe (`embed=1&controls=0&footer=0`, switched via `postMessage` `cashier-set` — no reload) plus the contextual **Simulate event** buttons. State-machine strip sits directly above the phone/preview area in both modes.

**Layout specs for the two-column pastel card:**
- Container: full `site-wide` width (or `max-width: 1180px`), `border-radius: 28px` (matches current `ys-card` radius family), background from `data-tone` (`ice`, `lavender`, `sand`, `mint`, `peach`, `rose` — same palette tokens as the slider cards).
- Padding: `36px–44px` desktop, `20px` mobile.
- Left column: `52%` width, pastel background continues behind a borderless widget surface scaled from 375px logical width; reuse the exact `findHighlight` overlay ring from the slider renderer so there is one consistent highlight style.
- Right column: `48%` width, inner card `background: rgba(255,255,255,0.78)` (in dark site theme use `rgba(24,24,30,0.82)` with light text), `backdrop-filter: blur(8px)`, `border-radius: 20px`, padding `24px`, text-left (do not center-align dense bullet lists — keep centered text only for the card kicker/title or align left cleanly).
- Typography inside right panel: compact labels (`11–12px` mono uppercase, matching kicker style) and `13–15px` Manrope body, bullet lists max 2–3 items so the panel never exceeds preview height (~520–580px).
- Mobile (`< 960px`): stack preview above Product Brief inside the same pastel card, both full width.

## How to place existing slider cards anywhere on the page

`cashier-slides.js` mounts automatically into **any** element carrying `data-cashier-slide` (it uses `attachShadow` and renders React into `shadowRoot` — light-DOM `childElementCount` is `0` even when working; verify via `el.shadowRoot.childElementCount`).

Existing ready-to-use card IDs in the current bundle:
- `deposit-flow-01` (ice — Local rails & upfront bonus terms)
- `deposit-flow-02` (lavender — Single-screen code & 1-Click opt-in)
- `deposit-flow-03` (sand — Timed approval in your bank app)
- `deposit-flow-04` (mint — Settlement / credited once)
- `deposit-flow-05` (Quick Repeat)
- `deposit-flow-06` (Activity Log)
- `withdrawal-a-01`, `withdrawal-a-02`, `withdrawal-a-03`

## CRITICAL WARNING before adding or rebuilding card specs

- The source script that generated today's `deposit-flow-01`…`deposit-flow-06` specs into `assets/cashier-slides/cashier-slides.js` is **not in this repository** (only the compiled bundle and `work/cashier.html` reference those IDs; `widget-workspace/src/case-study-slides/main.tsx` is an **older, unrelated** spec file from Dec 17).
- **Do NOT rebuild `cashier-slides.js` from `widget-workspace/src/case-study-slides/main.tsx`** — doing so will wipe the new 6 deposit-flow cards.
- First ask the owner for the build script/session that produced the Dec 23 22:48 bundle, OR build a **separate** entry file (e.g., `widget-workspace/src/decision-cards/` + its own output `assets/cashier-slides/cashier-decision-cards.js`) that mounts only `[data-decision-card]` elements so it never conflicts with `cashier-slides.js`.

## Spec format for adding new slider-style cards

Each spec object follows the exact shape used inside the bundle (props map to the widget's React component props — same props listed in `SCENARIOS` in `widget-workspace/src/scenario-explorer.tsx`):

```ts
{
  id: "decision-blik-unknown",
  tone: "lavender",          // available tones: ice | lavender | sand | mint | peach | rose
  num: "03",
  label: "Unknown Outcome",
  title: "Unknown is not a failure",
  desc: "When the bank gives no final answer, Retry stays hidden while status reconciles in the background.",
  props: {                   // passed directly to the widget component:
    hideComplianceFooter: true,
    initialMethod: "blik",
    initialStatus: "unknown"
  },
  cropTop: () => 0,          // px offset into widget to align the interesting region
  findHighlight: (rootEl) => {
    // return DOMRect of the element to ring, or null
    // e.g. find element containing "Checking deposit status" or the timeline <ol>
    return rootEl.querySelector("ol")?.getBoundingClientRect() ?? null;
  },
  hlRadius: 16,
  hlPad: 6
}
```

Other verified widget `props` presets you can turn into beautiful cards:
- **BLIK confirmed once:** `{ hideComplianceFooter: true, initialMethod: "blik", initialStatus: "success" }` (verify exact status value from scenario `blik-success` in `scenario-explorer.tsx:514`)
- **Bank decline (insufficient funds):** scenario `blik-failed-funds` props at `scenario-explorer.tsx:538`
- **Cross-rail velocity recovery:** `{ hideComplianceFooter: true, initialMethod: "card", initialCardBlock: "velocity" }` (tone: `peach`, highlight the switch-to-BLIK row/CTA)
- **Provider health ranking:** `deposit-provider-health` props from `scenario-explorer.tsx:349` (`providerIssues: { p24: …, card: … }`), tone `sand`
- **3-step KYC checklist:** `{ hideComplianceFooter: true, initialMode: "withdrawal", kycStatus: "unverified", initialKycStep: "checklist", initialTransactions: [/* funded bank deposit */] }` — copy the exact fixture from `kyc-checklist` at `scenario-explorer.tsx:766` (tone: `ice`, highlight checklist card).

Map decisions → recommended tones so colors reinforce product meaning:
- Repeat / bonus consent: `ice` / `lavender`
- BLIK timeout & unknown: `lavender` (calm uncertainty, not alarm red)
- BLIK confirmed: `mint` · Explicit bank decline: `peach`
- Rail outage / velocity block: `sand` (caution, recoverable)
- KYC / closed-loop: `ice` · Player protection & cancel windows: `rose` or `mint` depending on safety vs payout.
