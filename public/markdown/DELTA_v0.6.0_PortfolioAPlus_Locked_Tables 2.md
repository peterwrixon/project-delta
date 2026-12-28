# Project DELTA — Locked Analytical Tables (`delta-antigravity-engine` v0.6.0, PortfolioAPlus)

## PROSE AND TABLE DRAFTING CONTRACT (Auto-Generated from `config/presentation_standards.yaml` v1.3)

> **Mandatory Drafting and Verification Rules for All Downstream Research Papers (RP) and Policy Papers (PP):**
> 1. **Fiscal Table Sign Convention (`borrowing_impact`):** Positive (`+`) increases public sector borrowing or debt; negative (`-`) reduces borrowing or debt (surplus or saving). Every borrowing-impact table (`F1`, `F2`) carries an explicit bold **Sign convention** banner. Units (£ billion, constant 2026 prices) appear once in titles or column headers, never repeated inside numeric cells.
> 2. **Zero vs. Negligible, Subset Discipline and Cell Hygiene:** Exact structural zeros display as `0.0` (signed zeros `+0.0`, `+0.00`, `-0.0`, `-0.00` are banned); non-zero flows with `0 < |x| < 0.05bn` display as `neg`. Strictly one datum per cell; all numeric columns right-aligned (`---:`); reserve indented `of which:` strictly for additive subsets and use `Memo:` for excluded or sensitivity lines; zero `&` or word slashes in headers.
> 3. **CBG 2026-27 Budgeting Standard (`CBG_2026_27`):** Classify departmental budgets strictly under `RDEL`, `CDEL`, `RAME` (student-loan impairments and depreciation), and `CAME`. Legacy `RF RDEL` terminology is prohibited.
> 4. **Prose Numeracy, Complementary Rounding and Zero Inline Monospace (RP Mode vs. PP Mode):** Maximum **3 distinct numerical figures per sentence** across prose. Leading `+` or `-` signs are banned in prose (write "reduces borrowing by £1.6 billion" or "surplus of £0.2 billion"). Use `to` for numeric ranges and `and` instead of `&`. Complementary `.5%` shares must sum cleanly to 100% (retain 1 d.p., e.g. 53.5% and 46.5%, never 54% and 47%). In **Policy Papers (`PP-*`)**, inline monospace backticks are banned (use plain-English display aliases: portfolio_a_plus -> Portfolio A+, portfolio_b -> Portfolio B, portfolio_a -> Portfolio A, split_spec_s11001_v040 -> Split-Spec S.11001 SPTSA) and shorthand ("per yr", "/yr", "Yrs ") is prohibited; round prose macro £bn to nearest £0.1 billion or £1 billion, modelled percentages to whole numbers (except complementary .5% pairs), and per-person or per-bed figures to 2 significant figures or nearest £100/£500, while preserving exact statutory anchors (statutory tuition fee caps and thresholds (£9,790, £25,000, £4,500, £5,500); fixed SPTSA weekly rents (£127.50/week, £172.50/week); HM Treasury PES nominal rate (2.45%); official provider counts (136 deficit, 73 at-risk, 15 acute)) and keeping all PP tables at exact locked model values for 1:1 CTRL-F reconciliation into RPs.
> 5. **Mandatory Cross-Basis Footnotes, OBR Headroom Anchors and Verbatim Notice:** Whenever both DfE FReM RAB and ONS D.99 capital transfer appear, or pre-tax standalone PSNW and consolidated post-tax PSNW appear, add an explicit reconciliation footnote. Whenever fiscal-rule headroom is cited, anchor explicitly to the OBR October 2026 £15.0 billion Stability Rule headroom and £24.0 billion Investment Rule headroom. Every RP and PP must include the verbatim Independent Commission Notice.
> 6. **Authorial Voice, Non-Partisan Guardrail and Dual-Ledger Firewall (`independent_analyst`):** Prefer "this paper proposes / modelling indicates / is designed to"; avoid "Project DELTA fixes / PP-2 legislates / guarantees". Political-party attribution tables are prohibited (`ban_political_party_attribution_tables: true`); map scrutiny strictly to neutral analytical lenses. Enforce **£0.0 billion unverified prevention or HMO-release credits in Ledger 1** across all primary funding scorecards.
> 7. **Dual-Output Visuals Standard:** Produce every chart in dual mode—exact locked JSON specs (`ppX_charts_spec.json` for Astro/MDX Chart.js) plus 300 DPI static PNGs on plain `#FFFFFF` backgrounds with strictly single-axis panels (zero dual-axis charts) using the UK Government Analysis Function accessible palette.

> **Auto-generated RAP output — never hand-edited.** Active UC Basket: **£60.00/wk** | Active Tax Portfolio: `portfolio_a_plus` | Active Student Arm: `REF-FREM-40` (Choice B, RPI threshold) | Active PBSA Pathway: `split_spec_s11001_v040` (£83,059/bed; £84.72bn).
> **Dual-Ledger Discipline:** Ledger 1 credits strictly **0.0** (£ billion) unverified prevention or HMO-release offsets; Ledger 2 High Temporary Accommodation savings are capped at or below £2.93 billion (MHCLG RO4).
> **Release v0.6.0 Provenance:** Upgrades Component 1 to the Lifecycle Child Consumables Schedule (£31.913bn/yr; +£3.28bn vs. v0.5.2), activates the £2.30bn/yr IHT Lifetime Gifting and Surplus-Income Loophole Closure (deducted from the Optional IHT Reserve with 100% RNRB, APR and BPR preserved), encodes the Two-Tier Work Allowance (£450 Standard / £710 Non-Housing), and adds Locked Table 2C.

## Table F0A: Split-Spec S.11001 SPTSA Capital Build-Up Card (1,020,000 Beds, Constant 2026 Prices)

| SPTSA Capital Tier (Constant 2026 Prices) | Target Beds | EPC Band | Thermal Demand (kWh/m²/yr) | Gross Area (m²/bed) | Blended CapEx (£/bed) | Total CapEx (£bn) |
|---|---:|---|---:|---:|---:|---:|
| Tier 2 New Build (EPC Band A, Layout A En-Suite GRP Pod) | 800,000 | A | 42 | 25.5 | 92,000 | 73.60 |
| Tier 1A University Hall Voluntary Transfers and Retrofits (EPC Band B, Layout B) | 180,000 | B | 68 | 23.0 | 44,000 | 7.92 |
| Tier 1B Option T3 Voluntary Turnkey Commercial PBSA Acquisitions (Decant Buffer) | 40,000 | A/B (~91%) | 52 | 24.0 | 80,000 | 3.20 |
| **Core SPTSA Total (Zero-CPO, S.11001)** | 1,020,000 | A and B | 47 | 25.0 | 83,059 | 84.72 |
| Memo: Model C2 Catering Hub (excluded from core) | 255,000 | Campus | — | — | 2,200 | 0.56 |

*Source: Project DELTA Fiscal Model v0.6.0 (`pbsa_capital.py`). Model C2 Summer-Flex Campus Catering Hub (£0.56bn across 25% of off-campus precincts) is self-financing at 113.1% DSCR (+£22.4m/yr margin vs £19.8m/yr PWLB debt service) and reported strictly as a separate memo.*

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

## Table F0B: Bottom-Up Annual OPEX, Lifecycle Sinking Fund and Initial Turnkey FF&E Build-Up Card

| Operating Cost and Lifecycle Line Item | National (£/bed) | London (£/bed) | Blended 80-20 (£/bed) |
|---|---:|---:|---:|
| Local Site Operations Payroll (~16.5 FTEs per 1,000 beds; ~16,800 FTEs) | 720 | 880 | 752 |
| Central and Regional SPTSA HQ Admin Payroll, IT, Offices and NAO Audit (~2.1 FTEs per 1,000 beds; ~2,150 FTEs) | 150 | 160 | 152 |
| Reactive Day-to-Day Repairs and Grounds (ANUK and Unipol 24hr, 5d and 28d SLAs) | 320 | 400 | 336 |
| Building, Terrorism and Public Liability Insurance | 210 | 280 | 224 |
| Statutory Fire, BSR, Lift, Legionella and EICR Testing plus £12 Laundry Servicing | 170 | 220 | 180 |
| Commercial Waste, Communal Supplies and RFID Portal Licences | 110 | 130 | 114 |
| 5.0% Void, Bad-Debt and Real-Wage Contingency Buffer | 220 | 330 | 242 |
| **Total Bottom-Up Annual OPEX (April 2026 NLW £12.71, 15% ENICs, 10% Pension)** | 1,900 | 2,400 | 2,000 |
| Memo: CPIH-Indexed Lifecycle Sinking Fund (separate reserve) | 864 | 864 | 864 |
| Memo: Initial Turnkey FF&E Capital Fit-Out (one-off, £19,200 per 6-bed flat) | 3,200 | 3,200 | 3,200 |

*Source: Project DELTA Fiscal Model v0.6.0 (`pbsa_capital.py`). Staffing totals ~19,000 permanent FTEs across 1.02m beds (~16.5 local site FTEs + ~2.1 HQ FTEs per 1,000 beds). Exact sinking fund = £863.78/bed/yr (£0.881bn/yr full estate) at Fisher 2.451% real. Turnkey FF&E = £1,850 bedroom + £1,350 shared kitchen-lounge per bed.*

### Table F0C: Hybrid Option T1-B, Living-Essentials Rails (1 and 2) and ONS S.11001 PIM P.51c Build-Up Card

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
| Rail 1 Entry Starter Pack Voucher (£ per entering student, RDEL) | 350 | Universal entry voucher across 450,000 entrants + 1.5% admin |
| Rail 1 Annual England RDEL Outlay incl. Admin (£bn/yr) | 0.160 | Direct £0.158bn + admin £0.002bn (triggers 19.86% UK RDEL Barnett) |
| Option A Commuter Transport Base (£/yr; zero equipment overlap) | 1,080 | Splits legacy £1,685/yr bundle; £605/yr migrated to Rail 2 |
| Rail 2 Optional Study and Essentials ICR Cap (£/yr at 60% take-up) | 1,000 | Universal opt-in on floating 2.45% PES rail (£750/yr comparator in Table 3C) |
| Rail 2 Cohort Gross Lending (£bn/yr, F.4 + D.99 RAME) | 0.660 | Mean increment £1,466/borrower (marginal D.99 RAB £0.295bn; £0 RDEL Barnett) |

*Source: Project DELTA Fiscal Model v0.6.0 (`student_finance.py` and `pbsa_capital.py`).*

## Table F1: Standalone Higher Education Pillar 5-Year Budget-Style Policy Decisions Scorecard (CBG 2026-27)

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| Policy Decision Line (Standalone HE Pillar, UK Consolidated) | CBG 2026-27 Control | Year 1 (£bn) | Year 2 (£bn) | Year 3 (£bn) | Year 4 (£bn) | Year 5 (£bn) | 5-Year Total (£bn) |
|---|---|---:|---:|---:|---:|---:|---:|
| Choice B Direct University Teaching Grants | RDEL | +1.2 | +1.6 | +1.9 | +1.9 | +1.9 | +8.6 |
| Universal Student Living, 19°C Utility and Rail 1 Starter Pack Grants (net) | RDEL | +2.2 | +2.8 | +3.3 | +3.2 | +3.2 | +14.7 |
|   of which: Rail 1 Entry Starter Pack Voucher incl. Admin | RDEL | +0.1 | +0.1 | +0.2 | +0.2 | +0.2 | +0.7 |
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

*Source: Project DELTA Fiscal Model v0.6.0 (`fiscal_reconciler.py`). Controls obey HM Treasury CBG 2026-27 (`RDEL`, `CDEL`, `RAME`, `AME`, and `S.11001` PNFC outside DfE CDEL). Exact identity `PSCBD ex + PSNI ex == PSNB ex` verified every year. Note: Against Plan 5 DfE FReM RAB (£6.57bn), Layer 3 (£5.17bn) saves £1.41bn/cohort; against Plan 5 ONS D.99 (£6.16bn, reflecting Plan 5's -2.03pp DfE-ONS gap), the ONS PSNI saving is £0.99bn/cohort.*

## Table F2: Standalone Higher Education Pillar ONS PSF and OBR Multi-Horizon Scorecard (Years 1 to 50)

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

*Source: Project DELTA Fiscal Model v0.6.0 (`fiscal_reconciler.py`). Anchored against OBR October 2026 headroom (£15.0bn Stability Rule; £24.0bn Investment Rule). SPTSA PWLB debt stock amortises to structural zero (0.0) by Year 50. Note: Against Plan 5 DfE FReM RAB (£6.57bn), Layer 3 (£5.17bn) saves £1.41bn/cohort; against Plan 5 ONS D.99 (£6.16bn, reflecting Plan 5's -2.03pp DfE-ONS gap), the ONS PSNI saving is £0.99bn/cohort. Standalone HE is scored pre-tax (excluding RP-4 revenue portfolios), so cumulative pre-tax PSNW ex reflects ongoing grant outlays; consolidated post-tax UK Public Sector Net Worth is reported in RP-4.*

## Table F3: Green Book 2026 Value-for-Money and Dual-Ledger Firewall Summary

| Green Book 2026 Value-for-Money and Dual-Ledger Metric | Locked Value | Methodological Scope and Firewall |
|---|---:|---|
| Student Loan Financial Budgeting RAB (HMT PES 2025 09, 2.45% nominal) | 29.50 | 0.00pp DfE to ONS convergence; 0.00% surviving full-repayer RAB |
| Student Loan Economic CBA NPV Gap Memo (Green Book Oct 2026 STPR) | 55.17 | 3.0% Yrs 1 to 30 and 2.5% Yrs 31 to 75 real STPR memo only |
| Mortgage Arrears ICR Break-Even Hurdle (Option 2B, PES 2.45% nominal, £19,500 RO4 TA) | 3.98 | Gate 1 Managed OBC £90.7m (4,650 cases; 7.07% LA-only; 1.99% 2-yr modal family) |
| Mortgage Arrears Economic CBA Hurdle Memo (Option 2B, Green Book Real STPR) | 8.44 | Economic CBA break-even hurdle memo on £192.3m all-in STPR cost (%) |
| Ledger 1 Unverified Prevention or HMO-Release Credits (£bn) | 0.0 | Hard structural zero across all Years 1 to 50 |
| Ledger 2 Year 50 Conditional Central Pathway (£bn, uncredited) | 17.1 | NHS, justice, labour hubs, child poverty and capped TA |
| Ledger 2 Year 50 Capped High TA Component (£bn, cap 2.93) | 2.87 | Strictly capped at or below MHCLG RO4 £2.93bn English ceiling |

*Source: Project DELTA Fiscal Model v0.6.0. Financial budgeting (HMT PES 2025 09) and Economic CBA (Green Book Oct 2026 real STPR) are strictly separated.*

## 1. Ledger 1 — Consolidated Project DELTA Multi-Horizon Scorecard (Years 1 to 50)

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

*Active Tax Portfolio:* `portfolio_a_plus` (Portfolio A+ — Headroom and High-Basket Reserve (£33.0bn Mature; Adds DST/Aviation and IHT Lifetime Gifting Closure); Year 1 cash = £8.54bn, Mature = £33.00bn). *Track B Hard Sunset:* Year 4 (structural 0.0 from Year 4 onwards). *HMT Fiscal Rules:* Year 5 PSCBD = £-0.83bn; Incremental PSNFL/GDP: Yr5=+2.05% -> Yr10=+2.64%.

### Table 1A: Consolidated Project DELTA Portfolio Reconciliation — Explicit RDEL Barnett, Option T1-B and S.11001 P.51c Audit

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| Tax Portfolio (v0.6.0 Consolidated) | Mature Tax Yield (£bn) | Yr 5 Post-Tax PSCBD excl. Barnett (£bn) | Yr 5 Post-Tax PSCBD incl. Barnett (£bn) | Yr 5 Post-Tax PSNB incl. Barnett (£bn) | Yr 10 Post-Tax PSNB incl. Barnett (£bn) | Yr 5 PSNFL Delta (% GDP) | Yr 10 PSNFL Delta (% GDP) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Portfolio A+ (Active UK Consolidated Lead — Headroom and High-Basket Reserve) | 33.0 | -1.9 | -0.8 | +11.4 | -3.3 | +2.05 | +2.64 |
| Portfolio B (Co-Lead — Broad-Base Wealth and Fairness Option) | 32.7 | -1.7 | -0.6 | +11.7 | -3.0 | +2.00 | +2.63 |
| Portfolio A (England-Only Lean Benchmark — requires £4.9bn top-up for UK Barnett) | 27.5 | +3.8 | +4.9 | +17.2 | +2.5 | +2.73 | +4.11 |

*Barnett and v0.6.0 Year 5 PSCBD Driver Audit:* Explicit UK RDEL Barnett (19.86%) adds **+£1.01bn** (of which Choice B Uni Grants = +£0.382bn, net student living/utility incl. Rail 1 = +£0.630bn [Rail 1 Starter Pack = +£0.032bn on £0.160bn RDEL], T1-B admin = +£0.003bn); Option T1-B adds **+£0.103bn** PSCBD (admin £0.014bn + trailing D.41 £0.089bn) and +£0.57bn D.99 PSNI; S.11001 Year 5 PIM P.51c wedge = +£0.215bn vs 40 bps NLF consolidation margin £0.118bn.

## 2. RP-1 Universal Credit Components 1 to 7 (Steady-State Annual, Matched Counterfactual)

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| Component | Reformed Gross (£bn) | Status Quo Matched (£bn) | Net Marginal (£bn) | Fiscal Aggregate | Badge |
|---|---:|---:|---:|---|---|
| Comp 1: Food, Care and Cleaning (Lifecycle Child Consumables Schedule) | 31.9 | 0.0 | +31.9 | PSCBD | D |
| Comp 2: 19°C EHS Tenure-EPC Utilities and Digital (net PRS penalty) | 15.2 | 0.0 | +15.2 | PSCBD | B |
| Comp 3: Hybrid Circular Clothing | 6.1 | 0.0 | +6.1 | PSCBD | D |
| Comp 4: Geographically Responsive RUC21 Transport and 5-18 Passes | 9.5 | 0.0 | +9.5 | PSCBD | B |
| Less: Matched Status Quo Ordinary UC Allowances Replaced (SA £29.8bn + Child £13.0bn) | 0.0 | 42.8 | -42.8 | PSCBD | A |
| Comp 5: Housing Security (Rebased on £26.2bn UCHE), CTR and Deposit Calls | 29.5 | 26.2 | +3.3 | PSCBD | C |
| Comp 6A: Essential Appliance Grants | 0.1 | 0.0 | +0.1 | PSCBD | C |
| Comp 6B: Appliance ICR Micro-Loan (D.99 PSNI / F.4 Asset) | 0.1 | 0.0 | +0.1 | PSNI | C |
| Comp 7A: Voluntary Employment Hubs + Residual Hub Travel | 2.3 | 0.0 | +2.3 | PSCBD | D |
| Comp 7B: Hub Estate Retrofit Capex (Years 1-4) | 0.3 | 0.0 | +0.3 | PSNI | C |
| DHSC Pharmacy First and Maternity Passporting | 0.5 | 0.0 | +0.5 | PSCBD | C |
| Retained Specialist and Eroding Protection (LCWRA/Carer £14.5bn + DC £2.0bn + CC £0.8bn + TP £1.35bn) | 18.7 | 18.7 | 0.0 | PSCBD | A |
| Delivery Administration Overhead | 0.3 | 0.0 | +0.3 | PSCBD | C |

### Table 2A: DWP 2026/27 GB UC Zero-Residual Spending Perimeter Bridge (£87.65bn Forecast)

| Bridge Line | Amount (£bn) | Treatment in DELTA | Badge |
|---|---:|---|---|
| 1. Official DWP 2026/27 GB UC Total Forecast (Aug 2026 run-rate 6.7m x £1,090 x 12 = £87.636bn) | 87.65 | Official Statutory Perimeter Anchor (OBR Oct 2026 memo: £87.95bn) | A |
| 2a. Replaceable Ordinary Allowances (SA £29.80bn + Child £13.00bn incl. £2.4bn 2CL abolition) | 42.80 | Mechanically replaced by RP-1 Components 1-4 | A |
| 2b. Status Quo Housing Element (UCHE) | 26.20 | Carried symmetrically in Comp 5 (£26.20bn base + LHA/CTR uplift) | A |
| 2c. Pure LCWRA (£12.60bn) + Carer Element (£1.90bn) | 14.50 | Retained symmetrically outside ordinary base | A |
| 2d. Disabled Child Additions | 2.00 | Retained symmetrically outside ordinary base | A |
| 2e. UC Childcare Element (appraised separately in T04/T08) | 0.80 | Retained symmetrically outside ordinary base | A |
| 2f. Eroding Managed Migration Transitional Protection | 1.35 | Retained symmetrically outside ordinary base | A |
| 3. Unallocated Perimeter Residual (1 minus sum of 2a-2f) | 0.00 | ZERO RESIDUAL — 100% reconciled to DWP GB UC perimeter | A |

*Memo:* OBR October 2026 Table 5.6 (+£0.30bn UC revisions) implies **£87.95bn**; unallocated perimeter residual = **£0.00bn**.

### Table 2B: Comp 4 Transport Audit Sub-Breakdown (RUC21 88-12 and Filtered 5 to 18 School Bus Passes)

| Transport Sub-Component | Units | Unit Rate (£/yr) | Annual Outlay (£bn) | Share of Comp 4 (%) |
|---|---:|---:|---:|---:|
| Urban Households — Primary Adult Multi-Modal Pass (£1,080/yr; 88% RUC21) | 5,896,000 | 1,080 | 6.37 | 67.2 |
| Urban Households — Second Adult Mobility Weighting (0.65x; 16.4% couples) | 966,944 | 702 | 0.68 | 7.2 |
| Rural Households — Primary Adult Geographically Responsive Package (£1,680/yr; 12% RUC21) | 804,000 | 1,680 | 1.35 | 14.2 |
| Rural Households — Second Adult Mobility Weighting (0.65x; 16.4% couples) | 131,856 | 1,092 | 0.14 | 1.5 |
| Filtered Child School Bus Passes Ages 5-18 (76% age x 72.2% net of Zip/U22/OurPass) | 2,935,652 | 320 | 0.94 | 9.9 |
| TOTAL Comp 4 Transport (5-18 lead = £9.48bn; 5-15 sensitivity = £9.36bn) | 6,700,000 | 1,415 | 9.48 | 100.0 |

*Audit Note:* Filtered 5 to 18 eligible passes = **2,935,652** (£0.94bn) out of 5,350,000 paid UC dependent children; 5 to 15 age-band sensitivity total = **£9.36bn**.

### Table 2C (Part A): Monthly Cash vs. Total Package Entitlement Comparison — Out-of-Work Archetypes (£ per month, Excl. Housing and Specialist)

| Out-of-Work Household Archetype | Current 2026-27 UC Cash | RP-1 Urban Cash Arm 3B | RP-1 Urban Cash Arm 3C | RP-1 Urban Direct Bills, Card and Pass | RP-1 Urban Total Value | RP-1 Urban Delta | RP-1 Rural Raw Cash | RP-1 Rural Total Value | RP-1 Rural Delta | RP-1 Urban Cash with 10 Hub Shifts | RP-1 Urban Total with 10 Hub Shifts |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Single adult, under 25 | 339 | 277 | 298 | 273 | 551 | +212 | 417 | 601 | +262 | 427 | 701 |
| Single adult, 25+ | 425 | 277 | 298 | 273 | 551 | +126 | 417 | 601 | +176 | 427 | 701 |
| Couple, both under 25 | 528 | 424 | 466 | 368 | 792 | +264 | 655 | 875 | +347 | 574 | 942 |
| Couple, 25+ | 667 | 424 | 466 | 368 | 792 | +125 | 655 | 875 | +208 | 574 | 942 |
| Single + 1 infant (age 0-2) | 729 | 450 | 495 | 325 | 775 | +46 | 590 | 825 | +96 | 600 | 925 |
| Single + 2 children (ages 1 and 7) | 1,033 | 584 | 652 | 392 | 977 | -56 | 724 | 1,027 | -6 | 734 | 1,127 |
| Single + 2 children (ages 7 and 12) | 1,033 | 598 | 665 | 419 | 1,016 | -16 | 738 | 1,066 | +34 | 748 | 1,166 |
| Single + 2 teens (ages 12 and 15) | 1,033 | 650 | 717 | 419 | 1,069 | +36 | 790 | 1,119 | +86 | 800 | 1,219 |
| Couple + 2 children (ages 7 and 12) | 1,275 | 745 | 833 | 511 | 1,255 | -20 | 976 | 1,338 | +63 | 895 | 1,405 |
| Couple + 3 children (ages 2, 7 and 12, uncapped) | 1,579 | 918 | 1,029 | 544 | 1,462 | -117 | 1,149 | 1,544 | -34 | 1,068 | 1,612 |
| Couple + 3 children (ages 2, 7 and 12, Benefit-Capped) | 1,233 | 918 | 1,029 | 544 | 1,462 | +229 | 1,149 | 1,544 | +312 | 1,068 | 1,612 |

*Lifecycle Child Consumables Schedule and Band C Occupancy Memo:* Child subtotal = **£9.233bn/yr** (Ages 0-2 £36.00/wk, 3-10 £27.00/wk, 11-18 £39.00/wk; adult subtotal £22.680bn/yr; total Comp 1 £31.913bn/yr). Exact conversion: weekly x 365/84; annual / 12. Utilities use EPC Band C benchmark scaled by archetype floor area (0.55 + 0.45 x m² / mean m²) at occupancy 0.92. Benefit-Capped 3-child row applies DWP May 2026 mean monthly cap loss (£346/mo). Arm 3B pays £200/yr/person circular cash plus £250/adult or £280/child card; Arm 3C pays 100% clothing in seasonal cash parity (identical Total Value). Statutory child VAT mix = 2.65% effective (0% on food, formula, nappies and menstrual products).

### Table 2C (Part B): In-Work Monthly Entitlement Comparison — Two-Tier Work Allowance (£450 Standard / £710 Non-Housing; £ per month)

| In-Work Household Archetype | Net Monthly PAYE Pay | Status Quo Work Allowance | RP-1 Work Allowance | Status Quo UC Award | RP-1 Net Entitlement | Net Monthly Gain | Status Quo Total Income | RP-1 Total Income |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Single 25+, FT NLW (£24,500/yr, PRS £750 to £774/mo LHA) | 1,763 | 0 | 450 | 205 | 723 | +517 | 1,968 | 2,486 |
| Couple + 2 children (7 and 12), FT NLW (£24,500/yr, PRS £950 to £974/mo LHA) | 1,763 | 427 | 450 | 1,490 | 1,667 | +177 | 3,253 | 3,430 |
| Couple + 2 children (7 and 12), £32,000/yr (PRS Profile 5, £950 to £974/mo LHA) | 2,213 | 427 | 450 | 1,242 | 1,420 | +177 | 3,456 | 3,633 |
| Couple + 2 children (7 and 12), FT NLW (£24,500/yr, Homeowner No Housing Element) | 1,763 | 710 | 710 | 696 | 836 | +140 | 2,459 | 2,599 |

*Method:* 2026-27 PAYE (£12,570 Personal Allowance, 20% Income Tax, 8% employee NICs) and 55% sequential taper above applicable Work Allowance. RP-1 integrates Component 5 Central 100% Council Tax Reduction (representative English Band C: £120/mo single 25% discount; £160/mo couple/family) and GB caseload-mean live 34th-percentile LHA uplift (+£24/mo on PRS rows: £750 to £774/mo single, £950 to £974/mo couple+2; regional Croydon BRMA uplifts reach +£48 to +£85/mo) inside one 55% tapered assessment with zero stacking municipal taper. Legacy English local CTR benchmark applies a 20% minimum-payment floor (max 80% of Band C) minus a 20% municipal taper on total assessed net income (net pay + UC) above applicable threshold, yielding £0 across £24,500 to £32,000 gross pay (Scottish and Welsh 100% CTR schemes omit the 20% floor but retain a 20% municipal taper). RP-1 Standard Work Allowance = £450/mo (£5,400/yr); Protected Higher Work Allowance = £710/mo (£8,520/yr) preserved identically to 2026-27 Regulation 22 for non-housing families (£0.0bn Ledger 1 impact).

## 3. RP-2 Student Finance — Central Recommended 4-Step Policy Waterfall and GraT Incidence Scorecard

| Cumulative Policy Layer | Mean Debt (£) | DfE FReM RAB (%) | ONS D.99 Transfer (%) | DfE-ONS Gap (pp) | Full Repay (%) | Unified Cohort RAB Outlay (£bn) | Direct Uni Grants (£bn) | Total Core HE Subsidy (£bn) | Graduate-Funded Share (%) | Static Non-GraT Bill (£bn) | Static Non-GraT per Adult (£/adult) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Layer 0 — Baseline: Current Law (Plan 5, Unaligned Accounts, 3.00%→2.10% Nom. RPI) | 45,190 | 32.33 | 30.30 | -2.03 | 52.5 | 6.57 | 0.85 | 7.42 | 83.7 | 3.45 | 95 |
| Layer 1 — + Floating PES Nominal Interest Alignment (2.45% Nom. PES (2025) 09 Lock) | 45,190 | 31.29 | 31.29 | 0.00 | 51.0 | 6.36 | 0.85 | 7.21 | 84.2 | 3.35 | 92 |
| Layer 2 — + Statutory Public Trust PBSA (Split-Spec S.11001 SPTSA £83,059/bed, 2.45% Nom. PES Rail) | 35,239 | 27.28 | 27.28 | 0.00 | 57.2 | 4.33 | 0.85 | 5.18 | 85.6 | 2.41 | 66 |
| Layer 3 — + Net TRAC Fees & Priority/Clinical/STEM Grants (Choice B — Final Package, REF-FREM-40) | 38,925 | 29.50 | 29.50 | 0.00 | 55.2 | 5.17 | 2.77 | 7.94 | 81.8 | 3.69 | 101 |
| Memo — Live Plan 2 (2026-27 £29,385/£52,885 Freeze to Apr 2030, 6.00% Nom. Cap) | 52,000 | 38.33 | 52.80 | +14.47 | 19.3 | 8.97 | 0.85 | 9.82 | 81.2 | 4.57 | 125 |

*Unified 14-Subject Cohort (75,000 borrowers; 450,000 entrants; floating 2.45% nominal PES (2025) 09):* Plan 5 Mean Borrowing = £45,190, DfE RAB = 32.33%, ONS D.99 = 30.30%. Surviving Full-Repayer RAB: Layer 1 = 0.00%, Layer 3 = 0.00%. Constant Clinical Ledgers isolated outside Core HE Subsidy: NHS LSF = £0.68bn, DHSC Tariffs = £1.75bn. GraT Core Tax Share = 53.5% vs Non-GraT 46.5% across 36.5m adults.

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

### Table 3B: Unified 14-Subject LEO and Net TRAC Matrix Under Layer 3 (REF-FREM-40, Choice B, 2.45% Nominal PES)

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

*Exact Reconciliation:* Entrants = **450,000** | Weighted Net TRAC = £13,110/yr = Fee (£11,240) + Uni Grant (£1,870) (£0.00 deficit) | Table 3B RAB (29.50%) vs Table 3 Layer 3 RAB (29.50%) = **0.00pp** residual.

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

*Upper-Bound Health Co-Investment Memo:* REF-FREM-SPA saves **£0.59bn/cohort** vs REF-FREM-40 (earmarked for ages 60+ preventative NHS/occupational health).

### Table 3D: Per-Course-Completion-Head Lifetime Funding Decomposition Under Layer 3 (REF-FREM-40, Choice B, Constant 2026 Prices)

| Subject Group | Study Years | Lease Weeks | Direct Uni Grant (£) | Living, Utility and Starter Pack (£) | Non-Repayable Grants Total (£) | Loan Write-Off RAB Subsidy (£) | Expected Student Repaid (£) | Total Course Funding (£) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1. Medicine and Dentistry | 5.0 | 52 | 37,675 | 26,878 | 64,553 | 13,913 | 58,242 | 136,708 |
| 2B. Engineering and Tech — 4-Yr MEng | 4.0 | 40 | 13,760 | 17,518 | 31,278 | 9,145 | 42,555 | 82,978 |
| 4B. Phys., Math and Nat. Sci. — 4-Yr Int. Master's | 4.0 | 40 | 11,800 | 17,518 | 29,318 | 9,133 | 42,569 | 81,020 |
| 11. Nursing and Midwifery | 3.0 | 52 | 26,910 | 16,267 | 43,177 | 4,720 | 16,787 | 64,684 |
| 12. Allied Health Professions (ex-Nursing) | 3.0 | 52 | 24,555 | 16,267 | 40,822 | 5,350 | 18,379 | 64,551 |
| 2A. Engineering and Tech — 3-Yr BEng or BSc | 3.0 | 40 | 10,320 | 13,226 | 23,546 | 7,072 | 31,939 | 62,556 |
| 4A. Sciences and Biosciences — 3-Yr BSc | 3.0 | 40 | 8,850 | 13,226 | 22,076 | 8,951 | 29,615 | 60,642 |
| 10. Creative Arts, Design and Perf. Arts | 3.0 | 40 | 0 | 13,226 | 13,226 | 23,481 | 21,462 | 58,168 |
| 9. Humanities, History and Languages | 3.1 | 40 | 0 | 13,655 | 13,655 | 12,824 | 28,239 | 54,719 |
| 3. Computing | 3.1 | 40 | 2,418 | 13,655 | 16,073 | 10,003 | 28,544 | 54,621 |
| 6. Business and Management | 3.0 | 40 | 0 | 13,226 | 13,226 | 10,810 | 27,782 | 51,817 |
| 8. Social Sciences and Psychology | 3.0 | 40 | 0 | 13,226 | 13,226 | 13,508 | 24,822 | 51,556 |
| 5. Economics (Standalone) | 3.0 | 40 | 0 | 13,226 | 13,226 | 4,611 | 33,713 | 51,550 |
| 7. Law | 3.0 | 40 | 0 | 13,226 | 13,226 | 8,484 | 26,135 | 47,845 |

*Source: Project DELTA Fiscal Model v0.6.0 (`student_finance.py`). Per course completer across all 14 subject groups, sorted descending by Total Course Funding. Non-Repayable Grants combine Choice B Direct University Teaching Grants over full course length, steady-state 68-32 SPTSA/parental living and 19°C utility grants (52-week clinical placement leases for Medicine, Nursing, and Allied Health; 40-week leases otherwise), and the universal £350 Rail 1 Starter Pack voucher. Loan Write-Off RAB Subsidy plus Expected Student Repaid equals Blended Mean Debt exactly within £1 across all 14 subject groups (cohort mean under 9% income-contingent repayment; individual outcomes vary around the mean).*

## 4. RP-2 SPTSA 50-Year Split-Spec S.11001 Capital and Declining-Debt Milestones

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

## 5. RP-3 Mortgage Protection ICR Summary (Option 2B Primary Lead — Model v0.5.0)

- **Volume:** **116,797** Gate 1 annual claims (1-month wait, cliff-free Architecture C savings gate, 62% voluntary opt-in take-up; 100% eligible cap: 188,382 / £967.5m) plus **6,600** Gate 2 refinancing-shock backstop claims (£33.9m gross) = **123,397 Dual-Gate claims** (£633.7m gross). Separate one-off 12-month transitional legacy arrears rescue window: **36,196 to 47,608** households (£426.8m to £567.1m gross; £53.3m to £70.5m Managed OBC).
- **Outlay and Recovery (`PES (2025) 09` 2.45% nominal capped stochastically at UK CPI; 1.79% mean effective rate):** Mean advance **£5,136** over **6.6** months | Gate 1 gross lending: **£599.8m/yr** | Recoverable F.4 asset: **£566.4m** (**94.43%** PV) | Ex-admin RAME D.99 impairment: **£33.4m** (**5.57%** ex-admin RAB) | Full nominal repayment: **99.9%**.
- **All-In Net Fiscal Cost (incl. Lean Civic Infrastructure — £49.3m Managed OBC PV RDEL admin plus £8.0m 10-yr IT CDEL amortisation):** Gate 1 **£78.5m Base / £90.7m Managed OBC** (15.12% all-in Managed OBC RAB); Dual-Gate **£82.7m Base / £95.3m Managed OBC**. Green Book Oct 2026 STPR CBA memo (3.0% real / 5.06% nominal): **£192.3m** all-in CBA equivalent (77.49% PV / 22.51% ex-admin RAB / **8.44%** 1-yr whole-of-gov TA hurdle).
- **Ledger 2 TA Break-Even Hurdles (Gate 1 Managed OBC £90.7m):** **3.98%** (4,650 cases at £19,500 1-yr whole-of-gov net TA) | **7.07%** (8,252 cases at £10,987 LA-only) | **1.99%** (2,325 cases at £39,000 2-yr modal family stay).
- **Workflow and Repayment Rail:** 48-hour GOV.UK One Login digital workflow using a neutral **Lender Verification Token**, uninterrupted Months 1 to 18 full C&I (`Status 0` CRA reporting; 30-month combined Mortgage Charter stacking), HMRC RTI-verified variable Direct Debit (3% on £24,500 to £45,000, 6% above £45,000, DWP DEA backstop only) with an **11% Combined Undergraduate-ICR Stacking Cap**, £10,000 protected borrower equity floor, and 36-month senior-bank principal clawback.
- **Reconciler Boundary and Modular Funding Note:** Consolidated Tables 1 and 1A retain the legacy £0.04bn reconciler placeholder to preserve exact parity with `RP-3` Table 4.2's modular funding pathways (6.0% of Incremental HMRC Tax-Gap Compliance or absorption inside Portfolio A+ £830.0m / Portfolio B £570.0m Year 5 surpluses). Absorbing the incremental +£0.05bn directly into Table 1 leaves Portfolio A+ (-£0.79bn, still -£0.8bn rounded) and Portfolio B (-£0.53bn) firmly in Year 5 current-budget surplus.

## 6. Ledger 2 — Conditional Prevention Pathways (Not Credited in Ledger 1; TA Capped at £2.93bn MHCLG RO4)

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

## 7. Non-Monetised Time-Poverty and Civic-Capacity Streams (Unaggregated)

| Unaggregated Civic-Capacity Stream | Low (m hrs/yr) | Central (m hrs/yr) | High (m hrs/yr) | Ledger 1 Credit (£bn) |
|---|---:|---:|---:|---:|
| Household Coping, Budgeting & Welfare Administration Time | 420 | 980 | 1,600 | 0.0 |
| Food Bank & Voluntary Sector Volunteer / Paid Staff Effort | 1.2 | 3.5 | 6.8 | 0.0 |
| MPs & Constituency Office Welfare/Housing Casework Hours | 0.45 | 1.2 | 2.1 | 0.0 |
