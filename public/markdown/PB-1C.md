# Project DELTA Policy Brief 1C: Zero-Residual Perimeter Accounting, Delivery Neutrality and Macroeconomic Stress Tests

**Functional Brief 1C of 4 (HM Treasury, Office for Budget Responsibility, Institute for Fiscal Studies, Resolution Foundation, Treasury Committee, and Public Accounts Committee Clerks)**  
**Release Edition v2.1 | Open-Source Analytical Model v0.5.1 (62 of 62 Checks Passing) | Companion to Policy Paper 1, Research Paper 1, and Explainers EX-1-1 to EX-1-5**

> **Independent Commission Notice:** Project DELTA is an independent analytical research and policy-design workstream. No UK political party, government department, statutory regulator, or external research institute has commissioned, reviewed, or endorsed these papers. All comparisons against HM Treasury, OBR, ONS, or regulatory appraisal standards—and against published party manifestos or think-tank frameworks—reflect the author's independent analysis of publicly available documents as of December 2026. All underlying code, configurations, and automated verification tests are published openly for independent audit.

---

## Page 1: Zero-Residual Baseline Closure and CBG 2026–27 Control Totals

Project DELTA Pillar 1 is engineered from first principles to withstand HM Treasury Spending Review, OBR forecast, and ONS National Accounts scrutiny. Every outlay is scored on a strictly matched marginal basis against DWP's official **£87.65 billion** 2026–27 Great Britain Universal Credit forecast—independently corroborated by DWP's August 2026 paid run-rate (**6.70 million paid households × £1,090/month × 12 = £87.636 billion**, matching to within 0.015%), with OBR October 2026 Table 5.6 (+£0.30 billion listed UC revisions) carried transparently as an **£87.95 billion** Autumn memo (RP-1, para. 1.25–1.26).

Triangulating against late-2026 DWP outturns closes the £87.65 billion perimeter with a **£0.00 billion unallocated residual**: £42.80 billion in mechanically replaced ordinary allowances (Standard Allowance £29.80bn plus Child Element £13.00bn embedding the £2.4bn April 2026 two-child limit repeal), £26.20 billion in verified status-quo UC Housing Element (UCHE) carried symmetrically inside Component 5, and £18.65 billion in retained specialist and eroding protections (Pure LCWRA £12.60bn, Carer Element £1.90bn, Disabled Child Additions £2.00bn, UC Childcare £0.80bn, and Transitional Protection £1.35bn) held at £0.0 billion net marginal change (RP-1, para. 1.27–1.29).

Under **HM Treasury Consolidated Budgeting Guidance (CBG 2026–27)**, standalone Pillar 1 requires **+£22.0 billion RAME** plus **+£1.1 billion RDEL** = **+£23.1 billion/year Net Marginal PSCBD** at steady state, alongside **+£0.1 billion CAME** plus **+£0.3 billion CDEL (Years 1–4 only)** = **+£0.4 billion/year Net Marginal PSNI**. Financed inside consolidated UK **Portfolio A+** (£30.70bn mature) or co-lead **Portfolio B** (£29.60bn mature), Ledger 1 enforces a hard **£0.0 billion prevention firewall**, clearing HM Treasury's Stability Rule alongside OBR's October 2026 **£15.0 billion Stability Rule** and **£24.0 billion Investment Rule** headroom (RP-1, para. 1.32, 6.13–6.14).

**Sign convention:** Positive (+) increases public sector borrowing (PSNB) or day-to-day deficit (PSCBD); negative (-) reduces borrowing or creates a surplus; exact structural zeros display as 0.0. All figures in £ billion per year, constant 2026 prices, Great Britain 6.70 million paid Universal Credit lead cohort.

| Zero-Residual Perimeter and CBG 2026–27 Control Line | Status Quo (£bn) | Reformed (£bn) | Net Marginal (£bn) | Aggregate and Control |
|---|---:|---:|---:|---|
| Replaceable Ordinary Allowances vs. Components 1–4 (£60/wk lead) | 42.80 | 59.4 | +16.6 | PSCBD / RAME |
| Status Quo UCHE vs. Component 5 Housing Security and Central CTR | 26.20 | 29.5 | +3.3 | PSCBD / RAME |
| Component 7A Voluntary Hub Rewards (£1.9bn) and Residual Travel (£0.2bn) | 0.00 | 2.1 | +2.1 | PSCBD / RAME |
| Retained Specialist and Eroding Protection (LCWRA, Carer, DC, CC, TP) | 18.65 | 18.7 | 0.0 | PSCBD / RAME |
| RDEL: Comp 6A (£0.1bn), 7A Net OpEx (£0.2bn), DHSC (£0.5bn), Admin (£0.3bn) | 0.00 | 1.1 | +1.1 | PSCBD / RDEL |
| **Subtotal: Standalone Pillar 1 Current Budget (RAME + RDEL)** | **87.65** | **110.8** | **+23.1** | **PSCBD** |
| Capital: Comp 6B Appliance ICR (CAME £0.1bn) + Comp 7B Hub CapEx (CDEL £0.3bn, Years 1–4) | 0.00 | 0.4 | +0.4 | PSNI / CAME + CDEL |
| **Memo: Unallocated DWP Perimeter Residual / Ledger 1 Prevention Credit** | **0.00** | — | **0.0** | **Firewall [A / E]** |

*Source: Project DELTA Fiscal Model v0.5.1 (DELTA_v0.5.1_Locked_Tables.md, Tables 2 and 2A; RP-1 Tables 1.1, 1.2 and 6.4A). Reformed gross current outlay £110.75bn minus £87.65bn matched status quo = +£23.1bn/yr PSCBD (displayed to £0.1bn precision).*

---

## Page 2: Accounting Integrity, Delivery-Neutrality Proof and Consolidated Tax Envelope

Four methodological guardrails protect National Accounts classification and fiscal solvency across the 50-year scoring horizon:

1. **ESA 2010 / MGDD >50% F.4 Classification for Component 6B Appliance ICR (*EX-1-4: 48-Hour Right-to-Repair and Circular Appliances*):** Under ESA 2010 (paras. 4.165, 5.118) and MGDD Part II Chapter 2.4, income-contingent lending qualifies as a balance-sheet **F.4 Financial Asset** (D.99 PSNI) only if expected present-value recovery exceeds 50%. Stochastic modelling (50,000 draws) confirms Component 6B Central Design C3 (20-year horizon, 3.0% PAYE above £24,500/year NLW) achieves **57% expected PV recovery (43% RAB)** and **51% PV recovery under severe recessionary stress**—cleanly passing >50% F.4 compliance, whereas the rejected 10-year 2.0% baseline (34% PV recovery) would have been reclassified as a D.9 grant (RP-1, para. 4.11, 4.15).
2. **Delivery-Neutrality Break-Even Proofs (*EX-1-1* and *EX-1-2*):** Every module is tested on net Exchequer cost per achieved outcome. For Component 1 groceries, unrestricted Faster Payments cash (~0.17% rail cost) beats restricted MCC 5411 grocery cards, which lose money once 2.7% to 4.0% card-rail and SKU-policing overheads exceed ~1.5% supermarket rebates. For Component 2 direct meter payments via CCS RM6251, Section 36 administration (~1.5%–2.7%) means bulk procurement breaks even against retail cash at just a **2.0% to 3.0%** discount—easily cleared by **~7.0%** of regulated Ofgem non-physical retail-cap overheads (EBIT margin, acquisition, and bad-debt levies) even before 24-month wholesale hedging (10.5% gross hypothesis). For Component 3 clothing, hybrid circular delivery (£450 adult / £480 child = £6.1bn) saves **£1.7 billion/year** against a 100% high-street retail voucher (£7.8bn) (RP-1, para. 2.8–2.9, 2.20–2.21, 2.27).
3. **Disaggregated ONS Indexation:** Replacing lagged September headline CPI with component-specific COICOP and regulatory indices (82% COICOP 01.1 food, quarterly Ofgem cap, Ofwat PR24, COICOP 07.3/07.2.2 transport, live VOA IPHRP rents, and ONS AWE KAB9 for Work Allowances and Hub rewards) prevents silent real-terms erosion between Budgets (RP-1, para. 1.34–1.35, Table 1.4).
4. **Post-AB26 Consolidated Funding, Hard Track B Sunset and Excluded VAT Memo:** Funded inside post-October 2026 scrubbed **Portfolio A+** (**£30.70bn per year mature**, £8.54bn Year 1 cash; dropping RNRB abolition and passive rental NICs, fixing flat pension relief to a 30% higher/additional-rate cap) or co-lead **Portfolio B** (**£29.60bn per year mature**, £8.73bn Year 1 cash), the Combined Programme delivers a **Year 5 Post-Tax PSCBD surplus of -£2.05bn (-£2.1bn displayed)** under Portfolio A+ (**-£0.95bn / -£0.9bn** under Portfolio B) *after* absorbing **+£1.01bn** in explicit 19.86% UK RDEL Barnett consequentials, before turning **Year 10 Post-Tax PSNB to -£4.7bn** (-£3.4bn Portfolio B) with incremental **PSNFL/GDP peaking at +2.19%** (+1.78% Yr 5; +1.82% → +2.40% Portfolio B). Realistic Year 1 collection lags are bridged via a **Track B 3-year gilt bridge (£10.4bn Portfolio A+ / £10.2bn Portfolio B)** bound by a **hard statutory sunset to £0.0bn from Year 4+**. Roughly **80% to 84% of UK households pay £0 extra direct tax**, and **-£1.7bn per year of Mechanical First-Round VAT Net of Financing Drag** (-£1.1bn Yr 1) is isolated strictly outside Stability Rule compliance (RP-1, para. 1.32–1.33, 6.2, 6.11, 7.2–7.6).

![Zero-residual reconciliation bridge of DWP's £87.65 billion 2026/27 Great Britain Universal Credit forecast](../../outputs/locked_tables/charts/pp1_fig1_perimeter_bridge.png)
*Figure 1: Zero-residual decomposition of DWP's £87.65 billion 2026–27 Great Britain Universal Credit perimeter into £42.80bn replaced ordinary allowances, £26.20bn status-quo UCHE, £18.65bn untouched specialist protections, and £0.00bn unallocated residual. Source: Project DELTA Fiscal Model v0.5.1 (DELTA_v0.5.1_Locked_Tables.md, Table 2A) and RP-1 Table 1.1.*

---

## Page 3: Twelve-Channel Sensitivity Audit and Green Book Optimism Bias Discipline

Static steady-state scoring is insufficient for OBR and HM Treasury scrutiny. Model v0.5.1 stress-tests twelve behavioural, baseline, procurement, and macroeconomic channels alongside full **HM Treasury Green Book (October 2026) Optimism Bias** contingencies (RP-1, Section 8 and para. 9.9):

* **Frozen April 2024 LHA Catch-Up (+£1.1bn to +£1.6bn per year):** Component 5's locked +£0.4bn net LHA line scores the incremental step from a live 30th-percentile benchmark to the live 34th percentile. Executing full Day-1 catch-up from frozen April 2024 nominal LHA ceilings across Great Britain PRS claims adds +£1.1bn to +£1.6bn per year—**absorbed cleanly inside Portfolio A+'s -£2.05bn Year 5 current-budget surplus** (sitting at the boundary of Portfolio B's -£0.95bn surplus) (RP-1, para. 3.7, 8.7).
* **Component 1 £66.00/wk High-Basket Option (+£2.8bn to +£3.1bn per year):** Upgrading the single-adult floor by +10% (+£2.86bn exact) for wider medically prescribed or rural dietary headroom is explicitly gated on Portfolio A+ (plus the quarantined ~£4.9bn–£5.0bn Optional IHT Reform Reserve if combined with simultaneous Day-1 LHA catch-up) (RP-1, para. 2.6, 8.10–8.11).
* **Procurement, Caseload and Behavioural Bounds:** Achieving only a 5.0% CCS energy bulk discount adds **+£0.6bn per year** (0% retail cash parity adds **+£1.15bn per year**); partial-month taper absorption across the 0.50m nil-award sensitivity cohort (7.20m all-HH perimeter) adds **+£0.6bn to +£1.4bn per year**; perturbing intensive-margin in-work hours (+2.5% to -2.0%) shifts PSCBD by **-£0.4bn to +£0.5bn per year**; and restricting Component 4 child bus passes to compulsory ages 5–15 saves **-£0.12bn per year** (£9.36bn vs. £9.48bn) (RP-1, para. 8.4, 8.8, 8.10).
* **Exogenous Macro Shocks and RP-4 Tax Yield:** A ±20% Ofgem wholesale tariff shock varies Component 2 by **±£2.0bn per year** (cushioned in-year by 24-month DESNZ/CCS hedging and the PRS Band C landlord energy-efficiency charge); a simultaneous +100 bps ILO unemployment and gilt-yield shock adds **+£1.8bn per year**; and ±10%–11% OBR-style tax behavioural haircuts vary Portfolio A+ yield by **-£3.1bn to +£3.4bn per year** (RP-1, para. 8.10).
* **Green Book Optimism Bias Built In:** Phase 1 cross-department API onboarding carries the maximum **200% IT Optimism Bias** (£140m base → **£420m ceiling**), and Phase 2 Hub estate retrofits carry the maximum **51% Non-Standard Building Refurbishment Optimism Bias** (£1.1bn base → **£1.7bn ceiling**) (RP-1, para. 9.9, Table 9.2).

![Consolidated 50-year post-tax fiscal path and twelve-channel sensitivity bounds](../../outputs/locked_tables/charts/pp1_fig4_fiscal_and_sensitivities.png)
*Figure 2: Consolidated Ledger 1 Post-Tax PSCBD and PSNB trajectories across Years 1 to 50 under Portfolio A+ and Portfolio B (Panel A), paired with annual Ledger 1 borrowing sensitivity deltas across parameter, procurement, caseload, and macroeconomic stress channels (Panel B). Source: Project DELTA Fiscal Model v0.5.1 (DELTA_v0.5.1_Locked_Tables.md, Tables 1 and 1A) and RP-1 Table 8.1.*

---

## Page 4: Compact Sensitivity Table, Dual-Ledger Quarantine and HM Treasury and OBR Questions and Answers

**Sign convention:** Positive (+) increases annual Ledger 1 borrowing (PSCBD/PSNB) relative to the central Model v0.5.1 baseline; negative (-) reduces borrowing (expands surplus); exact structural zeros display as 0.0. All figures in £ billion per year, constant 2026 prices.

| Top Eight Sensitivity Channels (Model v0.5.1) | Perturbed Parameter Range | Low-Cost Delta (£bn) | High-Cost Delta (£bn) | Structural Mitigation and Governance Rule |
|---|---|---:|---:|---|
| 1. Comp 1 High-Basket (£66/wk vs. £60/wk) | +10% dietary/rural headroom (£31.5bn gross) | 0.0 | +3.1 | Exact +£2.86bn; gated on Portfolio A+ / Optional IHT Reserve |
| 2. LHA Frozen-2024 Catch-Up to Live 34th Pct | Full Day-1 catch-up across GB PRS | 0.0 | +1.6 | Range +£1.1–£1.6bn; absorbed inside Portfolio A+ (-£2.05bn Yr 5) |
| 3. CCS Energy Bulk-Procurement Discount | 10.5% lead vs. 5.0% partial / 0% cash parity | 0.0 | +1.15 | Breaks even vs. cash at 2.0%–3.0%; 5% adds +£0.6bn |
| 4. Nil-Award Caseload Scaling (7.20m vs. 6.70m) | 0.50m nil-award partial-month absorption | +0.6 | +1.4 | Accrual RTI smooths partial awards; upper bound bounded |
| 5. In-Work Labour Supply (Work Allow. and Taper) | +2.5% to -2.0% aggregate in-work hours | -0.4 | +0.5 | Unified 55% earnings taper (down from 75%–85% with local CTR) |
| 6. Macro Shock A: ±20% Ofgem Energy Tariffs | ±20% wholesale gas and electricity cap | -2.0 | +2.0 | 24-month DESNZ/CCS hedging + PRS Band C landlord charge |
| 7. Macro Shock B: +100 bps Unemp and Gilt Yield | -50 bps expansion to +100 bps recession | -0.9 | +1.8 | 25% Hub wave buffer + RP-3 mortgage ICR absorb downturn |
| 8. RP-4 Tax Portfolio Behavioural Yield | +10% (£33.8bn) to -11% (£27.3bn) vs. £30.7bn | -3.1 | +3.4 | Cushioned by -£2.05bn Yr 5 surplus + Optional IHT Reserve |

*Source: Project DELTA Fiscal Model v0.5.1 and RP-1 Table 8.1. Comp 4 ages 5–15 sensitivity (-£0.12bn) and OBR Oct 2026 UC memo (+£0.30bn) carried separately; Comp 6B and RP-3 ICRs stay >50% F.4 across all stress scenarios (<£0.05bn PSNB variance).*

### Dual-Ledger Quarantine, Reverse Break-Even Hurdles and Duck Book Auditability

* **Quarantined Ledger 2 [E] Pathways (£0.0bn in Ledger 1):** Formula-driven cross-departmental prevention offsets track separately across **Low (-£0.6bn Yr 1 → -£6.0bn Yr 50)**, **Central (-£1.8bn → -£17.1bn)**, and **High (-£2.7bn → -£26.5bn)** curves, with avoided Temporary Accommodation mathematically capped **≤ £2.93 billion** (MHCLG RO4 outturn; High Yr 50 = £2.87bn) (RP-1, Table 6.1).
* **Reverse Break-Even Hurdles and Separated Discounting:** Component 7A Voluntary Hubs (£2.3bn per year; *EX-1-5*) break even under DWP Working Paper 86 methodology at **~1.3 weeks (9 days) societal** or **~5.8 weeks (41 days) narrow cash** accelerated job entry (RP-1, para. 3.37, Table 6.2). Unaggregated civic-capacity hours (980m household, 3.5m voluntary, 1.2m MP casework) carry **£0.0bn** fiscal credit. Financial accounting uses **HMT PES (2025) 09 FReM** exclusively, strictly separated from **HM Treasury Green Book (October 2026) real STPR (3.0%/2.5%)** Economic CBA memos (25-year Lens B Central BCR **2.1:1 to 2.9:1**; Low **1.2:1 to 1.4:1**) (RP-1, para. 9.4, Table 9.1).
* **Duck Book QA:** All tables are auto-generated from immutable YAML configs in Model v0.5.1 with **62 of 62 automated pytest checks passing** (enforcing £0.00bn perimeter residual, £0.0bn Ledger 1 prevention credits, and Year 4 Track B sunset) (RP-1, Section 10.1).

### Three-Question HM Treasury and OBR Technical Questions and Answers

1. **Why not raise the Universal Credit earnings taper from 55% to 58% to fund full Day-1 2024 LHA relinking?** Raising the earnings taper would directly increase effective marginal deduction rates on working families—undermining the core labour-supply dividend of centralising 100% CTR—whereas Portfolio A+'s built-in **-£2.05 billion** Year 5 current-budget surplus already absorbs full Day-1 2024 LHA catch-up (+£1.1bn–£1.6bn per year) cleanly without penalising in-work progression (RP-1, para. 8.3, 8.7).
2. **Why exclude -£1.7 billion/year of mechanical first-round VAT from Stability Rule compliance?** Although transferring +£23.1bn per year to high-MPC deciles generates a genuine net first-round indirect tax flow even after netting financing drag and 0%-rated groceries/children's clothing/transit, keeping -£1.7bn per year strictly as an unadded memo line gives HM Treasury an additional prudence buffer against behavioural tax-yield or tariff shocks (RP-1, para. 6.2).
3. **How does the 65%/85%/95%/100% staged ramp align with 100% Day-1 household protection?** Phase 0 protects **100% of 6.70 million paid households on Day 1** via live DWP rails (0% debt freeze, Bedroom Tax repeal, live LHA, Comp 1 cash, and interim proxies). The 65% → 85% → 95% → 100% macro expenditure ramp reflects the multi-year cutover of Section 36 utility pipes, ITSO transit contracts, Component 6 repair networks, and the 180,000-space Hub estate across Years 1 to 4 (RP-1, para. 9.11).

---
*Project DELTA Policy Brief 1C — HM Treasury, OBR and Fiscal Governance Briefing (Release Edition v2.1 | Model v0.5.1) | Page 4 of 4*