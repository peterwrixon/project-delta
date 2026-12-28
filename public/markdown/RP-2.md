# RP-2: Higher Education Finance, Accounting Framework Alignment, Net TRAC Funding and Non-CPO Public Trust PBSA

**Project DELTA — Comprehensive Research Paper Series (Paper 2 of 4; Document Suite v1.1)**  
**Cross-References:** RP-1 (Universal Credit and Household Subsistence Floor), RP-3 (Household Housing Liquidity and Mortgage Arrears ICR), RP-4 (Unified Fiscal Envelope, Tax Portfolios and Macroeconomic Governance)  
**Codebase Provenance and Release Edition:** Project DELTA Fiscal Model tag `v0.6.0` (69 of 69 automated pytest verification checks passing; one unified bottom-up 75,000-borrower production Monte Carlo cohort stratified proportionally across 14 verified Department for Education [DfE] Longitudinal Education Outcomes [LEO] 2023–24 subject buckets representing 450,000 English full-time undergraduate entrants, governed by Common Random Numbers and one shared Office for National Statistics [ONS] Gompertz-Makeham pre-drawn mortality vector with statutory £0.00 estate recovery at death across all arms; active UK consolidated tax lead `portfolio_a_plus` at £33.0 billion mature yield and co-lead `portfolio_b` at £32.7 billion mature yield; active Public Non-Financial Corporation [`S.11001`] Split-Spec Statutory Public Trust for Student Accommodation [SPTSA] at £84.72 billion and £83,059 per bed; Hybrid `Option T1-B` plus `Option T3` Years 1 to 9 transition bridge; locked outputs reconciled with zero residual seam to `DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`).  
**Statutory, Accounting and Sector Baseline:** Live December 2026 England and UK statutory regime (Office for Students [OfS] Financial Sustainability Update, 3 December 2026, OfS 2026.64; National Audit Office [NAO], *Planning for provider failure in the higher education market*, 9 December 2026; OfS Annual TRAC 2024–25, 18 August 2026, OfS 2026.40; DfE and KPMG Cost of Undergraduate Provision RR1641, 17 September 2026; OfS 2026–27 SPG Decisions, 30 July 2026, OfS 2026.36; OfS SPG Reform Consultation, 7 December 2026, OfS 2026.63; DfE and SLC Statutory Loan Terms, 12 November 2026; Education [Student Loans] [Repayment] [Amendment] [No. 2] Regulations 2026; HM Treasury PES [2025] 09 issued 4 December 2025, FReM 2025–26 Chapter 8 Table 8.2 IFRS 9 Interpretation 4, and Consolidated Budgeting Guidance [CBG] 2026–27; Office for Budget Responsibility [OBR] October 2026 Economic and Fiscal Outlook; Renters' Rights Act 2025 and Student Accommodation [Miscellaneous Provisions] [England] Regulations 2026 [S.I. 2026/327], in force 1 May 2026; Building Safety Act 2022 two-staircase rule in force 30 September 2026 and Building Safety Levy S.I. 2025/1236 in force 1 October 2026; Lifelong Learning Entitlement launching 1 January 2027).  
**Valuation, Accounting Alignment and Dual-Ledger Discipline:** Primary financial fair-value budgeting anchors strictly on **HM Treasury PES (2025) 09** financial instruments discounting at **2.45% nominal** across all horizons, enforcing FReM's mandatory $\max(\text{intrinsic IRR}, 2.45\%\text{ nominal PES})$ floor. Binding reformed contractual nominal loan interest to HM Treasury's floating annual PES nominal rate merges DfE FReM Resource Accounting and Budgeting (RAB) impairments and ONS ESA 2010 upfront capital transfers (`D.99`) into one unified public subsidy metric (**0.00 percentage point gap**, abstracting from DfE's separate modelled collection costs) and assigns an exact **0.00% RAB** to every surviving full repayer. Active PBSA capital delivery is locked strictly to the **Zero-CPO `S.11001` Split-Spec SPTSA** (£84.72 billion; £83,059 per bed across 800,000 new builds, 180,000 legacy hall retrofits, and 40,000 voluntary turnkey commercial acquisitions). **Lifelong Probate** and **LURA 2023 s.190 hope-value Compulsory Purchase Orders (CPOs)** are permanently excluded by design. Ledger 1 credits strictly **£0.0 billion** of unverified prevention or housing-spillover offsets; all conditional housing-release, homelessness Temporary Accommodation (capped at or below MHCLG RO4's £2.93 billion ceiling), and civic-capacity streams sit exclusively in Ledger 2.

> **Independent Commission Notice:** Project DELTA is an independent analytical research and policy-design workstream. No UK political party, government department, statutory regulator, or external research institute has commissioned, reviewed, or endorsed these papers. All comparisons against HM Treasury, OBR, ONS, or regulatory appraisal standards—and against published party manifestos or think-tank frameworks—reflect the author's independent analysis of publicly available documents as of December 2026. All underlying code, configurations, and automated verification tests are published openly for independent audit.

---

### Reader Routing Map

| Target Audience | Primary Analytical Focus in RP-2 | Recommended Priority Sections and Locked Tables |
|---|---|---|
| **HM Treasury and OBR Fiscal Analysts** | Unifying DfE FReM RAB and ONS ESA 2010 D.99 via floating 2.45% nominal PES (2025) 09 alignment; ONS Section 5.4 zero-PSNB revaluation safe harbour; S.11001 PNFC P.51c depreciation versus 40 bps NLF consolidation; Hybrid Option T1-B D.99 transition scoring; CBG 2026-27 controls (`RDEL`, `RAME`, `S.11001`); explicit UK RDEL Barnett; consolidated Stability Rule compliance under `portfolio_a_plus` and `portfolio_b`. | Section 1.1 (Table 1.1), Section 1.2(d), Section 2.1 (Table 2.1); Sections 3 and 6 (Tables F0C, F1, F2, F3, 1, 1A, 3, 3C, 4 and 4A). |
| **DfE and OfS Higher-Education Economists** | December 2026 solvency crisis (136 providers in deficit under OfS 2026.64; 73 at-risk providers and 15 acute-risk under NAO 9 December 2026) and OfS 2026.40 domestic TRAC deficit of £1,670 million; OfS 2026.36 zeroing out Price Groups C1.1 and C1.2; unified 14-subject bottom-up LEO cohort; Choice B Net TRAC fees and £2.77 billion Direct University Teaching Grants; Five Regulatory Guardrails and Statutory Student Credit-Portability Guarantee; January 2027 LLE modular pricing; external DfE/LEO/SLC benchmarking and backtesting. | Section 1.2(a), Section 1.2(c), Section 2.3 (Table 2.3 and Section 2.3.1), Section 2.4 (Table 2.4); Section 3 (Tables 3, 3A, 3B and 3C); Section 8.4. |
| **University Vice-Chancellors and Finance Directors** | Eliminating 100% of England's domestic teaching TRAC deficit (£13,110 per FTE 2026–27 weighted fEC) without relying on international postgraduate visas or exposing budgets to the August 2028 £925 overseas levy; yardstick benchmark fee caps plus 12% London differential; voluntary transfer of unencumbered legacy halls into the S.11001 SPTSA; zero double-counting of university TRAC against DHSC clinical placement tariffs. | Section 1.2(a), Section 1.3, Section 2.2, Section 2.3 (Table 2.3 and Section 2.3.1), Section 2.4 (Table 2.4); Sections 4 and 5 (Encumbrance Audit and Solvency Recovery). |
| **MHCLG, Local Authority and Housing Leads** | Permanent exclusion of LURA 2023 hope-value CPOs; Split-Spec S.11001 SPTSA (£84.72 billion; £83,059 per bed across 800,000 new builds, 180,000 retrofits, and 40,000 Option T3 turnkey buys); decoupled 9-year ramp; Building Safety Act Gateway 2/3 compliance; May 2026 Renters' Rights Act ANUK/Unipol PBSA exemption; four-limb summer planning clause; Ledger 2 HMO release and RO4 TA ceiling. | Section 1.2(b), Section 1.3, Section 2.2 (Table 2.2); Sections 4, 6 and 7 (Tables F0A, F0A-2, F0B, 4, 4A and 6). |
| **Parliamentarians and Select Committee Staff** | Clean 4-row cumulative policy ladder; Hybrid Option T1-B plus T3 Years 1 to 9 transition fairness without landlord rent capture; Graduate versus Non-Graduate Taxpayer (GraT and Non-GraT) incidence (£6 per non-graduate adult per year above Plan 5 to end university insolvency); abolishing the frozen £25,000 parental means-test; FE and Skills parity context; neutral 6-Lens Parliamentary Scrutiny Matrix. | Section 1.1 (Table 1.1), Section 1.2(e), Section 1.3, Section 2.3, Section 2.4; Sections 3.5, 5 and 7 (Tables F0C, 3 and 7.5). |

### Evidence Badge Legend (`[A]` to `[E]`)

| Badge | Evidentiary Standard and Analytical Epistemology | Operational Examples in RP-2 (v0.6.0) |
|---|---|---|
| **[A]** | **Statutory Law, Official Administrative Record or Audited Financial Baseline.** Directly verified from enacted primary or secondary legislation, official regulatory publications, ONS National Accounts, DfE or SLC statutory schedules, HM Treasury PES, FReM, or CBG circulars, or audited public finance returns. | OfS 2026.64 financial sustainability metrics; NAO 9 December 2026 provider-failure report; OfS Annual TRAC 2024–25 (OfS 2026.40); DfE and KPMG RR1641 2023–24 fEC (£12,317 per FTE); OfS 2026–27 SPG rates (OfS 2026.36) and 7 December 2026 consultation (OfS 2026.63); HM Treasury PES (2025) 09 (2.45% nominal), FReM 2025–26, and CBG 2026–27; OBR October 2026 EFO headroom (£15.0 billion and £24.0 billion); ONS Methodological Guide Section 5.4 and November 2025 S.11001 boundary; Renters' Rights Act 2025 and S.I. 2026/327; Building Safety Levy S.I. 2025/1236. |
| **[B]** | **Calibrated Official-Microdata Econometric, Building-Physics or Quantity-Surveyor Simulation.** Derived from the Project DELTA Fiscal Model `v0.6.0` calibrated within statutory tolerance bands against DfE July 2026 Plan 5 and Plan 2 forecasts, ONS Life Tables, UCAS 2025 and HESA 2024–25 accommodation shares, KPMG RR1641 2026–27 fEC uprating, and live 2026 UK QS/BCIS construction benchmarks. | Unified 14-subject 75,000-borrower shared-mortality Monte Carlo ladder (Tables 3, 3A and 3B); Layer 0 Plan 5 calibration (32.33% DfE RAB versus 33% target); 0.00 percentage point DfE to ONS convergence; 32% living-at-home and 68% living-away equity; Split-Spec EPC Band A/B building physics (0.15 to 1 Passivhaus marginal BCR); 3-way EPC 19°C utility grants. |
| **[C]** | **Constructed Proxy, Structured Engineering, Procurement or Institutional Delivery Model.** Grounded in live Crown Commercial Service frameworks, PWLB 50-year annuity mechanics, OfS and DHSC grant-ledger separation, and HMRC/LFS band-weighted tax-incidence calibration where administrative records are unlinked. | Constructed GraT and Non-GraT core household tax share (53.5% GraT and 46.5% Non-GraT); 14-subject English domestic entrant weights; S.11001 Split-Spec SPTSA (£84.72 billion, £83,059 per bed) and decoupled 9-year ramp; bottom-up OPEX (£1,900 National and £2,400 London across 19,000 FTEs); Choice B £2.77 billion Direct University Grants isolated from NHS LSF (£0.68 billion) and DHSC tariffs (£1.75 billion). |
| **[D]** | **Conditional Ledger 2 Spillover or Behavioural Pathway (Zero Ledger 1 Credit).** Empirically plausible secondary externalities or behavioural elasticities quarantined strictly outside Ledger 1 and subject to statutory caps. | Release of 190,000 private student HMOs into local family PRS supply; Local Authority Temporary Accommodation savings (capped at or below MHCLG RO4's £2.93 billion ceiling); restored Class N Council Tax; cognitive bandwidth attainment gains; non-market NHS, teaching, and research spillovers omitted from IFS RR1642. |
| **[E]** | **Exploratory Stress Test, Switchable Sensitivity or Permanently Excluded Design.** Bounded scenario analysis (Table 3C and Table 4A extremes), triangulated estimates where official series are unpublished, or explicitly excluded mechanisms documented strictly for transparency. | REF-FREM-SPA upper bound (26.14% RAB); REF-FREM-35 lower bound (33.85% RAB); AWE threshold indexation memo (39.82% RAB); university hall encumbrance audit (325,000 UK stock less 85,000 DBFO/PFI and 55,000 debt-encumbered); Standalone London open-market HRB PBSA (£155,000 per bed); permanent exclusion of Lifelong Probate and LURA 2023 hope-value CPOs. |

---

# Section 1: Executive Summary, the December 2026 Higher Education Crisis, Accounting Framework Split and Master 4-Layer Scorecard

## 1.0 First-Principles Design Philosophy

<span class="para-num">1.1</span> Before inspecting statutory baselines and microsimulation tables, four first-principles drivers explain why Project DELTA reconstructs English higher education finance as one coherent settlement rather than patching isolated levers (each explored in plain English across companion three-page explainers `EX-2-1` to `EX-2-4`):

1. **Immediate Student Value for Money and Permanent Public Assets (`EX-2-1`, Layer 2):** Taxpayers should not indefinitely subsidise commercial student rents through partially written-off maintenance loans while owning £0 of the buildings at the end. Adapting the non-profit Oxbridge residential endowment model delivers **immediate value for money every single year**—giving students lower annual rents (£5,100 National / £6,900 London across 40-week term-time leases) and smaller maintenance borrowing than loan-funded Private Rental Sector leases—while converting those exact rent flows into 100% debt-free public civic equity by Year 50.
2. **Legal Adulthood at 18 and Honest Fiscal Scoring (`EX-2-2`, Layer 2):** Abolishing the £25,000 parental means-testing threshold frozen since 2008 aligns student support with Section 1 of the Family Law Reform Act 1969, anchors universal living support to auditable Joseph Rowntree Foundation and Loughborough University essentials, and directly confronts the ESA 2010 statistical anomaly (D.99 versus D.75) that scores consumption loan write-offs inside Public Sector Net Investment while penalising transparent maintenance grants on the current budget.
3. **True Audited Teaching Costs Under Dual-Objective Rules (`EX-2-3`, Layer 3):** Replacing eroded flat tuition caps with audited 14-subject Net TRAC funding ends England's £1.67 billion domestic teaching deficit under co-designed **dual-objective guardrails** that prevent *both* institutional cost-plus drift *and* future political fee freezes. Taxpayer co-funding—whether delivered via targeted upfront grants in clinical and high-cost STEM fields or via back-end 9% income-contingent protection—operates as a neutral labour-market mechanism rather than a verdict on any discipline's civic or economic worth.
4. **Transparent, Predictable, Single-Ledger Social Insurance (`EX-2-4`, Layer 1):** Keeping 9% income-contingent protection and 40-year cancellation untouched while binding contractual nominal loan interest directly to HM Treasury's floating annual Public Expenditure System (PES) fair-valuation discount rate collapses Whitehall's conflicting DfE-versus-ONS subsidy ledgers into a single figure and ensures surviving full repayers neither pay a stealth surcharge nor receive a top-earner giveaway.

<span class="para-num">1.2</span> Finally, sustainable higher education finance must advance **Further Education parity** and **intergenerational sustainability** together. Alongside these university reforms, Project DELTA recommends ending HM Treasury's £700 million to £840 million annual Growth and Skills Levy top-slice and reinvesting those unspent receipts directly into restoring England's adult classroom Further Education provision—keeping post-18 pathways genuinely open on a sustainable footing for future cohorts from both graduate and non-graduate households alike.

## 1.1 Executive Summary and Master Cumulative Headline Scorecard

<span class="para-num">1.3</span> By December 2026, English higher education finance is fracturing simultaneously across five structural fault lines: university solvency, student housing affordability, graduate debt overhang, Whitehall public-accounting incoherence, and unmeasured fairness between graduate and non-graduate taxpayers. On 3 December 2026, the Office for Students confirmed in its financial sustainability update (OfS 2026.64) that a 15.3% fall in international Confirmation of Acceptance for Studies (CAS) issuance—driven by an 18.9% collapse in postgraduate international recruitment—has stripped £1.4 billion from English universities' 2026–27 income (Office for Students, 2026c) **[A]**. This revenue shock pushes 136 English providers (49% of the sector) into modelled 2026–27 operating deficit and places 73 providers (25%) under heightened regulatory watch ahead of the scheduled £925 per-overseas-student levy taking effect from August 2028 **[A]**. Six days later, the National Audit Office (NAO, 9 December 2026) reported that financially at-risk English providers have more than doubled in two years to 73 providers serving roughly 394,000 students, including 15 acute-risk providers serving 44,000 students facing potential exit within 12 months (National Audit Office, 2026) **[A]**.

<span class="para-num">1.4</span> This sector emergency exposes the structural exhaustion of England's cross-subsidy funding model. Official OfS Annual TRAC 2024–25 accounts (OfS 2026.40) confirm that Publicly Funded Teaching across England and Northern Ireland incurred a full economic cost (fEC) deficit of £1,670 million, representing 89.7% cost recovery (Office for Students, 2026b) **[A]**. Universities stayed solvent solely through a Non-Publicly Funded Teaching surplus of £3,570 million—overwhelmingly international fees—while Research ran a deficit of £5,489 million **[A]**. Commissioned by the Department for Education, KPMG's unit-cost study (RR1641, published 17 September 2026) verified a 2023–24 weighted undergraduate fEC of £12,317 per FTE (12% higher in London), which uprates by 6.5% cumulative sector inflation to £13,110 per FTE in 2026–27 prices (Department for Education and KPMG, 2026) **[A, B]**. Yet rather than closing this unit-cost gap, OfS's 2026–27 Strategic Priorities Grant (SPG) decisions (OfS 2026.36) cut total recurrent SPG to £1,252.0 million and reduced Price Group C1.1 (Nursing and Computing) and Price Group C1.2 (Creative Arts) to £0.00 per FTE (Office for Students, 2026a) **[A]**. On 7 December 2026, OfS launched a further SPG reform consultation (OfS 2026.63) proposing Teaching Excellence Framework (TEF) quality gating across ten priority disciplines, still within an unexpanded budget envelope that leaves multi-billion-pound domestic TRAC deficits unresolved (Office for Students, 2026d) **[A]**.

<span class="para-num">1.5</span> Compounding institutional distress is a hidden public-accounting fracture across Whitehall. As of December 2026, HM Treasury PES (2025) 09 sets the UK Financial Reporting Manual (FReM) financial instruments discount rate at 2.45% nominal across all horizons, expressed alongside HM Treasury's indicative nominal RPI path of 3.00% to February 2030 and 2.10% thereafter (HM Treasury, 2025a) **[A]**. Because DfE discounts projected student loan repayments at $\max(\text{intrinsic IRR}, 2.45\%\text{ nominal PES})$ under FReM 2025–26, whereas ONS discounts the exact same cash flows at each loan's contractual nominal interest rate under ESA 2010 Partitioned Loan-Transfer rules, Whitehall publishes two conflicting official subsidy metrics for every cohort **[A, B]**. On Plan 5, this creates a 2.03 percentage point DfE to ONS gap (32.33% DfE RAB versus 30.30% ONS `D.99`), while on Plan 2 it opens a 14.47 percentage point gap (38.33% DfE RAB versus 52.80% ONS `D.99`) **[B]**. Simultaneously, although Student Loans Company (SLC) FY 2025–26 disbursements of £24.73 billion split nearly evenly between tuition fee loans (£11.85 billion) and living-cost maintenance loans (£11.75 billion), ESA 2010 paragraph 20.121 classifies 100% of expected student loan write-offs as capital transfers (`D.99`) inside Public Sector Net Investment (PSNI), shielding maintenance write-offs from HM Treasury's current-budget Stability Rule while penalising direct maintenance grants inside the Public Sector Current Budget Deficit (PSCBD) (Student Loans Company, 2026b; Institute for Fiscal Studies, 2025) **[A]**.

<span class="para-num">1.6</span> This paper—**RP-2 (Document Suite v1.1; Model v0.6.0)**, Paper 2 of 4 in the Project DELTA Research Paper series—proposes a unified, fully reconciled four-layer structural overhaul engineered inside the Project DELTA Fiscal Model `v0.6.0` (69 of 69 automated pytest checks passing). Building on `v0.3.2`, this edition resolves three critical operational, legal, and national-accounts gaps verified against December 2026 baselines: (i) replacing uncalibrated Years 1 to 9 transition proposals with a **Hybrid `Option T1-B` plus `Option T3`** bridge that delivers graduate debt parity without landlord rent capture or Stability Rule breaches; (ii) rebalancing the Zero-CPO Statutory Public Trust for Student Accommodation (SPTSA) to a **Split-Spec `S.11001` Public Non-Financial Corporation (PNFC)** portfolio of **£84.72 billion (£83,059 per bed)** across 800,000 new builds, 180,000 unencumbered university hall retrofits, and 40,000 voluntary turnkey commercial acquisitions on a decoupled 9-year ramp; and (iii) integrating explicit **UK RDEL Barnett consequentials (19.86%)**, **ONS Perpetual Inventory Model (PIM) `P.51c` depreciation** offset by 40 basis points of National Loans Fund (NLF) consolidation margin and £209.5 million per year of recalibrated summer surplus, and standardized **CBG 2026–27** controls (`RDEL`, `CDEL`, `RAME`, `CAME`, `S.11001`) **[A, B, C]**.

<span class="para-num">1.7</span> The proposed reform architecture builds across a clean four-step cumulative policy ladder (locked in Table 3 of `DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md` and reproduced in Table 1.1):

1. **Layer 0 — Baseline: Current Law (Plan 5, Unaligned Accounts):** Mean cohort borrowing stands at £45,190, generating a 32.33% DfE FReM RAB against a 30.30% ONS `D.99` capital transfer share (a gap of 2.03 percentage points) and a 52.5% full repayment share **[B]**. Cohort RAB outlay totals £6.57 billion alongside £0.85 billion in status-quo OfS SPG teaching grants, yielding £7.42 billion in Total Core HE Public Subsidy and a static Non-Graduate Taxpayer (Non-GraT) tax bill of £3.45 billion (£95 per non-graduate adult) while leaving 49% of English universities in deficit **[B]**.
2. **Layer 1 — Floating PES Nominal Interest Alignment (2.45% Nominal PES Lock):** Binding contractual nominal student loan interest directly to HM Treasury's floating annual PES nominal discount rate (2.45% nominal) immediately collapses the DfE to ONS accounting wedge to 0.00 percentage points (31.29% DfE RAB equals 31.29% ONS `D.99`) and assigns an exact 0.00% RAB to every surviving full repayer **[A, B]**. Unified cohort RAB outlay falls to £6.36 billion, Total Core HE Subsidy declines to £7.21 billion, and all future annual PES resets score strictly as zero-PSNB balance-sheet revaluations (`PSNFL` only) under ONS Methodological Guide Section 5.4 **[A, B]**.
3. **Layer 2 — Zero-CPO `S.11001` Split-Spec SPTSA (£83,059 per Bed; 2.45% Real PWLB Capital Rate, 2.05% Real Consolidated External Gilt):** Incorporating an inalienable Statutory Public Trust (`S.11001` PNFC) to deliver 1,020,000 affordable student beds over a decoupled 9-year ramp at £83,059 per bed (£84.72 billion CapEx; 40-week inclusive rents locked at £127.50 per week National and £172.50 per week London under May 2026 ANUK/Unipol exempt tenancies; financed via 2.45% real PWLB capital lending / 2.05% real consolidated external gilt, distinct from the 2.45% nominal PES (2025) 09 rail applied to student loans), paired with cost-anchored maintenance and verified 68/32 living-away versus commuter equity, reduces cohort mean debt by £9,951 (22.0%) to £35,239 **[B, C]**. Unified RAB and `D.99` fall to 27.28% (0.00 percentage point gap), full repayment rises to 57.2%, unified cohort RAB outlay drops to £4.33 billion, and the static Non-GraT tax bill falls to £2.41 billion (£66 per adult) **[B, C]**. Peak Year 10 PWLB debt of £75.2 billion amortises cleanly to £0.0 billion by Year 50, moving SPTSA's PSNB contribution from a borrowing increase of £11.7 billion in Year 5 to a borrowing reduction of £2.1 billion per year in Year 10 and £3.7 billion per year in Year 50 **[C]**.
4. **Layer 3 — Choice B 14-Subject Net TRAC Tuition and Priority, Clinical and STEM Grants (Final Combined Recommended Package, `REF-FREM-40`):** Reinvesting the fiscal headroom created by Layers 1 and 2 into university solvency replaces England's flat tuition cap with Choice B 14-Subject Net TRAC pricing anchored to KPMG RR1641's £13,110 per FTE weighted 2026–27 fEC (£11,240 per year weighted fee plus £1,870 per year weighted Direct University Grant, totalling £2.77 billion per cohort and eliminating 100% of England's domestic teaching deficit) **[B, C]**. Targeted upfront grants reduce Nursing and Midwifery fees to £4,500 per year and Allied Health fees to £5,500 per year while funding Medicine, Engineering, Sciences, and Computing at full Net TRAC, whereas non-priority subjects charge 100% Full Net TRAC fees backed by five statutory anti-inflation regulatory guardrails **[B, C]**. Layer 3 finishes with mean graduation debt of £38,925 (£6,265 lower than Plan 5 and £13,075 lower than Plan 2), a unified DfE RAB and ONS `D.99` of 29.50% (0.00 percentage point gap; 0.00% surviving full-repayer RAB), a 55.2% full repayment share, £5.17 billion in unified RAB outlay, and £7.94 billion in Total Core HE Public Subsidy (81.8% graduate-funded share) **[B, C]**. The static Non-GraT tax bill settles at £3.69 billion (£101 per non-graduate adult per year)—just £6 per adult per year above Plan 5 to end university insolvency permanently **[B, C]**.

### Table 1.1: RP-2 Master Headline Scorecard — Clean 4-Layer Cumulative Policy Waterfall (Locked Table 3), Clinical and Taxpayer Memos, and `S.11001` SPTSA 50-Year Milestones (Locked Table 4) (Constant 2026 Prices)

#### Panel A: Clean 4-Step Cumulative Recommended Policy Ladder — Unified 14-Subject 75,000-Borrower Cohort (450,000 English FT UG Entrants; Floating 2.45% Nominal PES (2025) 09 Valuation; RPI Threshold Default)

| Cumulative Policy Layer | Mean Debt (£) | DfE FReM RAB (%) | ONS D.99 Transfer (%) | DfE-ONS Gap (pp) | Full Repay (%) | Unified Cohort RAB Outlay (£bn) | Direct Uni Grants (£bn) | Total Core HE Subsidy (£bn) | Graduate-Funded Share (%) | Static Non-GraT Bill (£bn) | Static Non-GraT per Adult (£/adult) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Layer 0 — Baseline: Current Law (Plan 5, Unaligned Accounts, 3.00%→2.10% Nom. RPI) | 45,190 | 32.33 | 30.30 | -2.03 | 52.5 | 6.57 | 0.85 | 7.42 | 83.7 | 3.45 | 95 |
| Layer 1 — + Floating PES Nominal Interest Alignment (2.45% Nom. PES (2025) 09 Lock) | 45,190 | 31.29 | 31.29 | 0.00 | 51.0 | 6.36 | 0.85 | 7.21 | 84.2 | 3.35 | 92 |
| Layer 2 — + Statutory Public Trust PBSA (Split-Spec S.11001 SPTSA £83,059/bed, 2.45% Nom. PES Rail) | 35,239 | 27.28 | 27.28 | 0.00 | 57.2 | 4.33 | 0.85 | 5.18 | 85.6 | 2.41 | 66 |
| Layer 3 — + Net TRAC Fees & Priority/Clinical/STEM Grants (Choice B — Final Package, REF-FREM-40) | 38,925 | 29.50 | 29.50 | 0.00 | 55.2 | 5.17 | 2.77 | 7.94 | 81.8 | 3.69 | 101 |
| Memo — Live Plan 2 (2026-27 £29,385/£52,885 Freeze to Apr 2030, 6.00% Nom. Cap) | 52,000 | 38.33 | 52.80 | +14.47 | 19.3 | 8.97 | 0.85 | 9.82 | 81.2 | 4.57 | 125 |

#### Panel B: Zero-Double-Counting Clinical Ledgers, Graduate and Non-Graduate Taxpayer Incidence, and Dynamic Parity Anchors

| Analytical Memo Ledger or Fairness Benchmark | Locked v0.6.0 Value | Scope, Sensitivity Corridor and Empirical Anchor | Badge |
|---|---|---|---|
| **Clinical Ledger 3: NHS LSF Direct Student Maintenance Grants** | £0.68bn per cohort | Paid directly to Nursing, Midwifery and eligible clinical AHP students (3 study years); held constant outside University TRAC and Core HE Subsidy. | [A, C] |
| **Clinical Ledger 4: DHSC Clinical Placement Tariffs** | £1.75bn per cohort | Range £1.75bn to £1.79bn including MFF; paid directly to NHS Trusts and GP practices for Med/Dent, Nursing and AHP placements; excluded from Uni TRAC. | [A, C] |
| **UK Graduate Share and Constructed Core Tax Share ($\alpha_{\text{gen}}$)** | 32.9% Adults; 53.5% GraT and 46.5% Non-GraT | UK Adults 16+ RQF Level 6+ equals 32.9%; Core Household Taxes (IT 59.5%, Emp NICs 50.3%, VAT 43.6%) equal 53.5% GraT (48.8% to 57.1%) and 46.5% Non-GraT (42.9% to 51.2%) across 36.5m Non-GraT adults. | [C] |
| **IFS June 2026 Dynamic Lifetime Exchequer Return (RR1642)** | 59% Net Positive and 41% Net Loss | Mean £75,000 and Median £24,000 net lifetime Exchequer surplus per graduate (Green Book discounted; under 25% loss undiscounted; excludes non-market NHS, teaching and research spillovers). | [A] |
| **IFS Jan 2026 Upfront Post-16 Public Subsidy Parity** | £16,000 FE; £23,700 FE plus App; £30,863 Plan 5 | Per-learner gross upfront post-16 subsidy; adult classroom funding remains 54% below 2010–11 while HM Treasury retains £700m to £840m Growth and Skills Levy surplus. | [A, B] |

#### Panel C: Zero-CPO Split-Spec `S.11001` SPTSA 50-Year Capital and Declining-Debt Milestones (Locked Table 4 — 1,020,000 Beds at £83,059 per Bed, £84.72bn Total CapEx)

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| Horizon | Cumulative Active Beds | Gross CapEx (£bn) | NOI after Sinking (£bn) | PIM P.51c (£bn) | Consolidated Gilt Interest (£bn) | Closing PWLB Debt (£bn) | SPTSA PSCBD (£bn) | SPTSA PSNB (£bn) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Year 1 | 150,000 | 3.2 | 0.2 | neg | 0.0 | 3.0 | -0.3 | +2.9 |
| Year 5 | 603,000 | 13.3 | 1.7 | 0.7 | 0.6 | 41.9 | -0.9 | +11.7 |
| Year 10 | 1,020,000 | 0.0 | 3.2 | 1.3 | 1.6 | 75.2 | -1.2 | -2.1 |
| Year 15 | 1,020,000 | 0.0 | 3.2 | 1.3 | 1.4 | 68.0 | -1.4 | -1.6 |
| Year 20 | 1,020,000 | 0.0 | 3.2 | 1.3 | 1.3 | 60.0 | -1.6 | -2.3 |
| Year 25 | 1,020,000 | 0.0 | 3.2 | 1.7 | 1.1 | 50.8 | -1.3 | -2.5 |
| Year 50 | 1,020,000 | 0.0 | 3.2 | 1.7 | 0.0 | 0.0 | -2.4 | -3.7 |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Tables 3 and 4). Calibration check on unified 14-subject cohort with statutory mortality active: Layer 0 Plan 5 Mean Debt £45,190, DfE FReM RAB 32.33% (target 33% ± 1.5pp), ONS D.99 30.30%, Full Repayment 52.5%, Decile 1 Repayment 6.8% (£3,252 in 2026 prices). Surviving Full-Repayer RAB Verification: Layer 1 = 0.00%, Layer 3 = 0.00%. Ledger 1 credits strictly 0.0 (£ billion) unverified prevention or HMO-release offsets.*

---

## 1.2 Diagnosing the Five Structural Failures of English Higher Education Finance in December 2026

<span class="para-num">1.8</span> Reconstructing higher education finance credibly requires diagnosing why incremental tuition upratings, sporadic teaching-grant reallocations, and ad-hoc threshold freezes have failed simultaneously across university balance sheets, student living budgets, graduate labour markets, public-sector accounting frameworks, and taxpayer legitimacy. Five interlocking structural failures define England's December 2026 baseline.

### (a) Institutional Insolvency, Domestic TRAC Deficits and the Collapse of International Cross-Subsidies

<span class="para-num">1.9</span> English higher education is enduring its deepest structural solvency shock since the 1992 abolition of the binary divide. In its Financial Sustainability Update of 3 December 2026 (OfS 2026.64), the Office for Students confirmed that the post-2017 international postgraduate tuition cross-subsidy model has broken mechanically (Office for Students, 2026c) **[A]**. Across the 2026–27 recruitment cycle, international CAS issuance contracted by 15.3% overall, driven by an 18.9% slump in postgraduate international enrolments following tightened dependent-visa rules and higher skilled-worker sponsorship thresholds **[A]**. This shock has wiped £1.4 billion off English universities' 2026–27 income, pushing 136 English providers (49% of the sector) into modelled operating deficit and placing 73 providers (25%) under heightened regulatory watch ahead of the scheduled £925 per-overseas-student levy taking effect from August 2028 **[A]**.

<span class="para-num">1.10</span> Six days later, on 9 December 2026, the National Audit Office report *Planning for provider failure in the higher education market* confirmed the acute operational severity of this distress (National Audit Office, 2026) **[A]**. Financially at-risk English providers have more than doubled in two years from 30 in November 2024 to 73 in November 2026, affecting roughly 394,000 students (19% of the sector) **[A]**. Within that group, 15 providers face acute financial concerns with potential market exit within 12 months, exposing 44,000 students to stranded loan debt without a final qualification while DfE's failure playbook and OfS Condition C6 student-protection reforms remain incomplete **[A]**.

<span class="para-num">1.11</span> Official Transparent Approach to Costing (TRAC) accounts prove that international recruitment volatility merely exposed a chronic domestic teaching deficit. In *Annual TRAC 2024–25* (OfS 2026.40), the 128 England and Northern Ireland higher education institutions recorded £14,492 million in Publicly Funded Teaching income against £16,163 million in audited full economic costs—a domestic teaching deficit of £1,670 million at 89.7% cost recovery (Office for Students, 2026b; UKRI, 2026) **[A]**. Across all 150 UK institutions, the domestic teaching deficit reached £1,996 million at 89.2% recovery **[A]**. To survive, universities relied on a £3,570 million Non-Publicly Funded Teaching surplus (147.0% recovery, overwhelmingly international fees) to cross-subsidise both domestic teaching and a £5,489 million Research deficit (66.6% recovery) **[A]**.

<span class="para-num">1.12</span> KPMG's DfE-commissioned unit-cost audit (RR1641, published 17 September 2026) quantifies the per-student unit-cost breach beneath these aggregates. Across English universities in 2023–24, weighted full-time undergraduate fEC averaged £12,317 per FTE (and 12% higher in London), spanning £19,986 per FTE in Medicine, Dentistry and Veterinary Sciences down to £9,475 per FTE in Law—meaning even England's lowest-cost classroom discipline already exceeded the £9,250 tuition cap in 2023–24 (Department for Education and KPMG, 2026) **[A]**. Uprating RR1641's 2023–24 baseline by 6.5% cumulative sector cost inflation to 2026–27 places England's weighted undergraduate fEC at £13,110 per FTE, exceeding the £9,790 fee cap by £3,320 per FTE before direct teaching grants **[A, B]**.

<span class="para-num">1.13</span> Yet central teaching grant policy moved in reverse during 2026. In *Funding for 2026–27: Decisions and allocations* (OfS 2026.36), OfS cut FY 2026–27 recurrent SPG funding by £50.9 million to £1,252.0 million, completely zeroing out Price Group C1.1 (Nursing, Computing, and Architecture: £0.00 per FTE) and Price Group C1.2 (Creative and Performing Arts: £0.00 per FTE) while cutting Price Groups A and B by 4.4% (Office for Students, 2026a) **[A]**. Weighted across the 450,000 entering cohort, status-quo OfS High-Cost Subject Funding plus Nursing, Midwifery and Allied Health supplements provide just £599 per FTE (£0.85 billion per cohort) **[A, B]**. Although OfS's 7 December 2026 consultation (OfS 2026.63) proposes reshaping SPG from 2027–28 around TEF quality gating and ten priority CAH2 disciplines, operating within an unexpanded budget envelope leaves multi-billion-pound domestic TRAC deficits intact **[A]**.

### (b) The Student Maintenance, Private Rent Extraction and May 2026 Renters' Rights Act Tenure-Divergence Crisis

<span class="para-num">1.14</span> While universities battle structural unit-cost deficits, undergraduates face severe personal liquidity compression caused by archaic parental means-testing, commercial rent extraction, thermally substandard private housing, and a major statutory split in student tenancy law.

<span class="para-num">1.15</span> First, English student support regulations maintain a direct statutory contradiction with Section 1 of the Family Law Reform Act 1969, which confers full legal majority at age 18 **[A]**. Under the *Education (Student Support) Regulations*, unmarried undergraduates aged 18 to 24 remain assessed as parental dependants above a nominal household residual income threshold frozen at £25,000 since 2008 (House of Commons Library, 2026c) **[A]**. Even after a 2.7% nominal uplift for AY 2026–27 sets maximum full-time undergraduate maintenance loans at £9,118 living with parents, £10,830 living away outside London, and £14,135 living away in London, aggressive means-taper reductions leave actual average paid maintenance loans near £7,771 per year, generating an average £502 per month living-cost shortfall (Department for Education, 2026d; House of Commons Library, 2026c) **[A, B]**. Working parents earning £55,000 combined household income face an unlegislated, legally unenforceable Expected Parental Contribution exceeding £4,500 per year out of post-tax pay (Sutton Trust, 2025) **[B]**.

<span class="para-num">1.16</span> Second, commercial student accommodation absorbs an unsustainable share of student maintenance lending while delivering zero public asset accumulation. Outside London, Unite Students (H1 2026) reports an average regional PBSA rent of £190 per week and confirms that commercial new regional builds require at least £230 per week to clear private viability hurdles (Unite Group, 2026) **[A, B]**. In London, Unipol and HEPI (Report 182) recorded a £295 per week all-PBSA average (£13,595 per year over 45.1 weeks), spanning university en-suites at £226 per week, private direct-let en-suites at £341 per week, and private direct-let studios at £462 per week (Unipol and HEPI, 2024) **[A, B]**.

<span class="para-num">1.17</span> Third, students priced out of commercial PBSA into private Houses in Multiple Occupation (HMOs) face acute physical energy poverty. English Housing Survey SAP 10.2 data confirm that 72% of private student HMOs sit in Energy Performance Certificate (EPC) Bands D to G, imposing tenfold higher thermal space-heating loads than modern low-energy housing (MHCLG, 2026) **[A]**. Facing depleted maintenance budgets, 58% of private HMO students ration winter heating below 16°C—breaching both the 18°C physiological safety floor (World Health Organization, 2018; UK Health Security Agency, 2025) and the 19°C sedentary cognitive study standard—while roughly two-thirds of undergraduates work 13 to 19 hours per week in late-night shift jobs, imposing a measurable Cognitive Bandwidth Tax (Mullainathan and Shafir, 2013; HEPI and Advance HE, 2026) **[A, B, D]**.

<span class="para-num">1.18</span> Fourth, live statutory housing law has introduced a decisive tenure divergence since 1 May 2026. Under the Renters' Rights Act 2025 and the Student Accommodation (Miscellaneous Provisions) (England) Regulations 2026 (S.I. 2026/327), university-owned halls and qualifying PBSA developments providing 15 or more bed spaces accredited under an approved statutory code (such as the ANUK/Unipol National Code) remain exempt from Assured Periodic Tenancies and retain fixed-term common-law academic tenancies (MHCLG, 2026) **[A]**. Conversely, off-street private student HMOs converted automatically to Assured Periodic Tenancies on 1 May 2026, increasing small-landlord exit pressures precisely as commercial PBSA new-build starts collapsed to 2,004 beds in Q1 2026 (Cushman and Wakefield, 2026) **[A, B]**.

### (c) The Plan 2 versus Plan 5 Debt Overhang, Nominal Freezes and January 2027 LLE Modular Pricing Mismatch

<span class="para-num">1.19</span> England's statutory income-contingent loan (ICR) landscape combines steep debt burdens with arbitrary cross-cohort divergence. Statutory undergraduate tuition caps rose 2.71% to £9,790 in 2026–27 and rise 2.68% to £10,050 from 1 August 2027, while classroom-based foundation years remain frozen at £5,760 (Department for Education, 2025; House of Commons Library, 2026a) **[A]**. Simultaneously, the statutory repayment terms confirmed by DfE and SLC on 12 November 2026 and enacted under the *Education (Student Loans) (Repayment) (Amendment) (No. 2) Regulations 2026* lock borrowers into three contrasting distortions (Department for Education, 2026a; Student Loans Company, 2026a) **[A]**:

* **Plan 5 (Post-August 2023 UG Entrants and January 2027 LLE Learners):** Carries a 40-year repayment horizon, a 9.0% deduction rate above £25,000 (rising by RPI to £26,025 on 6 April 2027), and contractual nominal interest equal to RPI (4.10% nominal in 2026/27, modelled over the lifecycle along HM Treasury's indicative nominal RPI path of 3.00% to February 2030 and 2.10% thereafter) **[A]**. Calibrated in Project DELTA `v0.6.0` on the unified 14-subject cohort (mean borrowing £45,190), Plan 5 records a 32.33% DfE FReM RAB (£6.57 billion per cohort) and a 52.5% full repayment share, shifting £20,000 to £30,000 in additional lifetime repayments onto lower-middle earners (Institute for Fiscal Studies, 2026a) **[A, B]**.
* **Plan 2 (2012 to 2023 UG Entrants):** Under the 2026 (No. 2) Regulations, lower and upper repayment thresholds are frozen nominally at £29,385 and £52,885 through 5 April 2030 while contractual nominal interest runs up to the 6.00% nominal 2026/27 cap over a 30-year write-off term **[A]**. Evaluated in Project DELTA `v0.6.0` (mean debt £52,000), Plan 2 records a 38.33% DfE FReM RAB (£8.97 billion per cohort) and just 19.3% full repayment, leaving 80.7% of borrowers never clearing their balance **[B]**.
* **Plan 3 Postgraduate Loans and the January 2027 LLE Launch:** Plan 3 postgraduate Master's loans remain frozen nominally at £21,000 (up to 6.00% nominal cap), stacking a 6.0% marginal deduction atop the 9.0% undergraduate rate **[A]**. Meanwhile, the Lifelong Learning Entitlement (LLE) launches on 1 January 2027 on statutory Plan 5 terms (480 credits; £39,160 four-year equivalent entitlement) **[A]**. Because LLE inherits England's flat tuition ceiling without subject-tiered Net TRAC modular pricing, universities and colleges lose money on every 30-credit technical engineering, robotics, or healthcare module they offer **[B, C]**.

### (d) The Dual Accounting Framework Divide and Maintenance-Loan Fiscal Illusion

<span class="para-num">1.20</span> The fourth structural failure sits directly inside HM Treasury and ONS public-accounting rules, where two classification wedges obscure true higher education subsidies and bias Whitehall against transparent maintenance grants.

<span class="para-num">1.21</span> First, DfE financial reporting and ONS National Accounts produce two conflicting official subsidy metrics for every student loan cohort. As of December 2026, HM Treasury PES (2025) 09 sets the UK FReM financial instruments discount rate at 2.45% nominal across all horizons (HM Treasury, 2025a) **[A]**. Derived from a backward-looking 10-year rolling average of roughly 15-year nominal UK gilt yields, this 2.45% nominal rate lags live UK sovereign gilt yields (4.50% nominal 10-year and 5.30% nominal 30-year in OBR March 2026, with 10-year yields trading near 5.20% by end-November 2026) and HM Treasury's IAS 37 general provisions curve (3.64% to 5.32% nominal) by more than two percentage points (OBR, 2026a; Bank of England, 2026) **[A]**. Under FReM 2025–26 Chapter 8 Table 8.2, DfE discounts projected repayments at $\max(\text{intrinsic IRR}, 2.45\%\text{ nominal PES})$ and records day-1 fair-value losses inside Resource AME (`RAME` under CBG 2026–27) **[A]**. Conversely, ONS discounts the exact same cash flows at each loan's contractual nominal interest rate under ESA 2010 paragraph 20.121 to split outlay into a recoverable `F.4` Modified Loan Balance and an upfront `D.99` capital transfer in PSNI (Office for National Statistics, 2020) **[A]**. Whenever contractual nominal interest diverges from 2.45% nominal, DfE RAB and ONS `D.99` diverge mechanically: Plan 5 opens a 2.03 percentage point wedge (32.33% DfE RAB versus 30.30% ONS `D.99`), while Plan 2 opens a 14.47 percentage point wedge (38.33% DfE RAB versus 52.80% ONS `D.99`) **[A, B]**.

<span class="para-num">1.22</span> Second, UK National Accounts embed a severe ESA 2010 Maintenance-Loan Fiscal Illusion. In FY 2025–26, SLC disbursements totalled £24.73 billion, split between £11.85 billion (47.9%) in tuition loans and £11.75 billion (47.5%) in maintenance loans, alongside just £0.04 billion (0.2%) in direct maintenance grants (Student Loans Company, 2026b) **[A]**. Yet ESA 2010 paragraph 20.121 classifies 100% of expected student loan write-offs—including living-cost maintenance loans—as capital transfers (`D.99`) inside PSNI, shielded from HM Treasury's Stability Rule, whereas ESA 2010 paragraph 4.138(g) classifies direct maintenance grants as current transfers (`D.759`) inside PSCBD **[A]**. Replacing £1.00 of expected-to-be-written-off maintenance loan with £1.00 of direct maintenance grant leaves cash outflow (CGNCR), graduate repayments, and PSNB unchanged, yet artificially worsens PSCBD by £1.00 while improving PSNI by £1.00 **[A]**.

### (e) The Unmeasured Graduate versus Non-Graduate Taxpayer Fairness Blind Spot and Post-16 FE Parity Gap

<span class="para-num">1.23</span> The fifth structural failure is political-economic: UK higher education debates routinely assert or dismiss "non-graduates subsidising graduates" without grounding the claim in verified tax-incidence data, dynamic lifetime fiscal returns, or post-16 Further Education (FE) funding parity.

<span class="para-num">1.24</span> Three empirical findings verified in RP-2's empirical audit overturn crude shortcuts:

1. **Refuting the Headcount Fallacy via Progressive Tax Incidence:** Combining ONS Census 2021, Skills England and DfE Graduate Labour Market Statistics 2024, and House of Commons Library CBP-10365 establishes that 32.9% of all UK adults aged 16 and over hold RQF Level 6 or higher degrees, leaving 67.1% (36.5 million adults) as Non-Graduates (ONS, 2023; Skills England, 2025; House of Commons Library, 2026b) **[A, C]**. Mapping HMRC's July 2026 marginal Income Tax bands (Tables 2.4 and 2.5) onto DfE GLMS 2024 employment and high-skilled occupation shares, weighted by FY 2025–26 revenue anchors (£323 billion Income Tax, £70 billion Employee NICs, £175 billion VAT), indicates that graduates pay an estimated 59.5% of Income Tax, 50.3% of Employee NICs, 43.6% of Household VAT, and **53.5% of Combined Core Household Taxes** (sensitivity 48.8% to 57.1%), placing the **Non-Graduate Taxpayer (Non-GraT) share at 46.5%** (sensitivity 42.9% to 51.2%) **[C]**. Assuming a 67.1% non-graduate headcount pays 67.1% of general-tax higher education subsidies commits a 20.6 percentage point Headcount Fallacy.
2. **Dynamic Lifetime Returns versus the 41% Net-Loss Tail (IFS June 2026, RR1642):** Britton, Ogden, Ornadel and Waltmann estimate that 59% of English undergraduate degrees generate a net lifetime Exchequer surplus—averaging £75,000 mean and £24,000 median per graduate (Green Book discounted)—while 41% generate a net Exchequer loss (under 25% undiscounted) (IFS and DfE, 2026) **[A]**. Crucially, IFS explicitly states that its ledger excludes non-market public-service value such as NHS clinical care, school teaching, and university research spillovers **[A]**.
3. **The Post-16 Further Education and Adult-Skills Parity Gap (IFS January 2026):** Per-learner gross upfront post-16 public subsidy stands at £16,000 for a 16–18 FE-only learner and £23,700 for an FE-plus-apprenticeship route, compared with £30,863 for an A-level-to-degree Plan 5 entrant prior to lifetime tax returns (Institute for Fiscal Studies, 2026b) **[A, B]**. Real adult classroom education spending in England sits 54% below 2010–11, while HM Treasury retained nearly £840 million in unspent employer Apprenticeship Levy receipts in 2024–25 and projects a £700 million Treasury top-slice under the August 2026 Growth and Skills Levy **[A]**.

---

## 1.3 Scope Boundaries, Prospective Remit, Explicit Design Exclusions and Cross-Pillar Integration

<span class="para-num">1.25</span> Disciplined public finance requires stating explicitly what RP-2 proposes to reform, which mechanisms are permanently excluded, and how RP-2 integrates with RP-1, RP-3, and RP-4 without double-counting spending or tax revenue.

### Prospective Cohort Remit and Legacy Stock Grandfathering

<span class="para-num">1.26</span> This paper examines reforming prospective English-domiciled full-time entering undergraduate cohorts (450,000 entrants per year, scaling across the active 1,500,000 full-time student population comprising 1,350,000 undergraduates and 150,000 taught postgraduates), alongside modular adult learners transitioning onto subject-tiered Net TRAC pricing under the January 2027 Lifelong Learning Entitlement **[A, B]**. Existing Plan 1, Plan 2, Plan 3, and pre-reform Plan 5 loan contracts are grandfathered prospectively rather than retroactively altered. Any discretionary legacy Plan 2 relief (such as unfreezing thresholds ahead of April 2030) must be legislated and financed transparently as a separate fiscal decision inside RP-4's headroom.

### Permanent Design Exclusions: Zero Lifelong Probate and Zero LURA 2023 Hope-Value CPOs

<span class="para-num">1.27</span> Project DELTA permanently excludes two high-friction mechanisms explored in earlier prototypes:

1. **Permanent Exclusion of Lifelong Probate Estate Recovery:** Every active arm in `v0.6.0` enforces statutory cancellation at death with **£0.00 estate recovery**, eliminating late-life actuarial inversion against social-care drawdown, regressive lower-decile estate incidence, and HMCTS probate administration friction **[A, B, E]**.
2. **Permanent Exclusion of LURA 2023 s.190 Hope-Value Compulsory Purchase Orders (CPOs):** All SPTSA land assembly proceeds strictly through voluntary intergovernmental public-land transfers, voluntary university hall transfers, and voluntary open-market brownfield or turnkey commercial acquisitions—eliminating Upper Tribunal Lands Chamber litigation and ECHR Protocol 1 Article 1 compensation delays **[B, C, E]**.

### Cross-Pillar Integration Across RP-1, RP-3 and RP-4 (Consolidated Table 1 and Table 1A Verification)

<span class="para-num">1.28</span> All Ledger 1 flows from RP-2 integrate directly into Project DELTA's unified public finance architecture (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Tables 1 and 1A) with strict non-overlapping boundaries:

* **Interface with RP-1 (Universal Credit and Household Subsistence Floor):** Full-time students sit outside DWP's £87.65 billion 2026/27 Great Britain Universal Credit perimeter (reconciled to £0.00 residual in Table 2A) **[A]**. RP-2's cost-anchored student living and 3-way EPC 19°C utility grants form the exact parallel subsistence floor for the 1.50 million full-time student population, with targeted childcare and disability passporting coordinated cleanly for dual-eligible mature student parents **[A, B]**.
* **Interface with RP-3 (Preventative Mortgage Protection — Option 2B Primary Lead):** RP-2 and RP-3 share the identical discrete-time income-contingent repayment kernel (including RP-3's 11% combined undergraduate-ICR stacking cap) and identical HM Treasury PES (2025) 09 2.45% nominal discounting standard, under which RP-3 Option 2B's 116,797 Gate 1 claims (123,397 Dual-Gate) achieve a 5.57% ex-admin PES FReM RAB (94.43% PV recovery) and a 3.98% break-even TA prevention hurdle on £90.7m Gate 1 Managed OBC **[B]**. Both papers obey the identical Dual-Ledger firewall: **£0.0 billion** of TA or HMO-release offsets are credited in Ledger 1, and combined Ledger 2 High TA savings remain strictly capped at or below MHCLG RO4's £2.93 billion national ceiling (£0.44 billion in Year 1 rising to £2.87 billion in Year 50, Table 6) **[A, D]**.
* **Interface with RP-4 (Unified Fiscal Envelope, Explicit UK RDEL Barnett and Consolidated Stability Rule Check):** Propagating `v0.6.0`'s complete realism upgrades—incremental Choice B Direct University Teaching Grants (£1.92 billion per cohort), explicit **UK RDEL Barnett consequentials (19.86%, adding £1.01 billion in Year 5)**, **Hybrid `Option T1-B`** transition credits (£0.103 billion Year 5 PSCBD and £0.57 billion Year 5 `D.99` PSNI), and **`S.11001` Split-Spec SPTSA** (£84.72 billion CapEx, PIM `P.51c` depreciation, and 40 bps NLF consolidation)—into RP-4's consolidated scorecard confirms robust Stability Rule compliance. Under the active UK consolidated lead **`portfolio_a_plus`** (£33.0 billion mature yield; £8.54 billion Year 1 cash; Track B bridge £12.5 billion in Year 1 with hard sunset at Year 4), consolidated Year 5 Post-Tax PSCBD achieves a **current-budget surplus of £0.83 billion** (£0.8 billion rounded in Table 1), widening to a surplus of £1.6 billion in Year 10 and £3.1 billion in Year 50, while consolidated Post-Tax PSNB transitions from a borrowing increase of £11.4 billion in Year 5 to permanent borrowing reductions of £3.3 billion in Year 10 and £5.3 billion in Year 50 **[B, C]**. Under the co-lead **`portfolio_b`** (£32.7 billion mature yield), Year 5 Post-Tax PSCBD achieves a **current-budget surplus of £0.57 billion** (£0.6 billion rounded in Table 1A) **[B, C]**. Consolidated incremental `PSNFL` as a share of GDP stands at 2.05% in Year 5 and 2.64% in Year 10 under `portfolio_a_plus` (2.00% to 2.63% under `portfolio_b`), while retiring 100% of SPTSA PWLB debt to £0.0 billion by Year 50 **[B, C]**.

---

# Section 2: The Four-Layer Reform Architecture — Floating PES Alignment, `S.11001` Split-Spec SPTSA, Choice B 14-Subject Net TRAC and Cost-Anchored 68/32 Equity

<span class="para-num">2.1</span> Solving English higher education's five structural failures simultaneously requires sequencing four interlocking layers so that each layer resolves a distinct distortion before the next builds upon its fiscal headroom. Layer 1 unifies Whitehall's broken public-accounting split; Layer 2 breaks commercial rent extraction through a strictly non-CPO `S.11001` Statutory Public Trust paired with a non-inflationary Years 1 to 9 transition bridge; Layer 3 restores 100% domestic university TRAC solvency through Choice B subject-tiered pricing and five anti-inflation regulatory guardrails; and Section 2.4 locks in cost-anchored maintenance, itemised Component 1 living and commuter transport baskets, verified 68/32 equity, and zero-double-counting clinical ledgers.

---

## 2.1 Layer 1 — Floating PES (2025) 09 Nominal Interest Alignment (2.45% Nominal) and Unifying DfE ARA with ONS National Accounts

<span class="para-num">2.2</span> Layer 1 addresses England's dual public-accounting fracture at its mathematical root: the arbitrary wedge between the contractual nominal interest rate charged to student borrowers ($i_t$) and HM Treasury's published PES financial instruments nominal discount rate ($d_t$).

### Mathematical Proof of Exact DfE to ONS Convergence ($i_t \equiv d_t = 2.45\%$ Nominal)

<span class="para-num">2.3</span> Consider a student loan cohort with initial nominal outlay $L_0$ generating expected annual nominal repayments $\{R_1, R_2, \dots, R_T\}$ over write-off horizon $T$. Under ONS's Partitioned Loan-Transfer methodology (ESA 2010 paragraph 20.121; MGDD 2022 Chapter 4.8), ONS discounts $\{R_t\}$ strictly at the loan's contractual nominal interest rate path $\{i_1, \dots, i_T\}$, defining $D_t^{(i)} = \prod_{k=1}^{t} (1 + i_k)^{-1}$ to partition every £1 of outlay into a recoverable `F.4` Modified Loan Balance ($MLB_0$), an upfront `D.99` Modified Loan Cancellation capital transfer ($MLC_0$), and `D.41` Modified Interest ($MI_t$) (Office for National Statistics, 2020) **[A]**:

$$MLB_0 = \sum_{t=1}^{T} R_t \cdot D_t^{(i)}, \qquad MLC_0 = L_0 - MLB_0, \qquad \text{ONS D.99 Transfer Share} = \frac{MLC_0}{L_0}$$

<span class="para-num">2.4</span> Simultaneously, under FReM 2025–26 Chapter 8 Table 8.2 (IFRS 9 Interpretation 4), DfE discounts the identical nominal cash repayment stream $\{R_t\}$ using HM Treasury's PES (2025) 09 financial instruments nominal discount rate $d_t = 2.45\%$ nominal, defining $D_t^{(d)} = \prod_{k=1}^{t} (1 + d_k)^{-1}$ and $FV_0^{\text{DfE}} = \min\!\left(L_0, \sum_{t=1}^{T} R_t \cdot D_t^{(d)}\right)$ (HM Treasury, 2025b; Department for Education, 2026c) **[A]**. The accounting wedge between the two agencies is therefore $(FV_0^{\text{DfE}} - MLB_0) / L_0$.

<span class="para-num">2.5</span> Layer 1 resolves this split by legislating that reformed English student loans charge HM Treasury's **floating annual PES financial instruments nominal discount rate** ($i_t \equiv d_t = 2.45\%$ nominal under PES (2025) 09). Setting $i_t \equiv d_t$ in every period $t$ forces $D_t^{(i)} \equiv D_t^{(d)}$ identically. Abstracting from DfE's separate operational deduction for modelled collection costs, two exact theorems follow:

1. **Exact Collapse into One Unified Public Subsidy Metric (0.00 Percentage Point Gap):** Because no income-contingent borrower can ever repay more than their contractual balance compounded at $i_t$, $\sum_{t=1}^{T} R_t \cdot D_t^{(i)} \le L_0$ holds for every borrower. Substituting $D_t^{(d)} \equiv D_t^{(i)}$ forces $FV_0^{\text{DfE}} \equiv MLB_0$ identically, permanently eliminating uncapped negative RAB cross-subsidies and merging DfE FReM RAB and ONS `D.99` to 31.29% in Layer 1 and 29.50% in Layer 3 (**0.00 percentage point gap**) **[A, B]**.
2. **Exact 0.00% RAB and 0.00% `D.99` Transfer for Every Surviving Full Repayer:** For any surviving borrower who clears their loan in full at period $t^* \le T$, terminal amortisation implies $FV_0^{\text{PES}} = MLB_0 = L_0$ identically regardless of repayment speed—verified in Project DELTA `v0.6.0` at **0.00%** across all surviving full repayers in Layers 1 and 3 **[B]**. Every remaining penny of positive RAB or `D.99` therefore represents transparent income-contingent credit insurance for lower-earning graduates.

### Why Floating Annual PES-Linked Rates Dominate Cohort-Fixed Rates, Gilt-Lag Disclosure and Two-Track ESA 2010 Reform

<span class="para-num">2.6</span> Worked cash-flow verification under a 100 basis point upward PES shock (2.45% to 3.45% nominal) confirms that a **floating annual PES-linked rate** strictly dominates cohort-fixed locking: it preserves a £0 DfE to ONS gap permanently, immunises full-repayer fair value at par ($\Delta FV = £0$), protects monthly PAYE deductions (which depend solely on income above the £25,000 threshold), and preserves inter-cohort horizontal equity **[A, B]**. Crucially, under **ONS Methodological Guide Section 5.4** and **ESA 2010 paragraph 6.61** (corroborated by OBR October 2026), routine annual PES resets on a pre-legislated floating PES-linked loan score strictly as **zero-PSNB balance-sheet revaluations (`PSNFL` only)**, mirroring **CBG 2026–27** `RAME` ringfencing with zero hit to `RDEL` limits (Office for National Statistics, 2020; HM Treasury, 2026b) **[A]**.

<span class="para-num">2.7</span> Two candid disclosures and one parallel legacy recommendation accompany Layer 1. First, HM Treasury's 2.45% nominal PES (2025) 09 rate is a backward-looking 10-year rolling average of roughly 15-year nominal UK gilts that lags live 2026 sovereign borrowing costs (4.50% to 5.30% nominal) by over two percentage points; as higher 2022 to 2026 yields roll into the 10-year window, the floating PES rate will drift upward smoothly without requiring emergency legislation **[A, B]**. Second, to cure the ESA 2010 `D.99` Capital versus `D.75` Current maintenance-loan fiscal illusion, this worked alternative models a two-track institutional reform: (1) an immediate domestic **OBR Maintenance-Loan `D.99` PSCBD Memorandum Line**, and (2) UK leadership in the **IMF GFSM and post-2025 SNA/ESA/MGDD revision cycle** to retain `D.99` Capital strictly for tuition fee write-offs while reclassifying living-cost maintenance loan write-offs as `D.75` Current transfers **[A]**. Third (**Parallel Uncosted Legacy Plan 2 Scope Note**), while RP-2's core modelled tables apply prospectively to new cohorts, Project DELTA recommends in parallel—subject to formal DfE and OBR stock-book valuation—**capping legacy Plan 2 interest at HM Treasury's floating PES rate** across the existing £29,385 to £52,885 earnings band (replacing `RPI + 3%`), operating cleanly both pre- and post-2030 to end Plan 2's stealth surcharge and **narrow** its 14.47 percentage point DfE-to-ONS accounting gap (while leaving any early unfreezing of the £29,385 threshold ahead of April 2030 as a separate parliamentary decision) **[A, B]**.

### Table 2.1: Layer 1 — Public Accounting Framework Alignment, Floating versus Cohort-Fixed PES Mechanics and ESA 2010 Fiscal Illusion Summary (December 2026 Baseline)

| Accounting or Policy Dimension | Status Quo Split (DfE FReM vs. ONS ESA 2010) | Layer 1 Floating PES Alignment (2.45% Nominal PES (2025) 09) | Statutory Anchor and Fiscal-Rule Consequence | Badge |
|---|---|---|---|---|
| **Valuation Discount Rate versus Contractual Nominal Rate** | DfE uses max(IRR, 2.45% nominal PES); ONS uses contractual nominal (4.10% Plan 5 2026/27; 6.00% Plan 2 cap). | Contractual nominal loan interest bound directly to HM Treasury's floating annual PES nominal rate (2.45% nominal). | Reduces borrower nominal rate by 1.65 to 3.55 percentage points; openly discloses 10-year rolling gilt lag versus 4.50% to 5.30% live gilts. | [A, B] |
| **Upfront Subsidy Wedge (DfE RAB vs. ONS D.99)** | Plan 5: 32.33% DfE versus 30.30% ONS (2.03pp gap). Plan 2: 38.33% DfE versus 52.80% ONS (14.47pp gap). | Exact 0.00pp gap across all reformed layers (Layer 1: 31.29%; Layer 3: 29.50%), abstracting from DfE collection costs. | Ends the two-official-subsidies divide across Whitehall; assigns exact 0.00% RAB and 0.00% D.99 to every surviving full repayer. | [A, B] |
| **Annual PES Rate Resets (100 bps Stress Check)** | Cohort-fixed rates break alignment in Year 1 and force full-repayer RAME write-downs. | Floating rate keeps DfE to ONS gap at £0 and immunises full-repayer fair value at par. | Scores strictly as zero-PSNB balance-sheet revaluations (PSNFL only) under ONS Section 5.4 and ESA 2010 para 6.61, mirroring CBG 2026-27 RAME ringfencing. | [A, B] |
| **Maintenance Loans versus Grants (D.99 vs. D.75)** | SLC FY 2025–26: £11.85bn tuition versus £11.75bn maintenance; 100% of write-offs score as D.99 Capital (PSNI). | RP-2 scores direct grants transparently inside PSCBD (achieving a £0.83bn consolidated Year 5 PSCBD surplus under `portfolio_a_plus`). | Anchors two-track reform: domestic OBR Maintenance-Loan D.99 PSCBD memo plus D.99 tuition and D.75 maintenance split in IMF GFSM and post-2025 SNA/ESA. | [A] |

*Source: HM Treasury PES (2025) 09, FReM 2025–26, CBG 2026–27, ONS Methodological Guide, ESA 2010, SLC FY 2025–26 Annual Report, and Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Tables 1 and 3).*

---

## 2.2 Layer 2 — Strictly Non-CPO `S.11001` Split-Spec Statutory Public Trust PBSA Blueprint

<span class="para-num">2.8</span> Layer 1 aligns Whitehall's ledger, but graduation debt remains £45,190 while commercial student housing drains maintenance loans into private REIT yields and 52-week contracts. Layer 2 resolves the housing cost crisis directly—without a single LURA 2023 Compulsory Purchase Order—by incorporating the **Statutory Public Trust for Student Accommodation (SPTSA)** as a **Public Non-Financial Corporation (`S.11001`)** to deliver **1,020,000 affordable, fossil-fuel-free student beds** over a decoupled 9-year ramp at **£83,059 per bed (£84.72 billion total CapEx)** **[B, C]**.

### Statutory Inalienability, `S.11001` PNFC Governance and Split-Spec Rebalancing

<span class="para-num">2.9</span> Primary legislation establishes the SPTSA on five institutional and engineering pillars (detailed in full in Section 4):

1. **Statutory Inalienability and Zero CPOs:** Modelled on Section 21 of the National Trust Act 1907, Section 5 of the Acquisition of Land Act 1981, and Section 130 of the Planning Act 2008, all SPTSA land and buildings are statutorily inalienable in perpetuity, requiring Special Parliamentary Procedure for any disposal **[A, C]**. The founding Act expressly prohibits LURA 2023 s.190 hope-value CPOs, assembling sites exclusively via voluntary university transfers, intergovernmental surplus public land (NHS, Network Rail/TfL, and Local Authority Brownfield Registers), and voluntary open-market acquisitions **[A, B, C]**.
2. **`S.11001` PNFC Classification and Consolidation Discipline:** By vesting independent rent-setting authority in the SPTSA Board, prohibiting ongoing revenue-deficit grants (`D.35(c)`/`D.39`), granting Schedule 4 National Loans Act 1968 PWLB access, and preserving non-compulsory student choice, SPTSA clears ONS's November 2025 three-step market-producer test (88% to 95% cost recovery) for `S.11001` PNFC classification **[A, C]**. Crucially, `S.11001` status does not place SPTSA off-balance-sheet: all UK fiscal aggregates consolidate `S.11001`, while `S.11001` keeps CapEx outside DfE `CDEL` and applies ONS's 50-year `AN.111` Dwellings depreciation life (`P.51c`), saving £0.60 billion per year in statistical PSCBD depreciation compared with Central Government `S.1311` **[A, C]**.
3. **Split-Spec Rebalancing (800,000 / 180,000 / 40,000 = £84.72 Billion) and Decoupled 9-Year Ramp:** Auditing UK university hall encumbrances (325,000 total beds less roughly 85,000 DBFO/PFI concessions carrying Spens penalties and 55,000 debt-encumbered beds) reveals only roughly 185,000 UK (154,000 England) immediately unencumbered beds, while Building Safety Regulator Gateway 2 approvals (16 to 33 weeks) preclude 50,000-bed summer retrofits **[B, E]**. Version `v0.6.0` therefore rebalances the portfolio to **800,000 Tier 2 EPC Band A New Builds (£92,000 per bed; £73.60 billion)**, **180,000 Tier 1A EPC Band B Legacy Hall Transfers and Retrofits (£44,000 per bed; £7.92 billion)**, and **40,000 Tier 1B `Option T3` Voluntary Turnkey Commercial PBSA Acquisitions (£80,000 per bed; £3.20 billion, already 91% EPC A/B)** **[B, C]**. Decoupling immediate operation (120,000 Year 1 active transfers plus 15,000 `T3` buys and 15,000 new builds = 150,000 active Year 1 beds) from a realistic Gateway-2-compliant retrofit ramp (15,000 in Year 1, 25,000 in Year 2, 35,000 in Year 3) uses the 40,000 `T3` beds as a rolling decant buffer **[B, C]**.
4. **Hybrid `Option T1-B` plus `Option T3` Years 1 to 9 Transition Bridge:** To protect the 870,000 unplaced living-away students in Year 1 (tapering across 3.792 million cumulative unplaced student-years to 0 in Year 9) without breaching HM Treasury's £15.0 billion October 2026 Stability Rule headroom or triggering 33% to 65% private landlord rent capture, RP-2 rejects direct cash grants (`Option T2`) in favour of **Hybrid `Option T1-B`**—a sunsetted ex-post Plan 5 principal credit capped at a legislated VOA Student-BRMA 30th-Percentile Bills-Inclusive Benchmark (£170 per week National; £265 per week London)—scoring in `D.99` PSNI (£136.8 million per 100,000 students; £5.19 billion 9-year England lead) with minimal `RDEL` administration (£3.4 million per 100,000 students) **[A, B, C]**.
5. **May 2026 Renters' Rights Act Exempt Tenancies and 40-Week / 52-Week Rents:** Maintaining 15 or more bed spaces per block and ANUK/Unipol National Code accreditation preserves fixed-term common-law academic tenancies under S.I. 2026/327 **[A]**. Core 40-week leases (65% share, priced at 44/52nds) lock inclusive rents at **£127.50 per week (£5,100 per year) National** and **£172.50 per week (£6,900 per year) London**, paired with 52-week full-year leases (35% share) for postgraduates, clinical trainees, and estranged students—locking 90% of annuity revenue with domestic students while a four-limb statutory summer planning clause releases £209.5 million per year in net summer surplus **[A, B, C]**.

### Table 2.2: Layer 2 — `S.11001` Split-Spec SPTSA Institutional Blueprint Summary (Locked v0.6.0 Parameters, Constant 2026 Prices)

| Blueprint Dimension | Locked v0.6.0 Production Specification | Statutory, Engineering and Accounting Verification | Badge |
|---|---|---|---|
| **Legal Entity and Sector Classification** | Statutory Public Trust (SPTSA); `S.11001` PNFC; Statutorily Inalienable | Mirrors National Trust Act 1907 s.21; independent Board rent duty and revenue-subsidy bar pass ONS Nov 2025 test; consolidated in all UK fiscal aggregates but outside DfE CDEL. | [A, C] |
| **Split-Spec Portfolio and CapEx** | 1,020,000 beds at £83,059 per bed (£84.72bn total CapEx; Zero CPOs) | 800,000 Tier 2 Band A New Builds (£92k/bed, £73.60bn) + 180,000 Tier 1A Band B Retrofits (£44k/bed, £7.92bn) + 40,000 Tier 1B T3 Turnkey Buys (£80k/bed, £3.20bn). | [B, C] |
| **Decoupled 9-Year Ramp and Transition Bridge** | 150,000 active Yr 1 beds; 603,000 Yr 5; 1,020,000 Yr 9/10; Hybrid Option T1-B plus T3 | 120,000 Yr 1 transfers decoupled from 15k/25k/35k Gateway-2-compliant retrofits; T1-B ex-post Plan 5 credit (£5.19bn 9-yr D.99 England lead; £0.130bn RDEL admin) prevents landlord capture. | [A, B, C] |
| **May 2026 Tenancy Law and Inclusive Rents** | Fixed-Term Exempt PBSA (S.I. 2026/327); £127.50/wk Nat and £172.50/wk Lon (40-wk) | ANUK/Unipol accreditation preserves fixed-term academic leases; 65% 40-week and 35% 52-week split locks 90% domestic revenue; four-limb summer clause yields £209.5m/yr net surplus. | [A, B, C] |
| **Layer 2 Debt, RAB and 50-Year PWLB Paydown** | Mean Debt £35,239 (-22.0%); Unified RAB 27.28%; Yr 50 PWLB Debt £0.0bn | 0.00pp DfE to ONS gap; Full Repayment rises to 57.2%; peak Yr 10 PWLB debt (£75.2bn) amortises cleanly to £0.0bn by Year 50; SPTSA PSNB flips to -£2.1bn in Yr 10 and -£3.7bn in Yr 50. | [B, C] |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Tables F0A, F0A-2, F0C, 3 and 4).*

---

## 2.3 Layer 3 — Choice B 14-Subject Net TRAC Tuition, Priority, Clinical and STEM Grants, LLE Modular Pricing and Regulatory Guardrails

<span class="para-num">2.10</span> Layer 2 reduces graduation debt to £35,239 and Total Core HE Subsidy to £5.18 billion, yet leaves England's 136 deficit universities trapped under flat tuition caps and £0.85 billion in status-quo SPG grants. **Layer 3** reinvests that fiscal headroom to eliminate 100% of England's domestic university teaching TRAC deficit permanently while maximising fairness between graduate and non-graduate taxpayers.

### Why Choice B Dominates Choices A and C

<span class="para-num">2.11</span> Funding every university at 100% of KPMG RR1641's £13,110 per FTE 2026–27 weighted Net TRAC full economic cost presents three financing designs (audited symmetrically in Table 3C):

* **Choice A (Full 14-Subject Grants with Capped Non-Priority Fees):** Expands Direct University Grants to £4.06 billion per cohort, lifting Total Core HE Public Subsidy to £8.64 billion and the static Non-GraT bill to £4.02 billion (£110 per adult) by paying upfront cash grants for high-earning Economics, Business, and Law graduates **[B, E]**.
* **Choice C (Capped Non-Priority Fees Without Non-Priority Grants):** Holds Direct University Grants at £2.77 billion while capping non-priority fees below Net TRAC, leaving an unfunded £1.29 billion per cohort domestic TRAC deficit on university balance sheets **[B, E]**.
* **Choice B (Selected Lead — Priority, Clinical and STEM Direct Grants plus 100% Full Net TRAC Fees on Non-Priority Subjects):** Delivers the fiscal and distributional optimum. Direct University Teaching Grants total **£2.77 billion per cohort** (£1,870 per year weighted mean, an increase of £1.92 billion above £0.85 billion status-quo SPG), targeted strictly at Priority Clinical, Healthcare, and High-Cost STEM disciplines. Simultaneously, non-priority subjects charge 100% of Full Net TRAC audited benchmark costs (£0 upfront grant), transferring £13,110 per year weighted cash to universities (£11,240 per year weighted fee plus £1,870 per year weighted grant; **£0.00 domestic teaching deficit**) **[B, C]**. Explicitly, 100% Net TRAC undergraduate funding closes England's £1.67 billion domestic *teaching* deficit, whereas universities' separate **£5.49 billion publicly funded research deficit** (66.6% fEC recovery in `OfS 2026.40`) sits outside undergraduate tuition fees and requires parallel UKRI and Quality-Related (QR) full-economic-cost reform so undergraduates do not cross-subsidise research **[A]**.

### Table 2.3: Layer 3 — Unified 14-Subject Choice B Net TRAC Tuition, Priority, Clinical and STEM Direct Grants and Dynamic `REF-FREM-40` Matrix (Locked Table 3B, Floating 2.45% Nominal PES Rail, Constant 2026 Prices)

| Subject Group | Entrants | Study Years | Net TRAC (£/yr) | Choice B Fee (£/yr) | Direct Uni Grant (£/yr) | Blended Mean Debt (£) | Unified RAB or D.99 (%) | Write-Off (%) | Cohort RAB and Uni Grant (£m) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1. Medicine & Dentistry | 11,700 | 5.0 | 21,285 | 13,750 | 7,535 | 72,155 | 19.3 | 29.1 | 603.6 |
| 2A. Engineering & Tech — 3-Yr BEng/BSc | 19,012 | 3.0 | 15,440 | 12,000 | 3,440 | 39,011 | 18.1 | 30.5 | 330.7 |
| 2B. Engineering & Tech — 4-Yr MEng | 10,238 | 4.0 | 15,440 | 12,000 | 3,440 | 51,700 | 17.7 | 28.3 | 234.5 |
| 3. Computing | 27,900 | 3.1 | 11,980 | 11,200 | 780 | 38,548 | 26.0 | 40.4 | 346.6 |
| 4A. Sciences & Biosciences — 3-Yr BSc | 45,000 | 3.0 | 14,750 | 11,800 | 2,950 | 38,566 | 23.2 | 37.6 | 801.0 |
| 4B. Phys., Math & Nat. Sci. — 4-Yr Int. Master's | 11,250 | 4.0 | 14,750 | 11,800 | 2,950 | 51,702 | 17.7 | 29.2 | 235.5 |
| 5. Economics (Standalone) | 11,700 | 3.0 | 11,555 | 11,555 | 0 | 38,324 | 12.0 | 22.2 | 53.9 |
| 6. Business & Management | 69,750 | 3.0 | 11,770 | 11,770 | 0 | 38,591 | 28.0 | 43.3 | 754.0 |
| 7. Law | 25,200 | 3.0 | 10,090 | 10,090 | 0 | 34,619 | 24.5 | 37.7 | 213.8 |
| 8. Social Sciences & Psychology | 60,750 | 3.0 | 11,660 | 11,660 | 0 | 38,330 | 35.2 | 54.7 | 820.6 |
| 9. Humanities, History & Languages | 51,750 | 3.1 | 12,250 | 12,250 | 0 | 41,063 | 31.2 | 49.2 | 663.7 |
| 10. Creative Arts, Design & Perf. Arts | 51,750 | 3.0 | 14,485 | 14,485 | 0 | 44,942 | 52.2 | 73.6 | 1,215.1 |
| 11. Nursing & Midwifery | 29,250 | 3.0 | 13,470 | 4,500 | 8,970 | 21,507 | 21.9 | 34.3 | 925.2 |
| 12. Allied Health Professions (ex-Nursing) | 24,750 | 3.0 | 13,685 | 5,500 | 8,185 | 23,729 | 22.5 | 35.6 | 740.2 |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Table 3B). Exact Reconciliation: Entrants = 450,000; Weighted Net TRAC = £13,110/yr = Fee (£11,240) + Uni Grant (£1,870) (£0.00 deficit); Table 3B RAB (29.50%) matches Table 3 Layer 3 RAB (29.50%) with 0.00pp residual; £5.17bn Unified RAB + £2.77bn Direct Uni Grants = £7.94bn Total Core HE Subsidy.*

<span class="para-num">2.12</span> Four strategic design principles anchor Choice B:

1. **NHS Clinical Pipeline Protection:** Directing £8,970 per year in Direct University Grants to Nursing and Midwifery and £8,185 per year to Allied Health reduces student fees to **£4,500 per year** and **£5,500 per year**, cutting blended graduation debt to £21,507 and £23,729 and protecting domestic NHS recruitment against compressed Agenda for Change pay bands **[A, B, C]**.
2. **Rebuilding Laboratory STEM and Computing:** Medicine and Dentistry (£13,750 fee plus £7,535 grant), Engineering (£12,000 plus £3,440), Sciences (£11,800 plus £2,950), and Computing (£11,200 plus £780, reversing OfS 2026.36's C1.1 abolition) receive 100% audited Net TRAC cash **[B, C]**.
3. **Full Net TRAC Fees on Non-Priority Disciplines with ICR Downside Insurance:** High-earning Economics (£11,555; 12.0% RAB), Law (£10,090; 24.5% RAB), and Business (£11,770; 28.0% RAB) graduates self-fund their degrees without upfront taxpayer grants, while Creative Arts conservatoires receive full £14,485 studio costs backed by 9.0% ICR downside insurance **[B, C]**.
4. **Per-Credit Modular Pricing for the January 2027 LLE:** Dividing every Choice B fee and Priority grant by 120 credits ($F_g^{\text{Choice B}} / 120$ plus pro-rata Priority grants) makes 30-credit technical Engineering, Sciences, and Nursing modules commercially viable from Day 1 across universities and FE colleges **[C]**.

### 2.3.1 Five Statutory Anti-Inflation Regulatory Guardrails and the Student Credit-Portability Guarantee

<span class="para-num">2.13</span> To prevent university cost-plus inflation once statutory caps track audited TRAC benchmarks, this worked alternative models codifying **five binding regulatory guardrails** in OfS Conditions of Registration:

1. **National Yardstick Benchmark Caps plus 12% London Differential:** Caps track national efficient-quartile audited benchmarks rather than individual institutional cost-plus ledgers; institutions with bloated overheads absorb overruns on their own margin **[A, C]**.
2. **Triennial Independent TRAC Audits and Statutory CPI-X Annual Uprating:** Annual caps uprate by a statutory CPI-X efficiency formula locking TRAC overhead and Margin for Sustainability and Investment (MSI) definitions in guidance **[A, C]**.
3. **Statutory Ceiling, Strictly Not a Floor:** Lean civic universities, 2-year accelerated providers, and FE colleges delivering LLE modules retain full legal freedom to price below the Choice B ceiling **[C]**.
4. **OfS Condition B3 Outcomes Enforcement and TEF Quality Gating:** Directly aligning with OfS 2026.63, eligibility for full Choice B ceilings and the £2.77 billion Priority Grant pool requires passing Condition B3 thresholds and TEF quality gating—operating under **OfS's contextual assessment framework** (OfS Regulatory Advice 20) so widening-participation and civic Post-1992 providers are not penalised for disadvantaged intakes, backed by structured improvement pathways before any funding withdrawal **[A, C]**.
5. **Mandatory UCAS / Discover Uni DELTA True Cost Value Box and OfS High-RAB Circuit-Breaker:** Every course listing displays total tuition plus local SPTSA rent, LEO earnings quartiles, continuation rates, and expected repayment probability, backed by an OfS High-RAB Circuit-Breaker on persistent bottom-tail non-priority courses **[B, C]**.

<span class="para-num">2.14</span> To close the operational gap identified by the **NAO (9 December 2026)** across the 15 acute-risk and 73 at-risk providers, RP-2 pairs these guardrails with a **three-point Statutory Student Credit-Portability and Disorderly-Exit Guarantee**: (i) mandatory central HESA/SLC academic-credit escrow paired with an automatic LLE-backed **Credit Portability Guarantee** paying receiving universities 100% pro-rata Choice B fees and grants; (ii) automatic statutory SLC loan remission for any study year rendered non-transferable by disorderly provider collapse, funded via a risk-weighted OfS provider protection levy; and (iii) a rule-based Day-1 Stabilization Bridge replacing confidential ad-hoc HM Treasury bailouts **[A, C]**.

---

## 2.4 Cost-Anchored Maintenance, Verified 68/32 Equity, Itemised Component 1 Sub-Baskets and Zero-Double-Counting Clinical Ledgers

<span class="para-num">2.15</span> Unifying Layers 1, 2, and 3 requires a transparent maintenance architecture that aligns student support law with Section 1 of the Family Law Reform Act 1969 by abolishing parental residual income means-testing for all full-time students aged 18 and over **[A, B]**.

### Itemised Component 1 Living and Four-Group Commuter Transport Sub-Basket Summary

<span class="para-num">2.16</span> Replacing overlapping non-NHS legacy maintenance and discretionary living grant streams (£3.72 billion symmetrically inside Project DELTA `v0.6.0`), universal direct living support is anchored to the Joseph Rowntree Foundation and Loughborough University Student Minimum Income Standard (constant 2026 prices) across six itemised living and four commuter-transport sub-baskets **[B, C]**:

* **Home-Prepared Nutrition (JRF MIS Food Basket):** £2,300 per year (£59 per week across 39 teaching weeks) supporting healthy self-catered cooking inside SPTSA cluster kitchens, with a £980 per year summer sustenance extension for care-experienced and estranged students **[B, C]**.
* **Personal Care, Household Cleaning and Laundry Essentials:** £480 per year covering toiletries, hygiene products, and domestic cleaning supplies, paired with free fair-use SPTSA in-house commercial heat-pump laundry hubs saving £240 to £590 per year against commercial concessions **[B, C]**.
* **Hybrid Circular Clothing Grant:** £350 per year delivered via CCS Framework RM6273 prepaid multi-retailer cards at a 10% B2G discount, supporting durable academic, winter, and clinical placement attire **[C]**.
* **Compulsory Clinical and Teaching Placement Travel:** Ring-fenced reimbursement for mandatory hospital, GP, and school placement commutes where not already covered by NHS LSF TDAE **[A, C]**.
* **Universal NHS HC2 Exemption Passporting:** Automatic HC2 certification covering NHS prescriptions, dental treatment, and optical care for all full-time students **[A, C]**.
* **Ofsted-Registered Mature Student Childcare:** Targeted childcare grant passporting coordinated cleanly with RP-1 to prevent duplication for dual-eligible mature student parents **[A, B]**.
* **Four-Group Student Commuter Transport Sub-Basket:** Differentiated across (i) **Regional Rail Commuters** (statutory one-third-off peak National Rail Student Season Tickets via Great British Railways); (ii) **Urban Bus and Tram Commuters** (capped regional student multi-modal passes); (iii) **Greater London Commuters** (18+ Student Oyster photocard discount alignment); and (iv) **Rural and Split-Site Campus Commuters** (dedicated electric campus shuttle integration and targeted rural mobility allowances) **[B, C]**.

<span class="para-num">2.17</span> Alongside Component 1, every student receives an automated **3-Way Tenure EPC 19°C Utility and Digital Connectivity Grant** (£863 per year stock-weighted net in residual private HMOs with an automatic Landlord Thermal Penalty above the £733 per year Band C cap; £399 per year marginal grant in parental homes with £0.00 duplicated standing charges; and £446 per year in Band A/B Public Trust PBSA) **[B, C]**.

* **Living-Essentials Rail 1 (Universal £350 Entry Starter Pack Card — RDEL):** Every incoming English full-time undergraduate (450,000 entrants) receives a universal, non-repayable £350 Year 1 preloaded retail card (digital or physical; £0.158 billion direct plus £0.002 billion 1.5% administration = **£0.160 billion/year England RDEL**, plus **£0.032 billion/year explicit 19.86% UK RDEL Barnett**) covering bedding, kitchenware, and arrival essentials so zero first-year students enter university in commercial overdraft debt **[B, C]**.
* **Living-Essentials Rail 2 (Optional £1,000/year Capped Study and Personal Essentials ICR Loan — F.4 / D.99 RAME):** Universal, opt-in borrowing capped at **£1,000/year** (modelled at **60% optional take-up** across both living-away and commuter cohorts; £750/year lower-cap comparator published in Table 3C) on the exact same floating **2.45% nominal PES (2025) 09** rail (£0.660 billion cohort gross lending; £0.295 billion marginal D.99 RAB; **£0.00 RDEL**, **£0.00 UK RDEL Barnett**, **0.00pp DfE–ONS gap**, and **0.00% surviving full-repayer RAB**) **[B, C]**.

### Verified 68/32 Living-Away versus Commuter Equity (Option A Deduplication) and Four-Ledger Clinical Separation

<span class="para-num">2.18</span> Reconciling UCAS End-of-Cycle 2025 (31% of accepted UK 18-year-olds living at home, rising to 52% in IMD Quintile 1) with domicile-adjusted HESA 2024/25 accommodation shares validates RP-2's locked **32% Living-at-Home and 68% Living-Away** commuter equity parameter **[A, B]**. Under `v0.6.0` **Option A Commuter Equipment Deduplication**, living-away students borrow strictly for affordable 40-week SPTSA rents (£5,100 per year National; £6,900 per year London) plus optional Rail 2, while commuter students borrow £0 for housing rent and limit base non-tuition borrowing strictly to **£1,080 per year pure commuter transport** (splitting the legacy £1,685 per year combined commuter bundle cleanly and migrating the £605 per year course-equipment slice universally into Rail 2 with zero double-counting)—compressing Layer 3 mean graduation debt to **£38,925** (£6,265 below Plan 5) even with optional Rail 2 active **[B, C]**.

<span class="para-num">2.19</span> Finally, RP-2 enforces an absolute **Four-Ledger Zero-Double-Counting Separation** (Table 2.4), holding Clinical Ledgers 3 and 4 completely constant across all four policy layers and strictly outside both University TRAC and Core HE Public Subsidy (£7.94 billion) **[A, C]**. Alongside Clinical Ledgers 3 and 4, the separate **NHSBSA Year 5 and Year 6 NHS Medical and Dental Bursary Scheme** (currently paying up to £9,790 direct tuition contribution in 2026–27 plus maintenance bursary) remains strictly intact; RP-2 recommends NHSBSA uprate its Year 5 and Year 6 tuition contribution alongside the £13,750 Choice B fee (roughly £46 million per year incremental DHSC outlay across 11,700 entrants if fully uprated), meaning RP-2's 5.0-year modelled Medicine and Dentistry debt (£72,155) serves as a **conservative upper bound** **[A, B]**.

### Table 2.4: Four-Ledger Zero-Double-Counting Public Funding Separation — Core HE Subsidy versus Constant NHS Clinical Ledgers (Locked v0.6.0 Parameters, Constant 2026 Prices)

| Public Funding Ledger | Direct Recipient and Economic Function | Locked v0.6.0 Annual Cohort Outlay (£bn) | Governing Statutory Rates and Perimeter Rule | Badge |
|---|---|---|---|---|
| **Ledger 1: Unified Cohort Loan RAB / ONS D.99 Outlay** (Layer 3 REF-FREM-40 incl. Rail 2) | Exchequer Credit Insurance (DfE RAME and ONS PSNI D.99): Covers expected income-contingent loan write-offs on £38,925 mean principal (29.50% unified RAB/D.99; 0.00pp gap). | 5.17 | Floating 2.45% nominal PES (2025) 09 rate; 40-yr term; £25,000 RPI threshold; 9.0% rate; £0 estate recovery at death; 0.00% RAB for surviving full repayers; includes £0.295bn marginal Rail 2 D.99. | [B] |
| **Ledger 2: Choice B Direct University Teaching Grants** (Layer 3 Priority/Clinical/STEM) | English Universities (Campus TRAC fEC): Bridges Choice B fees (£11,240/yr weighted) to 100% audited Net TRAC (£13,110/yr weighted; £0.00 domestic deficit). | 2.77 | Weighted £1,870/yr (£1.92bn above £0.85bn status-quo OfS SPG); funds Med/Dent (£7,535), Eng (£3,440), Sci (£2,950), Comp (£780), Nursing (£8,970), AHP (£8,185). | [B, C] |
| **Subtotal: Total Core HE Public Subsidy (Ledgers 1 and 2)** | Reconciled Headline Metric in Table 3: Evaluated cleanly against 53.5% GraT and 46.5% Non-GraT household tax incidence. | 7.94 | 81.8% Graduate-Funded Share; Static Non-GraT Bill = £3.69bn (£101/adult), just £6/adult above Plan 5 to end university insolvency and fund Rail 2. | [B, C] |
| **Memo — Ledger 3: NHS Learning Support Fund (LSF) Student Grants** | Health Students Directly (Cash Maintenance Grants): Held constant and excluded strictly from University TRAC and Core HE Subsidy. | 0.68 | £5,000/yr Training Grant + £1,000/yr SSP (6 shortage fields) + £2,000/yr Parental Support + TDAE across 3 study years. | [A, C] |
| **Memo — Ledger 4: DHSC Clinical Placement Tariffs (ETT)** | NHS Trusts, GP Practices and Community Pharmacies (Placement Hosts): Funds clinical supervision and ward facilities; zero cash clawed back from hospitals. | 1.75 | Range £1.75bn to £1.79bn incl. MFF; 2026–27 rates: £6,016 + MFF/FTE Clinical, £36,842 + MFF Med clinical FTE, £38,650 + MFF Dent clinical FTE. | [A, C] |
| **Memo — NHSBSA Year 5/6 Medical and Dental Bursary** | Year 5 and Year 6 Medical and Dental Students Directly: Retained strictly intact alongside Ledgers 3 and 4; recommended NHSBSA uprating to £13,750 (≈£46m/yr incremental DHSC). | Intact (DHSC) | Currently up to £9,790 tuition contribution in 2026–27 plus maintenance bursary; RP-2's 5.0-year modelled Medicine and Dentistry debt (£72,155) is a conservative upper bound. | [A, B] |

*Source: KPMG RR1641, OfS Annual TRAC 2024–25 (OfS 2026.40), NHSBSA LSF 2026–27, DHSC Education and Training Tariffs 2026–27, and Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Tables 3 and 3B).*

---

# Section 3: Unified 14-Subject Microsimulation, DfE to ONS Convergence, Hybrid Option T1-B and T3 Transition Fairness, and GraT Incidence

<span class="para-num">3.1</span> Evaluating a structural overhaul of English higher education finance requires a microsimulation engine capable of replicating official Department for Education (DfE) statutory forecasts while isolating the exact fiscal, accounting, and distributional effects of floating nominal interest alignment, non-CPO Public Trust housing, and subject-tiered Net TRAC pricing. Deterministic models relying on average graduate salaries systematically understate Resource Accounting and Budgeting (RAB) write-offs because income-contingent repayment (ICR) payoffs are non-linear and concave in annual earnings. Accurate valuation therefore demands longitudinal, borrower-level stochastic simulation calibrated directly to linked administrative tax and educational records.

<span class="para-num">3.2</span> All student finance outputs in RP-2 `v0.6.0` are generated deterministically by the Project DELTA Fiscal Model `v0.6.0` (69 of 69 automated pytest verification checks passing), executing one unified bottom-up 75,000-borrower production Monte Carlo cohort stratified proportionally across 14 verified DfE Longitudinal Education Outcomes (LEO) 2023–24 subject buckets (representing England's 450,000 annual domestic full-time undergraduate entrants at an exact 1:6 sampling ratio). This unified architecture maintains an exact 0.00 percentage point residual between subject-level Table 3B and headline Table 3 Layer 3. This section sets out the econometric and nominal accounting specification of the engine (Section 3.1), verifies out-of-sample calibration against DfE July 2026 Plan 5 and live Plan 2 forecasts alongside exact DfE to ONS convergence (Section 3.2), presents the full 4-layer cumulative waterfall, decile-by-decile incidence, and explored sensitivities (Section 3.3), audits the unified 14-subject Choice B matrix and Graduate versus Non-Graduate Taxpayer (GraT and Non-GraT) fairness scorecard (Section 3.4), and establishes the evidence-backed Years 1 to 9 living-away transition architecture under Hybrid `Option T1-B` plus `Option T3` (Section 3.5).

## 3.1 Econometric and Nominal Accounting Specification of the Project DELTA Fiscal Model v0.6.0

<span class="para-num">3.3</span> Within the Project DELTA Fiscal Model `v0.6.0`, every simulation is initialised from an immutable deterministic pseudo-random number generator seed, guaranteeing bit-for-bit analytical reproducibility under UK Government Analysis Function Reproducible Analytical Pipelines (RAP) and HM Treasury AQuA Book standards.

### 1. Disaggregating the 450,000-Entrant Cohort into 14 Verified DfE LEO 2023–24 Subject Buckets

<span class="para-num">3.4</span> The primary empirical earnings spine is the Department for Education's *Graduate labour market outcomes (LEO): 2023 to 2024* (published 25 June 2026), anchored to England-provider, UK-domiciled first-degree graduates. Official England first-degree benchmarks record a Year 1 median of £26,000, a Year 5 median of £33,300 (interquartile range £19,000; 88.3% sustained employment or further study), and a Year 10 median of £38,800 **[A]**. Disaggregating the 450,000-entrant cohort into 14 verified subject buckets—splitting 3-year BEng/BSc from 4-year MEng in Engineering and 3-year BSc Sciences/Biosciences from 4-year Integrated Master's in Physical, Mathematical and Natural Sciences—resolves four aggregation distortions present in coarser 3-tier models:

* **Isolating Standalone Economics from Business and Law:** At Year 5, Economics (£51,200 median; £32,900 IQR) out-earns Business and Management (£35,100) by £16,100 and Law (£33,300) by £17,900, and by Year 10 Economics (£71,400) overtakes Medicine (£66,200) **[A]**.

* **Capturing the Internal STEM Median Gap:** Within Bucket 4, quantitative Mathematical Sciences (£43,900) and Physics and Astronomy (£43,600) sit over £11,000 above Biosciences (£32,900) and Sport and Exercise Sciences (£30,700), requiring an explicit two-component mixture in Bucket 4A alongside 4-year quantitative Integrated Master's in Bucket 4B **[A, B]**.

* **Modelling NHS Agenda for Change Pay Compression:** Nursing and Midwifery starts second-highest in England at Year 1 (£34,000; 93.7% sustained work or study), yet advances by just £4,400 across the next nine years—falling below the England all-subject average by Year 10 (£38,400 versus £38,800) **[A]**. Allied Health Professions exhibit identical public-monopsony pay compression **[A]**.

* **Postgraduate Professional Truncation in Law and Incorporation in Dentistry:** Law's low Year 1 LEO median (£23,800) reflects heavy SQE, LPC, or BTC vocational study (44.8% enrolled in Year 1) before widening steeply by Year 10 (£43,900 median; P75 £66,600), while Dentistry adjusts smoothly for incorporated practice dividends excluded from PAYE **[A, B]**.

<span class="para-num">3.5</span> Entrant shares across the 14 buckets reconcile to 100.0% of England's 450,000 domestic full-time undergraduate cohort by triangulating HESA 2024/25 UK undergraduate statistics (SB273), UCAS End-of-Cycle 2025 acceptances, OfS English Price Group FTE weights, and DfE LEO graduating counts. As an external validation check, these 14 entrant weights reproduce KPMG RR1641's 2023–24 mean fEC (£12,310 modelled versus £12,317 published) and DfE LEO's Year 5 sustained work or study rate (88.1% modelled versus 88.3% published) **[A, B]**.

### 2. Augmented Subject-Specific Mincer Dynamics, Bimodal Attachment and Nominal Uprating

<span class="para-num">3.6</span> Within each subject bucket $g \in \{1, \dots, 14\}$, borrower $i$'s annual gross working earnings $Y^{\text{work}}_{i,g,t}$ in post-graduation year $t \in \{1, \dots, 73\}$ follow a subject-calibrated augmented Mincer panel specification:

$$
\ln\!\left(Y^{\text{work}}_{i,g,t}\right) = \alpha_{0,g} + \beta_{1,g}\,\tilde{t} + \beta_{2,g}\,\tilde{t}^2 + g_{\text{AWE}}(t - 1) + u_{i,g} + e_{i,g,t}
$$

<span class="para-num">3.7</span> where $\tilde{t} = \min(t,\, 46)$ caps working experience returns at 46 years, $\alpha_{0,g}$ and $(\beta_{1,g}, \beta_{2,g})$ match each bucket's empirical LEO 2023–24 Year 1, Year 5, and Year 10 trajectory uprated to 2026 prices, and $g_{\text{AWE}} = 1.2\%$ per year captures long-run real Average Weekly Earnings (AWE) growth **[B]**. Dispersion is driven by permanent unobserved individual ability $u_{i,g} \sim \mathcal{N}(-0.5\sigma_{u,g}^2,\, \sigma_{u,g}^2)$ calibrated to each bucket's empirical Year 5 IQR, persistent AR(1) career shocks $e_{i,g,t} = \rho e_{i,g,t-1} + \eta_{i,g,t}$ ($\rho = 0.78$, $\sigma_e = 0.20$), and a subject-weighted bimodal labour-market attachment mask calibrated to each bucket's verified Year 5 work or study rate **[B]**.

### 3. UCAS 2025 Entrant Ages, Retirement Transition and Shared ONS Mortality (Zero Estate Recovery)

<span class="para-num">3.8</span> Every simulated borrower draws a Statutory Repayment Due Date (SRDD) age anchored to UCAS 2025 UK-domiciled full-time undergraduate acceptances (57.5% entering at age 18, 21.4% at ages 19 to 20, and 21.1% mature entrants aged 21 and over), transitioning from Mincer working earnings to retirement pension income $Y^{\text{pen}}_i = \text{clip}(£11,900 + 0.35\bar{Y}^{\text{late}}_i,\, £11,900,\, £95,000)$ at State Pension Age 68 **[A, B]**. To guarantee zero stochastic mortality noise between policy layers, the engine pre-draws one shared 1-indexed borrower death-year vector $D_i \in \{1, \dots, 73\}$ across all 75,000 borrowers using Common Random Numbers governed by the ONS National Life Tables Gompertz-Makeham hazard $q(x)$:

$$
q(x) = \begin{cases} \text{clip}\!\left(0.00035 + 0.000018 \cdot \exp\!\left(0.094(x - 20)\right),\; 0.0003,\; 0.35\right) & \text{if } x < 95 \\ 1.0 & \text{if } x \ge 95 \end{cases}
$$

<span class="para-num">3.9</span> Across every policy layer and explored sensitivity in `v0.6.0`, UK statutory law governs death unconditionally: at $t = D_i$, any remaining unpaid student loan balance cancels immediately with **£0.00 estate recovery**, permanently excluding Lifelong Probate by design **[A, B]**.

### 4. Exact Nominal Cash-Flow Evolution and HM Treasury Indicative Inflation Path

<span class="para-num">3.10</span> The engine evaluates all student loan contracts, threshold upratings, and discounting kernels explicitly in nominal sterling anchored to HM Treasury PES (2025) 09's indicative nominal RPI path (3.00% nominal to February 2030 and 2.10% nominal thereafter) **[A]**. For borrower $i$ in repayment year $t \in \{1, \dots, T_i\}$ with nominal balance $B^{\text{nom}}_{i,t}$, nominal earnings $Y^{\text{nom}}_{i,t}$, statutory nominal repayment threshold $\theta^{\text{nom}}_t$, marginal rate $\tau = 9.0\%$, and contractual nominal interest rate $i^{\text{nom}}_{i,t}$, discrete-time amortisation obeys:

$$
R^{\text{nom}}_{i,t} = \begin{cases} \min\!\left(B^{\text{nom}}_{i,t-1}(1 + i^{\text{nom}}_{i,t}),\; \tau \cdot \max(0,\, Y^{\text{nom}}_{i,t} - \theta^{\text{nom}}_t)\right) & \text{if } t \le \min(T_i, D_i - 1) \\ 0 & \text{otherwise} \end{cases}
$$

$$
B^{\text{nom}}_{i,t} = \max\!\left(0,\; B^{\text{nom}}_{i,t-1}(1 + i^{\text{nom}}_{i,t}) - R^{\text{nom}}_{i,t}\right)
$$

<span class="para-num">3.11</span> Executing this recursion directly in nominal sterling enables exact side-by-side computation of both DfE FReM RAB (discounting $\{R^{\text{nom}}_{i,t}\}$ at $\max(\text{intrinsic IRR}, 2.45\%\text{ nominal PES})$) and ONS ESA 2010 `D.99` Capital Transfers (discounting the identical stream at contractual nominal interest $\{i^{\text{nom}}_{i,t}\}$) on every simulated borrower **[A, B]**.

### Table 3.1: Core Empirical, Demographic, Accounting and Simulation Parameters of the Project DELTA Fiscal Model v0.6.0

| Parameter Domain | Locked v0.6.0 Production Specification | Statutory, Administrative or Empirical Source | Badge |
|---|---|---|---|
| **Cohort Architecture and Scale** | One unified bottom-up 75,000-borrower cohort across 14 verified LEO subject buckets (450,000 English FT UG entrants; 1:6 proportional weighting). | Removes legacy reconciliation seams (0.00pp Table 3B to Table 3 residual); 69 of 69 pytest checks passing. | [B] |
| **Subject Earnings and Dispersion** | Subject-calibrated Mincer trajectories matching DfE LEO 2023–24 Yr 1, Yr 5 and Yr 10 medians, IQRs and work or study rates. | DfE *Graduate labour market outcomes (LEO): 2023 to 2024* (25 June 2026) and HESA SB273 2024/25 entrant weights. | [A, B] |
| **Entrant Ages and Mortality** | UCAS 2025 SRDD ages (57.5% age 18, 21.4% ages 19 to 20, 21.1% mature) plus one shared CRN ONS Gompertz-Makeham mortality vector (£0.00 estate recovery). | UCAS 2025 End-of-Cycle and ONS National Life Tables; Lifelong Probate permanently excluded by design. | [A, B] |
| **Primary Financial Valuation (DfE FReM)** | HM Treasury PES (2025) 09: 2.45% nominal across all years (anchored alongside 3.00% to Feb 2030 and 2.10% from Feb 2030 indicative nominal RPI). | HMT PES (2025) 09 (4 Dec 2025) and FReM 2025–26 Ch. 8 Table 8.2 IFRS 9 Interpretation 4. | [A] |
| **National Accounts Valuation (ONS)** | Partitioned Loan-Transfer approach discounting nominal repayments at contractual nominal interest (Layers 1 to 3: 2.45% nominal floating PES). | ONS Methodological Guide Sections 4 and 5.4; ESA 2010 paras 20.121 and 6.61; MGDD 2022 Ch. 4.8. | [A] |
| **Statutory Thresholds and Commuter Split** | Plan 5 and Reform default: £25,000 (rising to £26,025 on 6 Apr 2027, RPI-linked); Plan 2 frozen £29,385 and £52,885 to 5 Apr 2030; 32% home and 68% away. | DfE and SLC Nov 2026; 2026 (No. 2) Regulations; UCAS 2025 and domicile-adjusted HESA 2024/25 DT051 Table 57. | [A, B] |
| **Net TRAC Unit Costs and Clinical Isolation** | KPMG RR1641 2023–24 weighted fEC £12,317/FTE uprated 6.5% to £13,110/FTE (2026–27); Choice B = £11,240 fee plus £1,870 Uni grant (£2.77bn/cohort). | DfE and KPMG RR1641 (17 Sept 2026); OfS Annual TRAC 2024–25 (OfS 2026.40); NHS LSF (£0.68bn) and DHSC tariffs (£1.75bn) isolated outside Uni TRAC. | [A, B, C] |
| **Active Non-CPO SPTSA and Transition Bridge** | Split-Spec `S.11001` SPTSA: £83,059/bed (£84.72bn CapEx across 800k/180k/40k); Hybrid Option T1-B plus T3 Years 1 to 9 transition bridge. | Strictly zero LURA 2023 hope-value CPOs; decoupled 9-year ramp; £5.19bn 9-yr T1-B D.99 England lead (£0.130bn RDEL admin). | [A, B, C] |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`).*

## 3.2 DfE July 2026 Calibration, Exact Nominal DfE to ONS Convergence and the ESA 2010 Maintenance-Loan Fiscal Illusion

<span class="para-num">3.12</span> Official English student loan benchmarks are locked in DfE's *Student loan forecasts for England: financial year 2025–26* (published 9 July 2026) and House of Commons Library Briefing SN01079 (30 November 2026) **[A]**. Running Layer 0 (Current Law Plan 5) and the Live Plan 2 Memo on the unified 14-subject cohort with statutory ONS mortality active reproduces every official DfE benchmark within tight validation tolerances:

* **Layer 0 — Plan 5 Baseline Calibration:** Simulated expected mean borrowing matches DfE's statutory target exactly at £45,190 (gross annual outlay £20.34 billion) **[B]**. Under HM Treasury PES (2025) 09 2.45% nominal discounting, simulated DfE FReM RAB reaches 32.33%—within 0.67 percentage points of DfE July 2026's 33% target—while the full repayment share reaches 52.5% (against DfE's 55% target) and Lifetime Earnings Decile 1 repays 6.8% (£3,252 in 2026 prices, matching DfE Table 9's benchmark) **[B]**. Simultaneously, discounting the identical Plan 5 repayments at contractual indicative nominal RPI yields an ONS `D.99` capital transfer share of 30.30%, exposing an active 2.03 percentage point DfE to ONS valuation gap **[B]**.

* **Live Plan 2 Baseline Calibration:** Simulated mean borrowing matches DfE's £52,000 target (gross outlay £23.40 billion), generating a DfE FReM RAB of 38.33% (within 0.67 percentage points of DfE July 2026's 39% target) and a 19.3% full repayment share (80.7% write-off rate) **[B]**. Because Plan 2's contractual nominal interest rate sits well above 2.45% nominal, ONS's contractual discounting produces a 52.80% ONS `D.99` transfer share, opening a 14.47 percentage point DfE to ONS accounting wedge **[B]**.

<span class="para-num">3.13</span> Binding reformed contractual nominal interest to HM Treasury's floating annual PES nominal discount rate ($i^{\text{nom}}_t \equiv d^{\text{PES}}_t = 2.45\%$ nominal) forces ONS's contractual discount factor and DfE's PES discount factor into exact mathematical identity across all periods. Automated pytest verification in `v0.6.0` confirms three properties: (i) an exact **0.00 percentage point DfE to ONS gap** across Layers 1 (31.29%), 2 (27.28%), and 3 (29.50%); (ii) an exact **0.00% RAB and 0.00% `D.99` transfer** for 100% of surviving full repayers; and (iii) **zero-PSNB balance-sheet revaluation treatment (`PSNFL` only)** for routine annual PES resets under ONS Methodological Guide Section 5.4 and ESA 2010 paragraph 6.61, mirroring CBG 2026–27 `RAME` ringfencing **[A, B]**.

<span class="para-num">3.14</span> While floating PES alignment unifies the magnitude of DfE RAB and ONS `D.99`, UK National Accounts still embed the ESA 2010 Maintenance-Loan Fiscal Illusion: 100% of expected write-offs on SLC's £11.75 billion of living-cost maintenance loans score as capital transfers (`D.99`) inside PSNI, whereas equivalent direct maintenance grants score as current transfers (`D.759`) inside PSCBD **[A]**. RP-2 scores every direct student living and utility grant transparently inside PSCBD—still achieving a consolidated Year 5 Post-Tax PSCBD surplus of £0.83 billion under `portfolio_a_plus`—while advancing a two-track institutional recommendation: an immediate domestic OBR Maintenance-Loan `D.99` PSCBD Memorandum Line and UK leadership in the IMF GFSM and post-2025 SNA/ESA/MGDD cycle to reclassify maintenance-loan write-offs as `D.75` Current transfers **[A]**.

## 3.3 Full 4-Layer Cumulative Waterfall, Decile-by-Decile Incidence (Table 3A) and Explored Sensitivities (Table 3C)

<span class="para-num">3.15</span> Evaluating RP-2 across its four cumulative policy layers (locked Table 3 in Section 1.1) isolates the marginal contribution of accounting alignment (Layer 1), `S.11001` Split-Spec SPTSA housing and cost-anchored maintenance (Layer 2), and Choice B 14-subject Net TRAC tuition and Priority, Clinical and STEM grants (Layer 3). Moving from Layer 0 to Layer 1 collapses the DfE to ONS gap to 0.00 percentage points and trims unified RAB outlay from £6.57 billion to £6.36 billion **[B]**. Moving from Layer 1 to Layer 2 compresses cohort mean debt by £9,951 (22.0%) to £35,239, lowers unified RAB to 27.28% (£4.33 billion outlay), lifts full repayment to 57.2%, and drops the static Non-GraT tax bill to £2.41 billion (£66 per adult) **[B, C]**. Moving from Layer 2 to Layer 3 reinvests that fiscal headroom into £2.77 billion of Direct University Teaching Grants (£13,110 per FTE weighted Net TRAC; £0.00 domestic teaching deficit), settling final mean debt at £38,925 (£6,265 below Plan 5), unified RAB at 29.50% (£5.17 billion outlay), Total Core HE Subsidy at £7.94 billion (81.8% graduate-funded), and the static Non-GraT bill at £3.69 billion (£101 per adult—just £6 per adult per year above Plan 5) **[B, C]**.

### Table 3A: Student Finance Distributional DfE FReM RABs Across Lifetime Earnings Deciles 1 to 10 (2.45% Nominal PES)

| Lifetime Earnings Decile | Mean 43-Yr Earnings (£) | Plan5_Baseline RAB (%) | REF-FREM-35 RAB (%) | REF-FREM-40 Lead RAB (%) | REF-FREM-SPA Upper RAB (%) |
|---|---:|---:|---:|---:|---:|
| Decile 1 | 116,136 | 93.2 | 93.6 | 92.2 | 89.7 |
| Decile 2 | 293,651 | 78.7 | 79.9 | 75.4 | 69.7 |
| Decile 3 | 612,669 | 59.8 | 63.3 | 55.5 | 48.6 |
| Decile 4 | 1,120,442 | 58.1 | 63.6 | 53.1 | 41.7 |
| Decile 5 | 1,447,544 | 23.0 | 29.6 | 15.7 | 8.5 |
| Decile 6 | 1,726,694 | 6.6 | 7.7 | 2.2 | 1.8 |
| Decile 7 | 2,024,447 | 3.6 | 1.2 | 0.7 | 0.8 |
| Decile 8 | 2,399,112 | 2.5 | 0.6 | 0.5 | 0.6 |
| Decile 9 | 2,956,654 | 1.5 | 0.5 | 0.5 | 0.5 |
| Decile 10 | 4,498,430 | 0.2 | 0.3 | 0.3 | 0.3 |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Table 3A). Surviving full-repayer RAB under `REF-FREM-40` is 0.00%; the 0.3% to 0.7% residual in Deciles 7 to 10 reflects strictly statutory premature-mortality cancellation at death with £0.00 estate recovery.*

<span class="para-num">3.16</span> Four distributional findings stand out from Table 3A: (i) middle-income graduates achieve the sharpest amortisation gains, with Decile 5 RAB falling by 7.3 percentage points (23.0% to 15.7%) and Decile 4 falling by 5.0 percentage points (58.1% to 53.1%) without any increase in monthly 9.0% payroll deductions; (ii) Decile 1 downside credit insurance remains fully protected at 92.2%; (iii) Deciles 7 to 10 collapse to pure premature-mortality residuals (0.3% to 0.7%), eliminating Plan 5's hidden post-2030 interest wedge; and (iv) `REF-FREM-SPA` (State Pension Age 68 locked at entry) grants mature entrants aged 29 and over shorter repayment horizons while saving £0.59 billion per cohort **[B]**.

### Table 3C: RP-2 Explored Alternatives and Sensitivities (Lifelong Probate and LURA CPOs Permanently Excluded)

| Explored Alternative or Sensitivity | Mean Debt (£) | PES FReM RAB (%) | Cohort RAB Outlay (£bn) | Direct Uni Grants (£bn) | Total Core HE Subsidy (£bn) | Delta Subsidy vs Lead (£bn) | Static Non-GraT Bill (£bn) | Static Non-GraT per Adult (£/adult) | Policy and Analytical Note |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| REF-FREM-SPA (Upper-Bound Sensitivity: SPA 68 Locked at Entry) | 38,925 | 26.14 | 4.58 | 2.77 | 7.35 | -0.59 | 3.42 | 94 | Saves £0.59bn/cohort vs REF-FREM-40 (earmarked for ages 60+ preventative NHS/occupational health) |
| REF-FREM-35 (Lower-Bound Sensitivity: 35-Yr Write-Off) | 38,925 | 33.85 | 5.93 | 2.77 | 8.70 | +0.76 | 4.05 | 111 | Shorter 35-year write-off tail |
| AWE Threshold Indexation (+1.2%/yr Real — End Fiscal Drag) | 38,925 | 39.82 | 6.97 | 2.77 | 9.75 | +1.81 | 4.53 | 124 | Ends real threshold drag on 40-yr arm |
| Choice A: Full 14-Subject Grants (£4.06bn Grants, Capped Non-Priority Fees) | 36,668 | 27.73 | 4.58 | 4.06 | 8.64 | +0.70 | 4.02 | 110 | £0.00 domestic TRAC deficit (+£1.29bn extra grant vs Choice B) |
| Choice C: Capped Non-Priority Fees w/o Non-Priority Grants (£2.77bn Grants) | 36,668 | 27.73 | 4.58 | 2.77 | 7.35 | -0.59 | 3.42 | 94 | Leaves -£1.29bn/cohort unpaid domestic TRAC deficit on universities |
| Rail 2 Essentials ICR Loan Comparator (£750/yr Cap at 60% Take-Up vs £1,000/yr Lead) | 38,558 | 29.35 | 5.09 | 2.77 | 7.86 | -0.07 | 3.66 | 100 | Lower Rail 2 cap; 0.00pp DfE-ONS gap; Option A commuter transport £1,080/yr deduplicated |
| Rail 2 Essentials ICR Loan Excluded (£0/yr — Pure Rent and £1,080 Commuter Transport Base) | 37,458 | 28.90 | 4.87 | 2.77 | 7.64 | -0.30 | 3.55 | 97 | Baseline without optional Rail 2 drawdown; isolates exact marginal Rail 2 D.99 cost |
| GraT/Non-GraT Tax-Mix Sensitivity — Low Non-GraT (42.9% Non-GraT / 57.1% GraT) | 38,925 | 29.50 | 5.17 | 2.77 | 7.94 | 0.00 | 3.41 | 93 | HMRC/LFS tax-incidence sensitivity on Layer 3 subsidy (£7.94bn) |
| GraT/Non-GraT Tax-Mix Sensitivity — Central (46.5% Non-GraT / 53.5% GraT) | 38,925 | 29.50 | 5.17 | 2.77 | 7.94 | 0.00 | 3.69 | 101 | HMRC/LFS tax-incidence sensitivity on Layer 3 subsidy (£7.94bn) |
| GraT/Non-GraT Tax-Mix Sensitivity — High Non-GraT (51.2% Non-GraT / 48.8% GraT) | 38,925 | 29.50 | 5.17 | 2.77 | 7.94 | 0.00 | 4.06 | 111 | HMRC/LFS tax-incidence sensitivity on Layer 3 subsidy (£7.94bn) |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Table 3C). Upper-Bound Health Co-Investment Memo: `REF-FREM-SPA` saves £0.59 billion per cohort versus `REF-FREM-40` (earmarked for ages 60+ preventative NHS and occupational health).*

## 3.4 Unified 14-Subject LEO and Choice B Reconciliation, GraT Incidence and Post-16 FE Parity Diagnostics

<span class="para-num">3.17</span> Table 2.3 (locked Table 3B) reconciles every subject bucket cleanly to Layer 3's headline 29.50% unified RAB (0.00 percentage point residual). Standalone Economics carries the lowest Exchequer credit loss (12.0% RAB; £53.9 million cohort subsidy despite £0 upfront grant), while Engineering (18.1% BEng; 17.7% MEng), 4-year Integrated Master's Sciences (17.7%), and Medicine and Dentistry (19.3%) sustain low credit losses even on 4-to-5-year principals **[B, C]**. Nursing and Midwifery (21.9% RAB; £21,507 debt) and Allied Health (22.5% RAB; £23,729 debt) confirm that explicit £8,185 to £8,970 upfront university grants resolve NHS recruitment debt aversion cleanly, whereas Creative Arts (£14,485 Full Net TRAC fee; 52.2% RAB; £1,215.1 million cohort subsidy) preserves studio departments through transparent ICR downside insurance backed by Section 2.3.1's UCAS Value Box and High-RAB Circuit-Breaker **[B, C]**.

<span class="para-num">3.18</span> To ground taxpayer legitimacy empirically, RP-2 triangulates ONS Census 2021, DfE GLMS 2024, and HMRC July 2026 marginal Income Tax bands (Tables 2.4 and 2.5) across FY 2025–26 revenue anchors (£323 billion Income Tax, £70 billion Employee NICs, £175 billion VAT) **[A, C]**. Although graduates represent 32.9% of UK adults aged 16 and over, they pay an estimated 59.5% of Income Tax, 50.3% of Employee NICs, 43.6% of Household VAT, and **53.5% of Combined Core Household Taxes** (sensitivity 48.8% to 57.1%), placing the **Non-GraT share at 46.5%** (sensitivity 42.9% to 51.2%) across 36.5 million Non-GraT adults **[C]**. Applying this weight to Layer 3's £7.94 billion Total Core HE Public Subsidy confirms that graduates self-fund **81.8%** of core HE financing, leaving a static Non-GraT bill of **£3.69 billion (£101 per adult; corridor £93 to £111)**—just £6 per adult per year above broken Plan 5 (£95) and £24 below Plan 2 (£125) **[B, C]**. Paired with IFS June 2026's finding that 59% of degrees yield a net lifetime Exchequer surplus (mean £75,000; median £24,000) and a parallel recommendation to end HM Treasury's £700 million to £840 million Growth and Skills Levy top-slice and reinvest it into Further Education adult classroom restoration (currently 54% below 2010–11), RP-2 avoids the Headcount Fallacy while advancing genuine post-16 parity **[A, B]**.

## 3.5 Years 1 to 9 Living-Away Student Transition Fairness (Hybrid Option T1-B and Option T3)

<span class="para-num">3.19</span> A decisive operational upgrade in `v0.6.0` is resolving horizontal fairness during the 9-year SPTSA construction ramp. Under the decoupled ramp (Table F0A-2 in Section 4), 150,000 active SPTSA beds open in Year 1—leaving **870,000 unplaced living-away students in Year 1**, tapering across 775,000 in Year 2, 667,000 in Year 3, 549,000 in Year 4, and 417,000 in Year 5 to zero in Year 9 (**3.792 million cumulative unplaced student-years**) **[B, C]**. Without a disciplined transition bridge, unplaced students paying commercial private rents face thousands of pounds of higher graduation debt than peers allocated to £127.50 per week National or £172.50 per week London SPTSA flats.

### Why Frozen VOA 2026/27 LHA SAR Fails as a Transition Ceiling

<span class="para-num">3.20</span> Auditing the Valuation Office Agency's (VOA) official 2026/27 Local Housing Allowance (LHA) Shared Accommodation Rates (SAR)—frozen at April 2024 levels derived from September 2023 rents under S.I. 2026/5—exposes an immediate design failure if raw LHA SAR were used as a transition ceiling **[A]**. Because SAR reflects unfurnished, bills-excluded room lets across mixed Broad Rental Market Areas (BRMAs), 2026/27 weekly VOA SAR sits at £78.61 in Birmingham, £79.25 in Greater Liverpool, £80.00 in Leeds, £80.55 in Sheffield, £87.45 in Nottingham, £94.72 in Central Greater Manchester, £117.68 in Bristol, £121.13 in Cambridge, £124.27 in Bath, £129.18 in Outer East London, and £149.59 in Inner South East London **[A]**. Raw VOA SAR sits £3 to £49 per week *below* SPTSA's own £127.50 National and £172.50 London inclusive rents in 10 of 12 major university cities (exceeding SPTSA only in Brighton and Hove at £135.00 and Central London at £190.97) **[A, B]**. Any viable transition mechanism must therefore legislate a dedicated **VOA Student-BRMA 30th-Percentile Bills-Inclusive Benchmark**, calibrated centrally at **£170 per week National** (ex-London) and **£265 per week London** (Low HMO-anchored £155 and £245; High Median £185 and £295) **[B, C]**.

### Why Option T2 Cash Grants and Option T1-A Top-Up Loans Fail Fiscal and Rent-Capture Tests

<span class="para-num">3.21</span> Evaluating alternative transition designs against OBR's October 2026 Economic and Fiscal Outlook headroom—**£15.0 billion** against the Stability Rule (current budget in 2029–30) and **£24.0 billion** against the Investment Rule (`PSNFL` falling in 2029–30)—and live May 2026 tenancy law rules out two superficially attractive options **[A]**:

1. **Rejection of Option T2 (Direct Cash Rent-Equalisation Grant):** Scoring 100% as current transfer expenditure (`D.75` or `D.62`), Option T2 increases PSCBD by **£236.0 million per year per 100,000 unplaced students** (incorporating 3.5% modelled verification overhead), hitting Year 1 PSCBD by **£1.82 billion to £2.05 billion**—consuming 12.1% to 13.7% of the Chancellor's entire £15.0 billion Stability Rule headroom—and totalling £8.95 billion over 9 years (£6.80 billion on a 76% UK-domiciled basis) **[A, B, C]**. Worse, econometric evidence (Gibbons and Manning, 2006; Fack, 2006; Brewer et al., 2019; Resolution Foundation, 2026) indicates that injecting universal earmarked rent cash into spatially captive, 80% to 100% student-occupied HMO and PBSA submarkets risks **33% to 65% private landlord rent capture** (£75.3 million to £143.7 million deadweight leakage per 100,000 students) **[C]**. The Renters' Rights Act 2025 Section 13 mechanism cannot suppress this capture because revised Housing Act 1988 s.14 caps rents strictly at *open-market comparables* (which rise circularly when all students receive cash grants), permits unconstrained inter-tenancy resets every summer under Ground 4A, and completely exempts roughly 450,000 code-accredited commercial PBSA beds under S.I. 2026/327 **[A]**.

2. **Rejection of Option T1-A (Top-Up Loan plus Automatic 100% Annual Write-Off):** Advancing a new cash top-up loan solely to pay private landlords while pre-committing to cancel 100% of that tranche annually violates ESA 2010's substance-over-form rule (MGDD 2022), exposing the scheme to ONS Economic Statistics Classifications Committee (ESCC) look-through reclassification as a `D.75` current grant hitting PSCBD in full **[A]**.

### How Hybrid Option T1-B plus Option T3 Achieves Debt Parity Cleanly

<span class="para-num">3.22</span> To achieve graduate debt parity without injecting inflationary cash into private landlords' hands or breaching the Stability Rule, RP-2 adopts **Hybrid `Option T1-B` plus `Option T3`**:

* **Option T1-B (Sunsetted Ex-Post Plan 5 Principal Equalisation Credit):** Advances zero extra cash during the academic year. After academic-year completion and tenancy verification via the live PRS Database, SLC applies a statutory, sunsetted (Years 1 to 9 only) ex-post principal reduction to the student's existing Plan 5 loan balance equal to $\max(0, \min(\text{Verified Rent}_i, \text{Cap}_{\text{BRMA, 30th}}) - \text{Rent}_{\text{SPTSA}}) \times \text{Eligible Weeks}_i$, capped at £170 per week National and £265 per week London (£2,280 per student per year blended across 44.2 weighted contract weeks, or £228.0 million gross debt relief per 100,000 students) **[B, C]**. Because roughly 45% of Plan 5 borrowers never repay their top slice in full, applying a central **60% marginal present-value factor** (range 55% to 67%) scores `Option T1-B` under ONS partitioned loan accounting as a **`D.99` capital transfer in PSNI (`RAME`) of £136.8 million per year per 100,000 students**—totalling **£5.19 billion** over 9 years on the 100% England-domiciled lead basis (or **£3.94 billion** on a 76% UK all-student SLC-eligible sensitivity memo) **[A, B, C]**. Direct `RDEL` administration stands at just **£3.4 million per 100,000 students** (£0.130 billion over 9 years; 1.5% modelled overhead), alongside minor trailing `D.41` modified interest drag of roughly £3.4 million to £4.1 million per year per 100,000 cohort-years **[B, C]**. Because zero upfront cash enters the rental market and every pound above the 30th-percentile ceiling falls 100% on student cash, estimated landlord rent capture drops to **0% to 5%** **[C]**. Pre-legislative ONS/ESCC confirmation is secured by anchoring `Option T1-B` to a hard statutory 9-year sunset and verifiable SPTSA capital-delivery triggers **[A]**.

* **Option T3 (40,000 Voluntary Turnkey Commercial PBSA Acquisitions):** Exploiting 2026 commercial PBSA repricing—where CBRE's September 2026 Index recorded prime regional capital values falling 11.4% and Unite Group earmarked 15,000 to 20,000 non-core beds across 9 city exits (91% already rated EPC A or B)—SPTSA voluntarily acquires **40,000 operational commercial beds across Years 1 to 3** (15,000 in Year 1, 15,000 in Year 2, 10,000 in Year 3) at **£80,000 per bed all-in** (£72,000 purchase price plus £3,000 SDLT and legal plus £5,000 standardisation and 1:18 laundry fit-out = £3.20 billion CapEx) **[B, C, D]**. These beds immediately shrink the unplaced queue, exert disinflationary pressure on local rents, and serve as the rolling decant buffer for Gateway-2-compliant legacy hall retrofits **[B, C]**.

### Table F0C: Hybrid Option T1-B Transition and ONS S.11001 PIM P.51c Consolidation Build-Up Card

| Transition, Living-Essentials Rails and S.11001 Parameter | Locked Value | Analytical Basis and Statutory Scope |
|---|---:|---|
| Option T1-B Gross Credit per 100k Unplaced Students (£m/yr) | 228.0 | 170 National and 265 London VOA BRMA 30th-pct caps |
| Option T1-B D.99 Capital Transfer per 100k Students (£m/yr) | 136.8 | 0.60 marginal PV factor (range 0.55 to 0.67) |
| Option T1-B RDEL Administration per 100k Students (£m/yr) | 3.4 | 1.5% modelled operational administration |
| Option T1-B 9-Year Cumulative D.99 PSNI (100% England Lead, £bn) | 5.19 | 3.792m unplaced student-years (Years 1 to 9 sunset) |
| Option T1-B 9-Year Cumulative RDEL Admin (100% England Lead, £bn) | 0.130 | Strictly separated from steady-state Layer 3 RAB |
| Memo: UK 76% All-Student Sensitivity 9-Year D.99 PSNI (£bn) | 3.94 | 76% SLC-eligible sensitivity memo (admin £0.099bn) |
| S.11001 PIM P.51c Early Hyperbolic Depreciation (Yrs 10 to 20, £bn/yr) | 1.271 | 0.75x hyperbolic on £84.72bn AN.111 over 50-yr life |
| S.11001 PIM P.51c Steady-State Depreciation (Yr 21+, £bn/yr) | 1.694 | Strictly PSNB-neutral (+P.51c PSCBD, -P.51c PSNI) |
| S.11001 Raw Statistical PSCBD Wedge Early vs Sinking Fund (£bn/yr) | 0.390 | Early P.51c (£1.271bn) minus cash sinking (£0.881bn) |
| S.11001 Raw Statistical PSCBD Wedge Steady-State (£bn/yr) | 0.813 | Steady P.51c (£1.694bn) minus cash sinking (£0.881bn) |
| Consolidated NLF 40 bps HRA Margin at Peak (£bn/yr) | 0.339 | Intra-sector PWLB D.41 eliminated (80 bps memo £0.678bn) |
| Recalibrated Summer Net Margin with Override (£bn/yr) | 0.209 | 27.6% occupancy (183.1k beds); downside no override £0.102bn |
| Total Consolidated Current-Account Cover at 40 bps (£bn/yr) | 1.429 | Sinking (£0.881bn) + 40 bps NLF (£0.339bn) + Summer (£0.210bn) |
| Rail 1 Entry Starter Pack Card (£ per entering student, RDEL) | 350 | Universal preloaded retail card across 450,000 entrants + 1.5% admin |
| Rail 1 Annual England RDEL Outlay incl. Admin (£bn/yr) | 0.160 | Direct £0.158bn + admin £0.002bn (triggers 19.86% UK RDEL Barnett) |
| Option A Commuter Transport Base (£/yr; zero equipment overlap) | 1,080 | Splits legacy £1,685/yr bundle; £605/yr migrated to Rail 2 |
| Rail 2 Optional Study and Essentials ICR Cap (£/yr at 60% take-up) | 1,000 | Universal opt-in on floating 2.45% PES rail (£750/yr comparator in Table 3C) |
| Rail 2 Cohort Gross Lending (£bn/yr, F.4 + D.99 RAME) | 0.660 | Mean increment £1,466/borrower (marginal D.99 RAB £0.295bn; £0 RDEL Barnett) |

*Source: Project DELTA Fiscal Model v0.6.0 (`student_finance.py` and `pbsa_capital.py`).*

---

# Section 4: 3-Way Tenure EPC 19°C Utilities Engine and Complete `S.11001` Split-Spec SPTSA Engineering Blueprint

<span class="para-num">4.1</span> Delivering a £6,265 (13.9%) reduction in mean student graduation debt under Layer 3—while eliminating winter student fuel poverty and ending £190 to £462 per week commercial Purpose-Built Student Accommodation (PBSA) rent extraction—depends on two tightly engineered physical-infrastructure systems. The first is an automated **3-Way Tenure EPC 19°C Student Utilities and Connectivity Engine** (Section 4.1). The second is the **1,020,000-bed Zero-CPO `S.11001` Split-Spec Statutory Public Trust for Student Accommodation (SPTSA)**, benchmarked against live 2026 UK quantity-surveyor construction rates, Building Safety Act 2022 gateways, university hall encumbrance realities, and ONS Public Non-Financial Corporation (`S.11001`) national-accounts rules (Sections 4.2 to 4.6).

## 4.1 3-Way Tenure EPC 19°C Student Utilities and Connectivity Engine

<span class="para-num">4.2</span> Under baseline student finance, students receive uncalibrated, means-tested cash loans regardless of whether they inhabit a modern insulated residence or an uninsulated solid-wall Victorian House in Multiple Occupation (HMO). Because 72% of private student HMOs sit in Energy Performance Certificate (EPC) Bands D to G, 58% of private HMO occupants ration winter heating below 16°C—breaching both the 18°C minimum physiological threshold established by the World Health Organization and UK Health Security Agency and the 19°C sedentary cognitive study standard (World Health Organization, 2018; UKHSA, 2025; MHCLG, 2026) **[A]**.

### First-Principles Building-Physics Algebra and 10% Sovereign CCS Bulk Procurement

<span class="para-num">4.3</span> The utilities engine inside the Project DELTA Fiscal Model `v0.6.0` calculates property-specific annual energy, water, and digital connectivity grants directly from Q4 2026 Ofgem regulatory tariffs, English Housing Survey (EHS) SAP 10.2 thermal demand profiles, Ofwat PR24 metered water charges, and Ofcom telecoms benchmarks **[A, B]**:

* **Regulatory Unit Tariffs and Standing Charges:** Single-rate electricity is priced at £0.2632 per kWh with a £200.13 annual standing charge, while mains gas is priced at £0.0797 per kWh with a £108.33 annual standing charge **[A]**. Metered water and sewerage is priced at £3.75 per cubic metre across 30 cubic metres per year per student (plus a £25.00 household standing charge, or £95.00 per year communal low-flow water in PBSA), alongside £96.00 per student for shared full-fibre HMO broadband (£48.00 institutional Janet eduroam Wi-Fi in PBSA) and £96.00 per year for an individual 50GB 5G study SIM **[A, B]**.
* **10% Crown Commercial Service (CCS) Sovereign Bulk Discount (0.90 Multiplier):** Aggregating England's 1,500,000 active full-time student accounts onto a single virtual sovereign settlement ledger under CCS Framework RM6251 (Supply of Energy), Water UK single-ledger billing, and CCS telecoms frameworks strips out negotiable retail supplier EBIT, bad-debt premia, acquisition costs, and forward wholesale spreads—strictly respecting the 28% non-negotiable monopoly network and policy-levy share of the Ofgem cap—to lock a verified 0.90 statutory procurement multiplier **[A, C]**.

### Automated Cross-Departmental Delivery and the Two-Step Landlord Thermal Penalty

<span class="para-num">4.4</span> Operational execution replicates the live DESNZ–DWP Warm Home Discount data-matching spine under Section 35 of the Digital Economy Act 2017 paired with an Ofgem Standard Licence Condition modification **[A, C]**. At enrolment via GOV.UK One Login, each student selects their term-time residence from an Ordnance Survey OS Open UPRN dropdown, enabling the SLC–DESNZ Clearinghouse to query the live MHCLG Find an Energy Certificate REST API and Met Office 18-region Heating Degree Days (Base 15.5°C, equating to 19°C internal ambient temperature) and route monthly credits directly to MPAN electricity and MPRN gas meters via Electralink DTN and DCC CSS **[A, C]**. For the 45% of private HMO students on bills-included tenancies, mandatory UPRN and MPAN registration on the live May 2026 Renters' Rights Act PRS Database combined with Ofgem Maximum Resale Price (MRP) rules enforces 100% pass-through **[A]**.

<span class="para-num">4.5</span> To eliminate private landlord moral hazard completely, the engine executes a **Two-Step Moral-Hazard Lock**:

1. **Upfront 19°C Student Protection:** The Clearinghouse credits 100% of the property's actual EPC Band A to G 19°C requirement upfront (stock-weighted Tenure 1 PRS mean of £863 per year net; £959 gross) so no student freezes due to landlord fabric neglect **[B, C]**.
2. **Mandatory Landlord Thermal Penalty Recoupment Above EPC Band C (£733 Cap):** Permanent Exchequer liability on residual private HMOs is capped strictly at the EPC Band C benchmark (£733 per year net per student). For every sub-Band C HMO, the Clearinghouse automatically deducts 100% of the thermal inefficiency excess from the landlord's PRS Database rent ledger—ranging from £109 per student per year in Band D (£435 per 4-bed HMO) up to £598 per student per year in Band G (£2,392 per 4-bed HMO), yielding a stock-weighted PRS recoupment mean of £136 per student per year (£543 per HMO) **[B, C]**.

### Three-Way Tenure Geometry and Migration Savings

<span class="para-num">4.6</span> Entitlements differentiate cleanly across England's three residential student tenures: **Tenure 1 residual private HMOs** (23.4 square metres effective heated footprint; £863 per year stock-weighted net grant); **Tenure 2 parental home commuters** (32% of cohort; 7.0 square metres marginal study-bedroom footprint, 520 kWh marginal electricity, 30 cubic metres water, and 5G SIM with £0.00 duplicated standing charges or broadband, yielding £399 per year net); and **Tenure 3 Statutory Public Trust PBSA** (18.67 square metres net heated footprint served by communal heat pumps at COP 3.00, yielding £446 per year net on the blended Band A/B specification) **[B, C]**. Migrating 840,000 living-away HMO students into SPTSA flats saves £417 per bed per year permanently, reducing annual student utility PSCBD from £1.00 billion to £0.65 billion by Year 10 **[B, C]**.

### Table 4.1: 3-Way Tenure EPC 19°C Thermal Demand, Net Utility Grants (0.90 CCS Multiplier) and PRS Landlord Thermal Penalty Matrix (Constant 2026 Prices)

| EPC Band and SAP Thermal Demand | T1 PRS HMO Useful Thermal (kWh/yr) | T1 PRS Blended Gross Cost (£/yr) | T1 PRS Blended Net Grant (£/yr) | PRS Landlord Thermal Penalty above Band C (£/yr) | T2 Parental Home Net Grant (£/yr) | T3 Public Trust PBSA Net Grant (£/yr) | Badge |
|---|---:|---:|---:|---:|---:|---:|---|
| Band A+ (15.0 kWh/m²/yr — Passivhaus Sens.) | 351 | 591 | 532 | 0 | 321 | 398 | [B] |
| Band A and B Blended (47.6 kWh/m²/yr — PBSA Lead) | — | — | — | — | — | 446 | [B, C] |
| Band A (42.0 kWh/m²/yr) | 983 | 660 | 594 | 0 | 339 | — | [B] |
| Band B (68.0 kWh/m²/yr) | 1,591 | 727 | 654 | 0 | 356 | — | [B] |
| Band C (102.0 kWh/m²/yr — Taxpayer Cap) | 2,387 | 814 | 733 | 0 | 379 | — | [B] |
| Band D (148.0 kWh/m²/yr — 42% Modal PRS) | 3,463 | 935 | 842 | 109 | 410 | — | [B] |
| Band E (205.0 kWh/m²/yr — 22% PRS) | 4,797 | 1,085 | 976 | 243 | 448 | — | [B] |
| Band F (275.0 kWh/m²/yr — 6% PRS) | 6,435 | 1,269 | 1,142 | 409 | 494 | — | [B] |
| Band G (355.0 kWh/m²/yr — 2% PRS) | 8,307 | 1,479 | 1,331 | 598 | 548 | — | [B] |
| **Stock-Weighted Mean (EHS Weights)** | 3,677 | 959 | 863 | 136 | 399 | 446 | [B, C] |

*Source: Project DELTA Fiscal Model v0.6.0 utilities module calibrated to Q4 2026 Ofgem tariffs (£0.2632/kWh electricity, £0.0797/kWh gas), Ofwat PR24 water (£3.75/m³), Ofcom telecoms, and EHS SAP 10.2 stock distributions.*

---

## 4.2 Split-Spec Building Physics and HM Treasury Green Book Marginal Value-for-Money Proof

<span class="para-num">4.7</span> A central engineering upgrade in `v0.6.0` is transitioning the SPTSA capital specification from a blanket Certified Passivhaus Band A+ mandate (15 kWh/m²/yr) to a **Value-Engineered Split-Spec EPC Band A/B portfolio**. Building-physics modelling exposes sharp diminishing marginal returns when whole-house Passivhaus studies are transposed uncritically onto compact student cluster flats.

<span class="para-num">4.8</span> In a standardised 6-bed SPTSA cluster flat (Layout A), net heated floor area per student is just 18.67 square metres, thermally buffered by heated neighbouring flats on four to five sides **[B, C]**. Served by communal all-electric Air-Source Heat Pumps (ASHPs) operating at a seasonal Coefficient of Performance (COP) of 3.0 and supplied via CCS RM6251 at a net tariff of roughly 24p per kWh, annual space-heating electricity costs just £22 per year under Passivhaus Band A+ (93 kWh), £62 per year under Standard EPC Band A (42 kWh/m²/yr; 261 kWh), and £100 per year under Standard EPC Band B (68 kWh/m²/yr; 423 kWh) **[B, C]**.

### The 0.15 to 1 Green Book Marginal Benefit-Cost Ratio Failure of Blanket Passivhaus A+

<span class="para-num">4.9</span> Upgrading the 800,000 new-build volumetric modular beds from Standard EPC Band A (£92,000 per bed blended turnkey CapEx) to Certified Passivhaus Band A+ (£100,000 per bed) requires an additional £8,000 per bed in capital expenditure **[B, C]**. Amortised over 50 years at the real PWLB annuity rate, that £8,000 capital premium adds £282 per bed per year to break-even rents solely to save 168 kWh per year of heating electricity—worth just £40 per bed per year in bill savings **[B, C]**. Even after monetising 50 years of avoided grid greenhouse gas emissions under DESNZ Green Book carbon values (£300 per tonne rising to £550 per tonne along a decarbonising Seventh Carbon Budget grid, averaging £2.26 per bed per year), the combined 50-year Present Value of avoided electricity (£1,144) plus carbon (£72 to £81) totals £1,224 per bed against £8,000 in marginal CapEx—producing a **marginal Green Book Benefit-Cost Ratio (BCR) of 0.15 to 1** **[B, C]**. Even allowing for a 60% on-site workmanship performance gap leaves the marginal BCR below 0.30 to 1, while abandoning third-party Passivhaus Institute certification queues increases volumetric factory throughput by 15% to 20% **[B, C]**.

<span class="para-num">4.10</span> By contrast, specifying **Standard EPC Band A (42 kWh/m²/yr; £92,000 per bed)** for new builds satisfies the statutory Future Homes Standard taking effect on 24 March 2027, while targeting **Standard EPC Band B (68 kWh/m²/yr; £44,000 per bed)** for 1960s to 1980s university hall retrofits deploys non-invasive cavity or internal insulation, modern double glazing, and communal ASHP de-gasification without structurally prohibitive EnerPHit balcony stripping **[A, B, C]**. Reconciled against live 2026 UK construction benchmarks—where BCIS All-in Tender Price Index growth sits at 3.2% to Q3 2026, Gardiner and Theobald forecasts 3.25% tender inflation, and commercial PBSA averages £150,000 to £222,000 per bed—SPTSA achieves £92,000 per bed new-build CapEx by capturing a 14% bulk procurement discount across 12 regional CCS Framework RM6184 lots, eliminating 15% to 20% commercial developer profit and £17,808 per bed London Payment-in-Lieu (PiL), and capping 80% of regional developments at 6 storeys or fewer (below 18 metres) to avoid Building Safety Act Higher-Risk Building (HRB) Gateway 2/3 queues (22-week and 20-week BSR medians) and 30 September 2026 two-staircase penalties, while pricing full HRB compliance and the 50%-brownfield Building Safety Levy (S.I. 2025/1236) on London blocks **[A, B, C]**.

---

## 4.3 Zero-CPO Three-Tier Land Assembly, University Hall Encumbrance Audit and Decoupled 9-Year S-Curve

<span class="para-num">4.11</span> Delivering 1,020,000 beds across 350 beds per hectare nationally and 550 beds per hectare in Greater London requires a physical footprint of 2,700 hectares (2,400 hectares National; 300 hectares London) **[C]**. Auditing UK university estates, public land registers, and commercial office EPC stranding confirms that 100% of this footprint can be assembled with **zero Compulsory Purchase Orders** across three land tiers holding a **4.4x overall safety margin** (12,000 hectares developable within 2 kilometres):

* **Tier 1 (40% of Portfolio; 1,100 ha used of 2,500 ha developable HEI infill = 2.2x buffer):** Voluntary university campus infill, car-park decking, and transferred legacy halls, relieving university balance sheets of deferred estates maintenance **[B, C]**.
* **Tier 2 (35% of Portfolio; 960 ha used of 4,100 ha proximate public brownfield = 4.3x buffer):** Intergovernmental Existing Use Value (EUV) transfers across NHS Teaching Hospital grounds and car parks, Network Rail and TfL station over-site aprons (validated by TfL's 12-storey modular student block above Holloway Road station), and Local Authority Brownfield Land Registers (CPRE 2025 identifies 29,977 hectares in England) **[A, B, C]**.
* **Tier 3 (25% of Portfolio; 690 ha required; zero CPOs):** Replaces LURA 2023 s.190 CPOs with a binding Three-Step Zero-CPO Protocol: (i) voluntary private-treaty acquisition of stranded EPC Band D to G commercial offices facing the Government's June 2026 MEES mandate (EPC Band B by 2031 for buildings above 1,000 square metres); (ii) direct substitution from the 3,140 hectares of unused Tier 2 public surplus whenever private vendors demand speculative hope value; and (iii) spatial catchment widening from 2.0 kilometres to 3.5 to 5.0 kilometres along transit corridors (expanding searchable area 3.1x to 6.3x), supported by 1/3-off National Rail Student Season Tickets and Section 106 no-car tenancies **[A, B, C]**.

<span class="para-num">4.12</span> Across contrasting UK university geographies, three **Spatial Campus Archetypes** preserve the national 40% / 35% / 25% tier mix: **Archetype A** (15% portfolio; split-site, rural, and campus-village universities such as Exeter Penryn, Loughborough, and Lancaster at 60% T1 / 5% T2 / 35% T3); **Archetype B** (25% portfolio; historic and UNESCO cores such as Oxford, Cambridge, Durham, Bath, and York at 20% T1 / 35% T2 / 45% T3); and **Archetype C** (60% portfolio; metropolitan civic campuses such as Manchester, Birmingham, Leeds, and London at 43% T1 / 43% T2 / 14% T3) **[C]**.

### University Hall Encumbrance Audit and Rebalancing to 800k / 180k / 40k (£84.72bn)

<span class="para-num">4.13</span> A decisive empirical audit in `v0.6.0` tested the earlier assumption that 220,000 unencumbered university hall beds could transfer at £0 land cost and undergo 50,000 beds per year of deep EPC Band B retrofit during 10-week summer vacations. Because OfS ended mandatory English HESA Estates Management Record (EMR) reporting after 2018/19, encumbrance totals are triangulated from Unite Group's H1 2026 census and audited partner filings **[B, E]**:

* **Total UK University-Operated Stock:** 325,000 beds UK-wide (roughly 270,000 in England) **[B, E]**.
* **Less DBFO, PFI and SPV Concessions (≈85,000 UK Beds; range 75,000 to 95,000):** Ring-fenced 40-to-125-year concessions operated by UPP Group (34,000+ rooms), Campus Living Villages (13,000+ beds), Balfour Beatty (6,851 beds), HICL/Catalyst (4,191 Sheffield beds), Equitix/Equans (Manchester Fallowfield 3,300 beds), Uliving, and Unite University Partnerships—blocked from voluntary early exit by prohibitive **Spens make-whole penalties** embedded in long-dated project bonds **[A, B, E]**.
* **Less Directly Debt-Encumbered and Negative-Pledge Stock (≈55,000 UK Beds; range 45,000 to 70,000):** Across £13.7 billion to £15.0 billion of external UK university borrowing, transferring halls at £0 without lender waivers triggers negative-pledge and EBITDA covenant breaches requiring OfS notification under Regulatory Advice 16 **[A, B, E]**.
* **Net Immediately Unencumbered Pool:** Leaves roughly **185,000 UK beds** (roughly 154,000 in England)—a 35,000-bed UK shortfall against the legacy 220,000 target—augmented over Years 3 to 9 by roughly **12,000 natural 2026 to 2036 PFI handbacks** (range 10,000 to 15,000 from first-wave 25-to-30-year availability PFIs) **[B, E]**. In England specifically, the roughly 26,000-bed increment between the approximately 154,000 immediately unencumbered university halls and the 180,000 Tier 1A retrofit target is bridged over Years 3 to 9 via roughly 12,000 natural 2026 to 2036 PFI handbacks plus approximately 14,000 voluntary lender debt-substitution waivers on distressed halls **[B, C, E]**.

<span class="para-num">4.14</span> Concurrently, executing 50,000 deep retrofits per year inside 10-week summer windows is blocked by 16-to-33-week BSR Gateway 2 determination times on HRBs, 6-to-24-month full-block decanting requirements for ASHP, facade, RAAC, and asbestos remediation, and CITB/HPA heat-pump installer constraints **[A, B, D]**. Version `v0.6.0` resolves both blockers cleanly by reallocating 40,000 beds from Tier 1A retrofits (220,000 down to **180,000**) into **Tier 1B `Option T3` Voluntary Turnkey Commercial PBSA Acquisitions (40,000 beds at £80,000 per bed all-in; 91% already EPC A/B)**—lifting total CapEx by £1.44 billion (1.73%) from £83.28 billion to **£84.72 billion (£83,059 per bed)**—and decoupling immediate Year 1 active public operation (**120,000 transferred beds** plus 15,000 `T3` buys and 15,000 new builds = 150,000 active Year 1 beds) from a realistic Gateway-2-compliant retrofit ramp (**15,000 in Year 1, 25,000 in Year 2, 35,000 in Years 3 and 4**) using the 40,000 `T3` beds as a rolling decant buffer **[B, C]**.

### Table F0A: Split-Spec S.11001 SPTSA Capital Build-Up Card (1,020,000 Beds, Constant 2026 Prices)

| SPTSA Capital Tier (Constant 2026 Prices) | Target Beds | EPC Band | Thermal Demand (kWh/m²/yr) | Gross Area (m²/bed) | Blended CapEx (£/bed) | Total CapEx (£bn) |
|---|---:|---|---:|---:|---:|---:|
| Tier 2 New Build (EPC Band A, Layout A En-Suite GRP Pod) | 800,000 | A | 42 | 25.5 | 92,000 | 73.60 |
| Tier 1A University Hall Voluntary Transfers and Retrofits (EPC Band B, Layout B) | 180,000 | B | 68 | 23.0 | 44,000 | 7.92 |
| Tier 1B Option T3 Voluntary Turnkey Commercial PBSA Acquisitions (Decant Buffer) | 40,000 | A/B (≈91%) | 52 | 24.0 | 80,000 | 3.20 |
| **Core SPTSA Total (Zero-CPO, S.11001)** | 1,020,000 | A and B | 47 | 25.0 | 83,059 | 84.72 |
| Memo: Model C2 Catering Hub (excluded from core) | 255,000 | Campus | — | — | 2,200 | 0.56 |

*Source: Project DELTA Fiscal Model v0.6.0 (`pbsa_capital.py`). Model C2 Summer-Flex Campus Catering Hub (£0.56bn across 25% of off-campus precincts) is self-financing at 113.1% DSCR (£22.4 million annual margin versus £19.8 million PWLB debt service) and reported strictly as a separate memo.*

### Table F0A-2: Decoupled 9-Year SPTSA Delivery Ramp and Unplaced Living-Away Vector (Years 1 to 9)

| Delivery Year | Tier 1A Transfers (000s) | Tier 1A Retrofits (000s) | Tier 1B T3 Turnkey (000s) | Tier 2 New Build (000s) | Cumulative Active Beds (000s) | Unplaced Living-Away (000s) | Annual CapEx (£bn) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Year 1 | 120 | 15 | 15 | 15 | 150 | 870 | 3.24 |
| Year 2 | 35 | 25 | 15 | 45 | 245 | 775 | 6.44 |
| Year 3 | 13 | 35 | 10 | 85 | 353 | 667 | 10.16 |
| Year 4 | 3 | 35 | 0 | 115 | 471 | 549 | 12.12 |
| Year 5 | 2 | 30 | 0 | 130 | 603 | 417 | 13.28 |
| Year 6 | 2 | 20 | 0 | 130 | 735 | 285 | 12.84 |
| Year 7 | 2 | 10 | 0 | 120 | 857 | 163 | 11.48 |
| Year 8 | 2 | 5 | 0 | 95 | 954 | 66 | 8.96 |
| Year 9 | 1 | 5 | 0 | 65 | 1,020 | 0 | 6.20 |
| **9-Year Cumulative Total** | 180 | 180 | 40 | 800 | 1,020 | 3,792 | 84.72 |

*Note: Cumulative Unplaced Living-Away student-years sum identically to 3,792 thousand (3.792m) feeding Hybrid Option T1-B.*

---

## 4.4 Cluster Architecture, Turnkey FF&E, 50-Year Sinking Fund, Bottom-Up OPEX Staffing, Laundry Hubs and Model C2 Summer Catering

<span class="para-num">4.15</span> Residential dignity and 50-year asset solvency are governed by six tightly costed operational standards.

### 1. Cluster Architecture: Layout A (En-Suite GRP Pods) versus Layout B (2-WC and 2-Shower Shared)

<span class="para-num">4.16</span> SPTSA standardises on two 6-bed cluster flat typologies that substantially exceed UK statutory HMO floors (which permit a 1:5 bath/shower ratio and 6.51 square metre bedrooms) **[A, C]**. **Layout A** (primary new-build standard; 25.5 square metres GIA and 18.67 square metres net heated per bed) pairs a 30 square metre communal kitchen-dining-lounge with six factory-fitted GRP wet-room pods. **Layout B** (primary Tier 1A retrofit standard; 23.0 square metres GIA and 17.20 square metres net heated per bed) avoids invasive concrete-slab core-drilling by providing a central sanitary core of **2 separate lockable WC rooms and 2 separate lockable shower rooms** (a 1:3 ratio across both), saving £6,500 per bed in CapEx and reducing break-even 40-week rent by £194 per year **[C]**.

### Table 4.2: Comparative Architectural and Financial Specification — Layout A versus Layout B Cluster Flats (Constant 2026 Prices)

| Architectural or Financial Parameter | Layout A: 6-Bed En-Suite Cluster (Primary New Build) | Layout B: 6-Bed Shared Cluster (Primary Tier 1A Retrofit) | UK Statutory HMO Minimum (2006 Regs) | Engineering and Financial Delta (Layout B vs. Layout A) |
|---|---|---|---|---|
| **Gross Internal and Net Heated Area per Bed** | 25.5 m² GIA; 18.67 m² net (153 m² flat) | 23.0 m² GIA; 17.20 m² net (138 m² flat) | Minimum 6.51 m² bedroom; 10.5 m² kitchen | Reduces GIA by 2.5 m² (9.8%) and net heated area by 1.47 m² (7.9%). |
| **Sanitary Specification and Ratio** | 6 factory-podded GRP wet-rooms (1:1 ratio) | 2 separate lockable WCs plus 2 separate lockable showers (1:3 ratio) | 1:5 bath/shower; 1 separate WC per 5 sharing | Doubles sanitary access versus statutory floor; reduces morning queuing. |
| **Capital Cost and 40-Week Rent Delta** | Baseline (£92,000 Band A new build) | Saves £6,500/bed CapEx (£44,000 Band B retrofit) | Not applicable | Reduces 52-week rent by £229/yr and 40-week rent by £194/yr at 2.5% real. |

*Source: SPTSA architectural cost model calibrated to HMO Regulations 2006 and ANUK/Unipol National Code (February 2026).*

### 2. Turnkey Initial FF&E Package (£3,200 per Bed; £19,200 per 6-Bed Flat)

<span class="para-num">4.17</span> Every bed is delivered turnkey-equipped via bulk CCS procurement at **£3,200 per bed** (£1,850 private study-bedroom plus £1,350 shared kitchen-lounge), complying with BS 7177 Crib 5 fire-safety standards and ANUK/Unipol Clause 4.28 **[A, C]**.

### Table 4.3: Itemised SPTSA Turnkey Initial FF&E Summary Schedule (£3,200 per Bed, Constant 2026 Bulk CCS Prices)

| Space and Item Category | Key Specification and Durability Standard | Cost per 6-Bed Flat (£) | Cost per Bed (£) |
|---|---|---:|---:|
| **Bedroom Structural and Sleep** | Small-double steel/FSC bed frame (15-yr warranty) plus BS 7177 Crib 5 pocket-sprung mattress | 4,080 | 680 |
| **Bedroom Study and Storage** | 1.4m laminate desk, BIFMA ergonomic chair, full-height wardrobe and BS 5867 blackout blind | 5,250 | 875 |
| **Bedroom Access and Connectivity** | FD30S acoustic fire door with RFID smart lock, Wi-Fi 7 access point and LED desk lamp | 1,770 | 295 |
| **Shared Kitchen Appliances** | Dual tall larder fridges (700L) and freezers (560L), dual 4-zone induction hobs, fan ovens, microwave and dishwasher | 5,770 | 962 |
| **Shared Dining, Lounge and Storage** | 6 lockable dry-food cupboards, 6-seat dining set, two Crib 5 3-seater sofas and 55-inch smart screen | 2,330 | 388 |
| **Total Turnkey Initial FF&E Package** | **Included inside Turnkey CapEx; renewed via CPIH Sinking Fund** | **19,200** | **3,200** |

*Source: SPTSA turnkey FF&E specification calibrated to ANUK/Unipol National Code (February 2026).*

### 3. Actuarial Solvency of the CPIH-Indexed £863.78 per Bed Lifecycle Sinking Fund

<span class="para-num">4.18</span> To prevent deferred maintenance backlogs, every bed contributes **£863.78 per year** (£864 rounded; £0.881 billion per year across 1.02 million beds, CPIH-indexed at 2.0%) into a ring-fenced Lifecycle Sinking Fund financing six 7-year minor interior revamps (£4,000 real at Years 7, 14, 21, 28, 35, and 42) and one Year-25 major M&E and facade overhaul (£20,000 real) **[C]**. At the exact Fisher real PWLB rate of 2.451% (4.5% nominal deflated by 2.0% CPIH), the present value of all scheduled revamps (£24,741) multiplied by the 50-year annuity factor (0.034913) equals £863.78 per bed per year exactly **[C]**. Across the 9 staggered construction vintages, the pooled national sinking fund builds a surplus peaking at £13.6 billion nominal (£8.5 billion real) in Year 24, then draws a temporary **Years 30 to 50 Revolving PWLB Liquidity Bridge** (peaking at £10.8 billion nominal / £5.4 billion real in Year 36) to absorb the Year-25 overhaul wave before self-extinguishing to £0.0 billion by Year 58—avoiding a regressive £191 per year Generation-1 surcharge **[C]**.

### 4. Bottom-Up Annual OPEX and about 19,000-FTE Staffing Schedule (Table F0B)

<span class="para-num">4.19</span> Recurring annual OPEX is engineered bottom-up at **£1,900 per bed National**, **£2,400 per bed London**, and **£2,000 per bed blended** (CPIH-indexed), pricing the April 2026 National Living Wage (£12.71 per hour), 15% Employer NICs, and 10% employer pension across roughly **19,000 permanent FTEs** nationwide (≈16,800 local site operations FTEs for 24/7 pastoral, security, cleaning, and maintenance roles plus ≈2,150 central and regional HQ FTEs for IT, procurement, and NAO audit compliance) alongside reactive repairs, insurance, statutory fire/BSR/lift testing, and a 5.0% void and wage buffer **[A, C]**.

### Table F0B: Bottom-Up Annual OPEX, Lifecycle Sinking Fund and Initial Turnkey FF&E Build-Up Card

| Operating Cost and Lifecycle Line Item | National (£/bed) | London (£/bed) | Blended 80-20 (£/bed) |
|---|---:|---:|---:|
| Local Site Operations Payroll (≈16.5 FTEs per 1,000 beds; ≈16,800 FTEs) | 720 | 880 | 752 |
| Central and Regional SPTSA HQ Admin Payroll, IT, Offices and NAO Audit (≈2.1 FTEs per 1,000 beds; ≈2,150 FTEs) | 150 | 160 | 152 |
| Reactive Day-to-Day Repairs and Grounds (ANUK and Unipol 24hr, 5d and 28d SLAs) | 320 | 400 | 336 |
| Building, Terrorism and Public Liability Insurance | 210 | 280 | 224 |
| Statutory Fire, BSR, Lift, Legionella and EICR Testing plus £12 Laundry Servicing | 170 | 220 | 180 |
| Commercial Waste, Communal Supplies and RFID Portal Licences | 110 | 130 | 114 |
| 5.0% Void, Bad-Debt and Real-Wage Contingency Buffer | 220 | 330 | 242 |
| **Total Bottom-Up Annual OPEX (April 2026 NLW £12.71, 15% ENICs, 10% Pension)** | 1,900 | 2,400 | 2,000 |
| Memo: CPIH-Indexed Lifecycle Sinking Fund (separate reserve) | 864 | 864 | 864 |
| Memo: Initial Turnkey FF&E Capital Fit-Out (one-off, £19,200 per 6-bed flat) | 3,200 | 3,200 | 3,200 |

*Source: Project DELTA Fiscal Model v0.6.0 (`pbsa_capital.py`). Staffing totals about 19,000 permanent FTEs across 1.02m beds (≈16.5 local site FTEs + ≈2.1 HQ FTEs per 1,000 beds). Exact sinking fund = £863.78/bed/yr (£0.881bn/yr full estate) at Fisher 2.451% real. Turnkey FF&E = £1,850 bedroom + £1,350 shared kitchen-lounge per bed.*

### 5. In-House 1:18 Commercial Heat-Pump Laundry Hubs and Model C2 Summer Catering Hubs

<span class="para-num">4.20</span> The SPTSA founding Act permanently bans third-party commercial laundry concessions (which charge £4.90 to £5.40 per wash-and-dry cycle) and installs **In-House Commercial Heat-Pump Laundry Hubs** at a **1:18 machine-to-bed ratio** (56,667 stacked washer and closed-loop heat-pump dryer pairs nationwide; £180 per bed CapEx inside the sinking fund; £12 per bed per year servicing inside OPEX) **[C]**. Because true marginal utility cost is £0.48 per cycle gross (£0.43 net CCS) and already pre-paid inside Component 2 utilities, residents receive a **Free Fair-Use Quota** (60 cycles on 40-week leases, 78 on 52-week leases, and 100 to 130 for clinical trainees) with an at-cost £1.00 top-up above quota—saving students £240 to £590 per year **[C]**.

<span class="para-num">4.21</span> On catering, traditional catered halls fail economic viability in 2026 due to £3,000 per bed net refectory CapEx penalties, £18.50 per hour fully loaded NLW catering labour, and 17% canteen plate waste, adding £740 to £1,980 per year above Component 1's £2,300 JRF MIS food grant **[B, C]**. Instead, RP-2 pairs 100% self-catered domestic clusters with **Model C2 Summer-Flex Campus Catering Hubs** (75% zero-CapEx summer partnerships with idle university refectories plus 25% modular ground-floor finishing kitchens across 255,000 off-campus beds at £2,200 per bed = **£0.56 billion memo CapEx**). Serving British Council-safeguarded under-18 junior ELT and academic summer schools at £23 per delegate-day (£19 break-even) across 100,000 beds for 8 weeks generates **£22.4 million per year** in net margin against £19.8 million per year in PWLB debt service (**113.1% DSCR**), adding £0.00 to domestic student rents **[B, C]**.

---

## 4.5 Split 40-Week versus 52-Week Leases, Post-December 2026 Summer Demand Recalibration and Four-Limb Summer Planning Clause

<span class="para-num">4.22</span> To eliminate deadweight 52-week summer borrowing while securing predictable debt service, SPTSA operates a **Student-Choice Split Tenancy Architecture**: **35% on 52-Week Full-Year Leases** (357,000 beds serving taught postgraduates, 45-to-52-week clinical trainees, care-experienced and estranged students, and summer interns at 52/52nds of annual break-even cost) and **65% on 40-Week Academic Leases** (663,000 beds priced at a 44/52nds pro-rata annuity: **£127.50 per week [£5,100 per year] National** and **£172.50 per week [£6,900 per year] London**, inclusive of utilities, Wi-Fi, staffing, and sinking fund) **[B, C]**. This structure locks **90.0% of total Trust annuity revenue directly with domestic students** ($0.35 \times 1.0 + 0.65 \times 44/52 = 0.90$), leaving only 10% reliant on summer lets **[C]**.

### Post-December 2026 Overseas PG Slump and Summer Demand Recalibration

<span class="para-num">4.23</span> Late-2026 primary data prove that legacy assumptions of 200,000 pre-sessional ESL/EAP summer beds are no longer tenable. Following OfS 2026.64's 18.9% fall in non-UK postgraduate CAS issuances, Home Office YE September 2026 statistics showing a 29% fall in Master's study visas (to 181,920), and English UK's May 2026 report showing a 22.3% drop in state-sector ELT weeks, realistic post-slump pre-sessional EAP demand contracts by **92.5% to roughly 15,000 8-week beds** (120,000 bed-weeks) **[A, B, E]**. Combined institutional streams—pre-sessional EAP (15,000 beds), private Junior ELT (25,000 beds), CUBO academic conferences (35,000 beds), widening-participation summer schools (8,125 beds), and NHS clinical electives (6,250 beds)—fill only **89,375 8-week beds (13.5% occupancy)**, generating a downside net surplus of **£102.2 million per year** (at £143 net margin per occupied bed-week) **[B, E]**.

### London's s.25A Council Tax Trap and the Four-Limb SPTSA Act Summer Planning Clause

<span class="para-num">4.24</span> Unlocking commercial summer tourist and festival lets across SPTSA's 663,000 40-week beds faces severe statutory barriers under local planning regimes: Sui Generis PBSA Section 106 deeds frequently ban non-student lets, and **London's 90-night exception (Section 25A of the Greater London Council [General Powers] Act 1973, inserted by Section 44 of the Deregulation Act 2015)** applies *only* where the provider is liable for Council Tax—which Class M-exempt student halls (S.I. 1992/558) fail **[A]**. Meanwhile, England's proposed Use Class C5 short-term let regime has not been commenced as of December 2026 **[A]**.

<span class="para-num">4.25</span> The SPTSA Act therefore enacts a **Four-Limb Summer Vacation Occupancy and Local Taxation Clause**: (1) a statutory non-development rule declaring up to 84 nights (12 weeks) of managed summer use between 1 June and 25 September does not constitute a material change of use to Class C1 or C5; (2) targeted modification of legacy Section 106 student-only clauses strictly during the 84-night summer window; (3) express disapplication of Section 25 of the GLC Act 1973 and local Article 4 C5 directions; and (4) explicit Class M Council Tax listing for SPTSA in S.I. 1992/558 preserving year-round exemption and excluding Business Rates reclassification **[A, C]**. Enacting this four-limb clause releases **93,750 8-week tourist and festival beds** (capturing 5.0% of ONS's 104.62 million annual UK short-term let guest nights), lifting total summer utilisation to **27.6% (183,125 beds)** and doubling net summer surplus to **£209.5 million per year** **[A, B, E]**.

---

## 4.6 50-Year PWLB Declining-Debt Curve, Non-CPO Sensitivities, ONS `S.11001` PNFC Classification and Year-50 Generation-2 Pathways

### ONS `S.11001` PNFC Classification, PIM `P.51c` Depreciation and 40 bps NLF Consolidation

<span class="para-num">4.26</span> Under ONS's November 2025 sector-boundary methodology and ESA 2010 paragraphs 20.19 to 20.29, SPTSA qualifies for classification as a **Public Non-Financial Corporation (`S.11001`)** rather than Central Government (`S.1311`), clearing both the qualitative market-producer test (selling tenancies autonomously to households) and the >50% quantitative cost-recovery test (88% to 95% recovery) once five governance safeguards are enshrined in the SPTSA Act (independent Board rent-setting, statutory bar on revenue-deficit subsidies, Schedule 4 National Loans Act 1968 PWLB access, full IFRS autonomy, and non-compulsory student choice) **[A, C]**.

<span class="para-num">4.27</span> Crucially, `S.11001` status does *not* place SPTSA off the UK fiscal balance sheet: all UK headline aggregates (`PSCBD`, `PSNI`, `PSNB`, `PSND`, `PSNFL`, and `PSNW`) consolidate `S.11001` **[A]**. However, `S.11001` keeps SPTSA CapEx outside DfE `CDEL` limits and classifies the £84.72 billion stock as `AN.111` Dwellings (50-year hyperbolic asset life) rather than `S.1311` `AN.1121` Other Buildings (37-year life)—saving £0.60 billion per year in statistical `P.51c` depreciation **[A, C]**. Auditing ONS Perpetual Inventory Model (PIM) depreciation reveals that `P.51c` (£1.271 billion per year in Years 10 to 20; £1.694 billion steady-state) exceeds SPTSA's £0.881 billion cash sinking fund, creating a raw statistical PSCBD wedge of £0.390 billion early to £0.813 billion steady-state (strictly PSNB-neutral because `P.51c` offsets identically in PSNI) **[A, C]**. In consolidated UK accounts, however, intra-sector PWLB interest consolidates to external gilt yields, turning the **40 basis point HRA PWLB-over-gilt margin retained by the National Loans Fund (£0.339 billion per year at peak)** plus the **£0.209 billion recalibrated summer surplus** into **£1.429 billion per year of consolidated current-account cover**—fully covering early-year `P.51c` without raising student rents **[A, C]**.

### Table 4: RP-2 SPTSA 50-Year Split-Spec S.11001 Capital and Declining-Debt Milestones

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| Horizon | Cumulative Active Beds | Gross CapEx (£bn) | NOI after Sinking (£bn) | PIM P.51c (£bn) | Consolidated Gilt Interest (£bn) | Closing PWLB Debt (£bn) | SPTSA PSCBD (£bn) | SPTSA PSNB (£bn) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Year 1 | 150,000 | 3.2 | 0.2 | neg | 0.0 | 3.0 | -0.3 | +2.9 |
| Year 5 | 603,000 | 13.3 | 1.7 | 0.7 | 0.6 | 41.9 | -0.9 | +11.7 |
| Year 10 | 1,020,000 | 0.0 | 3.2 | 1.3 | 1.6 | 75.2 | -1.2 | -2.1 |
| Year 15 | 1,020,000 | 0.0 | 3.2 | 1.3 | 1.4 | 68.0 | -1.4 | -1.6 |
| Year 20 | 1,020,000 | 0.0 | 3.2 | 1.3 | 1.3 | 60.0 | -1.6 | -2.3 |
| Year 25 | 1,020,000 | 0.0 | 3.2 | 1.7 | 1.1 | 50.8 | -1.3 | -2.5 |
| Year 50 | 1,020,000 | 0.0 | 3.2 | 1.7 | 0.0 | 0.0 | -2.4 | -3.7 |

*Active Pathway:* `Active Lead: Split-Spec S.11001 SPTSA (800k New + 180k Retrofit + 40k T3 Turnkey)` (1,020,000 beds @ £83,059/bed = £84.72bn; Year 50 closing debt = structural 0.0).

### Table 4A: Strictly Non-CPO PBSA Delivery Pathway Sensitivity (1.02m Beds, 50-Year PWLB Engine)

| Non-CPO Delivery Pathway (2026 Prices) | Land (£/bed) | Build Fees and BSA (£/bed) | Blended All-In (£/bed) | Total CapEx (£bn) | Yield-on-Cost (%) | Yr 10 Peak Debt (£bn) | Yr 10 PBSA PSCBD (£bn) | Yr 50 Closing Debt (£bn) | Viability and Policy Note |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Active Lead: Split-Spec S.11001 SPTSA (800k New + 180k Retrofit + 40k T3 Turnkey) | 5,255 | 77,804 | 83,059 | 84.72 | 3.78 | 75.2 | -1.2 | 0.0 | S.11001 PNFC; decoupled 9-yr ramp; £863.78/bed sinking fund; amortises to £0.0bn by Year 50. |
| 1a. Low-Rise (<18m) Campus MMC Floor | 3,600 | 67,390 | 70,990 | 72.41 | 5.50 | 58.8 | -2.5 | 0.0 | Best-case peppercorn public land + <=6-storey (<18m) MMC avoiding HRB Gateway 2/3. |
| 1b. Surplus Public/NHS/LA Land — 2026 QS Central (v0.3.2 Reference) | 6,200 | 75,600 | 81,800 | 83.44 | 4.78 | 71.2 | -2.2 | 0.0 | Self-amortising (>3.95% 40-yr PWLB annuity); 80% Reg <18m MMC + 20% Lon HRB. |
| 4. Voluntary Open-Market Brownfield (80% Reg / 20% Lon — Mandatory Sensitivity) | 20,800 | 82,200 | 103,000 | 105.06 | 3.79 | 95.5 | -1.6 | 0.0 | Clears 2.45% PWLB interest comfortably; modest GLA grant or 45-50yr term closes principal gap. |
| 3. Standalone London Open-Market HRB Memo (>=18m, G2/3 + 2nd Staircase) | 42,000 | 113,000 | 155,000 | 158.10 | 2.52 | 155.3 | -0.2 | 143.2 | YoC < 3.95% 40-yr PWLB annuity — requires public/TfL land transfer or GLA capital grant. |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Tables 4 and 4A).*

### Year-50 End-of-Annuity Generation-2 Asset Strategy (Pathways 50A and 50B)

<span class="para-num">4.28</span> Once Generation-1 50-year PWLB superstructure debt extinguishes completely to £0.0 billion at Year 50, Eurocode 0 (`BS EN 1990`) structural longevity enables SPTSA to transition into Generation-2 operation (Years 51 to 100) along two circular pathways **[A, C]**:

* **Pathway 50A — Major M&E, Facade and Pod Re-Core (85% of Portfolio; ≈870,000 Beds):** Retains 100% of primary volumetric steel and concrete frames while executing a £28,000 per bed blended Re-Core (£26,000 National; £38,000 London) to extend life by 25 to 50 years, cutting Generation-2 40-week rents by 28% to 35% down to roughly £3,340 to £3,760 per year (£84 to £94 per week) National and £4,350 to £4,970 per year London **[C]**.
* **Pathway 50B — In-Situ Circular Reconstruction (15% Oldest 1960s Halls; ≈150,000 Beds):** Systematically deconstructs century-old legacy halls—capturing inalienable land (£12,000 avoided), existing foundations and grid connections (£16,000 avoided), and SCI P427 96%-recovery structural steel salvage (£6,000 credit)—to rebuild fresh Band A modular stock at £66,000 per bed blended, cutting Generation-2 40-week rents 15% to 17% below Generation-1 (£4,130 National; £5,650 London) **[A, C]**.

---

# Section 5: Stakeholder and Institutional Impact — Six-Persona Microeconomic Audit, University Solvency Recovery and HM Treasury Green Book 2026 Appraisal

<span class="para-num">5.1</span> Macroeconomic fiscal scorecards, unified 14-subject Resource Accounting and Budgeting (RAB) aggregates, and National Accounts accounting proofs acquire operational legitimacy only when translated onto the lived balance sheets of households, university finance directors, academic staff, non-graduate taxpayers, and local housing authorities. Under England's live December 2026 baseline, higher education finance operates as a negative-sum settlement: working parents absorb unlegislated post-tax support shortfalls driven by a parental income threshold frozen since 2008; undergraduates borrow heavily at 4.10% to 6.00% nominal interest to finance commercial rents and thermally substandard private Houses in Multiple Occupation (HMOs); 136 English higher education providers (49% of the sector) are modelled in operating deficit; Whitehall publishes conflicting DfE and ONS subsidy figures; and non-graduate taxpayers finance £7.42 billion per cohort in Core HE Public Subsidy under Plan 5 without achieving university solvency or building public housing equity.

<span class="para-num">5.2</span> This section audits how RP-2's Four-Layer Reform Architecture—floating 2.45% nominal PES (2025) 09 accounting alignment (Layer 1), the Zero-CPO `S.11001` Split-Spec Statutory Public Trust for Student Accommodation (SPTSA) at £83,059 per bed paired with Hybrid `Option T1-B` plus `Option T3` transition fairness (Layer 2), Choice B 14-Subject Net TRAC tuition and £2.77 billion Priority, Clinical and STEM grants backed by five anti-inflation regulatory guardrails (Layer 3), and cost-anchored universal maintenance with verified 68/32 equity—transforms microeconomic incentives across six stakeholder groups, arrests the December 2026 university solvency crisis, and satisfies the HM Treasury Green Book 2026 Value-for-Money standard under an absolute Dual-Ledger firewall.

## 5.1 Six-Persona Microeconomic Financial, Debt, Taxpayer-Incidence and Cognitive-Bandwidth Audit

<span class="para-num">5.3</span> To evaluate heterogeneous household outcomes across parental income tiers, verified DfE Longitudinal Education Outcomes (LEO) 2023–24 degree disciplines, residential tenures, and taxpayer groups in constant 2026 prices, RP-2 audits six core stakeholder persona groups encompassing eleven representative archetypes (synthesised in Table 5.1). Every debt principal, unified RAB and `D.99` metric, utility grant, and taxpayer incidence figure reconciles directly to the Project DELTA Fiscal Model `v0.6.0` (Layer 3 Choice B, `REF-FREM-40`, floating 2.45% nominal PES rail, `S.11001` Split-Spec SPTSA at £83,059 per bed).

### 1. Persona Group 1 — Parents of University-Age Students Across Three Income Tiers

<span class="para-num">5.4</span> Under baseline statutory regulations, unmarried undergraduates aged 18 to 24 remain legally assessed as financial dependants of their parents in direct tension with Section 1 of the Family Law Reform Act 1969, with maintenance support tapered sharply above a household residual income threshold frozen at £25,000 since 2008 **[A]**. Even after AY 2026–27's nominal uplift sets maximum maintenance loans at £9,118 (parental home), £10,830 (away outside London), and £14,135 (away in London), aggressive parental tapering leaves actual average paid maintenance loans near £7,771 per year, generating an average £502 per month living-cost shortfall **[A, B]**. Abolishing parental means-testing restores statutory adult independence at age 18 and delivers immediate cash relief across all parental income tiers:

* **Persona 1A — Low-Income Parental Household (£22,000 Gross Income):** Commercial 52-week private rents and £959 per year gross HMO utility bills currently force low-income parents to divert roughly £1,200 per year out of household essentials. Under RP-2, universal non-repayable living grants, the £399 per year Tenure 2 Parental Home marginal utility grant (or £863 PRS and £446 SPTSA utility grants when living away), and capped 40-week SPTSA rent borrowing (£5,100 per year National; £6,900 per year London) protect £1,200 to £1,700 per year in parental disposable cash (£3,600 to £5,000 over a three-year degree) **[B]**.

* **Persona 1B — Squeezed Middle Parental Household (£55,000 Combined Income):** Above the frozen £25,000 threshold, two working parents earning £55,000 combined face an unlegislated Expected Parental Contribution averaging £4,500 per year out of post-tax earnings (£13,500 to £14,000 across a three-year degree) **[A, B]**. Abolishing the parental means-test restores £4,500 per year in liquid household cashflow immediately while guaranteeing their adult child warm 19°C housing and secure nutrition **[B]**.

* **Persona 1C — Higher-Income Parental Household (£110,000 Combined Income):** Tapered down to the minimum maintenance loan under Plan 5, higher-income parents currently transfer £7,200 to £9,500 per year out-of-pocket to shield children from commercial rents. Under RP-2, universal living and utility grants paired with 40-week SPTSA rents reduce required out-of-pocket family transfers by £6,700 to £9,700 per year, while adult graduates borrow strictly at HM Treasury's 2.45% nominal PES cost of capital with 0.00% surviving full-repayer RAB and £0.00 estate recovery at death **[B, C]**.

### 2. Persona Group 2 — Four Worked Student and Graduate Trajectories Under Layer 3 (`v0.6.0`)

<span class="para-num">5.5</span> Tracing four representative students through the unified 14-subject cohort demonstrates how Layers 1, 2, and 3—including the `v0.6.0` Hybrid `Option T1-B` transition bridge, £3,200 turnkey FF&E, and 1:18 in-house heat-pump laundry hubs—interact directly on student liquidity and graduation debt:

* **Persona 2A — Low-Income 3-Year Engineering Student (Bucket 2A BEng):** In Year 1 during the SPTSA ramp, this regional BEng student rents in a modal EPC Band D private HMO. Under RP-2, the student receives universal living grants, an automated £842 per year Band D net utility grant sustaining a 19°C study temperature (while the Clearinghouse recoups £109 per year above the £733 Band C cap from the landlord's PRS ledger), and—if unplaced in SPTSA during Year 1—an automatic ex-post **Hybrid `Option T1-B` Plan 5 principal credit** equalising their private rent back to SPTSA's £127.50 per week benchmark (up to the £170 per week VOA Student-BRMA 30th-percentile ceiling) **[B, C]**. In Years 2 and 3, the student moves into a turnkey-equipped (£3,200 per bed FF&E) `S.11001` SPTSA cluster flat on a 40-week fixed-term academic lease at £127.50 per week (£5,100 per year), saving £240 to £300 per year via the free fair-use 1:18 heat-pump laundry hub while their utility grant steps down to £446 per year **[B, C]**. Even with Choice B's £12,000 per year Engineering fee (backed by £3,440 in Priority grants to fund 100% of the £15,440 Net TRAC cost), blended BEng debt settles at **£39,011** (£6,179 below Plan 5's £45,190 average) with a 18.1% unified RAB and 69.5% full repayment share **[B, C]**.

* **Persona 2B — Clinical Nursing and Midwifery Trainee (Bucket 11):** Completing 2,300 compulsory supervised NHS clinical placement hours across three years under compressed Agenda for Change pay bands, this trainee benefits from Choice B's £8,970 per year Direct University Teaching Grant, which slashes tuition fees to **£4,500 per year** (Allied Health £5,500 per year) while paying nursing schools 100% of their £13,470 Net TRAC cost **[A, B, C]**. Crucially, Clinical Ledger 3 NHS LSF student grants (£0.68 billion per cohort) and Clinical Ledger 4 DHSC placement tariffs (£1.75 billion per cohort) remain untouched **[A, C]**. Moving into a 52-week hospital-co-located SPTSA flat with a 100-to-130-cycle clinical fair-use laundry quota saves £500 to £590 per year on uniform laundering, while Nursing blended graduation debt falls to **£21,507** (21.9% unified RAB; 65.7% full repayment) **[B, C]**.

* **Persona 2C — Commuter Humanities Student (Bucket 9, 32% Share):** Representing England's verified 32% living-at-home commuter cohort (52% in IMD Quintile 1), this BA History student receives universal living grants plus a £379 per year Band C Parental Home marginal utility grant (£0.00 duplicated household standing charges or broadband) and borrows £0 for housing rent, limiting non-tuition borrowing to commuter rail or bus passes (including one-third-off peak National Rail Student Season Tickets) **[A, B, C]**. Humanities departments receive 100% of their audited £12,250 per year Net TRAC cost (blended cohort debt £41,063; 31.2% unified RAB), while commuter students graduate with substantially lower principal than living-away peers **[B, C]**.

* **Persona 2D — Median (Deciles 5 to 6) and Higher-Rate (Deciles 7 to 10) Graduates:** Cutting mean debt by £6,265 (13.9%) to £38,925 on the floating 2.45% nominal PES rate while retaining the identical 40-year term and 9.0% deduction above £25,000 RPI reduces Decile 5 RAB by 7.3 percentage points (23.0% to 15.7%) and Decile 6 RAB by 4.4 percentage points (6.6% to 2.2%), lifting cohort full repayment from 52.5% to 55.2% **[B]**. While actively repaying, monthly loan repayments remain fixed at 9% of earnings above the threshold regardless of course fee; because paired housing and living grants cut average graduation debt by £6,265 to £38,925, typical full repayers clear their balance years earlier rather than facing extended repayment tails, while surviving higher earners in Deciles 7 to 10 pay their exact sovereign cost of capital (0.00% surviving full-repayer RAB; 0.3% to 0.7% decile residuals reflect strictly premature mortality cancellation at death) **[B]**.

### 3. Persona Groups 3 to 6 — Universities, Sector Staff, Non-Graduate Taxpayers and Ledger 2 Rehoused Families

<span class="para-num">5.6</span> For English universities and about 240,000 academic and technical staff, Layer 3 Choice B funds 100% of audited 2026–27 Net TRAC (£13,110 per FTE weighted; £2.77 billion Direct University Grants; £0.00 domestic deficit) governed by five anti-inflation guardrails (Section 5.2) **[A, B, C]**. For the 36.5 million UK Non-Graduate Adults (paying an estimated 46.5% of core household taxes against graduates' 53.5% share), graduates self-fund 81.8% of core HE financing, placing the static Non-GraT tax bill at **£3.69 billion (£101 per adult per year)**—just £6 per adult per year above broken Plan 5 (£95) and £24 below Plan 2 (£125)—while SPTSA PWLB debt amortises to £0.0 billion by Year 50 and consolidated Project DELTA achieves a £0.83 billion Year 5 current-budget surplus under `portfolio_a_plus` **[B, C]**. Finally, strictly inside **Ledger 2** (credited at £0.0 billion in Ledger 1), migrating 840,000 living-away students out of private terraces into SPTSA releases 190,000 family homes back to local communities, easing municipal Temporary Accommodation pressures capped at or below MHCLG RO4's £2.93 billion ceiling **[A, D]**.

### Table 5.1: Six-Persona Microeconomic, Debt, Taxpayer and Wellbeing Impact Matrix (Locked v0.6.0 Parameters, Constant 2026 Prices)

| Stakeholder Persona | December 2026 Baseline (Plan 5 or Plan 2) | RP-2 Layer 3 Reform Position (`v0.6.0` Lead) | Net Financial, Debt or Taxpayer Impact | Ledger Scope and Badge |
|---|---|---|---|---|
| **1A. Low-Income Parents (£22k)** | Max loan eroded by commercial rents and £959 gross HMO utilities; £1,200/yr parental cash drain. | Universal living grants, £399 Home (or £863 PRS / £446 SPTSA) utility grant and capped 40-wk SPTSA rent. | Protects £1,200 to £1,700/yr parental cash (£3.6k to £5.0k over 3-yr degree). | Ledger 1 [B] |
| **1B. Squeezed Middle Parents (£55k)** | Frozen £25,000 threshold imposes £4,500/yr unlegislated post-tax parental contribution. | Parental means-test abolished at age 18 (s.1 Family Law Reform Act 1969). | Restores £4,500/yr parental cashflow (£13.5k to £14.0k over 3-yr degree). | Ledger 1 [A, B] |
| **1C. Higher-Income Parents (£110k)** | Tapered to minimum loan; £7,200 to £9,500/yr out-of-pocket transfers for commercial rents. | Universal grants, 40-wk SPTSA rents and floating 2.45% nominal PES loan rate (£0 probate). | Cuts required parental top-ups by £6,700 to £9,700/yr; 0.00% surviving full-repayer RAB. | Ledger 1 [B, C] |
| **2A. Low-Income 3-Yr Engineering Student** | Flat £9,790 fee, Band D HMO, 19 hrs/wk shift work; Plan 5 cohort mean £45,190 at 4.10% nom. | Choice B £12,000 fee (+£3,440 grant), Yr 1 T1-B debt credit, Yrs 2–3 £5,100 SPTSA, £3,200 FF&E, 1:18 laundry, £350 Starter Pack, optional Rail 2. | Debt £39,011 (£6,179 below Plan 5); 18.1% unified RAB; saves £240 to £300/yr on laundry. | Ledger 1 [B, C] |
| **2B. Clinical Nursing Trainee** | Flat £9,790 fee; OfS 2026.36 zeroed C1.1 (£0); 2,300 ward hrs; flat AfC pay progression. | Choice B £4,500 fee (+£8,970 grant); constant NHS LSF (£0.68bn) and DHSC tariffs (£1.75bn); 52-wk SPTSA; £350 Starter Pack; optional Rail 2. | Debt £21,507 (£23,683 below Plan 5); 21.9% unified RAB; saves £500 to £590/yr on clinical laundry. | Ledger 1 [A, B, C] |
| **2C. Commuter Humanities Student (32%)** | Bloated maintenance loan despite living at home; £0 family energy credit. | Choice B £12,250 Full Net TRAC fee; universal grants, £379 Home utility grant, £1,080 pure commuter transport, £350 Starter Pack, optional Rail 2, £0 rent debt. | Blended debt £41,063 (commuter far lower); 31.2% unified RAB; £0.00 departmental deficit. | Ledger 1 [A, B, C] |
| **2D. Median (D5–D6) and Higher-Rate (D7–D10) Grads** | Plan 5 £45,190 (D5 23.0% / D6 6.6% RAB); Plan 2 £52,000 frozen thresholds (80.7% write-off). | Layer 3 `REF-FREM-40` £38,925, 40-yr, £25k RPI, floating 2.45% nom. PES, £0 probate; 0.00pp gap. | D5 RAB cut 7.3pp to 15.7%; D6 cut 4.4pp to 2.2%; full repay rises 52.5% to 55.2%. | Ledger 1 [B] |
| **3 and 4. English Universities and Staff** | OfS 2026.64: 136 HEIs (49%) in deficit, 73 on watch; OfS 2026.40 £1,670m domestic TRAC deficit. | 100% Net TRAC cash (£13,110/FTE; £2.77bn Direct Uni Grants); voluntary hall transfers; 5 guardrails. | £0.00 domestic teaching deficit; insulates against Aug 2028 £925 levy; halts solvency redundancies. | Ledger 1 [A, B, C] |
| **5. Non-Graduate Taxpayers (36.5m Adults)** | Pays 46.5% of £7.42bn Plan 5 (£3.45bn / £95/adult) or £9.82bn Plan 2 (£4.57bn / £125/adult). | 81.8% Grad-Funded Share; static Non-GraT bill £3.69bn (£101/adult); SPTSA PWLB debt hits £0.0bn Yr 50. | Just £6/adult/yr above Plan 5 (£24 below Plan 2) to end insolvency; IFS £75k mean dynamic return. | Ledger 1 [B, C] |
| **6. Rehoused Municipal TA Families** | Trapped in nightly-paid B&Bs costing £19,500/yr whole-of-government net TA (MHCLG RO4). | 190,000 released former student HMOs leased or acquired voluntarily by councils. | £0.0 billion credited in Ledger 1; Ledger 2 High TA strictly capped at or below £2.93bn RO4 ceiling. | Ledger 2 Only [D] |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Tables 1, 3, 3A, 3B, 3C, 4 and 6).*

## 5.2 Stabilising English Universities Under the December 2026 OfS 2026.64 and NAO Solvency Shock

<span class="para-num">5.7</span> Four official 2026 releases prove that England's domestic teaching funding model has failed structurally: OfS 2026.64 (3 December 2026) documents a £1.4 billion international revenue fall pushing 136 English providers (49%) into deficit and 73 providers (25%) onto heightened watch; the NAO (9 December 2026) warns that 73 at-risk providers (≈394,000 students), including 15 acute-risk providers (≈44,000 students), face potential disorderly exit; OfS 2026.40 records a £1,670 million England and Northern Ireland domestic teaching TRAC deficit; and OfS 2026.36 zeroed out Price Groups C1.1 and C1.2 while leaving status-quo SPG at £599 per FTE (£0.85 billion per cohort) **[A]**.

<span class="para-num">5.8</span> RP-2 resolves this emergency across all four university mission archetypes—Research-Intensive STEM and Medical institutions, Modern Civic and Applied Health post-1992 universities, Specialist Creative Arts conservatoires, and Regional Widening-Participation commuter providers—through four reinforcing levers: (i) 100% audited 2026–27 Net TRAC cash coverage (£13,110 per FTE weighted; £2.77 billion Direct University Grants; £0.00 domestic teaching deficit); (ii) voluntary transfer of up to 180,000 unencumbered legacy university hall beds into the `S.11001` SPTSA, relieving deferred estates backlog maintenance and repairing banking covenants; (iii) commercially viable per-credit LLE modular pricing from January 2027; and (iv) Section 2.3.1's five statutory anti-inflation regulatory guardrails and three-point Statutory Student Credit-Portability and Disorderly-Exit Guarantee **[A, B, C]**. Crucially, 100% Net TRAC undergraduate funding closes England's £1.67 billion domestic *teaching* deficit, whereas universities' separate **£5.49 billion publicly funded research deficit** (66.6% fEC recovery in `OfS 2026.40`) sits outside undergraduate tuition fees and requires parallel UKRI and Quality-Related (QR) full-economic-cost reform so undergraduates do not cross-subsidise research **[A]**.

## 5.3 HM Treasury Green Book 2026 Five-Case Appraisal and Strict Dual-Ledger Firewall (Table F3)

<span class="para-num">5.9</span> In strict compliance with the HM Treasury Green Book (October 2026 edition), RP-2 enforces a hard methodological separation between **financial fair-value budgeting** (anchored on HM Treasury PES (2025) 09 at 2.45% nominal) and **long-run economic cost-benefit appraisal** (anchored on Green Book October 2026 real Social Time Preference Rates of 3.0% for Years 1 to 30 and 2.5% for Years 31 to 75, alongside IFS RR1642's £75,000 mean dynamic lifetime Exchequer return), while quarantining 100% of unverified prevention and HMO-release spillovers outside Ledger 1 **[A, B, D]**.

### Table F3: Green Book 2026 Value-for-Money and Dual-Ledger Firewall Summary

| Green Book 2026 Value-for-Money and Dual-Ledger Metric | Locked Value | Methodological Scope and Firewall |
|---|---:|---|
| Student Loan Financial Budgeting RAB (HMT PES 2025 09, 2.45% nominal) | 29.50 | 0.00pp DfE to ONS convergence; 0.00% surviving full-repayer RAB |
| Student Loan Economic CBA NPV Gap Memo (Green Book Oct 2026 STPR) | 55.17 | 3.0% Yrs 1 to 30 and 2.5% Yrs 31 to 75 real STPR memo only |
| Mortgage Arrears ICR Break-Even Hurdle (Option 2B, PES 2.45% nominal, £19,500 RO4 TA) | 3.98 | Gate 1 Managed OBC £90.7m (4,650 cases; 7.07% LA-only; 1.99% 2-yr modal family) |
| Mortgage Arrears Economic CBA Hurdle Memo (Option 2B, Green Book Real STPR) | 8.44 | Economic CBA break-even hurdle memo on £192.3m all-in STPR cost (%) |
| Ledger 1 Unverified Prevention or HMO-Release Credits (£bn) | 0.0 | Hard structural zero across all Years 1 to 50 |
| Ledger 2 Year 50 Conditional Central Pathway (£bn, uncredited) | 17.1 | NHS, justice, labour hubs, child poverty and capped TA |
| Ledger 2 Year 50 Capped High TA Component (£bn, cap 2.93) | 2.87 | Strictly capped at or below MHCLG RO4 £2.93bn English ceiling |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Table F3). Financial budgeting (HMT PES 2025 09) and Economic CBA (Green Book Oct 2026 real STPR) are strictly separated.*

---

# Section 6: Standardised Fiscal Scorecards (`F1`, `F2`, Consolidated Tables 1 and 1A), `S.11001` Consolidation Mechanics, Devolved Barnett Consequentials and Stress-Testing

<span class="para-num">6.1</span> Proving fiscal credibility inside HM Treasury's Spending Review framework and Office for Budget Responsibility (OBR) scoring conventions requires four linked demonstrations: (i) a standalone Higher Education 5-year budget-style policy scorecard under **HM Treasury Consolidated Budgeting Guidance (CBG) 2026–27** controls (`RDEL`, `CDEL`, `RAME`, `AME`, and `S.11001`) and an OBR-aligned 50-year ONS Public Sector Finances scorecard (Tables F1 and F2); (ii) exact consolidation into Project DELTA's UK-wide post-tax fiscal envelope under `portfolio_a_plus` and `portfolio_b` alongside explicit Ledger 2 quarantine (Tables 1, 1A, 6, and 7); (iii) statutory adherence to HM Treasury's Barnett Formula rules for Scotland, Wales, and Northern Ireland; and (iv) comprehensive 10-channel behavioural and macroeconomic stress-testing (Table 6.4).

## 6.1 Standalone Higher Education Fiscal Scorecards (Tables F1 and F2) and `S.11001` Consolidation Mechanics

<span class="para-num">6.2</span> Following OBR Economic and Fiscal Outlook Chapter 3 policy tables and CBG 2026–27 budgeting rules (which classify student loan impairments and depreciation under Resource AME [`RAME`] rather than legacy ring-fenced departmental resource budgets, and keep `S.11001` PNFC capital expenditure outside DfE `CDEL`), Table F1 presents the 5-year standalone UK consolidated Higher Education policy decisions scorecard and Table F2 presents the 50-year ONS Public Sector Finances scorecard anchored against OBR's October 2026 fiscal headroom (£15.0 billion Stability Rule; £24.0 billion Investment Rule) **[A, B, C]**.

<span class="para-num">6.3</span> Three exact accounting nuances govern Tables F1 and F2:

1. **The £1.41 Billion DfE versus £0.99 Billion ONS `D.99` Wedge:** Relative to Plan 5's DfE FReM RAB (£6.57 billion), Layer 3's unified RAB (£5.17 billion) reduces departmental impairment outlays by £1.41 billion per cohort. Relative to Plan 5's ONS `D.99` capital transfer (£6.16 billion, reflecting Plan 5's 2.03 percentage point DfE to ONS gap), the ONS PSNI saving scored in Tables F1 and F2 is **£0.99 billion per cohort** at maturity (£0.6 billion in Year 1 rising to £1.0 billion from Year 3 onwards) **[A, B]**.

2. **Hybrid `Option T1-B` Transition Scoring:** Across Years 1 to 5, `Option T1-B` ex-post principal credits score inside `RAME` (`D.99` PSNI) at £1.2 billion in Year 1 tapering to £0.6 billion in Year 5 (£4.5 billion 5-year total; £5.19 billion 9-year total; £0.0 billion from Year 10 onwards), while direct `RDEL` administration stays negligible (`neg` each year; £0.1 billion 5-year total) and trailing `D.41` modified interest drag totals £0.4 billion over five years **[A, B, C]**.

3. **Zero Double-Counting on `S.11001` Consolidation and Pre-Tax `PSNW ex`:** Intra-sector PWLB loans and interest consolidate to £0 inside UK public finances; only external sovereign gilt coupons on net new borrowing hit consolidated `PSCBD`, while SPTSA's net operating surplus plus the 40 basis point NLF consolidation margin and £209.5 million summer surplus keep SPTSA's consolidated current balance in surplus throughout (£0.3 billion in Year 1, £0.9 billion in Year 5, £1.2 billion in Year 10, and £2.4 billion in Year 50) **[A, C]**. Standalone HE is scored **pre-tax** (excluding RP-4 revenue portfolios), so cumulative pre-tax `PSNW ex` reflects ongoing grant outlays; consolidated post-tax UK Public Sector Net Worth is reported in RP-4 **[B, C]**.

### Table F1: Standalone Higher Education Pillar 5-Year Budget-Style Policy Decisions Scorecard (CBG 2026-27)

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| Policy Decision Line (Standalone HE Pillar, UK Consolidated) | CBG 2026-27 Control | Year 1 (£bn) | Year 2 (£bn) | Year 3 (£bn) | Year 4 (£bn) | Year 5 (£bn) | 5-Year Total (£bn) |
|---|---|---:|---:|---:|---:|---:|---:|
| Choice B Direct University Teaching Grants | RDEL | +1.2 | +1.6 | +1.9 | +1.9 | +1.9 | +8.6 |
| Universal Student Living, 19°C Utility and Rail 1 Starter Pack Grants (net) | RDEL | +2.2 | +2.8 | +3.3 | +3.2 | +3.2 | +14.7 |
|   of which: Rail 1 Entry Starter Pack Card incl. Admin | RDEL | +0.1 | +0.1 | +0.2 | +0.2 | +0.2 | +0.7 |
| Devolved RDEL Barnett Consequentials (19.86%) | RDEL | +0.7 | +0.9 | +1.0 | +1.0 | +1.0 | +4.7 |
| Hybrid Option T1-B Administration (1.5%) | RDEL | neg | neg | neg | neg | neg | +0.1 |
| Hybrid Option T1-B Trailing D.41 Modified Interest Drag | AME | neg | +0.1 | +0.1 | +0.1 | +0.1 | +0.4 |
| SPTSA S.11001 Consolidated Current Balance (Gilt Int + P.51c - EBITDA) | S.11001 | -0.3 | -0.6 | -0.7 | -0.8 | -0.9 | -3.2 |
| **Subtotal: Standalone HE PSCBD ex (Current Budget Deficit Impact)** | PSCBD ex | +3.9 | +4.9 | +5.6 | +5.5 | +5.3 | +25.3 |
| Student Loan Reform Net D.99 Impairment Saving (REF-FREM-40 incl. Rail 2) | RAME | -0.6 | -0.8 | -1.0 | -1.0 | -1.0 | -4.5 |
| Hybrid Option T1-B Principal Equalisation Write-Down (Yrs 1 to 9) | RAME | +1.2 | +1.1 | +0.9 | +0.8 | +0.6 | +4.5 |
| SPTSA S.11001 Net Capital Investment (CapEx + Lifecycle - P.51c) | S.11001 | +3.2 | +6.3 | +9.9 | +11.6 | +12.6 | +43.6 |
| **Subtotal: Standalone HE PSNI ex (Net Investment Impact)** | PSNI ex | +3.7 | +6.5 | +9.8 | +11.4 | +12.2 | +43.6 |
| **Total Standalone HE PSNB ex (PSCBD ex + PSNI ex)** | PSNB ex | +7.7 | +11.4 | +15.4 | +16.9 | +17.5 | +68.9 |
| Memo: Ledger 1 Unverified Prevention or HMO Credits | Firewall | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

*Source: Project DELTA Fiscal Model v0.6.0 (`fiscal_reconciler.py`). Controls obey HM Treasury CBG 2026-27 (`RDEL`, `CDEL`, `RAME`, `AME`, and `S.11001` PNFC outside DfE CDEL). Exact identity `PSCBD ex + PSNI ex == PSNB ex` verified every year. Note: Against Plan 5 DfE FReM RAB (£6.57bn), Layer 3 (£5.17bn) saves £1.41bn/cohort; against Plan 5 ONS D.99 (£6.16bn, reflecting Plan 5's 2.03 percentage point DfE-ONS gap), the ONS PSNI saving is £0.99bn/cohort.*

### Table F2: Standalone Higher Education Pillar ONS PSF and OBR Multi-Horizon Scorecard (Years 1 to 50)

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| ONS PSF and OBR Fiscal Aggregate (£bn unless stated) | Year 1 | Year 5 | Year 10 | Year 15 | Year 20 | Year 25 | Year 50 |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Standalone HE PSCBD ex (Current Budget Deficit)** | +3.9 | +5.3 | +4.7 | +4.6 | +4.4 | +4.6 | +3.5 |
|   of which: Choice B Direct University Grants (RDEL) | +1.2 | +1.9 | +1.9 | +1.9 | +1.9 | +1.9 | +1.9 |
|   of which: Student Living, Utility and Rail 1 Starter Pack Grants net (RDEL) | +2.2 | +3.2 | +3.0 | +3.0 | +3.0 | +3.0 | +3.0 |
|   of which: Devolved RDEL Barnett Consequentials (19.86%) | +0.7 | +1.0 | +1.0 | +1.0 | +1.0 | +1.0 | +1.0 |
|   of which: Option T1-B Admin and Trailing D.41 Drag | +0.1 | +0.1 | +0.1 | +0.1 | +0.1 | +0.1 | neg |
|   of which: SPTSA S.11001 Consolidated Current Balance | -0.3 | -0.9 | -1.2 | -1.4 | -1.6 | -1.3 | -2.4 |
| **Standalone HE PSNI ex (Public Sector Net Investment)** | +3.7 | +12.2 | -1.8 | -1.3 | -1.7 | -2.2 | -2.3 |
|   of which: Student Loan Reform Net D.99 Saving incl. Rail 2 (RAME) | -0.6 | -1.0 | -1.0 | -1.0 | -1.0 | -1.0 | -1.0 |
|   of which: Option T1-B Principal Write-Down (D.99 RAME) | +1.2 | +0.6 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
|   of which: SPTSA S.11001 Net Capital Investment | +3.2 | +12.6 | -0.8 | -0.3 | -0.7 | -1.2 | -1.3 |
| **Standalone HE PSNB ex (PSCBD ex + PSNI ex)** | +7.7 | +17.5 | +2.9 | +3.3 | +2.7 | +2.5 | +1.2 |
| Standalone HE PSNCR (Cash Borrowing Requirement) | +6.5 | +15.7 | +1.1 | +1.5 | +0.9 | +0.6 | -0.6 |
| Cumulative Standalone HE PSNFL ex Stock Impact (£bn) | +7.7 | +68.9 | +124.5 | +139.5 | +153.3 | +166.6 | +235.1 |
| Cumulative Standalone HE PSNFL ex Stock Impact (% GDP) | +0.26 | +2.18 | +3.65 | +3.80 | +3.88 | +3.91 | +3.80 |
| Cumulative Standalone HE PSNW ex Net Worth Change (£bn) | -4.4 | -22.3 | -35.7 | -48.9 | -60.1 | -71.0 | -153.9 |
| SPTSA Closing Standalone PWLB Debt Stock (£bn level) | 3.0 | 41.9 | 75.2 | 68.0 | 60.0 | 50.8 | 0.0 |
| Memo: OBR October 2026 Stability Rule Headroom (£bn level) | 15.0 | 15.0 | 15.0 | 15.0 | 15.0 | 15.0 | 15.0 |
| Memo: OBR October 2026 Investment Rule Headroom (£bn level) | 24.0 | 24.0 | 24.0 | 24.0 | 24.0 | 24.0 | 24.0 |
| Memo: Ledger 1 Unverified Prevention or HMO Credits | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

*Source: Project DELTA Fiscal Model v0.6.0 (`fiscal_reconciler.py`). Anchored against OBR October 2026 headroom (£15.0bn Stability Rule; £24.0bn Investment Rule). SPTSA PWLB debt stock amortises to structural zero (0.0) by Year 50. Standalone HE is scored pre-tax (excluding RP-4 revenue portfolios), so cumulative pre-tax PSNW ex reflects ongoing grant outlays; consolidated post-tax UK Public Sector Net Worth is reported in RP-4.*

## 6.2 Consolidated Project DELTA Fiscal Envelope (`Table 1`, `Table 1A`) and Strict Ledger 2 Quarantine (`Table 6`, `Table 7`)

<span class="para-num">6.4</span> Integrating RP-2's standalone flows with RP-1, RP-3, and RP-4's revenue portfolios confirms robust compliance with HM Treasury's Stability Rule even after absorbing explicit UK `RDEL` Barnett consequentials (£1.01 billion in Year 5), the £350 universal Rail 1 Entry Starter Pack preloaded retail card (£0.160 billion RDEL plus £0.032 billion Barnett), Hybrid `Option T1-B` transition costs, and `S.11001` PIM `P.51c` depreciation **[B, C]**. Under the active UK consolidated lead **`portfolio_a_plus`** (£33.0 billion mature yield), consolidated Year 5 Post-Tax PSCBD reaches a current-budget surplus of **£0.83 billion** (£0.8 billion rounded in Table 1), widening to £1.6 billion in Year 10 and £3.1 billion in Year 50, while consolidated Post-Tax PSNB transitions to permanent annual surpluses of £3.3 billion in Year 10 and £5.3 billion in Year 50 **[B, C]**. Under the co-lead **`portfolio_b`** (£32.7 billion mature yield), Year 5 Post-Tax PSCBD delivers a current-budget surplus of **£0.57 billion** (£0.6 billion rounded in Table 1A) **[B, C]**.

### Table 1: Ledger 1 — Consolidated Project DELTA Multi-Horizon Scorecard (Years 1 to 50)

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| Horizon | Pre-Tax PSCBD (£bn) | PSNI (£bn) | Tax Portfolio Yield (£bn) | Post-Tax PSCBD (£bn) | Post-Tax PSNB (£bn) | Track B Bridge (£bn) | Included RDEL Barnett (£bn) | Memo Mech. VAT Net Drag (£bn) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Year 1 | +21.1 | +4.1 | -8.5 | +12.5 | +16.6 | 12.5 | +0.7 | -1.2 |
| Year 5 | +32.2 | +12.3 | -33.0 | -0.8 | +11.4 | 0.0 | +1.0 | -1.8 |
| Year 10 | +31.4 | -1.7 | -33.0 | -1.6 | -3.3 | 0.0 | +1.0 | -1.8 |
| Year 15 | +31.1 | -1.2 | -33.0 | -1.9 | -3.1 | 0.0 | +1.0 | -1.8 |
| Year 20 | +30.8 | -1.6 | -33.0 | -2.2 | -3.9 | 0.0 | +1.0 | -1.8 |
| Year 25 | +31.0 | -2.1 | -33.0 | -2.0 | -4.1 | 0.0 | +1.0 | -1.8 |
| Year 50 | +29.9 | -2.2 | -33.0 | -3.1 | -5.3 | 0.0 | +1.0 | -1.8 |

*Active Tax Portfolio:* `portfolio_a_plus` (Portfolio A+ — Headroom and High-Basket Reserve, £33.0 billion mature; adds £2.3 billion IHT Lifetime Gifting and Surplus-Income Loophole Closure while preserving 100% RNRB, APR and BPR; Year 1 cash equals £8.54 billion). *Track B Hard Sunset:* Year 4 (structural 0.0 from Year 4 onwards). *HMT Fiscal Rules:* Year 5 PSCBD achieves a surplus of £0.83 billion; incremental PSNFL rises from 2.05% of GDP in Year 5 to 2.64% of GDP in Year 10.

### Table 1A: Consolidated Project DELTA Portfolio Reconciliation — Explicit RDEL Barnett, Option T1-B and S.11001 P.51c Audit

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| Tax Portfolio (v0.6.0 Consolidated) | Mature Tax Yield (£bn) | Yr 5 Post-Tax PSCBD excl. Barnett (£bn) | Yr 5 Post-Tax PSCBD incl. Barnett (£bn) | Yr 5 Post-Tax PSNB incl. Barnett (£bn) | Yr 10 Post-Tax PSNB incl. Barnett (£bn) | Yr 5 PSNFL Delta (% GDP) | Yr 10 PSNFL Delta (% GDP) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Portfolio A+ (Active UK Consolidated Lead — Headroom and High-Basket Reserve) | 33.0 | -1.9 | -0.8 | +11.4 | -3.3 | +2.05 | +2.64 |
| Portfolio B (Co-Lead — Broad-Base Wealth and Fairness Option) | 32.7 | -1.7 | -0.6 | +11.7 | -3.0 | +2.00 | +2.63 |
| Portfolio A (England-Only Lean Benchmark — requires £4.9bn top-up for UK Barnett) | 27.5 | +3.8 | +4.9 | +17.2 | +2.5 | +2.73 | +4.11 |

*Barnett and v0.6.0 Year 5 PSCBD Driver Audit:* Explicit UK RDEL Barnett (19.86%) adds £1.01 billion (of which Choice B Direct University Grants account for £0.382 billion, net student living, utility and Rail 1 Starter Pack grants £0.630 billion [including £0.032 billion Barnett on £0.160 billion Rail 1 RDEL], and Option T1-B administration £0.003 billion); Option T1-B adds £0.103 billion to PSCBD (£0.014 billion administration and £0.089 billion trailing D.41 drag) and £0.57 billion to D.99 PSNI; S.11001 Year 5 PIM P.51c wedge equals £0.215 billion versus £0.118 billion from the 40 basis point NLF consolidation margin.

### Table 6: Ledger 2 — Conditional Prevention Pathways (Not Credited in Ledger 1; TA Capped at £2.93bn MHCLG RO4)

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| Horizon | Conditional Low (£bn) | Conditional Central (£bn) | Conditional High (£bn) | Capped High TA Component (£bn) | Credited in Ledger 1 (£bn) |
|---|---:|---:|---:|---:|---:|
| Year 1 | -0.6 | -1.8 | -2.7 | 0.44 | 0.0 |
| Year 5 | -2.2 | -6.3 | -9.8 | 1.62 | 0.0 |
| Year 10 | -3.4 | -9.8 | -15.1 | 2.33 | 0.0 |
| Year 15 | -4.4 | -12.5 | -19.3 | 2.63 | 0.0 |
| Year 20 | -5.1 | -14.7 | -22.8 | 2.77 | 0.0 |
| Year 25 | -5.6 | -16.1 | -24.9 | 2.82 | 0.0 |
| Year 50 | -6.0 | -17.1 | -26.5 | 2.87 | 0.0 |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Table 6). Cross-programme High TA savings remain strictly capped at or below MHCLG RO4's £2.93bn English ceiling.*

### Table 7: Non-Monetised Time-Poverty and Civic-Capacity Streams (Unaggregated)

| Unaggregated Civic-Capacity Stream | Low (m hrs/yr) | Central (m hrs/yr) | High (m hrs/yr) | Ledger 1 Credit (£bn) |
|---|---:|---:|---:|---:|
| Household Coping, Budgeting & Welfare Administration Time | 420 | 980 | 1,600 | 0.0 |
| Food Bank & Voluntary Sector Volunteer / Paid Staff Effort | 1.2 | 3.5 | 6.8 | 0.0 |
| MPs & Constituency Office Welfare/Housing Casework Hours | 0.45 | 1.2 | 2.1 | 0.0 |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Table 7).*

## 6.3 Devolved Administration Barnett Formula Consequentials (19.86% Explicit UK RDEL)

<span class="para-num">6.5</span> Under HM Treasury's *Statement of Funding Policy*, higher education teaching funding, student maintenance grants, and housing policy are fully devolved with a 100% comparability factor across DfE and MHCLG, yielding a combined devolved Barnett multiplier of **19.86%** (Scotland 9.5%, Wales 6.3% including the 1.15 Holtham needs floor, and Northern Ireland 4.0% including the 1.24 needs factor and VAT abatement) **[A]**. Version `v0.6.0` scores these Barnett consequentials explicitly inside Tables F1, F2, 1, and 1A rather than leaving them as an off-ledger footnote, distinguishing sharply between flows inside and outside the Barnett perimeter:

1. **Flows Triggering 19.86% Positive `RDEL` Barnett Consequentials (£1.01 Billion in Year 5):** Every pound of English `RDEL` grant spending—Choice B incremental Direct University Teaching Grants (£0.382 billion Year 5 Barnett), net universal student living, 19°C utility, and Rail 1 Starter Pack grants (£0.630 billion Year 5 Barnett, including £0.032 billion on Rail 1), and Hybrid `Option T1-B` `RDEL` administration (£0.003 billion Year 5 Barnett)—automatically generates **£1.01 billion in Year 5** (£4.7 billion over Years 1 to 5; £1.0 billion per year steady-state) in unconditional positive `RDEL` block grants for Edinburgh, Cardiff, and Belfast **[A, C]**.

2. **Flows Sitting Strictly Outside Barnett (Zero Negative Clawback):** Under HM Treasury's *Statement of Funding Policy*, student loan impairment savings (`RAME` `D.99` saving of £0.99 billion ONS / £1.41 billion DfE), Hybrid `Option T1-B` `D.99` write-downs (`RAME`), and self-amortising `S.11001` SPTSA PWLB borrowing sit strictly outside the Non-Ring-Fenced `RDEL` Barnett pool **[A]**. Consequently, devolved administrations suffer **£0.00 negative Barnett clawback** from England's student loan savings while gaining statutory opt-in access to the SPTSA PWLB window for non-CPO student housing in Scotland, Wales, and Northern Ireland **[A, C]**.

## 6.4 Endogenous Behavioural Elasticity, Non-CPO PBSA Pathways, Floating PES Drift and Macroeconomic Stress-Testing

<span class="para-num">6.6</span> Table 6.4 synthesises ten structured sensitivity channels anchored directly to the Project DELTA Fiscal Model `v0.6.0` (Tables 3C, 4A, F0C, and F1–F2), confirming fiscal resilience across behavioural elasticities, non-CPO land pathways, summer planning overrides, energy tariff shocks, and a 100 basis point upward floating PES nominal rate drift.

### Table 6.4: Behavioural, Non-CPO PBSA, Accounting and Macroeconomic Sensitivity Matrix (Anchored to Locked v0.6.0 Baselines, Constant 2026 Prices)

| Sensitivity Channel | Perturbed Parameter Range | PSCBD Delta (Low, Central and High) | PSNI, Cohort RAB or CapEx Delta | Total PSNB or Subsidy Delta | Structural Mitigation or Governing Rule | Badge |
|---|---|---|---|---|---|---|
| **1. Term-Time Work to Attainment** | 1.5% / 3.0% / 4.5% graduate pay uplift (short-run PAYE < £12,570 = neg) | neg / neg / neg | Reduces RAB by £0.1bn to £0.4bn | Reduces PSNB by £0.1bn to £0.4bn | Strictly uncredited upside sensitivity; £0.0bn credited in Ledger 1. | [B, D] |
| **2. Landlord Capture and EPC Retrofit** | 15% / 35% / 55% of PRS Band D/E stock upgraded to Band C | neg / neg / neg | neg / neg / neg | neg / neg / neg | £733/yr Band C cap, £136/yr landlord penalty, May 2026 PRS Database and T1-B zero-cash design. | [B, C] |
| **3. Thermal Comfort-Taking Rebound** | 8% / 15% / 25% useful space-heat rebound in EPC Bands D to G | neg / neg / +£0.1bn | neg / neg / neg | neg / neg / +£0.1bn | UPRN-linked MHCLG EPC API and Met Office HDD caps plus 9-yr migration to Band A/B SPTSA. | [B, C] |
| **4. Parental Home Out-Migration** | 5% / 10% / 15% of 32% commuters shifting to away tenures | neg / neg / +£0.1bn | +£0.2bn / +£0.3bn / +£0.4bn | +£0.2bn / +£0.3bn / +£0.5bn | SPTSA 45-minute public-transit commuting isochrone priority allocation rules. | [B, C] |
| **5A. Graduate MDR and Salary-Sacrifice** | 1.0% upside to 2.5% downside on Deciles 6 to 9 taxable pay | neg / neg / neg | -£0.1bn / +£0.1bn / +£0.2bn | -£0.1bn / +£0.1bn / +£0.2bn | Smaller £38,925 principal accelerates full clearance inside 40 years. | [B] |
| **5B. Term, Choice A/C and AWE Indexation (Table 3C)** | REF-FREM-SPA (26.14%) / REF-35 (33.85%) / AWE (39.82%) / Choice A (£4.06bn) | Choice A +£1.29bn grants (Choice C leaves £1.29bn HEI deficit) | SPA -£0.59bn; REF-35 +£0.76bn; AWE +£1.81bn | SPA -£0.59bn; REF-35 +£0.76bn; AWE +£1.81bn; Choice A +£0.70bn | Exact Table 3C sensitivity benchmarks; RPI locked as default; Lifelong Probate excluded. | [B, E] |
| **6A. Non-CPO PBSA Pathways (Table 4A)** | Lead S.11001 (£83,059) vs 1a (£70,990) vs 4 Open-Mkt (£103,000) vs 3 Lon HRB (£155,000) | Yr 10 PSCBD: -£1.2bn (Lead); -£2.5bn (1a); -£1.6bn (4); -£0.2bn (3) | CapEx: £84.72bn (Lead); £72.41bn (1a); £105.06bn (4); £158.10bn (3) | Yr 50 Debt: £0.0bn (Lead, 1a, 1b, 4) vs £143.2bn (Pathway 3 Lon HRB) | Shows Lead and voluntary Pathway 4 amortise to £0.0bn; London requires public/TfL land or GLA grant. | [B, C, E] |
| **6B. Summer Planning Override Downside** | No SPTSA Act tourist override (13.5% occupancy vs 27.6% with override) | Reduces summer surplus by £0.107bn/yr (£102.2m vs £209.5m) | neg | +£0.1bn/yr | Four-limb SPTSA Act summer clause doubles summer surplus and neutralises early P.51c wedge. | [A, B, E] |
| **7. Macro Shock: 20% Ofgem Tariff Swing** | 20% fall to 20% rise on Q4 2026 Ofgem unit and standing rates | -£0.1bn / 0.0 / +£0.1bn | neg / neg / neg | -£0.1bn / 0.0 / +£0.1bn | Dampened by 0.90 CCS bulk discount, Band C cap and 70% SPTSA heating cut. | [B, E] |
| **8. Macro Shock: 100 bps Floating PES Drift** | 100 bps rolling PES reset (2.45% to 3.45% nom.) plus 100 bps PWLB spread | Existing loans: £0.0bn PSNB (ONS Sec. 5.4); SPTSA covered by NOI | Prospective new-cohort D.99: +£0.5bn to +£0.6bn/cohort | Existing stock £0.0bn PSNB; new cohorts +£0.5bn to +£0.6bn/cohort | Floating PES immunises full repayers at par, routes stock shifts to PSNFL revaluations and RAME. | [A, B, E] |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Tables F0C, F1, F2, 3C and 4A). Note: `neg` denotes fiscal variance with absolute magnitude below £0.05 billion per year.*

---

# Section 7: Statutory Implementation Roadmap, Digital Delivery Architecture, Programme Risk Register and Non-Partisan Parliamentary Scrutiny

<span class="para-num">7.1</span> A higher education finance reform that reconciles on a microsimulation ledger but stalls in Parliamentary drafting, Whitehall API delivery, Building Safety Regulator gateways, or House of Commons scrutiny is operationally unworkable. In December 2026, implementation sequencing carries acute institutional urgency: 136 English higher education providers (49% of the sector) are modelled in operating deficit under OfS 2026.64, the National Audit Office (9 December 2026) flags 73 financially at-risk providers serving roughly 394,000 students (including 15 acute-risk providers serving 44,000 students), OfS Annual TRAC 2024–25 records a £1,670 million England and Northern Ireland domestic teaching deficit, and the Lifelong Learning Entitlement (LLE) launches on 1 January 2027. Simultaneously, England's rental market is actively adjusting to the 1 May 2026 Renters' Rights Act tenure split, while residential towers reaching 18 metres face live Building Safety Act 2022 Gateway 2/3, 30 September 2026 two-staircase, and 1 October 2026 Building Safety Levy obligations.

<span class="para-num">7.2</span> This section sets out the complete operational delivery blueprint for RP-2 `v0.6.0`. Section 7.1 details the three mandatory statutory parts of the SPTSA Act alongside the six cross-departmental digital delivery subsystems. Section 7.2 establishes the Programme Risk Register and the phased three-stage implementation timetable anchored to the decoupled 9-year ramp and Year-1 Choice B Net TRAC Stabilization Bridge. Section 7.3 evaluates public stakeholder scrutiny and replaces legacy partisan mappings with a neutral **6-Lens Parliamentary and Policy Scrutiny Matrix**.

## 7.1 Three Mandatory SPTSA Act Statutory Parts and Cross-Departmental Digital Delivery Architecture

<span class="para-num">7.3</span> Executing floating 2.45% nominal PES (2025) 09 accounting alignment (Layer 1), the Zero-CPO `S.11001` Split-Spec Statutory Public Trust for Student Accommodation (SPTSA) at £84.72 billion (£83,059 per bed) paired with Hybrid `Option T1-B` plus `Option T3` transition fairness (Layer 2), Choice B 14-Subject Net TRAC tuition and £2.77 billion Priority, Clinical and STEM grants governed by five anti-inflation guardrails (Layer 3), and universal cost-anchored maintenance with 3-way EPC 19°C utility protection requires enacting primary legislation—the *Higher Education Funding, Accounting Alignment, Student Entitlement and Public Trust Accommodation Act*—incorporating **three mandatory statutory parts** for the SPTSA alongside six production-tested Whitehall digital subsystems.

### Three Mandatory Statutory Parts of the SPTSA Act

1. **Part 1 — `S.11001` PNFC Governance, Statutory Inalienability and Schedule 4 National Loans Act 1968 Borrowing:** Incorporates SPTSA as a standalone statutory body corporate with full legal title and independent IFRS accounts; mirrors Section 21 of the National Trust Act 1907, Section 5 of the Acquisition of Land Act 1981, and Section 130 of the Planning Act 2008 to declare all SPTSA land and buildings statutorily inalienable in perpetuity (requiring Special Parliamentary Procedure for disposal); expressly prohibits LURA 2023 s.190 hope-value Compulsory Purchase Orders; vests autonomous cost-recovery rent-setting and CPIH-indexation authority in the independent SPTSA Board while barring ongoing revenue-deficit subsidies (`D.35(c)` and `D.39`); adds SPTSA to **Schedule 4 of the National Loans Act 1968** for non-discretionary HRA/Certainty PWLB lending alongside external market-borrowing power; and prohibits compulsory student residency to satisfy ONS's November 2025 `S.11001` market-producer boundary **[A, C]**. Crucially, the independent SPTSA Board sets cost-recovery rents autonomously under a statutory affordability objective rather than a minister-dictated price freeze, preserving ONS's November 2025 `S.11001` market-producer classification cleanly **[A, C]**.

2. **Part 2 — Sunsetted Years 1 to 9 Hybrid `Option T1-B` Principal Credit and VOA Student-BRMA 30th-Percentile Index:** Legislates the ex-post Plan 5 loan-principal equalisation credit strictly sunsetted to Years 1 to 9 and tied to verifiable SPTSA capital-delivery milestones (securing pre-legislative ONS/ESCC `D.99` PSNI confirmation); mandates Valuation Office Agency (VOA) Rent Officers to publish an annual **VOA Student-BRMA 30th-Percentile Bills-Inclusive Benchmark** (£170 per week National and £265 per week London central baseline) rather than frozen LHA Shared Accommodation Rates; and authorises SLC tenancy verification against the live May 2026 Renters' Rights Act PRS Database **[A, B, C]**.

3. **Part 3 — Four-Limb Summer Vacation Occupancy and Local Taxation Clause:** Enacts a nationwide statutory non-development rule declaring up to 84 nights (12 weeks) of managed summer use between 1 June and 25 September does not constitute a material change of use to Class C1 or C5 (subject to a National Summer Management Code); modifies legacy Section 106 student-only occupancy deeds strictly during the 84-night summer window; expressly disapplies Section 25 of the Greater London Council (General Powers) Act 1973 and local Article 4 C5 directions; and inserts SPTSA into Article 3 (Class M) of the Council Tax (Exempt Dwellings) Order 1992 (S.I. 1992/558) preserving year-round Council Tax exemption and excluding Business Rates reclassification (paired with parallel Devolved Legislative Consent Motions) **[A, C]**.

### Six Production-Tested Cross-Departmental Digital Delivery Subsystems

<span class="para-num">7.4</span> Rather than commissioning bespoke greenfield IT mega-projects, RP-2 builds directly upon existing UK statutory data spines while eliminating probate estate-recovery and CPO litigation infrastructure:

* **Subsystem 1 (Automated Utility Matching and PRS Database Pass-Through):** Amends Schedule 1 of the *Digital Government (Disclosure of Information) Regulations 2018* under Section 35 of the Digital Economy Act 2017 paired with an Ofgem Standard Licence Condition modification, matching GOV.UK One Login and OS Open UPRN selections to Electralink DTN and DCC CSS (with a 14-day direct cash fallback) and enforcing 100% pass-through on bills-included HMOs via the May 2026 PRS Database and Ofgem Maximum Resale Price rules **[A, C]**.

* **Subsystem 2 (MHCLG EPC API, Met Office 18-Region HDD and Landlord Thermal Penalty Ledger):** Queries the live MHCLG Find an Energy Certificate REST API and Met Office Heating Degree Days (Base 15.5°C) to credit 100% of student 19°C loads upfront (£863 per year PRS mean) while deducting £109 to £598 per year (£136 mean) above the £733 Band C cap from sub-Band C landlords' PRS ledgers **[A, B, C]**.

* **Subsystem 3 (CCS Sovereign Bulk Frameworks and GBR Rail):** Procures energy (0.90 multiplier via CCS RM6251), circular clothing prepaid multi-retailer cards (CCS RM6273), one-third-off peak National Rail Student Season Tickets (Great British Railways), and 12 regional volumetric offsite lots (CCS RM6184) under the Procurement Act 2023 **[A, C]**.

* **Subsystem 4 (Commuter Verification and Geospatial RdSAP Proxy):** Cross-verifies the 32% parental-home commuter cohort via HMRC RTI, DWP, and Council Tax Class N registries, deploying an OS MasterMap and LiDAR Geospatial RdSAP Imputation Proxy for the 28% of pre-2008 family homes lacking an active EPC **[B, C]**.

* **Subsystem 5 (Floating 2.45% PES Lock, Choice B Net TRAC, Five Guardrails and Credit-Portability Escrow):** Amends the Teaching and Higher Education Act 1998 and Higher Education and Research Act 2017 to bind contractual loan interest to floating annual PES (zero-PSNB revaluations under ONS Section 5.4 and CBG 2026–27 `RAME`), enact 14-subject Choice B Net TRAC and per-credit LLE pricing, codify the five anti-inflation guardrails and three-point Student Credit-Portability Guarantee, and execute zero Land Registry or HMCTS probate gateways **[A, B, C]**.

* **Subsystem 6 (Decoupled `S.11001` SPTSA Delivery, BSR Type-Approval and Handback Readiness):** Combines OGP/NHS/TfL surplus land transfers, voluntary university hall transfers (with a dedicated PFI Handback Readiness Unit engaging 5 to 7 years before 2026 to 2036 expiries), 40,000 `Option T3` turnkey acquisitions as a rolling decant buffer, 80% regional builds capped at 6 storeys or fewer (below 18 metres) to bypass HRB queues, and pre-standardised London HRB Gateway 2/3 safety cases **[A, B, C]**.

## 7.2 Programme Risk Register and Phased Implementation Timetable (Years 1 to 9 through Year 50)

<span class="para-num">7.5</span> Table 7.1 consolidates the seven principal programme risks and their verified `v0.6.0` residual bounds, while Table 7.2 maps the phased three-stage implementation timetable reconciled to locked Tables F0A-2, F1, F2, 1, and 4.

### Table 7.1: RP-2 Programme Risk Register — Inherent Ratings, Controls and Locked v0.6.0 Residual Bounds

| Risk ID, Category and Title | Specific December 2026 Risk Description | Inherent Rating | Engineering, Legal, Commercial and Fiscal Mitigation Controls | Residual Rating and Locked v0.6.0 Bound |
|---|---|---|---|---|
| **R1: Market — Landlord Rent Capture and HMO Exit** | Private landlords capture transition support or exit HMOs abruptly after 1 May 2026 Assured Periodic Tenancy conversion. | Critical | Replace Option T2 cash grants with zero-cash **Hybrid Option T1-B** (0% to 5% capture) + 40k T3 turnkey buys + May 2026 PRS Database + £136/yr EPC D–G penalty + 150k active Yr 1 SPTSA beds. | Low-Med (Exchequer variance bounded to `neg` on PSCBD). |
| **R2: Technical — UPRN and Meter Matching Delays** | Address mismatches between SLC enrolment records and energy meter registries delay winter heating credits. | High | Mandatory OS Open UPRN dropdown inside GOV.UK One Login plus automatic 14-day fallback SLC direct-to-student cash credit rail. | Low (100% student winter liquidity protected within 14 days). |
| **R3: Commercial — Encumbrances, BSR Gateway 2 and Build Inflation** | Only ≈185k UK uni halls are unencumbered; BSR Gateway 2 takes 16 to 33 weeks; London open-market HRB (£155k/bed) fails to amortise. | High | Rebalance to **800k / 180k / 40k (£84.72bn)**; decouple 120k Yr 1 transfers from 15k/25k/35k retrofits using 40k T3 beds as decant buffer; cap 80% regional builds below 18m; lock public/TfL land in London. | Medium (Even 100% open-market Pathway 4 £103k/bed amortises to £0.0bn Yr 50). |
| **R4: Institutional — HEI Insolvency, Disorderly Exit and Cost-Plus Drift** | 136 deficit HEIs (49%) and 73 at-risk providers (15 acute-risk) face exit under NAO 9 Dec 2026 warning; TRAC-linked caps risk overhead bloat. | High | Day-1 Choice B Net TRAC Bridge (£2.77bn Direct Uni Grants; £0.00 deficit) + 5 Regulatory Guardrails (yardstick + 12% London, CPI-X/MSI lock, B3/TEF gating, Circuit-Breaker) + 3-Point Credit-Portability Guarantee. | Low-Med (Ends domestic TRAC deficits and protects displaced students). |
| **R5: Fiscal — `S.11001` P.51c Wedge, Barnett and Floating PES Drift** | ONS PIM P.51c exceeds cash sinking fund; explicit UK RDEL Barnett adds £1.01bn Yr 5; rolling 2.45% PES drifts upward toward live gilts. | High | Financed inside `portfolio_a_plus` (£0.83bn Yr 5 PSCBD surplus) or `portfolio_b` (£0.57bn surplus); 40 bps NLF margin + £209.5m summer surplus cover early P.51c; ONS Sec. 5.4 zero-PSNB PES resets. | Low-Med (Existing stock £0.0bn PSNB on +100 bps PES drift; 0.00pp gap kept). |
| **R6: Operational — Post-Dec 2026 Summer Demand Slump** | Overseas PG slump (-18.9% CAS; -29% Master's visas) cuts pre-sessional EAP by 92.5%; London s.25A blocks tourist lets. | Medium | 90% annuity locked with domestic students (35% 52-wk / 65% 40-wk) + **Four-Limb SPTSA Act Summer Clause** unlocking 93.8k tourist beds (£209.5m/yr net surplus vs £102.2m downside). | Low (Downside without override still covered by 5% OPEX void reserve). |
| **R7: Fairness — Non-GraT Incidence and FE Parity Scrutiny** | Non-graduates question £2.77bn university grants while FE adult classroom funding remains 54% below 2010–11. | Medium | Publish verified GraT/Non-GraT Scorecard (81.8% Grad-Funded; £101/Non-GraT adult, just £6/yr above Plan 5; IFS £75k dynamic return) + recycle £700m to £840m Growth and Skills Levy surplus into FE. | Low-Med (Refutes Headcount Fallacy and links HE rescue with FE restoration). |

*Source: Author's programme risk register reconciled to Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`).*

### Table 7.2: Phased Statutory Implementation Timetable and Reconciled v0.6.0 Delivery Milestones (Years 1 to 50)

| Implementation Phase | Legislative, Commercial and Engineering Milestones | Operational State Across Universities, Students and Housing | Reconciled v0.6.0 Fiscal and `S.11001` SPTSA Milestones (Ledger 1 Only; £0.0bn L2 Credit) |
|---|---|---|---|
| **Phase 1: Foundation and Day-1 Solvency Launch (Year 1)** | Enact SPTSA Act (3 mandatory parts: `S.11001` and Sch. 4 NLA 1968, sunsetted T1-B and VOA BRMA index, 4-limb summer clause; zero Probate, zero CPOs); bind floating 2.45% nominal PES lock; lay DEA 2017 s.35 Regs; award CCS RM6251/RM6273/RM6184 lots; execute 120k voluntary hall transfers, 15k <18m retrofits, 15k T3 turnkey buys, and 15k new builds. | Choice B 14-subject Net TRAC (£13,110/FTE; £4,500 Nursing / £5,500 AHP; £2.77bn grants), 5 guardrails, Credit-Portability Guarantee, and LLE modular pricing live; parental means-test abolished; 150,000 active SPTSA beds open; Hybrid Option T1-B protects 870,000 unplaced living-away students. | **SPTSA Yr 1:** 150k active beds; £3.24bn CapEx; £3.0bn debt; SPTSA PSNB +£2.9bn. **Standalone HE Yr 1:** PSCBD +£3.9bn; PSNI +£3.7bn; PSNB +£7.7bn (incl. £1.2bn T1-B D.99 and £0.7bn Barnett). **Consolidated Yr 1 (`portfolio_a_plus`):** Post-Tax PSCBD +£12.5bn (Track B bridge £12.5bn); PSNB +£16.6bn. |
| **Phase 2: Automated Clearinghouse, T3 Decant Buffer and Track B Sunset (Years 2 to 4)** | Switch over Electralink DTN / DCC CSS automated utility credits and PRS Database EPC D–G penalty; complete remaining 25k T3 turnkey buys (Yrs 2–3) as rolling decant buffer; scale Gateway-2-compliant retrofits to 25k (Yr 2) and 35k/yr (Yrs 3–4) and new builds to 45k, 85k, and 115k; achieve Track B bridge hard sunset at Year 4 (£0.0bn). | Automated utility credits live for 85%+ of students; active SPTSA beds scale from 245k (Yr 2) to 471k (Yr 4); unplaced queue shrinks from 775k to 549k; full 3-year UG cohorts transitioned onto Choice B Net TRAC and floating 2.45% PES; Condition B3/TEF gating operational. | **Track B Hard Sunset:** £0.0bn from Year 4 onwards. Standalone HE PSCBD peaks at £5.6bn in Year 3 before falling as SPTSA current surplus grows; annual December PES resets score £0.0bn PSNB (ONS Section 5.4). |
| **Phase 3A: Peak Build and Stability-Rule Checkpoint (Year 5)** | Reach 603,000 cumulative active SPTSA beds (£13.28bn Yr 5 gross CapEx: 130k new builds + 30k retrofits); statutory OBR and NAO Year-5 audit of Choice B yardsticks, `REF-FREM-40` repayments, `S.11001` CapEx outturn, and GraT/Non-GraT incidence. | Nearly 60% of England's living-away students housed in affordable Band A/B SPTSA flats; unplaced queue down to 417k; English university sector sustained in domestic operating surplus. | **SPTSA Yr 5:** 603k active beds; £41.9bn PWLB debt; SPTSA PSCBD -£0.9bn. **Consolidated Yr 5 (`portfolio_a_plus`):** Post-Tax PSCBD achieves **surplus of £0.83bn** (-£0.8bn rounded; `portfolio_b` surplus £0.57bn); Post-Tax PSNB +£11.4bn; PSNFL/GDP +2.05%. |
| **Phase 3B: 1.02M Portfolio Completion and 50-Year Debt Extinguishment (Years 6 to 50)** | Complete remaining 417,000 beds across Years 6 to 9 to reach 1,020,000 active beds (unplaced queue hits 0; Option T1-B sunsets permanently); execute 40-year self-amortising PWLB paydown using steady-state £3.2bn/yr NOI after sinking fund, supported by Yrs 30–50 revolving liquidity bridge. | 100% living-away student coverage; 190,000 former student HMOs released to local family housing markets (Ledger 2 only); continuous 7-yr and 25-yr refurbishments maintain estate quality ahead of Year-50 Pathways 50A and 50B. | **Yr 10 Crossover:** £75.2bn peak PWLB debt; SPTSA PSNB flips to -£2.1bn; Consolidated Post-Tax PSCBD -£1.6bn and PSNB -£3.3bn (PSNFL/GDP +2.64%). **Yr 50:** **£0.0bn PWLB debt**; SPTSA PSNB -£3.7bn; Consolidated Post-Tax PSCBD -£3.1bn and PSNB -£5.3bn. |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, Tables F0A-2, F1, F2, 1, 1A and 4).*

## 7.3 Non-Partisan 6-Lens Parliamentary and Policy Scrutiny Matrix

<span class="para-num">7.6</span> To support rigorous cross-bench scrutiny across Westminster Select Committees, the House of Lords, and the Devolved Legislatures without partisan framing, Table 7.3 evaluates RP-2 `v0.6.0` strictly through **six neutral analytical lenses**.

### Table 7.3: Non-Partisan 6-Lens Parliamentary and Policy Scrutiny Matrix (Model v0.6.0)

| Analytical Scrutiny Lens | Core Policy Alignment and Evidence Strengths | Primary Trade-Offs and Scrutiny Questions | Key Quantitative Verification Anchors (`v0.6.0`) |
|---|---|---|---|
| **1. Fiscal Rules and Balance-Sheet Discipline** | Closes the DfE to ONS accounting split (0.00pp gap); routes annual PES resets to zero-PSNB revaluations (ONS Sec. 5.4); scores all grants transparently in PSCBD with £0.0bn unverified Ledger 1 prevention credits; achieves Year 5 current-budget surplus under both `portfolio_a_plus` and `portfolio_b`; extinguishes 100% of SPTSA PWLB debt by Year 50. | Peak Years 5 to 10 on-balance-sheet `S.11001` PWLB borrowing (£75.2bn peak) lifts consolidated `PSNFL/GDP` (+2.05% Yr 5 to +2.64% Yr 10) because `PSNFL` excludes physical residential assets; ONS PIM `P.51c` exceeds the cash sinking fund in steady state. | Year 5 Post-Tax PSCBD surplus £0.83bn (`portfolio_a_plus`) or £0.57bn (`portfolio_b`); Year 10 Post-Tax PSNB surplus £3.3bn; 40 bps NLF margin (£0.339bn) plus summer surplus (£0.209bn) cover early `P.51c` (£1.271bn). |
| **2. Taxpayer Fairness and Distributional Equity** | Refutes the 67.1% non-graduate headcount fallacy using progressive HMRC/LFS tax incidence (53.5% GraT / 46.5% Non-GraT); graduates self-fund 81.8% of core HE financing; charges full Net TRAC fees on high-earning Economics, Law, and Business degrees (£0 upfront grant); pairs HE rescue with recycling £700m to £840m Growth and Skills Levy surplus into FE. | Static Non-GraT bill sits £6 per adult per year above Plan 5 (£101 vs £95/adult) to end university insolvency; Creative Arts carries a 52.2% RAB (£1,215.1m cohort subsidy) as asymmetric ICR downside insurance. | Static Non-GraT bill £3.69bn (£101/adult; sensitivity £93 to £111); £24/adult below Plan 2 (£125); IFS RR1642 dynamic lifetime return £75,000 mean (59% net positive); Decile 1 RAB 92.2% preserved. |
| **3. Property Rights and Market Competition** | Permanently excludes LURA 2023 s.190 hope-value Compulsory Purchase Orders and Lifelong Probate estate recovery; assembles 100% of SPTSA sites via voluntary transfers and market acquisitions; replaces inflationary cash rent grants (`Option T2`) with zero-cash `Option T1-B` (0% to 5% landlord capture); enforces yardstick fee ceilings that allow lean providers to price lower. | Commercial PBSA REITs face non-profit public competition at £127.50/wk National and £172.50/wk London; Four-Limb Summer Clause overrides local Section 106 deeds and s.25 GLC Act 1973 for 84 summer nights. | Zero CPOs across 1.02m beds (4.4x public land buffer); 40,000 voluntary T3 turnkey commercial acquisitions at £80k/bed; commercial PBSA starts had already fallen to 2,004 beds in Q1 2026 under status quo. |
| **4. Public-Service Workforce and Sector Solvency** | Closes 100% of England's £1,670m domestic teaching TRAC deficit (£13,110/FTE weighted); reverses OfS 2026.36's abolition of C1.1 (Nursing, Computing) and C1.2 (Creative Arts); slashes Nursing (£4,500) and Allied Health (£5,500) fees without raiding NHS LSF (£0.68bn) or DHSC Trust tariffs (£1.75bn); installs 5 anti-inflation guardrails and a 3-point Credit-Portability Guarantee. | Universities cede unilateral cost-plus fee discretion to national yardstick CPI-X caps, Condition B3 outcomes enforcement, TEF quality gating, and the OfS High-RAB Circuit-Breaker. | £2.77bn Direct University Teaching Grants (£0.00 domestic deficit); Nursing debt cut to £21,507 (21.9% RAB) and AHP to £23,729 (22.5% RAB); protects 394,000 students at 73 at-risk providers (15 acute-risk). |
| **5. Intergenerational Autonomy and Transition Fairness** | Restores adult legal independence at age 18 (abolishing the frozen £25,000 parental means-test and saving squeezed-middle parents £4,500/yr); cuts mean graduation debt by £6,265 (13.9% vs Plan 5) and nominal interest to 2.45%; delivers Years 1 to 9 debt parity via Hybrid `Option T1-B` plus universal Rail 1 (£350 Starter Pack) and optional Rail 2 (£1,000/yr Essentials ICR); preserves horizontal fairness across 50 years via CPIH-indexed sinking fund and Generation-2 rent cuts. | Retains Plan 5's 40-year term and RPI-linked £25,000 threshold as default rather than AWE indexation (+£1.81bn/cohort); core modelled tables apply prospectively, paired with a parallel uncosted recommendation to cap legacy Plan 2 interest at floating PES across £29,385–£52,885 (narrowing its 14.47pp accounting gap). | Mean debt £38,925; Decile 5 RAB cut 7.3pp to 15.7%; 3.792m unplaced student-years covered by £5.19bn 9-yr T1-B D.99 credit; Generation-2 Pathway 50A cuts rents 28% to 35% post-Year 50. |
| **6. Devolved Fiscal Autonomy** | Explicitly scores 19.86% positive `RDEL` Barnett consequentials (£1.01bn in Year 5; £4.7bn over 5 years) inside UK consolidated budgets; assumes £0.00 negative Barnett clawback from England's `RAME` loan savings; extends opt-in Schedule 4 PWLB access for non-CPO SPTSA delivery in Scotland, Wales, and Northern Ireland. | Requires Legislative Consent Motions (LCMs) or parallel devolved statutes to align the Four-Limb Summer Planning Clause with Scottish short-term let licensing and the Welsh Visitor Accommodation Act 2025. | £1.01bn Year 5 RDEL Barnett (£0.382bn Choice B Uni Grants + £0.630bn student grants incl. £0.032bn Rail 1 + £0.003bn T1-B admin); £0.00 clawback on £0.99bn ONS / £1.41bn DfE loan savings. |

*Source: Author's independent analytical synthesis reconciled to Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`). Zero named UK political parties are attributed in compliance with `config/presentation_standards.yaml` v1.3.*

# Section 8: Technical Appendix — Duck Book and AQuA Book Alignment, `69/69` Automated Pytest Verification Matrix, Locked v0.6.0 Parameter Registry, Complete Unabridged Master Harvard Bibliography and External Benchmarking (`Model v0.6.0`)

Every headline percentage, currency aggregate, decile RAB, 14-subject Net TRAC line, GraT and Non-GraT tax bill, Hybrid `Option T1-B` transition flow, `S.11001` PIM `P.51c` depreciation line, and 50-year SPTSA debt milestone reported across RP-2 is generated programmatically—with zero manual spreadsheet overrides—from `delta-antigravity-engine` tag `v0.6.0` and reconciled directly to `DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`.

## 8.0 Plain-English Glossary of Key Terms and Acronyms

| Acronym | Full Term | Plain-English Explanation |
|---|---|---|
| **B3** | Office for Students Condition B3 | Statutory regulatory condition setting student continuation, completion, and progression baselines—applied under OfS's contextual assessment framework so widening-participation providers are not penalised for disadvantaged intakes. |
| **BRMA** | Broad Rental Market Area | Geographic rental zones set by the Valuation Office Agency (VOA); the modelled design uses a dedicated bills-inclusive student benchmark (£170 per week National, £265 per week London) for Years 1–9 transition support. |
| **CBG** | Consolidated Budgeting Guidance | HM Treasury's rulebook governing how UK government departments score grants, loans, and capital spending inside RDEL, CDEL, and RAME budgets. |
| **CDEL** | Capital Departmental Expenditure Limit | HM Treasury's departmental budget cap covering physical capital investment such as buildings, equipment, and infrastructure. |
| **CPO** | Compulsory Purchase Order | Statutory power allowing public authorities to buy private land without owner consent; Project DELTA's lead housing pathway uses Zero-CPO voluntary acquisition and public land. |
| **D.99 / F.4** | ONS Partitioned Loan Transfer *(Capital Transfer / Loan Asset)* | How the ONS splits every £100 of student loans upfront between the expected repayable loan asset (F.4, zero borrowing impact) and the expected cancelled share (D.99, currently scored as a capital transfer). |
| **DHSC** | Department of Health and Social Care | UK government department responsible for NHS Clinical Placement Tariffs (£1.75bn) and NHS health-student support, kept strictly separate from university teaching grants. |
| **ESA 2010** | European System of Accounts 2010 | International statistical manual governing how ONS scores UK public spending; currently books expected student living-loan cancellations as capital investment (D.99) rather than day-to-day current spending (D.75). |
| **fEC** | Full Economic Cost | Total audited cost of delivering a university course or research project—including staff, laboratories, libraries, buildings, and long-term maintenance. |
| **FReM** | Government Financial Reporting Manual | HM Treasury's statutory accounting handbook governing how government departments (including DfE) prepare annual resource accounts under IFRS 9. |
| **GraT / Non-GraT** | Graduate / Non-Graduate Tax Incidence | Measured shares of core UK household taxes (Income Tax, Employee NICs, and VAT) paid by graduates (53.5%) versus non-graduates (46.5%), correcting the 67.1% population-headcount fallacy. |
| **HMO** | House in Multiple Occupation | Private residential house rented to three or more unrelated tenants (such as student house-shares) sharing kitchen or bathroom facilities. |
| **IFRS 9** | International Financial Reporting Standard 9 | International fair-value accounting standard under which DfE values its student loan book using HM Treasury's PES discount rate. |
| **LLE** | Lifelong Learning Entitlement | Statutory modular student-finance entitlement launching in January 2027, allowing learners to fund individual 30-credit technical and higher education modules. |
| **LSF** | NHS Learning Support Fund | Separate DHSC/NHSBSA maintenance and placement grant stream (£0.68bn) for Nursing, Midwifery, and Allied Health students, kept completely intact outside university teaching grants. |
| **NHSBSA** | NHS Business Services Authority | Arm's-length body administering the NHS Learning Support Fund and the separate Year 5/6 NHS Medical and Dental Bursary Scheme. |
| **PBSA** | Purpose-Built Student Accommodation | Residential blocks constructed specifically for students, currently dominated by commercial real-estate investment trusts (REITs) and private funds on 49–51 week leases. |
| **PES** | Public Expenditure System *(specifically PES (2025) 09)* | HM Treasury's annual financial-instruments discount rate (2.45% nominal), derived from a 10-year smoothed average of UK government borrowing rates—and Project DELTA's proposed floating student loan interest rate. |
| **PIM** | Perpetual Inventory Method *(ONS P.51c Depreciation)* | Statistical method used by ONS to estimate annual physical wear-and-tear on public buildings over 50 years; offsets cleanly between current budget and net investment (£0 impact on total borrowing). |
| **PNFC (S.11001)** | Public Non-Financial Corporation | National-accounts sector classification for self-financing public bodies (such as the proposed SPTSA housing trust) that cover operating and debt costs from user rents outside DfE's departmental capital cap. |
| **PSCBD** | Public Sector Current Budget Deficit | The gap between day-to-day government current spending (such as grants and public-service salaries) and tax revenue—the target of the Chancellor's Stability Rule. |
| **PSNB** | Public Sector Net Borrowing | The UK government's headline annual fiscal deficit, combining the day-to-day current budget deficit (PSCBD) and net capital investment (PSNI). |
| **PSNFL** | Public Sector Net Financial Liabilities | UK fiscal debt metric capturing public debt minus liquid financial assets (such as student loans), while excluding physical assets like buildings—the target of the Chancellor's Investment Rule. |
| **PSNI** | Public Sector Net Investment | Government capital spending on physical infrastructure and capital transfers minus depreciation (PIM) and capital receipts. |
| **PSNW** | Public Sector Net Worth | The broadest public balance-sheet measure, capturing both financial liabilities and physical public assets (such as SPTSA student halls). |
| **PWLB** | Public Works Loan Board | Statutory UK government lending facility providing long-term, low-cost infrastructure loans—repaid in full from SPTSA student rents over 50 years to £0 debt. |
| **RAB** | Resource Accounting and Budgeting *(Charge)* | The proportion of every £100 lent (in present-value terms) recognised upfront as the government's planned co-funding share, reflecting the income-contingent repayment protections built into the system from inception (29.5% unified under Project DELTA). |
| **RAME** | Resource Annually Managed Expenditure | HM Treasury's demand-led budget category covering forecast-driven resource spending such as student-loan fair-value adjustments. |
| **RDEL** | Resource Departmental Expenditure Limit | HM Treasury's fixed multi-year departmental budget cap covering day-to-day grants, administration, and direct university teaching funding. |
| **SPG** | Strategic Priorities Grant | Annual direct teaching grants distributed by the Office for Students (£0.85bn cohort / £1.25bn total recurrent in 2026–27) to support high-cost subjects. |
| **SPTSA** | Statutory Public Trust for Student Accommodation | Proposed national non-profit student housing trust operating like a nationwide Oxbridge residential endowment, delivering lower annual rents immediately and retiring 100% of debt to £0 by Year 50. |
| **T1-B / T3** | Hybrid Option T1-B and Option T3 *(Years 1–9 Transition Bridge)* | Ex-post Plan 5 loan-principal equalisation credits (zero cash paid to private landlords) paired with 40,000 voluntary turnkey commercial PBSA acquisitions to protect unplaced students during the 9-year build ramp. |
| **TEF** | Teaching Excellence Framework | Office for Students quality-rating system used alongside contextual Condition B3 outcomes to gate full TRAC fee ceilings and Priority Grants. |
| **TRAC** | Transparent Approach to Costing | Audited annual cost ledger submitted by every UK university to the regulator measuring true subject-by-subject teaching and research costs (£13,110 per year weighted Net TRAC teaching cost in 2026–27). |
| **VOA** | Valuation Office Agency | Executive agency of HMRC responsible for property valuations and setting rental market benchmarks (BRMAs). |
| **—** | Barnett Consequentials *(19.86%)* | Automatic UK block-grant top-ups paid to Scotland, Wales, and Northern Ireland whenever England increases devolved RDEL grants (£1.01bn in Year 5—with £0 negative clawback from English loan-cancellation savings). |
| **—** | Dual-Ledger Firewall *(Ledger 1 vs. Ledger 2)* | Strict accounting rule crediting £0.0bn of unverified homelessness or HMO-release savings on the main fiscal scorecard (Ledger 1), quarantining all conditional spillovers in Ledger 2. |

## 8.1 Compliance with UK Government Analysis Function "Duck Book", HM Treasury AQuA Book and `69/69` Pytest Verification Matrix

The Project DELTA Fiscal Model `v0.6.0` repository aims to align with the UK Government Analysis Function *Quality Assurance of Code for Analysis and Research ("The Duck Book")* (Version 2026.1), the Reproducible Analytical Pipelines (RAP) framework, and the HM Treasury *AQuA Book*. In `v0.6.0`, the verification suite expands to **69 automated pytest invariants** (`69/69` passing), adding explicit programmatic governance via `config/presentation_standards.yaml` (v1.3) and `table_formatter.py` to enforce the `borrowing_impact` sign convention, `CBG 2026-27` controls (`RDEL`, `CDEL`, `RAME`, `CAME`, `S.11001`), structural `0.0` versus `neg` formatting, Dual-Ledger firewall enforcement, and the ban on political-party attribution tables.

### Table 8.1: Automated Verification and Analytical Assurance Matrix — Project DELTA Fiscal Model v0.6.0 (`69/69` Pytest Checks Passing)

| Verification Domain | Specific Mathematical, Statutory or Presentation Invariant Verified | Target Tolerance or Exact Constraint | Locked v0.6.0 Verified Outturn | Status |
|---|---|---|---|---|
| **1. DfE July 2026 Plan 5 and Plan 2 Calibration** | Mean debt, DfE FReM RAB (2.45% nom. PES), ONS D.99, full repay and D1 repay on unified 14-subject cohort with shared ONS mortality. | Plan 5 RAB 33% ± 1.5pp; Plan 2 RAB 39% ± 1.5pp. | Plan 5: £45,190, 32.33% DfE RAB, 30.30% ONS D.99 (-2.03pp); Plan 2: £52,000, 38.33% DfE RAB, 52.80% ONS D.99 (+14.47pp). | PASS |
| **2. Floating 2.45% Nom. PES DfE to ONS Convergence** | Contractual nominal interest equal to 2.45% nom. PES collapses DfE RAB and ONS D.99 identically and enforces 0.00% surviving full-repayer RAB. | Gap == 0.00pp across Layers 1 to 3; surviving full-repayer RAB == 0.00%. | Layer 1: 31.29%; Layer 2: 27.28%; Layer 3: 29.50% (0.00pp gap); surviving full-repayer RAB == 0.00%. | PASS |
| **3. Unified 14-Subject Choice B and Clinical Isolation** | Table 3B reconciles identically to Table 3 Layer 3; £0.00 domestic TRAC deficit; NHS LSF and DHSC tariffs isolated. | Table 3B RAB == Table 3 RAB; TRAC - Fee - Grant == £0.00. | Both == 29.50% (0.00pp seam); £13,110 = £11,240 + £1,870; NHS LSF (£0.68bn) and DHSC (£1.75bn) constant. | PASS |
| **4. Split-Spec `S.11001` SPTSA Ramp and Amortisation** | 800k/180k/40k (£84.72bn, £83,059/bed) decoupled 9-yr ramp sums to 1,020k beds and 3.792m unplaced student-years; Yr 50 debt == 0.0. | Sum beds == 1,020k; CapEx == £84.72bn; Yr 50 PWLB debt == 0.0. | 1,020k beds; £84.72bn; 3.792m unplaced student-years; Yr 10 peak £75.2bn amortises to 0.0 at Yr 50. | PASS |
| **5. Hybrid Option T1-B and `S.11001` P.51c Consolidation** | T1-B D.99 (£136.8m/100k; £5.19bn 9-yr) and RDEL admin (£3.4m/100k); PIM P.51c strictly PSNB-neutral; 40 bps NLF margin and summer cover. | P.51c PSCBD + P.51c PSNI == 0.0; T1-B sunsets at Year 10. | P.51c exact PSNB-neutral; T1-B Yr 10 == 0.0; consolidated cover £1.429bn/yr at 40 bps NLF + £0.209bn summer. | PASS |
| **6. CBG 2026-27 Scorecards (`F1`, `F2`) and Explicit Barnett** | Exact identity `PSCBD ex + PSNI ex == PSNB ex` every year; 19.86% RDEL Barnett applied strictly to RDEL grants; CBG 2026–27 `RAME` enforced. | Exact additive identity; zero legacy ring-fenced departmental labels. | Verified every year Years 1 to 50; Yr 5 RDEL Barnett == £1.01bn; 100% CBG 2026–27 `RAME` compliance across codebase. | PASS |
| **7. Consolidated Stability Rule and Dual-Ledger Firewall** | Consolidated Yr 5 PSCBD meets Stability Rule under `portfolio_a_plus` and `portfolio_b` with £0.0bn L1 prevention credit; L2 High TA <= £2.93bn. | Yr 5 PSCBD <= 0.0; L1 credit == 0.0; L2 High TA <= £2.93bn. | `portfolio_a_plus`: -£0.83bn; `portfolio_b`: -£0.57bn; L1 credit == 0.0; L2 High TA £0.44bn to £2.87bn. | PASS |
| **8. Presentation Standards (`v1.3`) and Exclusion Guardrails** | `config/presentation_standards.yaml` v1.3 and `table_formatter.py` enforce sign banners, `0.0` vs `neg`, zero Probate/CPO, and non-partisan rules. | 100% formatter schema pass; Probate == 0.0%; CPO == £0. | 69 of 69 pytest checks passing; `DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md` and `DELTA_v0.6.0_PortfolioB_Locked_Tables.md` auto-generated with zero hand edits. | PASS |

*Source: Project DELTA Fiscal Model v0.6.0 automated pytest suite (69/69 checks passing).*

## 8.2 Locked v0.6.0 Parameter Registry

### Table 8.2: Locked v0.6.0 Analytical Parameter Schedule (Central Reference Dataset in Project DELTA Fiscal Model v0.6.0)

| Parameter Group | Parameter Name | Locked v0.6.0 Value | Functional Role and Statutory Anchor | Badge |
|---|---|---|---|---|
| **Unified Cohort and Valuation** | Entering UG Cohort / Simulated Borrowers / HMT PES (2025) 09 Rate | 450,000 / 75,000 (14 LEO buckets) / 2.45% nominal | Floating PES lock merges DfE RAB and ONS D.99 (0.00pp gap; 0.00% surviving full-repayer RAB); ONS Sec. 5.4 zero-PSNB resets. | [A, B] |
| **Layer 3 Choice B Lead (Tables 3 and 3B)** | Mean Debt / Unified RAB / Direct Uni Grants / Core HE Subsidy / Non-GraT Bill | £38,925 / 29.50% (£5.17bn) / £2.77bn / £7.94bn / £3.69bn (£101/adult) | £13,110/FTE Net TRAC (£11,240 fee + £1,870 grant; £0.00 deficit); Nursing £4,500, AHP £5,500; 81.8% Grad-Funded; £0.68bn LSF and £1.75bn DHSC isolated. | [B, C] |
| **Split-Spec `S.11001` SPTSA (Tables F0A, F0A-2, F0B, 4)** | Portfolio Split / Total CapEx / Blended CapEx / OPEX / Sinking Fund / FF&E | 800k NB (£92k) + 180k Retro (£44k) + 40k T3 (£80k) = £84.72bn (£83,059/bed) | OPEX £1,900 Nat / £2,400 Lon (≈19k FTEs); Sinking Fund £863.78/bed (£0.881bn/yr); FF&E £3,200/bed; Yr 10 peak debt £75.2bn amortises to £0.0bn Yr 50. | [B, C] |
| **Transition and Consolidation (Table F0C)** | Hybrid Option T1-B 9-Yr D.99 / Admin / PIM P.51c / NLF Margin / Summer Surplus | £5.19bn D.99 (£3.94bn 76% memo) / £0.130bn RDEL / £1.271bn–£1.694bn P.51c / £0.339bn NLF / £0.209bn Summer | VOA Student-BRMA 30th-pct cap (£170 Nat / £265 Lon); 0.60 marginal PV; Four-Limb Summer Clause releases 93.8k tourist beds (27.6% occupancy). | [A, B, C] |
| **Consolidated Envelope (Tables F1, F2, 1, 1A, 6, 7)** | Active Tax Lead / Co-Lead / Yr 5 Post-Tax PSCBD / Yr 5 Barnett / L1 Credit / L2 RO4 Cap | `portfolio_a_plus` (£33.0bn; -£0.83bn) / `portfolio_b` (£32.7bn; -£0.57bn) / £1.01bn Barnett / £0.0bn L1 / <=£2.93bn L2 | OBR Oct 2026 headroom (£15.0bn Stability; £24.0bn Investment); CBG 2026-27 controls; Track B sunset Yr 4; zero Probate and zero CPOs. | [A, B, C, D] |

*Source: Project DELTA Fiscal Model v0.6.0 (`DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`).*

## 8.3 Complete Unabridged Master Harvard Reference List

* Accommodation for Students (2026) *London Student Housing Rent Report (30 November 2026) and UK Live Student Room Pricing Snapshot*. Manchester: Accommodation for Students.
* Accreditation Network UK (ANUK) and Unipol Student Homes (2026) *The National Code of Standards for Larger Developments for Student Accommodation (Approved 27 February 2026)*. Leeds: Unipol / UK Parliament Deposited Paper DEP2026-0241.
* Acquisition of Land Act 1981 (c. 67), Section 5. London: The Stationery Office.
* Alexanders Direct (2026) *Electrolux Professional WE170P/TE1120HP myPRO Smart Washer and Heat Pump Tumble Dryer Commercial Pricing Specification*. Available at: https://www.alexanders-direct.co.uk/.
* ApplyBoard (2026) *EC English and ILAC Closures: What Visa Data Shows (English Language School Trends)*. Kitchener: ApplyBoard.
* Arlingclose (2026) *Autumn Budget 2026: What Next for PWLB Borrowing?*. London: Arlingclose.
* Association of University Directors of Estates (AUDE) (2025) *Estates Management Report 2025: Estate Size, Property Operating Costs and Capital Backlog Maintenance*. Loughborough: AUDE.
* Aviva Investors (2026) *Aviva Investors Provides Green Loan Towards Central London Student Accommodation (May 2026)*. London: Aviva Investors.
* BALEAP and Higher Education Statistics Agency (HESA) (2026) *Summer Pre-Sessional EAP and International Pathway Residential Occupancy Audit 2025/26*. Cheltenham: Jisc / HESA.
* Balfour Beatty Investments (2026) *Student Accommodation Investments Portfolio (Sussex East Slope, Aberystwyth, Edinburgh Holyrood and Birmingham Chamberlain)*. London: Balfour Beatty.
* Bank of England (2026) *Financial Stability Report — November 2026* and *Monetary Policy Summary (5 November 2026, Bank Rate 4.00%)*. London: Bank of England.
* Banque de France (2023) *The Long-Term Impact of Housing Subsidies on the Rental Sector (Working Paper WP 886)*. Paris: Banque de France.
* Barbour ABI (2026) *Offsite Housing Market Report UK 2026–2030*. Ellesmere Port: Barbour ABI.
* Bevan Brittan LLP (2026) *PFI Expiry: Handback Readiness and Contractual Rectification Guidance*. London: Bevan Brittan.
* Bidwells (2025; 2026) *Greater Cambridge Local Plan Examination Written Statement (Issue 3 — Cast Consultancy PBSA Build Cost Evidence, September 2026)*. Cambridge: Greater Cambridge Shared Planning.
* BONARD (2026) *UK Purpose-Built Student Accommodation Market Census (September 2026)*. Vienna: BONARD.
* Brewer, M., Browne, J., Emmerson, C., Hood, A. and Joyce, R. (2014; 2019) *Econometric Analysis of the Impacts of Local Housing Allowance Reforms on Existing Claimants (DWP RR871)* and 'The curious incidence of rent subsidies: evidence of heterogeneity from administrative data', *Journal of Urban Economics*, 110, pp. 1–19.
* British Council (2026) *Accreditation UK Handbook 2026: Welfare, Student Services and Safeguarding of Under-18s Standards*. London: British Council.
* British Standards Institution (BSI) (2002; UK National Annex 2004) *BS EN 1990: Eurocode 0 — Basis of Structural Design (Table 2.1: Indicative Design Working Life Categories 4 and 5)*. London: BSI.
* Britton, J., Dearden, L., van der Erve, L. and Waltmann, B. (2020) *The impact of undergraduate degrees on lifetime earnings*. London: Institute for Fiscal Studies / Department for Education.
* Britton, J., Ogden, K., Ornadel, N. and Waltmann, B. (2026) *New estimates of the impact of undergraduate degrees on lifetime earnings* (DfE Research Report RR1642, ISBN 978-1-83870-818-4, DOI 10.1920/re.ifs.2026.0033, published 25 June 2026). London: Institute for Fiscal Studies / Department for Education.
* Building Cost Information Service (BCIS) and Royal Institution of Chartered Surveyors (RICS) (2026) *BCIS All-in Tender Price Index (TPI) Q3 2026 Panel Assessment and Rebased Regional Residential Viability Cost Data*. London: RICS / BCIS.
* Building Research and Information (2026) 'Institutional alignment and firm-level failure in UK Category 1 volumetric modular housing', *Building Research and Information*, DOI: 10.1080/09613218.2026.2699790.
* Building Safety Act 2022 (c. 30). London: The Stationery Office.
* Building Safety Levy (England) Regulations 2025 (SI 2025/1236, in force 1 October 2026). London: The Stationery Office.
* Building Safety Regulator (BSR) (2026) *Building Control Approval Application Data: June to August 2026 (published 15 September 2026)* and *Rolling 12-Week Gateway 2 Update (November 2026)*. Bootle: Health and Safety Executive / BSR.
* Cabinet Office / Office of Government Property (2026) *State of the Estate 2024–25: Government Estate Annual Data Publication*. London: HM Government.
* Campus Living Villages (Bond Issuer) UK plc (2013; 2025) *Standalone Bond Prospectus (£210m Senior Secured Notes due August 2063)*. London: Campus Living Villages.
* CBRE (2025) *UK Real Estate Market Outlook Mid-Year Review 2025: Sustainability and Non-Domestic EPC Exposure*. London: CBRE.
* CBRE (2026) *What the Government's June 2026 MEES Interim Response Means for Commercial Landlords (Updated October 2026)* and *UK Purpose-Built Student Accommodation Index: Year to September 2026*. London: CBRE.
* Century Facades (2025) *The Green Southall PBSA Achieves Building Safety Act Gateway 2 Determination (Tide Construction / Vision Modular)*. London: Century Facades.
* Chartered Institution of Building Services Engineers (CIBSE) (2014; Supplement 2020) *CIBSE Guide M: Maintenance Engineering and Management — Appendix 12.A1 Indicative Economic Life Expectancy*. London: CIBSE.
* City of Edinburgh Council (2026) *Building Warrants: Cost of Works Benchmarks (Student Accommodation)* and *Policy and Sustainability Committee: EnerPHit Deep Retrofit Programme*. Edinburgh: City of Edinburgh Council.
* Climate Change Committee (CCC) (2026) *Supplementary Analysis of the Seventh Carbon Budget and Target-Consistent Carbon Valuation*. London: Climate Change Committee.
* College and University Business Officers (CUBO) (2025; 2026) *Campus Experience and Commercial Services Benchmarking Reports 2025 and 2026: Commercial Income, Catering Margins and Operating Cost Pressures*. Loughborough: CUBO.
* College Council (2026) *Cost of Living for Students in the UK 2026: April 2026 National Living Wage (£12.71/hr) and Grocery Benchmarks*. London: College Council.
* College of Contract Management (2026) *UK Construction Cost Inflation Statistics 2026 (Compiling BCIS Q3 2026, DBT Material Price Indices August 2026 and ONS Series K583)*. London: CCM.
* Common Wealth (2026) *National Accounting and Fiscal Rules: How to Unleash the Investment Potential of UK Publicly Owned Companies (29 September 2026)*. London: Common Wealth.
* Competition and Markets Authority (CMA) (2024) *Housebuilding Market Study: Final Report*. London: CMA.
* Concrete Centre (2025) *Design Working Life Guidance under BS EN 1990 and UK National Annex*. London: Mineral Products Association.
* Construction Magazine UK (2026) *UK Construction Costs 2026: Cost per m² for Offices, Housing and Student Residences (August 2026, Q2 2026 TPI 230)*. London: Construction Magazine UK.
* Council Tax (Exempt Dwellings) Order 1992 (SI 1992/558), Article 3 (Class M and Class N). London: HMSO.
* CPRE (The Countryside Charity) (2025) *State of Brownfield 2025: An Updated Analysis on the Potential of Brownfield Registers in England*. London: CPRE.
* Craftex (2026) *Commercial Kitchen and Hospitality Fit-Out Cost Benchmarks UK 2026*. Glasgow: Craftex.
* Cranfield University (2025) *Strategy for Cranfield University Environmental Targets 2030: Campus Electrification and Hall De-Gasification Capital Plan*. Cranfield: Cranfield University.
* Crown Commercial Service (CCS) / Government Commercial Agency (GCA) (2025–2026) *Framework RM6184: Offsite Construction Solutions (Lots 1–6)*, *Framework RM6251 (Supply of Energy)*, *Framework RM6273 (Voucher Schemes)*, and *Construction Works and Associated Services 3*. Norwich / Liverpool: Cabinet Office.
* Cushman and Wakefield (2026) *UK Student Accommodation Report 2026* and *UK Living MarketBeat Q1 and Q2 2026*. London: Cushman and Wakefield.
* Debt Management Office (DMO) (2025; 2026) *PWLB Annual Report and Accounts 2024–2025* and *PWLB Annual Report and Accounts 2025–2026 (23 June 2026)*. London: HM Treasury / UK DMO.
* Department for Education (DfE) (2019) *Independent panel report to the Review of Post-18 Education and Funding (The Augar Review)*. London: Department for Education.
* Department for Education (DfE) (2025a) *Changes to tuition fees: 2026 to 2027 academic year and 2027 to 2028 academic year (published 26 November 2025)*. London: Department for Education.
* Department for Education (DfE) (2025b) *Graduate labour market statistics: 2024 (published 5 June 2025)* and *Education and training statistics for the UK: Reporting year 2025 (13 November 2025)*. London: Department for Education.
* Department for Education (DfE) (2026a) *Graduate labour market outcomes (LEO): 2023 to 2024 (published 25 June 2026)* and *Methodology*. London: Department for Education.
* Department for Education (DfE) (2026b) *Student loan forecasts for England: financial year 2025–26 (published 9 July 2026, Tables 4b, 5, and 9)* and *Student loan forecasts for England: earnings and repayments, 2025 to 2026 (published 27 August 2026)*. London: Department for Education.
* Department for Education (DfE) (2026c) *Department for Education Consolidated Annual Report and Accounts 2025–26 (published 19 November 2026, HC 413, Note 15.1 and Note 15.4.7 Discounting)*. London: Department for Education.
* Department for Education (DfE) (2026d) *Student finance: how you're assessed and paid (2026 to 2027)* and *Apprenticeships: academic year 2025/26*. London: Department for Education.
* Department for Education (DfE) and KPMG (2026) *Understanding the cost of undergraduate provision and qualifications in the higher education sector in England* (DfE Research Report RR1641, ISBN 978-1-83870-810-8, published 17 September 2026). London: Department for Education.
* Department for Energy Security and Net Zero (DESNZ) (2021; 2026) *Valuation of Greenhouse Gas Emissions: For Policy Appraisal and Evaluation (Green Book Supplementary Guidance)* and *Energy Trends Table 7.1: Regional Heating Degree Days (Base 15.5°C)*. London: DESNZ.
* Department for Transport (DfT) (2026) *Rail Fares, Ticketing and Great British Railways Student Season Ticket Accessibility Review*. London: Department for Transport.
* Department of Health and Social Care (DHSC) (2025) *DHSC Group Accounting Manual 2025 to 2026: Additional Guidance (FAQ 1, Tables 1a–1d — HM Treasury PES (2025) 09)*. London: DHSC.
* Department of Health and Social Care (DHSC) (2026a) *DHSC Group Accounting Manual 2026 to 2027 (Chapter 4, Annex 6/7)*. London: DHSC.
* Department of Health and Social Care (DHSC) (2026b) *Healthcare education and training tariffs: 2026 to 2027 (published 30 September 2026, updated 2 October 2026)* and *NHS financial support for health students: 10th edition (NHS Learning Support Fund)*. London: DHSC.
* Deregulation Act 2015 (c. 20), Section 44 (Amending Section 25 of the Greater London Council (General Powers) Act 1973). London: The Stationery Office.
* Digital Economy Act 2017 (c. 30), Section 35. London: The Stationery Office.
* Draft Higher Education (Fee Limits and Fee Limit Condition) (England) (Amendment) Regulations 2026. London: The Stationery Office.
* Durham University (2026) *Undergraduate Residence and Catering Charges 2026/27 (College Meal Plan Unit Cost Schedule)*. Durham: Durham University.
* Education (Student Loans) (Repayment) (Amendment) (No. 2) Regulations 2026. London: The Stationery Office.
* EL Gazette (2026) *UK Summer Schools Market Update (Issue 499, March 2026)* and *English UK Releases Annual Student Statistics Report (May 2026)*. London: EL Gazette.
* English UK (2025; 2026) *Student Statistics Reports 2025 and 2026 (21 May 2026), Economic Impact Audit and QUIC Q2/Q3 Market Snapshots*. London: English UK.
* Equitix (2026) *Equitix, GRAHAM and Rothesay Partner with The University of Manchester to Deliver £530m Investment in Student Living (3 August 2026)*. London: Equitix.
* Estimedes (2026) *Tender Price Index: What the BCIS TPI Shows for UK Construction in 2026 and 2027–2031*. London: Estimedes.
* Etude (2024) *UWE Bristol Student Accommodation — Purdown View (SAP3) Passivhaus Classic Certification Case Study*. London: Etude.
* Eurostat (2013) *European System of Accounts: ESA 2010* (Regulation (EU) No 549/2013, paras 2.12, 3.19, 4.138(g), 6.14, 6.61, 17.159–17.160, 20.19–20.29, and 20.121). Luxembourg: Publications Office of the European Union.
* Eurostat (2022) *Manual on Government Deficit and Debt: Implementation of ESA 2010 (2022 Edition, Part 1.2.4 and Chapter 4.8)*. Luxembourg: Publications Office of the European Union.
* Eurostat (2023) *Comparison of key concepts on education expenditure between UOE and ESA 2010 (KS-TC-23-004-EN-N)*. Luxembourg: Publications Office of the European Union.
* Fack, G. (2006) 'Are housing benefit an effective way to redistribute income? Evidence from a natural experiment in France', *Labour Economics*, 13(6), pp. 747–771.
* Falmouth Exeter Plus (2025) *Student Accommodation Handbook 2025/26: Circuit Laundry Tariff Schedule*. Penryn: FX Plus.
* Family Law Reform Act 1969 (c. 46), Section 1. London: HMSO.
* Financial Reporting Advisory Board (FRAB) (2014) *FRAB 120 (04): HM Treasury Review of Discount Rates Policy*. London: HM Treasury.
* Food and Drink Technology (2025) *Three in Four Brits Now Get Food Inspiration From Social Media*. London: Bell Publishing.
* Fox Davidson (2026) *UK Purpose-Built Student Accommodation (PBSA) Development Finance and Build Cost Benchmarks 2026*. Bristol: Fox Davidson.
* Furniture and Furnishings (Fire Safety) Regulations 1988 (SI 1988/1324, as amended). London: HMSO.
* Gardiner and Theobald (G&T) (2026) *Tender Price Indicator (TPI) Market Intelligence Report — Q3 2026*. London: Gardiner and Theobald LLP.
* Gibbons, S. and Manning, A. (2006) 'The incidence of UK housing benefit: Evidence from the 1990s reforms', *Journal of Public Economics*, 90(4–5), pp. 799–822.
* Goldsmith Property (2026) *Rent Tribunal Cases Have Trebled Since 1 May 2026: What 1,470 Decisions Tell Landlords*. London: Goldsmith Property.
* Good Food Nation / Immediate Media (2024) *Good Food Nation Survey 2024: UK Cooking Appliances, Air-Fryer Adoption and Generational Dietary Trends*. London: Immediate Media.
* Government Analysis Function (2026) *Data Visualisation: Accessible Colour Palettes and Guidance for Charts*. Newport: ONS / Analysis Function.
* Greater London Authority (GLA) (2026) *London Purpose-Built Student Accommodation (PBSA) Demand, Pipeline and Student-to-Bed Ratio Evidence Review (June/July 2026)*. London: Greater London Authority.
* Greater London Council (General Powers) Act 1973 (c. xxx), Section 25 and Section 25A. London: HMSO.
* HBD Appliances (2026) *Miele PDR 508 HP Little Giants Commercial Heat-Pump Tumble Dryer Energy Specification*. UK: HBD Commercial.
* HICL Infrastructure (2026) *Portfolio Project: University of Sheffield Accommodation (Ranmoor and Endcliffe Villages)*. London: HICL.
* Higher Education Policy Institute (HEPI) (2019) *Somewhere to Live: Why British Students Study Away from Home — and Why It Matters (HEPI Report 121)*. Oxford: HEPI.
* Higher Education Policy Institute (HEPI) (2026) *Moving Away? The past and future of student accommodation (HEPI Report 203, July 2026)* and *Weekend Reading: What's Happening with the UK's Student Accommodation? (April 2026)*. Oxford: HEPI.
* Higher Education Policy Institute (HEPI) and Advance HE (2026) *Student Academic Experience Survey 2026*. Oxford: HEPI.
* Higher Education Statistics Agency (HESA) (2026) *Higher Education Student Statistics: UK, 2024/25 (Statistical Bulletin SB273, published 27 January 2026)*, *DT051 Table 57*, and *Estates Management Record (EMR) Background Information*. Cheltenham: HESA / Jisc.
* Higher Education and Research Act 2017 (c. 29). London: The Stationery Office.
* HM Revenue and Customs (HMRC) (2026) *Income Tax Liabilities Statistics: Tax Year 2023–24 to Tax Year 2026–27 (published 15 July 2026, Tables 2.1, 2.4, and 2.5)*. London: HMRC.
* HM Treasury (2006) *Guidance on Application of the Spens Clause to PFI Transactions*. London: HM Treasury.
* HM Treasury (2024) *A strong fiscal framework (October 2024)*. London: HM Treasury.
* HM Treasury (2025a) *Public Expenditure System Paper PES (2025) 09: Discount rates for general provisions, post-employment benefits, financial instruments and leases (under IFRS 16) (issued 4 December 2025 for 31 March 2026)*. London: HM Treasury.
* HM Treasury (2025b) *Government Financial Reporting Manual (FReM) 2025–26 (Chapter 8, Table 8.2 — IFRS 9 Interpretation 4)* and *The Aqua Book: Guidance on Producing Quality Analysis for Government*. London: HM Treasury.
* HM Treasury (2026a) *The Green Book: Central Government Guidance on Appraisal and Evaluation (October 2026 Edition)*. London: HM Treasury.
* HM Treasury (2026b) *Consolidated Budgeting Guidance 2026 to 2027 (published 12 March 2026)* and *Statement of Funding Policy (11th Edition)*. London: HM Treasury.
* Home Office (2026) *Immigration System Statistics, Year Ending September 2026: Why Do People Come to the UK? Study (published 26 November 2026)*. London: Home Office.
* House of Commons Library (2026a) *Higher education student numbers (CBP-7857)* and *Higher education finances in England (CBP-10037)*. London: House of Commons Library.
* House of Commons Library (2026b) *Tax statistics: an overview (CBP-8513)*, *Skills policy in England (CBP-10365)*, and *Temporary accommodation in England (CBP-10421)*. London: House of Commons Library.
* House of Commons Library (2026c) *Student support for undergraduates across the UK in 2026/27 (CBP-10960)* and *Homes and Planning Bill / Short-Term Lets (CBP-12282, 5 November 2026)*. London: House of Commons Library.
* House of Commons Library (2026d) *Student loan statistics (SN01079, 30 November 2026)* and *Local Housing Allowance (SN04957, 13 October 2026)*. London: House of Commons Library.
* House of Commons Treasury Committee (2026) *Student loans: Broken and unfair? (HC 14, 7 July 2026)* and *Government Response (13 September 2026)*. London: House of Commons.
* House of Lords Built Environment Committee (2024) *Modern Methods of Construction: What's Gone Wrong?*. London: House of Lords.
* House of Lords Economic Affairs Committee (2018) *Treating Students Fairly: The Economics of Post-School Education (HL Paper 139)*. London: House of Lords.
* House of Lords Written Answer UIN HL4035 (2024) *Students: Loans — HM Treasury Financial Instruments Discount Rate Methodology (29 April 2024)*. London: UK Parliament.
* HR Ratings (2025) *Vita River 2 Limited (Glasgow 591-Unit PBSA) Initial Credit Rating Report*. London: HR Ratings.
* Iconic Project Management (2025) *Passivhaus Certification Cost for Universities: St Peter's College Castle Bailey Quad Uplift Analysis*. Oxford: Iconic PM.
* Industrial Communities Alliance (2026) *Apprenticeships: NEETs and the £700m Treasury rake-off (November 2026)*. Barnsley: Industrial Communities Alliance.
* Institute for Fiscal Studies (IFS) (2015) *Analysis of the higher education funding reforms announced in Summer Budget 2015 (BN174)*. London: IFS.
* Institute for Fiscal Studies (IFS) (2024; 2025) *Higher long-term interest rates and the cost of student loans* and *Annual report on education spending in England: 2024–25 (Box 5.1)*. London: IFS.
* Institute for Fiscal Studies (IFS) (2026a; 2026b) *Higher education spending*, *Adult education and skills microsites*, and *Annual report on education spending in England: 2025–26 (21 January 2026)*. London: IFS.
* Institute for Government (IfG) (2026) *Current UK Fiscal Rules (October 2026 OBR Forecast Analysis)*. London: Institute for Government.
* International Monetary Fund (IMF) (2026) *Government Finance Statistics Manual (GFSM) Task Team Consultations (January 2025–June 2026)*. Washington, DC: IMF.
* Knight Frank (2024; 2026) *Student Accommodation Survey Report 2024*, *UK Student Accommodation Outlook 2026/27 (October 2026)*, and *Regional PBSA Residual Land Value Benchmark (October 2026)*. London: Knight Frank.
* Law Commission (2025) *Compulsory Purchase Procedure and Compensation: Consultation Paper*. London: Law Commission.
* Levelling-up and Regeneration Act 2023 (c. 55), Section 190. London: The Stationery Office.
* Licensing and Management of Houses in Multiple Occupation and Other Houses (Miscellaneous Provisions) (England) Regulations 2006 (SI 2006/373). London: HMSO.
* Lichfields (2025; 2026) *Unlocking London's student housing potential (August 2025)* and *PBSA in London: Becoming a Strategic Housing Target (July 2026)*. London: Lichfields.
* Local Government Association (LGA) (2026) *Housing and Homelessness Hub: 2025/26 Temporary Accommodation Expenditure and Subsidy Gap Briefing*. London: LGA.
* LOFT (2026) *PBSA Furniture and Meeting Europe's Student Housing Crisis*. Manchester: LOFT.
* London Homestays (2026) *Safety and Under-18 Safeguarding Standards for British Council Registered Accommodation Providers*. London: London Homestays.
* London School of Economics (LSE) (2026) *Types of Contracts, Halls and Rooms: Catered vs. Self-Catered Provision 2026/27*. London: LSE.
* Loughborough University (2020; 2026) *Estates Strategy 2020–2040* and *On-Campus Hall Fees and Facilities 2026/27*. Loughborough: Loughborough University.
* Loughborough University CRSP and Joseph Rowntree Foundation (JRF) (2025) *A Minimum Income Standard for Students in the UK*. York: JRF.
* MCS Foundation (2025) *Written Evidence to Parliament on CITB Construction Workforce and Heat Pump Installer Capacity (March 2025)*. London: UK Parliament.
* Met Office (2026) *UK Regional Heating Degree Days (18-Region Climatological Baseline)*. Exeter: Met Office.
* Mills and Reeve (2023) *Breaching a Financial Covenant: What a University Needs to Know (OfS Regulatory Advice 16)*. Norwich: Mills and Reeve.
* Ministry of Housing, Communities and Local Government (MHCLG) (2026) *English Housing Survey (EHS) SAP 10.2 Stock Profile*, *Find an Energy Certificate Open Data Register*, *Local Authority Revenue Outturn (RO4) Housing Services*, *Approved Document B: Fire Safety (September 2026)*, and *Renters' Rights Act 2025 Implementation Roadmap*. London: MHCLG.
* Mordor Intelligence (2026) *United Kingdom Prefabricated and Volumetric Modular Buildings Market Analysis*. London: Mordor Intelligence.
* Mullainathan, S. and Shafir, E. (2013) *Scarcity: Why Having Too Little Means So Much*. London: Allen Lane.
* National Audit Office (NAO) (2025) *Managing Sovereign Infrastructure Portfolios and Offsite Construction Risk in Public Programmes*. London: NAO.
* National Audit Office (NAO) (2026) *Department for Education Accounts 2025–26 (20 November 2026)* and *Planning for provider failure in the higher education market (9 December 2026)*. London: NAO.
* National Infrastructure and Service Transformation Authority (NISTA) (2026) *PFI and PFI2 Projects: 2025 Summary Data (26 March 2026)*. London: HM Treasury / NISTA.
* National Loans Act 1968 (c. 13), Schedule 4. London: HMSO.
* National Trust Act 1907 (7 Edw. 7 c. cxxxvi), Section 21, and National Trust Act 1939 (2 & 3 Geo. 6 c. lxxxvi), Section 8. London: HMSO.
* NHS Business Services Authority (NHSBSA) (2026) *NHS Learning Support Fund Guidance Booklet 2026–27 (Version 5, August 2026)*. Newcastle upon Tyne: NHSBSA.
* NHS England (2025; 2026) *Changes in discount rates as at 31 March 2026 (HM Treasury PES (2025) 09)* and *NHS Surplus Land: October–March 2025/26 (18 June 2026)*. London: NHS England.
* Niblett, W. / University Grants Committee (UGC) (1957) *Report of the Sub-Committee on Halls of Residence (The Niblett Report)*. London: HMSO.
* Nottingham City Council (2026) *Nottingham Student Accommodation Update Report (March 2026)*. Nottingham: Nottingham City Council.
* Novus Property Solutions (2026) *Public Services and Commercial Student Accommodation Refurbishment Brochure*. Stoke-on-Trent: Novus.
* Office for Budget Responsibility (OBR) (2019) *Economic and fiscal outlook — March 2019 (Annex B)* and *Restated March 2019 forecast (16 December 2019)*. London: OBR.
* Office for Budget Responsibility (OBR) (2026a) *Economic and fiscal outlook — March 2026* and *Economic and fiscal outlook — October 2026 (28 October 2026)*. London: OBR.
* Office for Budget Responsibility (OBR) (2026b) *Accounting treatment and policy developments affecting student loans (updated October 2026)* and *General Government Depreciation*. London: OBR.
* Office for Budget Responsibility (OBR) (2026c) *Fiscal risks and sustainability — July 2026 (7 July 2026, Box 3.1, p. 61)*. London: OBR.
* Office for National Statistics (ONS) (2018; 2019) *New treatment of student loans in the public sector finances and national accounts (17 December 2018)* and *Latest developments and changes to capital stocks to be implemented in Blue Book 2019 (30 August 2019)*. Newport: ONS.
* Office for National Statistics (ONS) (2020) *Student loans in the public sector finances: a methodological guide (revised 22 January 2020, Sections 4 and 5.4)*. Newport: ONS.
* Office for National Statistics (ONS) (2023; 2025a) *Education, England and Wales: Census 2021* and *National Life Tables: UK (Gompertz-Makeham Cohort Mortality Parameters)*. Newport: ONS.
* Office for National Statistics (ONS) (2025b) *Defining the boundary between the general government sector and public non-financial corporations in economic statistics (28 November 2025)*. Newport: ONS.
* Office for National Statistics (ONS) (2026a) *Looking ahead — developments in public sector finance statistics: 2026 (22 June 2026)*, *Public Sector Classification Guide (20 November 2026)*, *Public Sector Finances, UK: October 2026 (20 November 2026)*, and *Capital Stocks and Consumption of Fixed Capital, UK: 2026 (1 December 2026)*. Newport: ONS.
* Office for National Statistics (ONS) (2026b) *Effects of taxes and benefits on UK household income: financial year ending 2025 (3 December 2026)*, *CPIH Series L550 (October 2026)*, *Price Index of Private Rents (PIPR, November 2026)*, and *Short-Term Lets Through Online Collaborative Economy Platforms, UK: July 2023 to June 2026*. Newport: ONS.
* Office for Students (OfS) (2020) *Board Paper BD-2020-Jan-71: Reducing Higher Education Carbon Emissions (28 January 2020)*. Bristol: OfS.
* Office for Students (OfS) (2025) *Experiences and risk among commuter students in higher education* and *Financial Sustainability of Higher Education Providers in England (OfS 2025.26)*. Bristol: OfS.
* Office for Students (OfS) (2026a) *Funding for 2026–27: Decisions and allocations (OfS 2026.36, 30 July 2026)*. Bristol: OfS.
* Office for Students (OfS) (2026b) *Annual TRAC 2024–25: Sector summary and analysis by TRAC peer group (OfS 2026.40, 18 August 2026)*. Bristol: OfS.
* Office for Students (OfS) (2026c) *Financial Sustainability of Higher Education Providers in England: December 2026 Update (OfS 2026.64, 3 December 2026)*. Bristol: OfS.
* Office for Students (OfS) (2026d) *Consultation on review and reform of strategic priorities grant funding (OfS 2026.63, 7 December 2026)* and *Ministerial policy guidance letter (2 December 2026)*. Bristol: OfS.
* Office of Communications (Ofcom) (2026) *Pricing Trends for Communications Services in the UK 2026*. London: Ofcom.
* Office of Gas and Electricity Markets (Ofgem) (2026) *Default Tariff Cap Q4 2026 (Annex 3), Revised Typical Domestic Consumption Values (July 2026), and Maximum Resale Price Guidance*. London: Ofgem.
* Office of Government Property (OGP) and HM Treasury (2025) *Managing Surplus Government Property: Guidance for Public Sector Bodies*. London: Cabinet Office / HM Treasury.
* Ofwat (2025–2026) *PR24 Final Determinations (2025–2030): Metered Water and Sewerage Charges*. Birmingham: Ofwat.
* Ordnance Survey (2026) *OS Open UPRN and OS MasterMap Topography Layer Technical Specification*. Southampton: Ordnance Survey.
* Oxbridge Summer Scholars (2026) *Evidence on UK University Summer Learning Programmes and University of Bristol Sutton Trust Tracking*. Oxford: Oxbridge Summer Scholars.
* Passivhaus Trust (2023; 2026) *UWE 900-Bed Student Accommodation (Purdown View) Technical Design Update* and *Costs and Value of Passivhaus (Version 1.1, July 2026)*. London: Passivhaus Trust.
* PBSA Finance (2026) *Building Safety Act, Gateway 2 and Student Housing* and *UK PBSA Market 2026: Demand, Supply, Rents and Yields*. London: PBSA Finance.
* Planning Act 2008 (c. 29), Section 130. London: The Stationery Office.
* Precede Capital Partners (2025) *£87.7m Development Financing for All-Electric Modular PBSA in West Ealing*. London: Precede Capital.
* Procurement Act 2023 (c. 54). London: The Stationery Office.
* QODA Consulting (2025) *UWE Bristol Purdown View (£80m, 900-Bed Certified Passivhaus Student Accommodation) Engineering Project Profile*. Oxford: QODA Consulting.
* *R (Kenneth Thomas) v London Borough of Lewisham* [2026] EWHC 1840 (Admin).
* Redalyc Comparative Plateglass Architecture Study (2019) *Student Residences in the Plateglass Universities of the United Kingdom*. Redalyc Architectural Studies.
* Regulatory Policy Committee (RPC) (2025) *Carbon Valuation: Why It Matters for Regulatory Policy (DESNZ Central Values)*. London: HM Government RPC.
* Rent Officers (Housing Benefit and Universal Credit Functions) (Modification) Order 2026 (SI 2026/5). London: The Stationery Office.
* Renters' Rights Act 2025 (c. 26) and Commencement Regulations (SI 2026/421; SI 2026/354). London: The Stationery Office.
* Resolution Foundation (2026) *Saving Private Renters: Auditing the April 2024 Local Housing Allowance Uplift (19 September 2026)*. London: Resolution Foundation.
* Ridge and Partners (2025) *Castle Bailey Quad, St Peter's College Oxford (£11.5m Passivhaus Project Summary)*. Oxford: Ridge.
* Royal Borough of Greenwich (2026) *Royal Greenwich Local Plan Viability Study (November 2026)*. London: Royal Borough of Greenwich.
* Russell Group (2026) *The pressures on HE funding (October 2026)*. London: Russell Group.
* Sagentia (2025) *Air Fryers Become Embedded in UK Cooking Routines: 2025 UK Consumer Research Report*. Cambridge: Sagentia.
* Save the Student (2026) *National Student Accommodation Survey 2026 (3 March 2026)* and *National Student Money Survey 2026*. London: Save the Student.
* Savills (2025; 2026) *UK Residential Development Costs and Building Safety Act Gateway 2 Timescale Analysis* and *UK Mainstream Residential Property Market Forecasts 2027–2031 (November 2026)*. London: Savills.
* Scottish Funding Council (SFC) (2026) *Financial Sustainability of Universities in Scotland 2024–25 to 2027–28 (September 2026)*. Edinburgh: SFC.
* Scottish Government (2025) *Scottish Green Public Sector Estate Decarbonisation Scheme Progress Report (Heriot-Watt Lord Home Hall Pilot)*. Edinburgh: Scottish Government.
* Shakespeare Martineau (2026) *PPP/PFI Expiry: The Quiet Estates Issue About to Get Very Loud (November 2026)*. Birmingham: Shakespeare Martineau.
* Shelter England (2025) *Local Authority Temporary Accommodation Bill Hits £2.8bn in 2024/25*. London: Shelter.
* Skills England (2025) *Sector evidence on the growth and skills offer*. London: Department for Education / Skills England.
* St Edmund Hall, University of Oxford (2026) *Norham St Edmund 127-Room Passivhaus Student Accommodation Official Opening (October 2026)*. Oxford: St Edmund Hall.
* Steel Construction Institute (SCI) (2019; 2025) *SCI P427: Structural Steel Reuse — Assessment, Testing and Design Principles*. Ascot: SCI.
* Student Accommodation (Miscellaneous Provisions) (England) Regulations 2026 (SI 2026/327, in force 1 May 2026). London: The Stationery Office.
* Student Loans Company (SLC) (2026a) *Statutory Repayment Thresholds and Interest Rates for 2026/27 and 2027/28 (12 November 2026)*. Glasgow: SLC.
* Student Loans Company (SLC) (2026b) *Student Loans Company Annual Report and Accounts 2025–26*. Glasgow: SLC.
* Students Organising for Sustainability UK (SOS-UK) (2024) *Student Opinion: Plant-Based Food (n = 960)*. London: SOS-UK.
* Students' Union UCL (2026) *The Future of Student Accommodation: 2026/27 Hall Rent Affordability Audit*. London: Students' Union UCL.
* Sutton Trust (2025) *The Cost of Living Crisis and Expected Parental Contributions in English Higher Education* and *UK Summer Schools and Widening Participation Access Programmes*. London: Sutton Trust.
* Teaching and Higher Education Act 1998 (c. 30). London: The Stationery Office.
* The Ironing Equipment Company (2026) *Electrolux Professional WE170V and TE1120HP Commercial Washer and Heat Pump Dryer Stack Pricing*. UK: Ironing Equipment Company.
* The National (2026) *TikTok Food Videos Are Shaping Young People's Eating Habits, Study Shows (28 January 2026)*. London: The National.
* The PIE News (2026) *UK Universities Report 12% Drop in New International Enrolments (BUILA Survey, 4 December 2026)*. London: The PIE News.
* Town and Country Planning Act 1990 (c. 8), Section 55 and Section 106. London: HMSO.
* Trails Research (2026) *Building Safety Act Gateway 2 cost impact on residential HRBs (September 2026)*. London: Trails Research.
* Turner and Townsend (2026) *International Construction Market Survey 2026*. Leeds: Turner and Townsend.
* UCAS (2025) *2025 End-of-Cycle UK-Domiciled Full-Time Undergraduate Acceptance Statistics by Age Band and Living-at-Home Intentions*. Cheltenham: UCAS.
* UK Government Analysis Function (2026) *Quality Assurance of Code for Analysis and Research ("The Duck Book", Version 2026.1) and Reproducible Analytical Pipelines (RAP) Strategy*. London: Cabinet Office / ONS.
* UK Green Building Council (UKGBC) (2025) *Commercial Retrofit Opportunities and UK Office Stock Below EPC Band B*. London: UKGBC.
* UK Health Security Agency (UKHSA) (2025) *Adverse Weather and Health Plan: Indoor Thermal Comfort and Respiratory Risk Evidence Review*. London: UKHSA.
* UK Research and Innovation (UKRI) (2026) *Data Pack on Research Financial Sustainability, Academic Year 2024 to 2025 (22 October 2026)*. Swindon: UKRI.
* UKHospitality (2026) *Response to National Minimum Wage, April 2026 National Living Wage and Employer NIC Cost Pressures*. London: UKHospitality.
* Unifresher (2026) *University of Nottingham Student Halls Rent and Catered Meal-Plan Comparison 2026/27*. UK: Unifresher.
* Unipol Student Homes (2021; 2025) *Accommodation Costs Survey 2021* and *Student House-Hunting Behaviour Survey 2025 (n = 2,478)*. Leeds: Unipol.
* Unipol and Higher Education Policy Institute (HEPI) (2024; 2025) *Priced Out? The Accommodation Costs Survey 2024: London Edition (HEPI Report 182)* and *National PBSA Survey 2025/26*. Leeds / Oxford: Unipol and HEPI.
* Unite Group plc (2026) *Preliminary Results for the Full Year Ended 31 December 2025 (24 February 2026)*, *Interim Results for the Six Months Ended 30 June 2026 (28 July 2026)*, and *Q3 Trading Update (8 October 2026)*. Bristol: Unite Group plc.
* United Nations Statistics Division (UNSD) (2025) *System of National Accounts 2025 (2025 SNA, adopted March 2025)*. New York: United Nations.
* University of Exeter (2026) *West Park and Birks Grange Village Capital Strategy* and *Catered Accommodation Meal Plans and Allergen Policy 2026/27*. Exeter: University of Exeter.
* University of the West of England (UWE Bristol) (2025) *Carbon, Energy and Water Management: £85m Purdown View (SAP3) Student Accommodation Sustainability Performance*. Bristol: UWE Bristol.
* UPP Group / UPP Bond 1 Issuer plc (2025) *Consolidated Financial Statements FY2025 (Ended 31 August 2025)*. London: UPP Group.
* Valuation Office Agency (VOA) (2026) *Local Housing Allowance (LHA) Rates Applicable from April 2026 to March 2027 (England)*. London: GOV.UK / VOA.
* Vision Volumetric and Tide Construction (2024) *SCI 3D Volumetric Accreditation, Embodied Carbon Reduction and High-Rise UK PBSA Delivery Portfolio*. London: Tide Construction.
* VisitBritain (2026) *UK Summer Accommodation Occupancy Survey and University Campus Hospitality Concessions Audit 2025/26*. London: VisitBritain.
* Visitor Accommodation (Register and Levy) Etc. (Wales) Act 2025 (asc 2). Cardiff: Senedd Cymru.
* Walker Modular (2026) *Bathroom Pod Manufacturing Update: £286m Cambridge Halls Manchester (2,302 Beds) and Canary Wharf PBSA Awards*. Hull: Walker Modular.
* Wigan Council (2024) *Haigh Hall Levelling-Up Capital Feasibility Data: Commercial Hospitality Fit-Out Cost Benchmark (£2,850/m²)*. Wigan: Wigan Council.
* World Health Organization (WHO) (2018) *WHO Housing and Health Guidelines*. Geneva: World Health Organization.
* WRAP (Waste and Resources Action Programme) (2025) *UK Food Surplus and Waste Key Facts and Education Sector Food Waste Estimates*. Banbury: WRAP.
* York Vision (2025) *Student Laundry Costs Comparison Across UK Universities (Circuit Laundry 2025/26 Tariffs)*. York: York Vision.
* YouGov (2024) *GB Adults Survey on Cooking with an Air Fryer (n = 4,599, March 2024)*. London: YouGov.

## 8.4 External Benchmarking and Early-Career Backtesting (`Model v0.6.0`)

*Provenance: Summary validation digest drawn from `docs/models/he_student_loans.md` (Section 7), `scripts/check_he_model_fit_and_backtest.py`, and `data/external_benchmarks/he_model_fit_summary_v0.6.0.csv` (downloaded 27 December 2026). Full 98-row CSV tables and reproducible scripts are published in the repository.*

### 8.4.1 Scope: Model-to-Model Benchmarks vs. Administrative Outturns

Before evaluating worked design alternatives (such as 2.45% floating HM Treasury PES alignment, non-profit public student housing, or audited Net TRAC fees), `Model v0.6.0` is checked against four official 2026 UK statistical releases. Two of these are **model-to-model benchmarks** against the Department for Education's (DfE) own 40-year microsimulation forecasts (published 9 July 2026 and 27 August 2026), and two are **administrative outturn checks** against HMRC-linked graduate earnings (DfE LEO `2023–24`, published 25 June 2026) and realised Plan 2 cash repayments (Student Loans Company, published 18 June 2026). Plan 5 cannot yet be backtested against realised full-year cash outturns because its first entering cohort reached Statutory Repayment Due Date (SRDD) in April 2026.

### 8.4.2 Plan 5 and Plan 2 Headline and Decile Benchmark (vs. DfE July 2026)

On headline current-law Plan 5 and Plan 2 valuations, `Model v0.6.0` broadly tracks DfE's July 2026 forecast (`long_4b.csv`, `long_4c.csv`, `long_5.csv`, and `key_statistics_ay.csv`):

| Headline Metric (Full-Time Undergraduate) | Model v0.6.0 | DfE Jul 2026 | Difference | Basis |
|---|---:|---:|---:|---|
| Plan 5 Mean Borrowing (£) | 45,190 | 45,190 | 0 | Exact anchor (2025–26 FT UG) |
| Plan 5 DfE FReM RAB (%) | 32.33 | 33 | -0.67 pp | Financial budgeting basis |
| Plan 5 ONS Transfer Proportion (%) | 30.30 | 34 | -3.70 pp | National Accounts `D.99` basis |
| Plan 5 Forecast Full Repayment (%) | 52.5 | 55 | -2.5 pp | 40-year write-off term |
| Plan 2 DfE FReM RAB (%) | 38.33 | 39 | -0.67 pp | Financial budgeting basis |
| Plan 2 ONS Transfer Proportion (%) | 52.80 | 56 | -3.20 pp | Both show large ONS > DfE wedge |

Across DfE Table 9's 10 lifetime earnings deciles (`long_9.csv`, real terms), the model aligns closely at the bottom and top of the distribution but repays a higher share in middle deciles:

| Lifetime Earnings Decile | Model v0.6.0 Real Repaid (£ and % Starting Debt) | DfE Table 9 Total (£ and % Outlay) | Gap (pp) |
|---|---|---|---:|
| Decile 1 (Lowest 10%) | £3,252 (7.3%) | £3,300 (8%) | -0.7 pp |
| Decile 2 | £10,247 (22.9%) | £7,100 (18%) | +4.9 pp |
| Decile 3 | £19,580 (43.2%) | £13,800 (34%) | +9.2 pp |
| Decile 4 | £19,995 (45.4%) | £20,000 (49%) | -3.6 pp |
| Decile 5 | £36,655 (83.2%) | £26,600 (67%) | +16.2 pp |
| Decile 6 | £44,179 (99.7%) | £33,500 (83%) | +16.7 pp |
| Decile 7 | £45,058 (101.5%) | £37,000 (93%) | +8.5 pp |
| Decile 8 | £45,844 (101.6%) | £40,600 (99%) | +2.6 pp |
| Decile 9 | £47,332 (101.6%) | £41,600 (101%) | +0.6 pp |
| Decile 10 (Top 10%) | £49,605 (101.9%) | £42,600 (102%) | -0.1 pp |

A parallel check against DfE's August 2026 release (*Proportion forecast to fully repay by Year-5 earnings band*) diagnoses why Deciles 5 and 6 diverge by up to 16.7pp. In `Model v0.6.0`, 82% of individual earnings variance is permanent and the 28.5% low-attachment group remains permanently in the low-attachment regime. As a result, the model's Year-5 full-repayment curve is steeper than DfE's: lower below £20,000 (9.5% to 13.1% vs. 39% to 47%, where DfE allows temporary low earners to move up later in life) and higher between £25,000 and £45,000 (70.7% to 94.8% vs. 56% to 79%, where DfE allows more mid-career part-time spells). While aggregate cohort RAB aligns within 0.7pp, `v0.7.0` plans to introduce Markov regime switching to smooth middle-decile mobility.

### 8.4.3 By-Subject Earnings Fit (vs. DfE LEO 2023–24) and Lifecycle Shape

Comparing the 75,000-borrower panel's positive-earning medians (`earnings > 0`, constant 2026 prices) against DfE LEO `2023–24` England First-Degree HMRC outturns indicates that relative subject slopes track empirical progression closely across direct 1:1 subjects once longitudinal +1.2% per year real AWE growth is stripped out:

| Selected Subject (Mapping Type) | Yr 1 Median (Model vs. LEO) | Yr 5 Median (Model vs. LEO) | Yr 10 Median (Model vs. LEO) | De-Trended Y10 to Y1 Ratio |
|---|---|---|---|---|
| 5. Economics (`Direct 1:1`) | £26,964 vs. £30,700 | £47,160 vs. £51,200 | £70,444 vs. £71,400 | 2.35 vs. 2.33 |
| 6. Business and Management (`Direct 1:1`) | £22,916 vs. £26,000 | £32,317 vs. £35,100 | £41,384 vs. £42,100 | 1.62 vs. 1.62 |
| 9. Humanities, History and Languages (`Composite`) | £20,024 vs. £23,099 | £29,762 vs. £31,373 | £37,446 vs. £37,292 | 1.68 vs. 1.61 |
| 11. Nursing and Midwifery (`Direct 1:1`) | £29,473 vs. £34,000 | £33,777 vs. £37,300 | £36,938 vs. £38,400 | 1.12 vs. 1.13 |
| 12. Allied Health ex-Nursing (`Composite`) | £23,684 vs. £27,799 | £34,149 vs. £34,778 | £39,214 vs. £37,085 | 1.49 vs. 1.33 |
| **All-Graduate Aggregate (`Direct 1:1`)** | **£22,780 vs. £26,000** | **£31,934 vs. £33,300** | **£39,531 vs. £38,800** | **1.56 vs. 1.49** |

Three limitations stand out from the subject and lifecycle checks:
1. **Level gap against AWE-uprated 2026 LEO:** Official ONS `KAB9` nominal wages rose 12.8% (factor 1.1285) from tax year `2023–24` to `2026` YTD (+8.2% CPI). Because `LEO_2023_TO_2026_SCALAR = 0.860` acts as a downward SLC-pool calibration scalar rather than an inflation uprater, positive-earning simulated medians sit 22.4% below AWE-uprated LEO at Year 1, narrowing to 9.7% below by Year 10.
2. **Narrower Year-10 dispersion:** LEO Year 10 interquartile ranges widen sharply from Year 5 (£19.0k to £28.2k overall; £20.0k to £41.0k in Medicine), whereas `Model v0.6.0` fixes `late_sigma_boost = 0.00` on 9 of 14 subjects and understates Year 10 IQR (£23.3k overall; £21.6k in Medicine).
3. **Post-50 lifecycle shape:** Against DfE GLMS `2024` (£42,000 for ages 16 to 64 vs. £34,000 for ages 21 to 30, ratio 1.24), `Model v0.6.0`'s de-trended ratio is 1.30 (1.59 longitudinal) and continues rising through ages 51 to 60 (1.45 de-trended) without a late-career earnings plateau or part-time dip.

### 8.4.4 Plan 2 Early-Career Administrative Outturn Backtest (vs. SLC June 2026)

Comparing `Model v0.6.0`'s simulated Plan 2 cohort (£52,000 starting balance, £29,385 threshold) against realised SLC HMRC repayments across complete tax years through FY `2024–25` (`slcsp012026.xlsx`, Tables `4A`, `4C`, `4E`, `5A`) shows close cumulative cash alignment on recent cohorts and expected structural divergence on older cohorts:

| Plan 2 SRDD Cohort | SLC Starting Avg Balance (£) | Complete Yrs (to 2024–25) | SLC HMRC Payers % (Final Yr) | Model Same-Horizon Payers % | SLC Cum. HMRC Repaid (% Start Bal) | Model Cum. Repaid (% Start Bal) |
|---|---:|---:|---:|---:|---|---:|
| 2017 (8 yrs) | 32,330 | 8 | 70.8% | 54.4% | 14.3% (17.1% incl. direct and vol.) | 10.0% |
| 2019 (6 yrs) | 35,670 | 6 | 69.9% | 50.2% | 8.1% (10.1% incl. direct and vol.) | 5.9% |
| 2021 (4 yrs) | 44,720 | 4 | 67.8% | 42.0% | 3.6% (4.5% incl. direct and vol.) | 2.8% |
| 2023 (2 yrs) | 44,380 | 2 | 58.1% | 27.6% | 1.3% (1.9% incl. direct and vol.) | 0.9% |
| 2024 (1 yr) | 48,250 | 1 | 50.0% | 19.2% | 0.5% (0.8% incl. direct and vol.) | 0.3% |

On recent `2021–2024` cohorts (£44k to £48k starting balances), simulated cumulative cash repayments track realised HMRC cash within 0.2 to 0.8pp. On older `2017–2019` cohorts (£32k to £36k starting balances), cumulative SLC percentages are 2.2 to 4.3pp higher because earlier cohorts entered on smaller nominal debts and lower early thresholds (£21,000 in `2017–18`, £25,000 in `2018–19`), while real-world monthly PAYE collects small amounts from short-term earnings spikes (45.8% paying an average £410 in Year 1 vs. 19.2% paying £870 in an annual PAYE model). Voluntary and direct overseas repayments (about 2.8pp over 8 years on the `2017` cohort) are also out of scope in `Model v0.6.0`.

### 8.4.5 Summary of Interpretation Caveats

Results from `Model v0.6.0` are best read as **comparative policy estimates across worked design alternatives** holding one 75,000-borrower population constant (Common Random Numbers), rather than exact predictions of individual borrower repayment dates or single-year cash collections. In particular: (1) Table 8.4.2 compares two models rather than 40-year outturns; (2) open subject-level HMRC data stops at Year 10; (3) the current build uses annual PAYE steps and omits voluntary early repayments and overseas enforcement; and (4) historical Plan 2 cohorts faced changing thresholds, `2022–25` Prevailing Market Rate interest caps, and the `2020–21` pandemic earnings shock not present in a steady-state 2026 baseline.
