# Project DELTA Policy Brief 4B: HM Treasury, OBR, HMRC and DMO Technical Brief

**Exchequer Accounting, Post-Autumn Budget 2026 Tax-Base Scrubbing, Sovereign Financing and Stress-Testing Audit**

**Audience:** HM Treasury, OBR, HMRC, DMO, IFS, CenTax and House of Commons Treasury Committee Clerks  
**Release Edition v2.1 | Model v0.5.1 (62 of 62 Automated Verification Checks Passing)**

---

## Live Macro-Fiscal Baseline, Six Integrity Controls and Consolidated Scorecard

Project DELTA Research Paper 4 (RP-4) synthesises RP-1 (Universal Credit subsistence), RP-2 (Higher Education finance and Zero-CPO S.11001 SPTSA), and RP-3 (Mortgage Arrears ICR) into a single 50-year Exchequer ledger executed deterministically inside Model v0.5.1 (RP-4, para. 1.2). Every parameter is anchored live to three post-Autumn Budget 2026 statutory baselines:

* **OBR October 2026 EFO (28 October 2026):** Charter Stability Rule headroom stands at **£15.0 billion** (0.4% of GDP; **56%** compliance probability) and Investment Rule headroom at **£24.0 billion** (0.7% of GDP; **54%** probability; 60% and 70% probabilities require 1.8% and 3.9% of GDP falls in 2029–30). Headline PSNB compresses from 4.2% of GDP (£133 billion) in 2026–27 to 1.8% in 2031–32 as departmental spending tightens to 20.0% of GDP and threshold freezes raise £41 billion climbing to £61 billion (RP-4, para. 1.9, 1.11).
* **DMO Revised 2026–27 Remit (28 October 2026):** Net Financing Requirement sits at **£258.6 billion** with **£250.6 billion** in gross gilt sales, alongside a +0.25 percentage point Bank Rate revision and end-November 2026 10-year nominal gilt yields near **5.20%** (RP-4, para. 1.13).
* **HMRC Summer 2026 Releases:** *Measuring tax gaps 2026 edition* (23 June 2026) places the 2024–25 tax gap at **£59.2 billion (6.4%)** with 35% high and 13% to 15% very high uncertainty; HMRC deferred its *Direct Effects* Ready Reckoner on **7 July 2026** pending an elasticity review; and Table 2.1 (July 2026) records roughly **8.99 million** higher- and additional-rate taxpayers (~5.4 million to 5.8 million active pension contributors across ~4.3 million to 4.6 million households) (RP-4, para. 1.7, 1.15).

### Six Programmatic Fiscal Integrity Controls (Model v0.5.1)

1. **Exact ONS Identity:** Asserts |PSCBD + PSNI - PSNB| ≤ 10⁻⁹ for all years t = 1 to 50 with endogenous Track B interest (r_gilt × B_(t-1)) charged to Pre-Tax PSCBD and zero balancing plugs (RP-4, para. 2.5–2.6).
2. **Zero-Residual Matched Counterfactuals:** Reconciles 100% of DWP's £87.65 billion 2026/27 GB UC forecast (£0.00 billion residual; -£42.80 billion ordinary allowances replaced; £18.65 billion specialist elements held symmetric) and nets Plan 5 D.99 and £0.85 billion OfS SPG on an identical 75,000-borrower cohort (RP-4, para. 1.18, 2.7).
3. **Three-Way ONS Loan Partition and IFRS 9 Parity:** Enforces penny-level F.4 + D.99 = L conservation, IFRS 9 Amortised Cost versus FVTPL derecognition parity, and £0.00 intra-public transfer elimination (RP-4, para. 2.8).
4. **PES vs. Green Book STPR Quarantine:** Isolates HM Treasury's **2.45% nominal PES (2025) 09** rate (enforcing FReM Ch. 8 Table 8.2 max(IRR, 2.45%)) for all RAB and financial valuations from **Green Book October 2026 real STPR** (3.00% / 2.50% / 2.25% real), which is restricted strictly to Economic CBA memos (RP-4, para. 2.9).
5. **Dual-Ledger Prevention Firewall:** Credits strictly **£0.00** of unverified prevention offsets in Ledger 1, isolates Mechanical VAT Net Drag (-£1.1 billion Year 1 to -£1.7 billion per year Years 5 to 50) on a memo column, and caps Ledger 2 Temporary Accommodation savings at MHCLG RO4's **£2.93 billion** ceiling (RP-4, para. 2.3–2.4, 2.9).
6. **Unique Tax-Base Validation and Track B Hard Sunset:** Blocks duplicate tax-base keys, verifies zero Basic Rate Income Tax impact across all 13 registry measures, caps Track B at £18.0 billion per year in Years 1 to 3, and hard-sunsets Track B strictly to **£0.00 from Year 4 onwards** (RP-4, para. 2.10).

### Table 1: Locked Consolidated Scorecard Snapshot (Tables 1 and 1A, v0.5.1)

**Sign convention:** Positive (+) increases public sector borrowing or debt; negative (-) reduces borrowing or debt (surplus or saving). All figures in £ billion, constant 2026 prices unless stated.

| Consolidated Portfolio (v0.5.1) | Mature Yield (£bn) | Yr 5 PSCBD excl. Barnett (£bn) | Yr 5 PSCBD incl. Barnett (£bn) | Yr 5 PSNB (£bn) | Yr 10 PSNB (£bn) | Yr 50 PSNB (£bn) | Yr 1 Track B (£bn) | PSNFL Delta Yr 5 to Yr 10 (% GDP) |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| **Portfolio A+ (Active UK Lead)** | 30.7 | -3.1 | -2.1 | +10.2 | -4.7 | -6.4 | 10.4 | +1.78 to +2.19 |
| **Portfolio B (Co-Lead)** | 29.6 | -2.0 | -0.9 | +11.3 | -3.4 | -5.3 | 10.2 | +1.82 to +2.40 |
| **Portfolio A (England-Only Benchmark)** | 27.5 | +0.3 | +1.3 | +13.6 | -1.0 | — | 12.0 | +2.24 to +3.14 |

*Source: DELTA_v0.5.1_Locked_Tables.md (Tables 1 and 1A, active UK lead Portfolio A+ and Portfolio B co-lead). Explicit 19.86% UK RDEL Barnett adds +£1.01bn Yr 5 (+£0.382bn Choice B Uni Grants, +£0.630bn net living/utility incl. Rail 1 [+£0.032bn], +£0.003bn Option T1-B admin). Exact Yr 5 PSCBD incl. Barnett: Portfolio A+ -£2.05bn; Portfolio B -£0.95bn; Portfolio A +£1.34bn. Note on modularity: Standalone Pillar 2 (£5.3bn Yr 5 PSCBD) can be funded separately by £6.1bn across three corporate levies (8% Bank Surcharge £2.8bn, LLP Employer NICs £1.9bn, 4% Share-Buyback Levy £1.4bn), leaving >98% of UK households paying £0 extra direct tax versus ~80% to 84% under Full 3-Pillar DELTA (RP-4, para. 1.7, 3.10).*

> **RP-3 Reconciler Boundary Note (v0.5.1 to v0.6.0):** These Release Edition v2.1 consolidated tables hold the locked v0.5.1 reconciler baseline (preserving 100% parity with published Pillars 1 and 2, scoring RP-3 on its £40.3 million PV financial gap and £5.0 million upfront administration baseline), with Pillar 3's upgraded Option 2B (£90.7 million per year, under 0.2% of consolidated pre-tax PSCBD) scheduled for unified reconciler integration in v0.6.0.

---

## Post-Autumn Budget 2026 Tax-Base Scrubbing and HHI Concentration Audit

To eliminate vintage staleness and double-counting of measures enacted across Autumn Budgets 2024 to 2026, every instrument in the 2026 Tax Registry undergoes a mandatory post-AB26 scrubbing audit and absorbs an explicit **20% to 25% behavioural haircut** (22.0% blended in Portfolio A+; 20.3% in Portfolio B; 22.3% in Portfolio A) prior to entering Ledger 1 (RP-4, para. 1.15, 2.12, 3.2).

### Table 2: Post-Autumn Budget 2026 Tax-Base Scrubbing Matrix (RP-4 Table 2.1 and Table 3.1)

| Tax Base / Statutory Area | Enacted Post-AB26 Baseline | Scrubbed DELTA v0.5.1 Treatment | Mature Net Yield (£bn) | Yr 1 Ramp |
|---|---|---|---|---:|
| **Property and Savings IT / Landlord NICs** | AB25 (+2pp) and AB26 (+2pp) lift Property and Savings IT to **24% / 44% / 49%** from 6 Apr 2027 (+£1bn by 2031–32) | **Passive Rental NICs dropped completely** (£0.00 scored) to prevent landlord double-taxation and PRS contraction (RP-4, para. 2.13) | 0.00 (dropped) | — |
| **High-Value Residential Property (>£2m)** | English **HVCTS** (Finance Bill 2026–27 Part 3 Clauses 97–115, Apr 2028) raises **£365m** in 2028–29 across £2.5k–£7.5k flat bands | Proportional surcharge scored **strictly net of £365m English HVCTS**; **0.00 Yr 1 ramp** for autumn 2027 VOA valuation roll; Land Registry deferral (RP-4, para. 2.14–2.15, 3.7) | 3.20 (A/A+) or 4.00 (B) | 0.00 |
| **Banking Sector Profits and Levy** | AB26 temporary **6% Bank CT Surcharge** (+3pp for 15 months, 1 Jan 2027–31 Mar 2028; ~£1.5bn total), reverting to 3% on 1 Apr 2028 | Permanent 8% surcharge + Bank Levy restoration; **0.35 Yr 1 ramp** captures strictly incremental +2pp in Yr 1 before +5pp from Apr 2028; **£0 BoE reserve tax** (QT-proof) (RP-4, para. 2.16–2.17) | 2.80 (A/A+) or 3.80 (B) | 0.35 |
| **Digital Services and Aviation Excises** | Post-AB26 gambling upratings (incl. MGD **20% to 25%**) already booked in OBR baseline | **Gambling duties stripped completely**; restricted to DST and Frequent Flyer / private aviation levy (omitted in Portfolio A for US Sec. 301 insulation) (RP-4, para. 2.18, 3.7) | 3.20 (A+) or 4.00 (B) | 0.50 |
| **HMRC Tax-Gap Compliance** | 2024–25 tax gap **£59.2bn (6.4%)**; **£12.2bn–£13.4bn** pre-booked AB24–AB26; 5,500 recruits | Capped at **£2.00bn static / 25% haircut = £1.50bn net** strictly incremental net of pre-booked yields; 5-year institutional ramp (RP-4, para. 2.19) | 1.50 | 0.15 |
| **Capital Gains Tax and Death Uplift** | Post-AB24/AB26 CGT base; death uplift intact; no UK exit tax | Mutually exclusive: CenTax RRA + ROA-DDD exit tax (25% haircut, A/A+) or progressive bands + death-uplift/exit tax (20% haircut, B); SA collection lag (RP-4, para. 2.20, 3.7) | 10.50 (A/A+) or 6.80 (B) | 0.15 |
| **Higher/Additional-Rate Pension Relief** | 20%/40%/45% marginal relief; ~8.99m higher/additional taxpayers | **30% cap strictly on 40%/45% earners** (Basic 20% untouched); DC salary-sacrifice parity + mandatory DB Scheme-Pays; 20% haircut (RP-4, para. 3.7) | 6.20 | 0.45 |
| **LLP Employer NICs and Buybacks** | Unincorporated LLP NICs gap open; no UK listed buyback excise | LLP Employer NICs (£2.375bn static / 20% haircut) and 4% listed share-buyback levy (£1.75bn static / 20% haircut) (RP-4, para. 3.7) | 1.90 and 1.40 | 0.35 / 0.50 |
| **Inheritance Tax (RNRB, APR/BPR, PETs)** | Post-AB24/AB25 APR/BPR and pension-IHT reforms enacted | **Optional IHT Reserve (£5.00bn net) strictly quarantined**; £0.00 relied upon across all active portfolios (zero family-home RNRB abolition) (RP-4, para. 2.20) | 5.00 (quarantined) | 0.10 |

### Revenue Concentration Diagnostic (Herfindahl-Hirschman Index)

Evaluating mature revenue shares via HHI = Σ s_m² highlights the structural diversification trade-off across portfolios (RP-4, para. 3.6):

* **Portfolio A (England-Only Benchmark — HHI = 2,309):** Top-two reliance on CGT (38.2%) and the 30% pension cap (22.5%) reaches **60.7%**, leaving high cyclical sensitivity to equity realisations and a +£1.34 billion UK Barnett gap (104.9% break-even threshold).
* **Portfolio A+ (Active UK Consolidated Lead — HHI = 1,961):** Adding the £3.20 billion DST and Aviation Reserve dilutes CGT concentration to **34.2%**, lifts Year 1 cash to **£8.54 billion**, and lowers Year 5 break-even to **93.3%** (surviving both a -5% uniform shock at -£0.43 billion and a +10pp CGT shock at -£0.65 billion) (RP-4, para. 3.6, 5.5–5.7).
* **Portfolio B (Co-Lead — HHI = 1,586):** Cutting CGT reliance to **23.0%** (£6.80 billion) reduces top-two concentration to **43.9%**, delivers the fastest Year 1 cash velocity (**£8.73 billion**), and clears Year 5 Stability Rule at **96.8%** break-even (surviving a +10pp CGT shock at -£0.10 billion) (RP-4, para. 3.6, 5.5–5.7).

---

## Stress-Testing Suite and Sovereign Financing / Gilt-Shock Architecture

Because HMRC's Ready Reckoner is under review and HM Treasury's backward-looking **2.45% nominal PES (2025) 09** rate sits more than 200 basis points below live November 2026 10-year nominal gilt yields (~5.20%) and HM Treasury's IAS 37 curve (3.64% to 5.32% nominal), RP-4 stress-tests both behavioural revenue leakage and +100bps to +250bps sovereign rate shocks (RP-4, para. 4.21, 5.1).

![Two-panel chart showing Year 5 Post-Tax PSCBD stability-rule resilience across central, -5%, +10pp CGT, and -10% revenue shocks alongside Herfindahl-Hirschman Index revenue concentration scores.](../../outputs/locked_tables/charts/fig_p4_stress_matrix.png)

*Figure 1: Year 5 Post-Tax PSCBD under uniform endogenous revenue shocks and isolated +10pp CGT elasticity stress alongside HHI portfolio diversification scores (DELTA_v0.5.1_Locked_Tables.md, Table 1A; RP-4 Table 5.1).*

### Table 3: Sovereign Financing, Gilt-Shock (+100bps to +250bps) and Valuation-Convergence Audit (RP-4 Table 5.2)

| Transmission Channel | Locked v0.5.1 Baseline Anchor | +100bps to +150bps Rate Shock | +250bps / Live ~5.20% Nominal Benchmark | Structural Mitigation and Accounting Rule |
|---|---|---|---|---|
| **Track B Bridge Debt Service (PSCBD)** | Yr 1 **£10.4bn** (4.1% of £250.6bn DMO remit, A+) or **£10.2bn** (4.0%, B); hard sunset **£0.0bn Yr 4+** | +£0.10bn to +£0.15bn per year per £10bn bridge stock (~+£0.15bn–£0.25bn Yr 5) | ~+£0.38bn to +£0.63bn Yr 5 (absorbed cleanly inside A+ -£2.05bn and B -£0.95bn surpluses) | 2-to-5-yr Treasury gilt sleeve matched to Yr 4 hard sunset; post-Yr-4 surpluses extinguish stock before Yr 20 (RP-4, para. 4.7, 5.10–5.11). |
| **S.11001 Split-Spec SPTSA PWLB Amortisation** | £84.72bn (£83,059/bed, 1.02m beds); 3.78% core YoC + £209.5m summer + 40bps NLF; peak £75.2bn Yr 10 → **£0.0bn Yr 50** | 50-yr PWLB (3.49% annuity at 2.45%) and CPI-linked Index-Linked Gilts preserve full amortisation | Live ~5.20% nominal gilt implies ~2.5%–3.0% real yield vs. real CPIH-indexed SPTSA 40-week rents (ex-utilities, paired with automated energy grants) | Match Track A SPTSA to CPI-linked Index-Linked Gilts or 50-yr PWLB; initial construction debt amortises to **£0.0bn by Year 50** (separate Yr-25 refurbishment liquidity bridge extinguishes by **Year 58**) (RP-4, para. 1.20, 5.12). |
| **RP-2 Student Loans (Floating PES Rail)** | Floating **2.45% nominal PES (2025) 09**; **0.00pp** DfE–ONS gap; **29.50%** unified RAB; **0.00%** full-repayer RAB | Routine annual PES reset scores **£0.0bn PSNB** (PSNFL balance-sheet revaluation only); **0.00pp** gap preserved | As 10-yr rolling PES drifts toward live gilts, sovereign economic carry spread narrows automatically | Governed by **ONS Methodological Guide Sec. 5.4** and **ESA 2010 para 6.61** (OBR Oct 2026); CBG 2026–27 RAME ringfenced (zero RDEL hit) (RP-4, para. 1.20, 4.22, 5.13). |
| **RP-3 Mortgage Arrears ICR (£0.1bn per year Gross)** | 2.45% nominal PES: **77.0%** PV Recovery, **£40.3m** PV gap, **10.3%** TA break-even (£19,500 RO4) | Quarantined Green Book STPR (3.0%/2.5% real) proxy: **64.0%** PV Recovery, **£55.2m** gap, **14.2%** hurdle | Macro fiscal impact <£0.02bn per year; break-even prevention hurdle remains under 15% | Small gross lending footprint (£0.1bn per year; 20,000 lead / 35,000 recession cohort) insulates Exchequer from rate shocks (RP-4, para. 5.14, 5.18). |

### Behavioural Yield Shocks (Full Endogenous Model Runs)

Applied atop the locked 20% to 25% ex-ante haircuts, uniform stress tests (θ = 0.95 and θ = 0.90, including secondary Track B interest feedback) confirm that **Portfolio A+** stays in Year 5 current surplus at **-£0.43 billion** under a -5% uniform shock (25.9% cumulative haircut) and tips modestly to **+£1.17 billion** under an extreme -10% shock (29.8% cumulative haircut—still below the uncredited -£1.7 billion VAT memo). Under an isolated **+10pp CGT elasticity shock** (35% CGT haircut in A+; 30% in B), both **Portfolio A+** (-£0.65 billion first-order; -£0.58 billion endogenous) and **Portfolio B** (-£0.10 billion first-order; -£0.06 billion endogenous) remain strictly in surplus (RP-4, para. 5.5–5.8).

---

## 50-Year Trajectory, Charter Investment Rule Protocol and ESA 2010 Reform

Once S.11001 SPTSA construction completes in Year 9 and Hybrid Option T1-B sunsets to £0.0 billion, consolidated PSNI flips permanently negative (-£1.7 billion Year 10 to -£2.2 billion Year 50), locking consolidated Post-Tax PSNB into structural surplus from Year 10 through Year 50 under both UK leads (RP-4, para. 1.6).

![Two-panel chart showing 50-year consolidated borrowing flipping permanently into surplus from Year 10 as Track B stops at Year 4, alongside SPTSA initial construction PWLB debt retiring from £75.2 billion peak to £0.0 billion by Year 50.](../../outputs/locked_tables/charts/fig_p4_50yr_trajectory.png)

*Figure 2: Consolidated 50-year Post-Tax PSCBD, Post-Tax PSNB, and Track B sunset alongside S.11001 SPTSA initial construction PWLB debt trajectory (DELTA_v0.5.1_Locked_Tables.md, Tables 1 and 4).*

### Charter Investment Rule: Three-Option PSNFL Governance Protocol

Because **PSNFL** nets out recoverable F.4 financial assets pound-for-pound (making 70.50% of RP-2 student loans and 77.0% of RP-3 mortgage loans PSNFL-neutral at origination) but **excludes non-financial physical assets**, on-balance-sheet S.11001 SPTSA construction (£84.72 billion) lifts incremental PSNFL/GDP by **+1.78% in Year 5** to a **+2.19% peak in Year 10** under Portfolio A+ (**+1.82% to +2.40%** under Portfolio B) before declining monotonically across Years 11 to 50 (RP-4, para. 4.15–4.16). Against OBR's **£24.0 billion (0.7% of GDP)** 2029–30 Investment Rule headroom, RP-4 proposes a **Three-Option Governance Protocol** (RP-4, para. 4.17):

1. **Option 1 — Fiscal Buffer Pairing:** Deploying Portfolio A+ or Portfolio B holds Year 5 Post-Tax PSNB to +£10.2 billion or +£11.3 billion (~0.3% of GDP), staying cleanly inside OBR's £24.0 billion baseline Investment Rule headroom while preserving 100% S.11001 public ownership.
2. **Option 2 — Phased Capital Sequencing:** Extending SPTSA delivery across a 12-to-15-year profile or genuine equity-risk-sharing co-investment vehicles smooths annual PSNI peaks without weakening rent caps or the permanent ban on LURA 2023 compulsory purchase orders.
3. **Option 3 — Audited Companion PSNW Scorecard:** Publishing an audited **Public Sector Net Worth (PSNW)** companion scorecard alongside PSNFL in every OBR EFO explicitly distinguishes £84.72 billion of self-amortising AN.111 housing assets (retiring to £0.0 billion initial PWLB debt by Year 50) from unbacked current borrowing (RP-4, para. 4.17, 7.12).

### Joint ONS–OBR Statistical Reform Ask: Disaggregating D.99 Maintenance-Loan Write-Offs

In FY 2025–26, Student Loans Company disbursements totalled **£24.73 billion**, split almost evenly between **£11.85 billion (47.9%)** tuition loans and **£11.75 billion (47.5%)** living-cost maintenance loans alongside just £0.04 billion (0.2%) in grants (RP-4, para. 1.20, 4.23). Under **ESA 2010 para 20.121 / MGDD 2022 Ch. 4.8**, 100% of student-loan write-offs score as **Other Capital Transfers (D.99)** inside PSNI (shielded from the Stability Rule), whereas identical living-cost grants score under **ESA 2010 para 4.138(g)** as **Current Transfers (D.759)** inside PSCBD—an asymmetry flagged by IFS (2024–25 Box 5.1) yet unaddressed by HC 14 (July 2026), UN 2025 SNA, or IMF GFSM (RP-4, para. 4.23–4.24).

While Ledger 1 scores RP-2 strictly under current ONS law, RP-4 and companion Methodological Note **MN-2** recommend that HM Treasury commission a joint **ONS–OBR statistical review** to disaggregate student-loan write-offs by economic purpose: retaining **D.99** capital status strictly for human-capital tuition loans while reclassifying expected living-cost maintenance-loan write-offs to **D.75** current transfers inside PSCBD (RP-4, para. 4.24, 7.12).

---

> **Independent Commission Notice:** Project DELTA is an independent analytical research and policy-design workstream. No UK political party, government department, statutory regulator, or external research institute has commissioned, reviewed, or endorsed these papers. All comparisons against HM Treasury, OBR, ONS, or regulatory appraisal standards—and against published party manifestos or think-tank frameworks—reflect the author's independent analysis of publicly available documents as of December 2026. All underlying code, configurations, and automated verification tests are published openly for independent audit.

*Project DELTA Pillar 4 Pack (Release Edition v2.1, Model v0.5.1): Parliamentary Brief (PB-4A) | Technical Brief (PB-4B HMT, OBR, HMRC and DMO) | 3-Page Public Explainer (EX-4-1) | Full Capstone Synthesis (RP-4, Model v0.5.1; 62 of 62 automated checks passing) | Plain-English Fiscal Terms Guide: /fiscal-terms.*