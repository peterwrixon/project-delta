# Let's whip through Government and Parliamentary Budgeting

Consider this the 200-page **Consolidated Budgeting Guidance (CBG)** without the Whitehall induction course—the shortest version a former Treasury statistician could distil it down to without losing the rules that actually set the numbers.

## Why Whitehall uses four boxes instead of one big pot

Once money crosses into the Public Sector (the "fiscal" boundary covered in the [Plain-English Fiscal Guide](/fiscal-terms)), HM Treasury still has to manage how departments spend it—and Parliament still has to vote legal authority for every pound via **Supply Estimates**.

Rather than lumping everything into one giant bank account, HM Treasury splits almost all departmental spending across **two simple questions**:

1. **How predictable is the bill? (`DEL` vs. `AME`)**
   * **Departmental Expenditure Limit (`DEL`):** Fixed, multi-year caps set at Spending Reviews (usually three years ahead). Used for things a department can plan and control: NHS staff pay, school budgets, university grants, or building new railways.
   * **Annually Managed Expenditure (`AME`):** Demand-led, volatile, or statutory bills that are too large or unpredictable to squeeze into a fixed three-year cap—updated twice a year alongside Office for Budget Responsibility (OBR) forecasts. Used for the State Pension, Universal Credit, debt interest, and student-loan write-offs.
   * *Why split them?* If a recession pushed up Universal Credit claims and forced a fixed cap to absorb the shock, ministers would have to slash hospitals or jobcentres mid-downturn just to stay inside budget. Putting demand-led safety nets in `AME` lets them cushion the economy automatically while keeping controllable Whitehall budgets pinned down in `DEL`.

2. **What does the money buy? (`Resource` vs. `Capital`)**
   * **Resource (`R`):** Day-to-day running costs, ongoing public services, grants, benefits, and accounting adjustments (such as building wear-and-tear or loan write-downs).
   * **Capital (`C`):** Buying, building, or lending for things that last—hospitals, schools, IT platforms, equipment, and issuing repayable loans (like student or mortgage-protection loans).

Cross those two questions together and you get the four acronyms that appear on almost every UK policy scorecard: **`RDEL`**, **`CDEL`**, **`RAME`**, and **`CAME`**.

---

## Interactive Visual: Whitehall's Four-Box Control Panel (Chart.js)

*Developer Note for Astro / Antigravity:* Render this as an interactive **Chart.js** horizontal bar chart showing illustrative UK departmental spending scale across the four CBG boxes, paired with filter pills (`All Four Boxes` | `Fixed Caps (DEL)` | `Demand-Led (AME)` | `Day-to-Day (Resource)` | `Long-Term (Capital)`). Clicking any bar (or tab below it) reveals that box's exact National Accounts destination (`PSCBD`, `PSNI`, or `F.4`), Barnett consequential rule, and Project DELTA examples.

```json
{
  "component": "InteractiveCbgChart",
  "library": "Chart.js v4",
  "chartType": "bar",
  "indexAxis": "y",
  "filters": [
    { "id": "all", "label": "All Four Boxes" },
    { "id": "del", "label": "Fixed Caps (DEL)" },
    { "id": "ame", "label": "Demand-Led (AME)" },
    { "id": "resource", "label": "Day-to-Day (Resource)" },
    { "id": "capital", "label": "Long-Term (Capital)" }
  ],
  "data": {
    "labels": [
      "RAME — Demand-Led Day-to-Day",
      "RDEL — Fixed Day-to-Day Caps",
      "CDEL — Fixed Capital Investment",
      "CAME — Demand-Led Lending"
    ],
    "datasets": [
      {
        "label": "Illustrative UK Annual Scale (£bn)",
        "data": [590, 490, 125, 45],
        "backgroundColor": ["#7b1e3b", "#1b4f72", "#0e6251", "#8b6540"],
        "borderRadius": 6
      }
    ]
  },
  "options": {
    "responsive": true,
    "plugins": {
      "legend": { "display": false },
      "title": {
        "display": true,
        "text": "How Whitehall Splits Public Spending Across Four Control Boxes (Illustrative UK Scale, £bn)"
      },
      "subtitle": {
        "display": true,
        "text": "Click any bar or filter above to see its National Accounts destination, Barnett rule, and Project DELTA link."
      }
    },
    "scales": {
      "x": {
        "title": { "display": true, "text": "Illustrative Annual Outlay (£ billion)" },
        "grid": { "color": "#e9ecef" }
      },
      "y": {
        "grid": { "display": false }
      }
    }
  },
  "detailCards": {
    "RAME": {
      "tags": ["ame", "resource"],
      "fullTitle": "Resource AME (RAME) — Demand-Led Day-to-Day and Accounting Movements",
      "paysFor": "Universal Credit, State Pension, sovereign debt interest, and student-loan fair-value write-downs (RAB).",
      "onsLink": "Benefits and debt interest hit the Current Budget (PSCBD). Student and mortgage loan write-offs cross over into Capital Transfers (D.99 in PSNI).",
      "barnettRule": "Normally outside the Barnett formula (£0 negative clawback on English student-loan write-off savings).",
      "deltaExample": "RP-1 Universal Credit baseline (£87.65bn) and RP-2/RP-3 loan impairment adjustments."
    },
    "RDEL": {
      "tags": ["del", "resource"],
      "fullTitle": "Resource DEL (RDEL) — Fixed Multi-Year Day-to-Day Budgets",
      "paysFor": "NHS staff pay, schools, university teaching grants, student living grants, and Whitehall administration.",
      "onsLink": "Flows directly into the Current Budget (PSCBD)—the target of the Chancellor's Stability Rule.",
      "barnettRule": "Triggers automatic Barnett consequentials (19.86%) for Scotland, Wales, and Northern Ireland on devolved services.",
      "deltaExample": "RP-2 Direct University Teaching Grants (£2.77bn), universal student living grants, and RP-3 lean civic administration."
    },
    "CDEL": {
      "tags": ["del", "capital"],
      "fullTitle": "Capital DEL (CDEL) — Fixed Multi-Year Physical Investment",
      "paysFor": "Hospitals, schools, railways, equipment, R&D, and major public IT platforms.",
      "onsLink": "Flows into Public Sector Net Investment (PSNI), outside the day-to-day Current Budget.",
      "barnettRule": "Triggers Capital Barnett consequentials on devolved English investment.",
      "deltaExample": "RP-1 Voluntary Employment Hub estate retrofits (Years 1–4) and RP-3 IT platform build (£80m Managed OBC)."
    },
    "CAME": {
      "tags": ["ame", "capital"],
      "fullTitle": "Capital AME (CAME) — Demand-Led Lending and Financial Transactions",
      "paysFor": "Cash lent out under statutory schemes such as student loans and mortgage-protection loans.",
      "onsLink": "The expected repayable share becomes a financial asset (F.4) with £0 net impact on PSNB or PSNFL; only the expected write-off hits PSNI (D.99).",
      "barnettRule": "Sits outside the Barnett formula.",
      "deltaExample": "RP-2 student loan originations and RP-3 £600m annual mortgage-protection advances (94.4% PV recovered)."
    }
  }
}
```

*Scale note: Illustrative UK proportions anchored to ~£1.3 trillion Total Managed Expenditure (`TME`); self-financing Public Non-Financial Corporations (`S.11001`, such as the proposed student housing trust) sit outside departmental `DEL` caps while still consolidating into national `PSNB` and `PSNFL` totals.*

---

## Three budgeting rules that quietly shape UK policy

* **1. The one-way wall (`CDEL` cannot plug `RDEL`):** HM Treasury strictly bans departments from raiding Capital budgets (`CDEL`) to pay for day-to-day Resource bills (`RDEL`)—otherwise every tight year would see hospital roofs and IT upgrades cancelled to cover staff pay. Switching money the other way (from Resource into Capital) is allowed with Treasury approval. Inside `RDEL`, **non-cash depreciation** is also ringfenced so departments cannot spend paper wear-and-tear allowances on extra salaries.
* **2. Why `RDEL` vs. `RAME` changes devolved funding:** Because `RDEL` covers fixed departmental budgets, raising English `RDEL` (for example, university teaching grants or student living grants) automatically triggers **Barnett consequentials**—top-up block grants for Scotland, Wales, and Northern Ireland. Demand-led `AME` programmes (such as Universal Credit or student-loan write-down adjustments in `RAME`) normally sit outside the Barnett formula, so savings in `RAME` do not claw back devolved funding.
* **3. Where Whitehall's books and ONS National Accounts diverge:** Departmental budgets (`CBG`) follow commercial-style accounting (`FReM` / `IFRS 9`), whereas the Chancellor's fiscal rules follow international National Accounts (`ESA 2010`). Most of the time `Resource` flows straight into the Current Budget (`PSCBD`) and `Capital` flows into Net Investment (`PSNI`)—**with one famous exception:** student-loan write-downs sit in **Resource (`RAME`)** inside DfE's budget, yet ONS scores them as **Capital Transfers (`D.99` in `PSNI`)** outside the Stability Rule. Seeing that crossover explains why two perfectly valid official documents can appear to put the exact same policy in different buckets.

---

## Quick-Reference Decoder

| Term | Plain Meaning | Why It Matters in Policy Debates |
|---|---|---|
| **CBG** *(Consolidated Budgeting Guidance)* | HM Treasury's annual rulebook telling Whitehall departments which spending box every pound goes into. | Keeps departments from disguising permanent running costs as one-off investments or dodging spending caps. |
| **DEL** *(Departmental Expenditure Limit)* | Fixed multi-year spending limits set at Spending Reviews for controllable budgets. | The tightest battleground in Whitehall—every pound added to one `DEL` line usually means cutting another unless new tax revenue funds it. |
| **AME** *(Annually Managed Expenditure)* | Demand-led or volatile spending updated twice a year with OBR forecasts rather than capped for three years. | Protects automatic stabilisers in recessions, though Treasury still watches `AME` closely because it hits overall borrowing just as hard as `DEL`. |
| **RDEL** *(Resource DEL)* | Fixed day-to-day budgets for running public services, frontline pay, and departmental grants. | Split into **Programme** (frontline services and grants) and **Admin** (back-office Whitehall running costs, kept under a separate ceiling); hits the Stability Rule directly and triggers Barnett consequentials on devolved services. |
| **CDEL** *(Capital DEL)* | Fixed multi-year budgets for physical investment—hospitals, schools, railways, equipment, and major IT builds. | Protected by a one-way ringfence so departments cannot raid capital pots to pay day-to-day bills; sits inside `PSNI` rather than the Current Budget. |
| **RAME** *(Resource AME)* | Demand-led day-to-day spending (Universal Credit, State Pension, debt interest) plus non-cash accounting movements (loan write-downs). | Welfare and debt interest hit the Current Budget (`PSCBD`) directly, whereas student-loan fair-value write-downs (`RAB`) cross over into Capital (`D.99`) in ONS accounts. |
| **CAME** *(Capital AME)* | Demand-led capital outlays—primarily cash lent out under statutory loan schemes (student loans, mortgage-protection loans). | Looks large in gross cash terms, but the expected repayable share becomes a financial asset (`F.4`) with £0 net impact on `PSNB` or `PSNFL`. |
| **Ringfenced RDEL (Depreciation)** | Non-cash wear-and-tear allowances booked inside a department's `RDEL` budget. | Strictly ringfenced so departments cannot turn paper depreciation savings into cash spending; ONS replaces it with its own `PIM` depreciation estimate in the National Accounts. |
| **TME** *(Total Managed Expenditure)* | The grand total of UK public spending—adding `DEL`, `AME`, local-authority self-financed spend, and public corporations minus internal transfers. | Bridges departmental Whitehall scorecards (`CBG`) back to the headline UK economy numbers (`% of GDP`) reported by the OBR. |
| **Supply Estimates** | Formal legal documents voted on by Parliament granting departments authority to draw cash and spend up to their `DEL` and `AME` limits. | Budgeting controls (`CBG`) are HM Treasury's internal management system; Supply Estimates are Parliament's constitutional lock on the public purse. |

---

## How this connects to Project DELTA

Every Project DELTA Policy Paper (`PP-1` to `PP-4`) and Institutional Brief (`PB-X`) tags each spending line with its exact `CBG 2026–27` control (`RDEL`, `CDEL`, `RAME`, `CAME`, or `S.11001`) so MPs, Treasury analysts, and curious readers can trace how every pound moves from a departmental budget straight into the UK's National Accounts.