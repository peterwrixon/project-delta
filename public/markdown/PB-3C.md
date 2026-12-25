# Project DELTA Policy Brief 3C: Fiscal Rules, Public Accounting and Green Book Delivery Briefing — ESA 2010 Partitioning, Optimism Bias and Stress Testing

**Functional Brief 3C of 4 (HM Treasury, OBR, ONS, IPA, NAO, and Independent Fiscal Think Tanks)**  
**Release Edition v3.0 | Open-Source Analytical Model v0.5.0 (62 of 62 Checks Passing) | Companion to Policy Paper 3 and Research Paper 3**

## Page 1 Shared Spine: Britain's Mortgage Protection Gap and the Proposed Option 2B Fix

> **Independent Commission Notice:** Project DELTA is an independent analytical research and policy-design workstream. No UK political party, government department, statutory regulator, or external research institute has commissioned, reviewed, or endorsed these papers. All comparisons against HM Treasury, OBR, ONS, or regulatory appraisal standards—and against published party manifestos or think-tank frameworks—reflect the author's independent analysis of publicly available documents as of December 2026. All underlying code, configurations, and automated verification tests are published openly for independent audit.

Across the United Kingdom, 8.7 million mortgaged households face the steepest refinancing adjustment in a generation without a functioning safety net. With Bank Rate at 4.00%, quoted two-year fixed mortgage rates sit between 5.3% and 6.0%. Between 2026 and 2029, 6.5 million UK households must refinance onto higher monthly repayments, while 76,080 homeowner mortgages are already in serious arrears. Yet existing protections have broken down: Support for Mortgage Interest (SMI) stalled at just 14,234 Great Britain households in May 2026, commercial mortgage payment insurance collapsed after the payment protection scandal, and English councils now spend £2.9 billion gross each year on emergency Temporary Accommodation.

Project DELTA Research Paper 3 proposes **RP-3 Option 2B**, a preventative two-tier mortgage bridge with earnings-linked repayment for working homeowners hit by sudden redundancy, acute sickness, or partner bereavement. After a one-month waiting period, a 48-hour digital workflow using GOV.UK One Login and a neutral Lender Verification Token would pay 100% of scheduled contractual capital and interest directly to the mortgage lender for up to 18 months. Keeping contractual payments on time preserves clean Status 0 credit files, avoids forced contract modifications, and allows the existing 12-month Mortgage Charter repossession moratorium to stack sequentially from Month 19 for 30 months of continuous housing stability.

Repayment would operate through progressive HMRC Real Time Information earnings deductions above £24,500—automatically capped at 2% while undergraduate student loans run—alongside voluntary property sales after a protected £10,000 borrower equity floor. Under this twin-engine design, modelling indicates 94.43% of gross advances are recovered in present value and 99.9% in nominal terms. Including full HM Treasury Green Book Outline Business Case contingency, steady-state net fiscal cost is £90.7 million per year (£776 per assisted family) across 116,797 Gate 1 claims. That unit cost is 25 times lower than one year in English Temporary Accommodation, and the proposed Act pairs steady-state cover with a Day-1 Urgent Interim Bridge plus a £53.3 million one-off transitional rescue for pre-enactment arrears households.

## National Accounts Partitioning, PES 2.45% Valuation and 10-Decile Recovery

Under Office for National Statistics European System of Accounts (ESA 2010) rules, every pound of proposed Option 2B lending is partitioned transparently at origination. Of £599.8 million in gross annual Gate 1 advances, 94.43% (£566.4 million) classifies as a recoverable F.4 financial asset. That financial asset increases gross cash financing temporarily but adds £0.0 million to Public Sector Net Borrowing (PSNB) or Public Sector Net Financial Liabilities (PSNFL). Only the remaining 5.57% (£33.4 million) scores upfront in Resource Annually Managed Expenditure (RAME) as an unrecoverable D.99 capital transfer hitting borrowing immediately.

Departmental Financial Reporting Manual (FReM) Resource Accounting and Budgeting (RAB) impairment reconciles 1:1 with the ONS upfront D.99 capital transfer because both evaluate expected cash recovery at HM Treasury's published PES (2025) 09 nominal rate of 2.45%. By contrast, the Green Book real Social Time Preference Rate (3.0% real, or 5.06% nominal equivalent, yielding £135.0 million) is quarantined strictly for Cost-Benefit Analysis. Across 1.10 million active steady-state loans, gross active loan stock stabilises at £6.28 billion, with £5.93 billion held as recoverable F.4 financial assets matched pound for pound in PSNFL and PSNW. Because HM Treasury's backward-looking 2.45% PES rate lags live late-2026 gilt yields of 4.5% to 5.3%, indicative steady-state cash D.41 debt-interest carry sits at £185.6 million per year at the 4.75% midpoint before rolling gilt averages lift floating borrower interest up to the UK CPI cap.

Stratified 10-decile microsimulation across 40,000 paths calibrated to 62% voluntary opt-in take-up confirms progressive recovery incidence: claim volumes peak in Deciles 4 to 7 while Architecture C screens out roughly 80% of Decile 10 (Policy Paper 1 covers private renters). Present-value recovery splits between 39.3% via HMRC payroll deductions and 55.2% via voluntary property sales. Deciles 1 to 3 clear primarily via property equity over a median 11 to 15 years, whereas Deciles 8 to 10 repay rapidly over 2 to 4 years through payroll, sloping ex-administration RAB from 9.48% in Decile 1 down to 2.83% in Decile 10 under the stochastic CPI interest cap (1.79% nominal mean).

![Option 2B present-value recovery split across UK household income deciles 1 to 10 between HMRC RTI payroll deductions, voluntary equity sale, and ex-administration FReM RAB impairment](../../outputs/locked_tables/charts/pp3_fig4_decile_recovery_mix.png)

*Figure 4: Present-value recovery composition across UK household income deciles 1 to 10 under Option 2B, showing equity-led clearance in lower deciles and payroll-led clearance in upper deciles. Source: Model v0.5.0 Table 5A Part 1.*

## Green Book Optimism Bias, Stress Sensitivities and Zero-Double-Counting Funding

All capital and operational budgets adhere strictly to HM Treasury Consolidated Budgeting Guidance (CBG 2026 to 2027) and October 2026 Green Book Optimism Bias rules. Reusing national digital rails holds base IT capital at £40.0 million, doubling to £80.0 million Managed OBC (£8.0 million per year over 10 years) and £120.0 million unmitigated upper bound (200% Equipment upper), with a 37-month upper works-duration bound (54% uplift). Operational servicing benchmarked to the Student Loans Company's £38.30 unit cost produces £49.3 million present-value RDEL under Managed OBC—scored strictly as lean non-profit civic infrastructure—and £103.3 million all-in annual net cost under the unmitigated 41% Outsourcing upper bound. Alongside Gate 1, a tightly gated **Gate 2** backstop covers 6,600 employed refinancing-shock severe-arrears claims (£4.7 million Managed OBC).

Stress-testing under identical Common Random Numbers confirms tight fiscal containment. Under a 100% eligibility stress test (188,382 claims), Managed OBC net cost caps at £141.3 million; under a Year-1 15% house-price crash, 98.8% nominal repayment and the 36-month clawback hold net cost to £95.7 million. Under a correlated **Joint Recession stress test** (1.5 times shock inflow plus a simultaneous 15% house-price crash), 175,195 claims clear at 98.8% nominal repayment and £139.5 million Managed OBC net cost—absorbing cyclical impairment automatically inside demand-led RAME without squeezing RDEL caps. Locked Table 5C and Table 5E proofs confirm why forced interest-only switches fail: forcing borrowers above 85% LTV onto interest-only in Months 7 to 18 trims Managed OBC cost by just £0.1 million per year (£6.6 million for a blanket SMI-style switch) while transferring £3,750 UK (£6,242 London) in pure extra lifetime bank interest to commercial lenders. Meanwhile, self-financing administration via interest surcharges requires charging 3.45% nominal, breaching the 2.00% inflation target.

Primary Ledger 1 credits £0.0 million in unverified Temporary Accommodation or DWP SMI offsets and attracts £0.0 million Barnett clawback on UK-wide loan flows. Financing avoids double-counting Policy Paper 2 revenues: standalone Incremental HMRC Tax-Gap Compliance (discounted 25% to £1.50 billion mature) absorbs 6.0% of compliance receipts with £0 extra tax on compliant taxpayers, or fits inside 11.3% of Policy Paper 2's £800 million surplus or 0.60% of the OBR's £15.0 billion Stability Rule headroom (alongside £24.0 billion Investment Rule headroom).

![Managed OBC annual net fiscal cost across Option 2B, alternative architectures, waiting windows, a 15% Year-1 house-price crash, Joint Recession, and the 100% capacity ceiling](../../outputs/locked_tables/charts/pp3_fig5_sensitivity_scorecard.png)

*Figure 5: Managed OBC annual net fiscal cost (£ million, constant 2026 prices) across policy variants, waiting windows, a 15% Year-1 house-price crash, Joint Recession (£139.5 million), and the 100% capacity ceiling. Source: Model v0.5.0 Table 5C.*

## Compact Fiscal, CBG Control and Sensitivity Scorecard

**Sign convention:** Positive (+) increases public sector borrowing (PSNB); negative (-) reduces borrowing (surplus or saving); unsigned figures denote gross lending outlays with zero direct PSNB impact (£ million per year, constant 2026 prices, PES 2.45% nominal).

| CBG 2026-27 Line Item or Sensitivity | Base (£m) | Managed OBC (£m) | Rate, Control or Memo |
|---|---:|---:|---|
| Gross Annual Outlay (Gate 1: 116,797 Claims) | 599.8 | 599.8 | 94.43% F.4 Asset (£566.4m) |
| Ex-Admin Loan RAB Impairment (RAME D.99) | +33.4 | +33.4 | 5.57% ex-admin FReM RAB |
| Operational Origination and Servicing (RDEL PV) | +41.1 | +49.3 | +20% OBC; SLC £38 benchmark |
| IT Platform Amortisation (10-Year CDEL) | +4.0 | +8.0 | £40.0m Base to £80.0m OBC |
| All-In Gate 1 Net Fiscal Cost (PSNB Impact) | +78.5 | +90.7 | 15.12% all-in OBC RAB |
| Dual-Gate Combined Net Cost (123,397 Claims) | +82.7 | +95.3 | Includes 6,600 Gate 2 |
| Stress Test: -15% Year-1 HPI Crash | — | +95.7 | 98.8% nominal repaid |
| Stress Test: Joint Recession (1.5x Inflow plus -15% HPI) | — | +139.5 | 175,195 claims; 98.8% repaid |
| Stress Test: 100% Eligible Capacity Ceiling | — | +141.3 | 188,382 claims (£967.5m gross) |
| One-Off Legacy Arrears Rescue (36,196 households) | — | +53.3 | 8.00% stressed RAB; £0.0m TA credit |

*Source: Project DELTA Model v0.5.0 Tables 5, 5B, 5C, and 5F (N = 40,000, seed 20261211). Reconciles 1:1 with RP-3 and PP-3.*

## Pre-Enactment Verification and Open-Audit Governance

Before Second Reading, Phase 0 governance would verify four technical boundaries directly with official custodians: formal HM Treasury and ONS confirmation of the 2.45% PES financial-instrument discount curve (with 3.64% and 4.22% general-provisions sensitivities already stress-tested at £142.1 million and £163.9 million); custom Family Resources Survey savings-by-income mortgagor cross-tabulations replacing the suspended Wealth and Assets Survey; HMRC payroll separation-to-duration linkage; and anonymised H-CLIC data linkage during the Phase 2 sandbox to audit Ledger 2 homelessness prevention empirically. All Python simulation modules, YAML configurations, and 62 automated verification tests are published openly for independent audit.