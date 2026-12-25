# Project DELTA Model v0.5.2 — Locked RP-3 Mortgage Protection Tables

> **Provenance:** Auto-generated deterministically by `src/delta_engine/mortgage_arrears.py` from `config/rp3_mortgage_v050.yaml` (`N = 40,000` stratified 10-decile paths, NumPy CRN seed `20261211`, UK mortgaged stock `8,700,000`). Formatted via `src/delta_engine/table_formatter.py` under `config/presentation_standards.yaml` v1.3. Zero hand-edited figures. `RP-1`, `RP-2`, `RP-4`, and `v0.4.1` locked outputs remain strictly isolated.

## PROSE AND TABLE DRAFTING CONTRACT (Auto-Generated from `config/presentation_standards.yaml` v1.3)

> **Mandatory Drafting and Verification Rules for All Downstream Research Papers (RP) and Policy Papers (PP):**
> 1. **Fiscal Table Sign Convention (`borrowing_impact`):** Positive (`+`) increases public sector borrowing or debt; negative (`-`) reduces borrowing or debt (surplus or saving). Every borrowing-impact table (`F1`, `F2`) carries an explicit bold **Sign convention** banner. Units (£ billion, constant 2026 prices) appear once in titles or column headers, never repeated inside numeric cells.
> 2. **Zero vs. Negligible, Subset Discipline and Cell Hygiene:** Exact structural zeros display as `0.0` (signed zeros `+0.0`, `+0.00`, `-0.0`, `-0.00` are banned); non-zero flows with `0 < |x| < 0.05bn` display as `neg`. Strictly one datum per cell; all numeric columns right-aligned (`---:`); reserve indented `of which:` strictly for additive subsets and use `Memo:` for excluded or sensitivity lines; zero `&` or word slashes in headers.
> 3. **CBG 2026-27 Budgeting Standard (`CBG_2026_27`):** Classify departmental budgets strictly under `RDEL`, `CDEL`, `RAME` (student-loan impairments and depreciation), and `CAME`. Legacy `RF RDEL` terminology is prohibited.
> 4. **Prose Numeracy, Complementary Rounding and Zero Inline Monospace (RP Mode vs. PP Mode):** Maximum **3 distinct numerical figures per sentence** across prose. Leading `+` or `-` signs are banned in prose (write "reduces borrowing by £1.6 billion" or "surplus of £0.2 billion"). Use `to` for numeric ranges and `and` instead of `&`. Complementary `.5%` shares must sum cleanly to 100% (retain 1 d.p., e.g. 53.5% and 46.5%, never 54% and 47%). In **Policy Papers (`PP-*`)**, inline monospace backticks are banned (use plain-English display aliases: portfolio_a_plus -> Portfolio A+, portfolio_b -> Portfolio B, portfolio_a -> Portfolio A, split_spec_s11001_v040 -> Split-Spec S.11001 SPTSA) and shorthand ("per yr", "/yr", "Yrs ") is prohibited; round prose macro £bn to nearest £0.1 billion or £1 billion, modelled percentages to whole numbers (except complementary .5% pairs), and per-person or per-bed figures to 2 significant figures or nearest £100/£500, while preserving exact statutory anchors (statutory tuition fee caps and thresholds (£9,790, £25,000, £4,500, £5,500); fixed SPTSA weekly rents (£127.50/week, £172.50/week); HM Treasury PES nominal rate (2.45%); official provider counts (136 deficit, 73 at-risk, 15 acute)) and keeping all PP tables at exact locked model values for 1:1 CTRL-F reconciliation into RPs.
> 5. **Mandatory Cross-Basis Footnotes, OBR Headroom Anchors and Verbatim Notice:** Whenever both DfE FReM RAB and ONS D.99 capital transfer appear, or pre-tax standalone PSNW and consolidated post-tax PSNW appear, add an explicit reconciliation footnote. Whenever fiscal-rule headroom is cited, anchor explicitly to the OBR October 2026 £15.0 billion Stability Rule headroom and £24.0 billion Investment Rule headroom. Every RP and PP must include the verbatim Independent Commission Notice.
> 6. **Authorial Voice, Non-Partisan Guardrail and Dual-Ledger Firewall (`independent_analyst`):** Prefer "this paper proposes / modelling indicates / is designed to"; avoid "Project DELTA fixes / PP-2 legislates / guarantees". Political-party attribution tables are prohibited (`ban_political_party_attribution_tables: true`); map scrutiny strictly to neutral analytical lenses. Enforce **£0.0 billion unverified prevention or HMO-release credits in Ledger 1** across all primary funding scorecards.
> 7. **Dual-Output Visuals Standard:** Produce every chart in dual mode—exact locked JSON specs (`ppX_charts_spec.json` for Astro/MDX Chart.js) plus 300 DPI static PNGs on plain `#FFFFFF` backgrounds with strictly single-axis panels (zero dual-axis charts) using the UK Government Analysis Function accessible palette.

### Table 5: RP-3 Option 2B Headline Dual-Ledger Scorecard (Primary Lead)

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ million per year, constant 2026 prices (HM Treasury PES (2025) 09 FReM 2.45% nominal) unless stated.

| Scorecard Line Item (CBG 2026-27 Control) | Ledger 1 Base (£m) | Ledger 1 Managed OBC (£m) | Memo or Rate |
|---|---:|---:|---|
| Gross Annual Shocked UK Mortgaged Households (Gate 1) | — | — | 400,209 households |
| Annual RP-3 Claims (1-Month Wait, Arch C, 62% Voluntary Take-Up) | — | — | 116,797 claims (100% cap: 188,382) |
| Mean Loan Advance per Claimant (Mean Paid Spell) | — | — | £5,136 over 6.6 months |
| Gross Annual RP-3 Loan Outlay (F.4 Financial Asset plus D.99) | 599.8 | 599.8 | 100.0% of cohort advance |
|   of which: Recoverable F.4 Financial Asset (PES 2.45% PV) | 566.4 | 566.4 | 94.43% PV recovery |
|   of which: Ex-Admin Loan RAB Impairment (RAME D.99 PSNI) | +33.4 | +33.4 | 5.57% ex-admin FReM RAB |
| Operational Origination and RTI Servicing Admin (RDEL PV) | +41.1 | +49.3 | +20% Managed OBC uplift |
| IT Platform Capital Amortisation Memo (10-Year CDEL Equivalent) | +4.0 | +8.0 | £40.0m Base to £80.0m OBC |
| Unverified Temporary Accommodation Savings Credit (Ledger 1) | 0.0 | 0.0 | Hard Dual-Ledger Firewall |
| Unverified DWP SMI Admin Offset Credit (Ledger 1) | 0.0 | 0.0 | Hard Dual-Ledger Firewall |
| Total All-In Annual Net Fiscal Cost (PSNB Impact, Gate 1) | +78.5 | +90.7 | 15.12% all-in Managed OBC RAB |
| Memo: Gate 2 Refinancing-Shock Backstop (6,600 Annual Claims) | +4.2 | +4.7 | £33.9m gross outlay |
| Memo: Combined Dual-Gate All-In Annual Net Fiscal Cost | +82.7 | +95.3 | 123,397 combined claims |
| Memo: Ledger 2 Break-Even vs 1-Year Whole-of-Gov TA (£19,500) | — | — | 4,650 cases (3.98% of claims) |
| Memo: Ledger 2 Break-Even vs 1-Year LA-Only TA (£10,987) | — | — | 8,252 cases (7.07% of claims) |
| Memo: Ledger 2 Break-Even vs 2-Year Modal Family TA (£39,000) | — | — | 2,325 cases (1.99% of claims) |

*Source: Project DELTA Model v0.5.2 (RP-3 parameter registry, N = 40,000, seed 20261211). Option 2B applies a 1-month waiting period (62% voluntary opt-in take-up; 100% eligible ceiling = 188,382 claims / £967.5m), cliff-free Architecture C savings gate, Months 1 to 6 full contractual C&I support, Months 7 to 18 equity-backed full C&I support with voluntary borrower-elected IO at Month 6, full floating 2.45% PES interest capped stochastically at UK CPI (BoE/OBR 2.00% mean, 1.00pp SD, floored at 0.00%; mean effective rate 1.79%), 11% combined UG-ICR stacking cap, £10,000 borrower equity floor, and 36-month bank principal clawback covering Months 1 to 18 principal. Property sale costs retained at 3.0% for T19 parity (2.5% conveyancing sensitivity logged in config). Steady-State Stock & Live-Gilt D.41 Carry Memo: across 1,103,484 active steady-state loans (mean active balance £5,690), gross active loan stock stabilises at £6.28bn (recoverable F.4 balance-sheet asset £5.93bn matched pound-for-pound in PSNFL/PSNW). Against live late-2026 gilt yields (4.5% to 5.3%, 4.75% midpoint minus 1.79% mean borrower accrual = 2.96pp spread), indicative steady-state cash D.41 debt-interest carry is £185.6 million per year before higher recent gilt yields roll into HM Treasury's 10-year backward-looking PES average (lifting floating borrower interest smoothly up to the UK CPI cap).*

> **Statutory Sequencing Design Note (30-Month Mortgage Charter Stacking — Outside Cash-Flow Model):** Because RP-3 maintains 100% on-time contractual servicing (Status 0) for up to 18 months, a borrower's first missed contractual mortgage payment cannot occur before Month 19. Consequently, the existing voluntary **12-month HM Treasury Mortgage Charter repossession moratorium** (~97% UK market coverage, reinforced by binding FCA MCOB 13 rules and the statutory Pre-Action Protocol, with optional primary-Act codification for the remaining ~3% non-signatory lenders) stacks sequentially on top of RP-3 to deliver **30 months (2.5 years)** of continuous housing protection before forced repossession.

### Table 5A (Part 1): 10-Decile Distributional Matrix — Option 2B Primary Lead (Full 2.45% PES Capped at CPI)

| Income Decile | Annual Claims | Mean Advance (£) | Gross Outlay (£m) | RTI PV (%) | Equity Sale PV (%) | FReM RAB (%) | Full Nominal Repay (%) | Median Clearance (Years) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| D1 | 5,964 | 3,544 | 21.1 | 0.8 | 89.7 | 9.48 | 99.9 | 15.0 |
| D2 | 8,840 | 3,746 | 33.1 | 3.8 | 86.9 | 9.34 | 100.0 | 14.0 |
| D3 | 12,326 | 3,943 | 48.6 | 9.6 | 81.8 | 8.61 | 99.9 | 11.0 |
| D4 | 13,803 | 4,262 | 58.8 | 19.3 | 73.2 | 7.50 | 99.9 | 10.0 |
| D5 | 14,068 | 4,349 | 61.2 | 28.8 | 64.9 | 6.38 | 99.8 | 8.0 |
| D6 | 13,412 | 4,845 | 65.0 | 37.8 | 56.6 | 5.59 | 99.8 | 6.0 |
| D7 | 14,484 | 5,220 | 75.6 | 46.9 | 48.0 | 5.17 | 99.7 | 5.0 |
| D8 | 13,420 | 5,456 | 73.2 | 51.8 | 43.8 | 4.42 | 99.9 | 4.0 |
| D9 | 11,684 | 6,757 | 78.9 | 55.3 | 41.3 | 3.35 | 100.0 | 3.0 |
| D10 | 8,795 | 9,576 | 84.2 | 70.0 | 27.1 | 2.83 | 100.0 | 2.0 |
| UK Weighted Total | 116,797 | 5,136 | 599.8 | 39.3 | 55.2 | 5.57 | 99.9 | 6.0 |

*Source: Project DELTA Model v0.5.2 (N = 40,000, 4,000 paths per decile). Equity Sale PV (%) includes 36-month bank principal clawback recovery. FReM RAB (%) is ex-admin loan impairment discounted at 2.45% nominal PES (2025) 09.*

### Table 5A (Part 2): 10-Decile Distributional Matrix — Option 2A Sensitivity (Tiered 0.00% Core and 2.45% Upper)

| Income Decile | Annual Claims | Mean Advance (£) | Gross Outlay (£m) | RTI PV (%) | Equity Sale PV (%) | FReM RAB (%) | Full Nominal Repay (%) | Median Clearance (Years) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| D1 | 5,964 | 3,544 | 21.1 | 0.8 | 69.6 | 29.66 | 99.9 | 15.0 |
| D2 | 8,840 | 3,746 | 33.1 | 3.5 | 67.6 | 28.87 | 100.0 | 14.0 |
| D3 | 12,326 | 3,943 | 48.6 | 8.8 | 64.6 | 26.57 | 99.9 | 11.0 |
| D4 | 13,803 | 4,262 | 58.8 | 17.8 | 59.2 | 23.02 | 99.9 | 9.0 |
| D5 | 14,068 | 4,349 | 61.2 | 26.7 | 53.3 | 19.96 | 99.8 | 8.0 |
| D6 | 13,412 | 4,845 | 65.0 | 35.1 | 47.3 | 17.55 | 99.8 | 6.0 |
| D7 | 14,484 | 5,220 | 75.6 | 43.8 | 40.6 | 15.60 | 99.7 | 5.0 |
| D8 | 13,420 | 5,456 | 73.2 | 48.7 | 38.0 | 13.23 | 99.9 | 4.0 |
| D9 | 11,684 | 6,757 | 78.9 | 52.8 | 36.6 | 10.59 | 100.0 | 3.0 |
| D10 | 8,795 | 9,576 | 84.2 | 67.3 | 24.7 | 7.99 | 100.0 | 2.0 |
| UK Weighted Total | 116,797 | 5,136 | 599.8 | 37.1 | 45.8 | 17.08 | 99.9 | 6.0 |

*Source: Project DELTA Model v0.5.2 (exact Common Random Numbers against Part 1). Option 2A charges 0.00% nominal on advances up to the decile Regional P75 cap and 2.45% PES above P75; higher FReM RAB reflects the 2.45% real-time interest concession on core advances.*

### Table 5B: HM Treasury Green Book IT Capital, Operational Administration and Optimism Bias Schedule

| Cost Component (CBG 2026-27 Control) | Base Estimate (£m) | Managed OBC (£m) | Unmitigated Upper (£m) | Green Book Basis or Benchmark |
|---|---:|---:|---:|---|
| IT Build Capital Years 0 to 2 (One-Off CDEL) | 40.0 | 80.0 | 120.0 | +100% Managed OBC; +200% Equipment Upper |
| Memo: 10-Year Software Lifecycle Amortisation | 4.0 | 8.0 | 12.0 | Linear 10-year IT lifecycle equivalent per year |
| Annual Claim Origination Admin (RDEL, £60 per claim) | 7.0 | 8.4 | 9.9 | One Login, AISP, Token API, Land Reg, Hub |
| Annual Steady-State RTI Servicing Admin (RDEL, £38 per loan) | 41.9 | 50.3 | 59.1 | SLC ARA 2025-26: £35.26 cash / £38.30 DEL |
| Total Steady-State Annual Admin (RDEL Cash) | 48.9 | 58.7 | 69.0 | +20% Managed OBC; +41% Outsourcing Upper |
| Cohort-PV Origination and Servicing Admin (RDEL at 2.45% PES) | 41.1 | 49.3 | 57.9 | 1,103,484 steady-state active loans |
| Ex-Admin Loan RAB Impairment (RAME D.99 PSNI) | 33.4 | 33.4 | 33.4 | 5.57% of £599.8m gross outlay |
| All-In Annual Net Fiscal Cost (Loan RAB plus PV Admin plus IT Amort) | 78.5 | 90.7 | 103.3 | 15.12% Managed OBC all-in RAB |
| Memo: IT Build Works-Duration Optimism Bias | — | — | — | +54% upper duration bound (24m to 37m) |
| Memo: DWP Live SMI Cash Outlay Comparator (2024-25 ARA) | 46.4 | 46.4 | 46.4 | ~14,500 active loans; £0.0m offset credited |
| Memo: Unverified DWP SMI Admin Offset Credited in Ledger 1 | 0.0 | 0.0 | 0.0 | Hard Dual-Ledger Firewall |

*Source: HM Treasury Green Book (October 2026) Supplementary Optimism Bias Guidance (Equipment and Development +200% upper / +100% Managed OBC; Outsourcing and Operational +41% upper / +20% Managed OBC; Works Duration +54%); SLC Annual Report and Accounts 2025-26 (£35.26 cash RDEL / £38.30 total DEL per borrower); DWP ARA 2024-25 (£46.4m SMI cash outlay).*

### Table 5C: Policy Architecture, Waiting-Period, Interest-Rate and Discount-Curve Sensitivity Matrix

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ million per year, constant 2026 prices (Common Random Numbers, N = 40,000) unless stated.

| Scenario or Sensitivity | Annual Claims | Gross Outlay (£m) | Nominal Rate (%) | Ex-Admin RAB (%) | Ex-Admin RAB (£m) | Managed All-In Cost (£m) | Full Repay (%) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Option 2B Primary Lead (1m Wait, 62% Take-Up, 2.45% PES <= CPI) | 116,797 | 599.8 | 1.79 | 5.57 | +33.4 | +90.7 | 99.9 |
| Option 2A Sensitivity (1m Wait, 62% Take-Up, 0% Core and 2.45% Upper) | 116,797 | 599.8 | 0.00 | 17.08 | +102.5 | +159.1 | 99.9 |
| Option 1 Low-Strict (1m Wait, 62% Take-Up, <£6k Gate, M7-12 P75, 4%) | 85,326 | 374.6 | 1.79 | 5.62 | +21.1 | +67.4 | 99.9 |
| Option 3 Universal 0-Day (0d Wait, 55% Take-Up, Uncapped, 3/6/8%) | 147,841 | 620.5 | 0.00 | 16.79 | +104.2 | +171.5 | 99.9 |
| Wait Sensitivity: Option 2B at 0-Day Wait (55% Take-Up) | 147,841 | 619.8 | 1.79 | 5.48 | +33.9 | +102.1 | 99.9 |
| Wait Sensitivity: Option 2B at 3-Month Wait (70% Take-Up) | 90,732 | 540.6 | 1.79 | 5.62 | +30.4 | +77.7 | 99.9 |
| Capacity Stress Test: Option 2B at 100% Eligible Take-Up | 188,382 | 967.5 | 1.79 | 5.57 | +53.9 | +141.3 | 99.9 |
| Self-Financing Spread Sensitivity (PES +100 bps, Exceeds 2.0% CPI Target) | 116,797 | 599.8 | 3.45 | -9.66 | -57.9 | 0.0 | 99.9 |
| Discount Sensitivity: Option 2B at 3.64% PES Provisions ST | 116,797 | 599.8 | 1.79 | 14.14 | +84.8 | +142.1 | 99.9 |
| Discount Sensitivity: Option 2B at 4.22% PES Provisions MT | 116,797 | 599.8 | 1.79 | 17.77 | +106.6 | +163.9 | 99.9 |
| CBA Memo: Option 2B at Green Book STPR (3.0% Real, 5.06% Nom) | 116,797 | 599.8 | 1.79 | 22.51 | +135.0 | +192.3 | 99.9 |
| Stress Test: -15% Year-1 HPI Crash (With 36m Bank Clawback) | 116,797 | 599.8 | 1.79 | 6.40 | +38.4 | +95.7 | 98.8 |
| Stress Test: -15% Year-1 HPI Crash (Without Bank Clawback) | 116,797 | 599.8 | 1.79 | 6.52 | +39.1 | +96.3 | 98.8 |
| Stress Test: Joint Recession (1.5x Shock Inflow plus -15% Year-1 HPI Crash) | 175,195 | 899.8 | 1.79 | 6.40 | +57.6 | +139.5 | 98.8 |
| Rejected Sensitivity: Mandatory M7-18 IO Switch (LTV > 85% Only) | 116,749 | 598.1 | 1.79 | 5.57 | +33.3 | +90.6 | 99.9 |
| Rejected Sensitivity: Blanket M7-18 IO Switch (All Claimants, SMI-Style) | 115,541 | 510.3 | 1.79 | 5.40 | +27.6 | +84.0 | 99.9 |
| Memo: Live SMI Structural Comparator (3m UC Wait, 4.50%, 0% RTI) | 69,017 | 348.7 | 4.50 | -32.88 | -114.6 | -68.0 | 99.9 |

*Source: Project DELTA Model v0.5.2. Nominal Rate (%) reports the mean effective core-tier accrual rate (under Option 2B, the lower of 2.45% PES and annual UK CPI with stochastic UK CPI anchored to BoE/OBR 2.00% mean and 1.00pp SD averages 1.79% nominal; Option 2A and Option 3 charge 0.00% on core advances up to P75 and the lower of 2.45% and annual UK CPI above P75). Voluntary opt-in take-up is calibrated to 55% (0-day wait), 62% (1-month wait lead), and 70% (3-month wait), with the 100% Capacity Stress Test showing full statutory eligibility (188,382 claims, £967.5m gross outlay). The Self-Financing Spread solver converges at 3.45% nominal (+100 bps above 2.45% PES; Managed All-In Cost = -£0.03m), breaching the 2.00% BoE/OBR CPI target and confirming why Option 2B funds lean RDEL civic infrastructure directly. Under the -15% Year-1 HPI crash, the 36-month bank principal clawback recovers £0.7m of PV write-offs (cutting ex-admin RAB from 6.52% to 6.40%). Under the Joint Recession stress test (1.5x involuntary shock inflow coinciding with -15% Year-1 HPI crash and active clawback), annual claims scale to 175,195 (£899.8m gross outlay), full nominal repayment holds at 98.8%, and Managed All-In Cost remains tightly bounded at £139.5m (ex-admin RAB £57.6m absorbing cleanly inside demand-led RAME without squeezing RDEL caps). Steady-state gross active loan stock stabilises at £6.28bn (recoverable F.4 asset £5.93bn; indicative live-gilt D.41 carry £185.6 million per year at 4.75% gilt midpoint).*

### Table 5D: Where Does the Subsidy End Up? — Economic Incidence and Counterfactual Comparison

| Programme or Subsidy Incidence Component | Annual Fiscal Cost (£m) | Cost per Household (£) | Share of RP-3 Option 2B (%) | Economic Destination and Recoverability |
|---|---:|---:|---:|---|
| RP-3 Option 2B Total Managed OBC Net Fiscal Cost | 90.7 | 776 | 100.0 | 94.4% of gross loan outlay recovered in PV |
|   of which: Lean Non-Profit Public Civic Infrastructure (IT plus RDEL) | 57.3 | 490 | 63.2 | Digital verification, Land Reg, HMRC RTI servicing |
|   of which: Borrower Protection Loan RAB (CPI Cap and £10k Equity Floor) | 33.3 | 285 | 36.7 | Non-recourse equity shield and CPI cap protection |
|   of which: Post-Clawback Residual Lender Principal Exposure | 0.1 | 1 | 0.1 | Capped by 36-month 100% bank principal clawback |
| Memo: RP-3 Option 2A (Tiered 0.00% Core and 2.45% Upper) | 159.1 | 1,362 | — | Higher borrower interest subsidy; 0% core rate |
| Counterfactual: English Temporary Accommodation (1-Year Whole-of-Gov) | 2,609.0 | 19,500 | — | £2,930m gross, of which £1,780m nightly-paid and B&B; £1,470m council General Fund net; 0.0% recovered |
| Counterfactual: English Temporary Accommodation (2-Year Modal Family) | — | 39,000 | — | 0.0% recovered; 50.2x RP-3 unit cost; private B&B landlords |
| Counterfactual: UC Local Housing Allowance (Private-Landlord Grant) | — | 11,400 | — | 0.0% recovered; permanent non-repayable landlord transfer |

*Source: Project DELTA Model v0.5.2 and MHCLG 2025/26 RO4 Temporary Accommodation statistics. RDEL administration is scored strictly as lean non-profit public civic infrastructure required to operate repayable household liquidity (never framed as an employment or job-creation stimulus). Under Option 2B, per-household Exchequer net fiscal cost is 25.1x lower than 1 year in English Temporary Accommodation and 50.2x lower than a 2-year modal family TA stay. English TA whole-of-government net spend (£2,609.0m, matching £19,500 per household-year across ~133,800 average TA households) reflects £2,930m gross expenditure (of which £1,780m nightly-paid and B&B) and £1,470m council General Fund net, with 0.0% recovered. Component shares are rounded independently to 1 d.p.*

### Table 5E: Rejected Interest-Only Switch Audit — Borrower Lifetime Bank-Interest Penalty and Macro Fiscal Trade-Off

| Borrower Amortisation Audit or Macro Fiscal Metric | UK 95% LTV FTB (£280k Home) | London 95% LTV FTB (£466k Home) | Analytical Interpretation |
|---|---:|---:|---|
| Initial Senior Mortgage Loan at 5.88% over 30 Years (£) | 266,000 | 442,700 | 95% LTV late-2026 2-year fixed FTB benchmark |
| Contractual Monthly C&I Payment vs M7 to 18 IO Payment (£) | 1,574.34 | 2,620.15 | Forced IO drops monthly flow to £1,295.34 UK and £2,155.81 London |
| Months 7 to 18 RP-3 Advance: Uninterrupted Full C&I (£) | 18,892 | 31,442 | 100% contractual servicing; zero contract modification |
| Months 7 to 18 RP-3 Advance: Forced Interest-Only Switch (£) | 15,544 | 25,870 | Halts equity paydown completely across Months 7 to 18 |
| Months 7 to 18 Senior Principal Swapped Under Full C&I (£) | 3,440 | 5,725 | 1-for-1 swap from 5.88% bank debt into 1.79%-mean ICR debt |
| Extra Commercial Bank Interest Paid During Months 7 to 18 (£) | 92 | 153 | Immediate deadweight interest from frozen Month-6 balance |
| Combined Month-18 Household Debt Under Full C&I (£) | 289,253 | 481,399 | Senior bank plus RP-3 principal; lower than IO by extra M7-18 interest |
| Combined Month-18 Household Debt Under Forced M7 to 18 IO (£) | 289,344 | 481,552 | Identical principal burden plus frozen-balance bank interest |
| Permanent Month 19 to 360 Monthly Bank Payment Hike (£) | +20.76 | +34.54 | Re-amortised across remaining 342 months at 5.88% |
| Total Extra Month 19 to 360 Commercial Bank Payments (£) | 7,098 | 11,814 | 342-month payment hike transferred to commercial lender |
|   of which: Deferred M7 to 18 Senior Principal Repaid Late (£) | 3,440 | 5,725 | Principal left on 5.88% senior loan instead of swapped |
|   of which: Pure Extra M19 to 360 Commercial Bank Interest (£) | 3,659 | 6,089 | Compounded commercial interest surcharge on frozen balance |
| Total Pure Extra Lifetime Commercial Bank Interest M7 to 360 (£) | 3,750 | 6,242 | Pure extra interest paid to bank (M7-18 plus M19-360) |
| Total Extra Lifetime Cash Paid to Commercial Bank M7 to 360 (£) | 7,190 | 11,966 | Combined M7-18 extra interest plus M19-360 payment hike |
| Months 1 to 18 RP-3-Funded Principal Clawback Base (£) | 5,085 | 8,464 | 100% rebated by bank on negative-equity write-off within 36m |
| Memo: Macro Managed OBC Delta — Mandatory M7 to 18 IO Above 85% LTV (£m) | -0.1 | — | Outlay delta -£1.8m; negligible Exchequer saving vs FTB penalty |
| Memo: Macro Managed OBC Delta — Blanket M7 to 18 IO All Claimants (£m) | -6.6 | — | Outlay delta -£89.5m; halts equity paydown and forces contract modification |

*Source: Project DELTA Model v0.5.2 (Model v0.5.0 borrower amortisation audit and Table 5C Common Random Numbers, N = 40,000, seed 20261211). Compares Option 2B Primary Lead (uninterrupted full C&I across Months 1 to 18) against a 12-month forced Interest-Only switch in Months 7 to 18 on 95% LTV First-Time Buyer mortgages at 5.88% over 30 years. Row 2 reports exact contractual monthly C&I payments (£1,574.34 UK / £2,620.15 London). Under forced IO, the borrower incurs £7,098 UK (£11,814 London) in extra Month 19 to 360 bank payments (£3,440 UK / £5,725 London deferred principal plus £3,659 UK / £6,089 London extra M19 to 360 bank interest) and £92 UK (£153 London) in extra M7 to 18 bank interest, equalling £3,750 UK (£6,242 London) in pure extra lifetime interest transferred to commercial banks for a macro Managed OBC Exchequer difference of just -£0.1m per year (Mandatory >85% LTV IO) or -£6.6m per year (Blanket SMI-style IO).*

### Table 5F: One-Off Transitional Legacy Arrears Rescue Window and Day-1 Interim Bridge (Q3 2026 Stock Calibration)

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ million one-off cohort cost, constant 2026 prices (HM Treasury PES (2025) 09 FReM 2.45% nominal) unless stated.

| Transitional Legacy Rescue Line Item (CBG 2026-27 Control) | Central Transitional Stock (£m) | Upper Stress Stock (£m) | Stock Count, Rate or Governance Memo |
|---|---:|---:|---|
| Q3 2026 UK Homeowner Arrears Stock (2.5% or More of Balance) | — | — | 76,080 mortgages (0.87% of 8.71m stock) |
|   of which: Moderate to High Arrears Band (2.5% to 10.0%) | — | — | 47,840 accounts (26,560 in 2.5-5%; 13,220 in 5-7.5%; 8,060 in 7.5-10%) |
|   of which: Severe Legacy Arrears Band (Over 10.0%) | — | — | 28,240 accounts (690 quarterly BTL possessions excluded) |
| Rescued Legacy Households in One-Off 12-Month Cure Window | — | — | 36,196 Central (47.6%) to 47,608 Upper (62.6%) |
| Mean Cure plus Ongoing Bridge Advance (Within 18-Month Cap) | — | — | £11,793 Central to £11,913 Upper (£10,400 mod; £15,500 severe) |
| Gross One-Off Transitional Loan Outlay (F.4 Asset plus D.99) | 426.8 | 567.1 | 100.0% of one-off legacy cure and bridge outlay |
|   of which: Recoverable F.4 Financial Asset (92.00% Stressed PV) | 392.7 | 521.8 | Secured via subordinated charge; £0.0m PSNB impact |
|   of which: Stressed Ex-Admin Loan RAB Impairment (RAME D.99 PSNI) | +34.1 | +45.4 | 8.00% stressed FReM RAB (vs 5.57% steady-state) |
| Assisted-Digital Origination and PV Servicing Admin (RDEL Managed OBC) | +19.1 | +25.1 | £528.00 per claim (+20% OBC on £120 orig plus £320 PV serv) |
| Unverified Temporary Accommodation Savings Credit (Ledger 1) | 0.0 | 0.0 | Hard Dual-Ledger Firewall |
| Total One-Off Transitional Net Fiscal Cost (PSNB Impact, Managed OBC) | +53.3 | +70.5 | £1,471 Central to £1,481 Upper per rescued household |
| Memo: Share of Year 2 Incremental HMRC Tax-Gap Compliance (£600.0m) | — | — | 8.9% Central to 11.8% Upper (zero PP-2 overlap) |
| Memo: Share of OBR October 2026 Stability Rule Headroom (£15.0bn) | — | — | 0.36% Central to 0.47% Upper (Investment headroom £24.0bn) |
| Memo: Ledger 2 Break-Even vs 1-Year Whole-of-Gov TA (£19,500) | — | — | 2,731 cases (7.55%) Central; 3,616 cases (7.59%) Upper |
| Memo: Ledger 2 Break-Even vs 2-Year Modal Family TA (£39,000) | — | — | 1,366 cases (3.77%) Central; 1,808 cases (3.80%) Upper |
| Memo: Day-1 Urgent Interim Bridge Scope (Months 1 to 27) | — | — | 5,637 quarterly E&W claims; ~4,600 annual UK possessions via manual tokens |

*Source: Project DELTA Model v0.5.2 (transitional legacy arrears cohort module), calibrated to UK Finance Mortgage Arrears and Possessions Update Q3 2026 (12 November 2026: 76,080 homeowner mortgages in 2.5% or more arrears across 8.71m stock; 1,150 quarterly homeowner possessions; 690 BTL possessions excluded) and MoJ Mortgage and Landlord Possession Statistics Q3 2026 (5,637 E&W claims, 4,096 orders, 3,459 warrants, 1,122 bailiff repossessions, 52.0 weeks median). Central scenario assumes 55% take-up in 2.5% to 10.0% arrears (26,312 households) and 35% in over-10% arrears (9,884 households); Upper Stress assumes 70% (33,488 households) and 50% (14,120 households). All steady-state Tables 5 to 5E remain strictly isolated and unchanged.*
