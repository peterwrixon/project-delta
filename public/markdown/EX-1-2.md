# Project DELTA Visual Explainer EX-1-2: 19°C Warm Homes, Meter Matching and Fair Landlords

*How Building-Physics Energy Quotas and an Automated Landlord Efficiency Charge Deliver Warm, Dry Homes Without Waiting on Council Inspectors*

**Document Suite v1.1 | Model v0.6.0 (69 of 69 Automated Verification Checks Passing)**

---

## Why Flat Energy Cash Breaks on Basic Physics

Warm, dry 19°C bedrooms are one of the most effective public-health interventions a country can fund. Keeping homes reliably above cold-weather clinical thresholds cuts winter asthma flare-ups, chronic lung strain, damp and mould illness, and cardiovascular admissions—easing winter pressure on NHS hospitals and GP surgeries while relieving local council homelessness budgets. Yet under Project DELTA's **two separate ledgers**, **£0.00 of those future NHS or council gains are counted upfront to balance Ledger 1**. Every pound of the energy and housing settlement is funded cleanly on its own terms.

### Why Today's Fix Fails

A flat weekly cash allowance cannot heat Britain's housing stock fairly because basic building physics varies by more than fourfold. Keeping an insulated Energy Performance Certificate (EPC) Band A flat warm takes roughly **5,600 kWh per year**, whereas heating an uninsulated solid-wall Band G terrace to the same indoor temperature takes **26,000 kWh per year**.

Official English Housing Survey 2024–25 data confirm that **49% of English private rented homes sit in cold, damp EPC Bands D to G** (compared with **26%** in social housing). As a result, **17.2%** of private renters live in fuel poverty—more than double the rate among owner-occupiers—while **58%** of private-renting Universal Credit households face frozen Local Housing Allowance (LHA) rent shortfalls. Paying flat cash that erodes every winter leaves tenants in leaky homes choosing between heating and groceries, while relying on underfunded council inspectors to police 2030 EPC fines leaves cold properties unimproved for years.

### The Fresh Idea: Physics-Anchored Quotas and a Self-Enforcing Landlord Charge

Instead of flat cash or slow council enforcement, Project DELTA builds a **protected basic floor** defined in **physical units—kWh and cubic metres**—rather than eroding currency. It sets a **19°C engineering target** (a 1°C thermal buffer above the 18°C World Health Organization and UK Health Security Agency clinical standard, rising to **21°C** for severely disabled claimants) and pairs it with a self-enforcing **Two-Step Landlord Energy-Efficiency Charge** built straight into direct rent payments.

![Four-step automated process diagram showing how Project DELTA's 19°C direct meter payment and landlord energy-efficiency charge work together: (1) 12-digit OS UPRN address lookup; (2) MHCLG EPC Register and Met Office 18-region weather data compute exact 19°C kWh; (3) 100% direct meter payment protects the tenant upfront via Section 36 of the Digital Economy Act 2017; and (4) excess Band D to G heating cost (£230 to £1,200 per year) is deducted automatically from the landlord's direct LHA transfer, creating a clear commercial incentive to insulate to Band C (£7,040 mean private rented upgrade cost).](../../outputs/locked_tables/charts/ex1_2_19c_landlord_loop.png)
*Figure 1: The four-step automated loop linking dwelling physics, upfront tenant meter protection, and a self-enforcing landlord energy-efficiency charge. Source: Project DELTA Fiscal Model v0.6.0 (Model v0.6.0 Portfolio A+ Locked Tables), MHCLG English Housing Survey 2024–25, and RP-1 Table 2.2B.*

---

## Show Your Working: Building Physics, Live UK Rails and Bulk-Buying Math

### What the Physics-Anchored Utility Package Covers

Component 2 targets the physical utilities needed for a safe, connected home across Great Britain's 6.70 million paid Universal Credit households at a steady-state cost of **£15.2 billion per year** (net of the landlord energy-efficiency charge), averaging roughly **£2,270 per household per year**:

* **UPRN-Calibrated 19°C Heating:** Calculated from each home's actual floor area (caseload mean **67 m²**), EPC fabric heat-loss rating, local Met Office 18-region weather, and a daytime home-occupancy factor of **0.68 to 0.92** reflecting unemployed, caring, disabled, and preschool-parent households who spend more waking hours indoors.
* **Daytime Baseload Electricity:** Covers **2,400 to 3,600 kWh per year** for refrigeration, cooking, laundry, and lighting, plus an automatic **650 kWh per year Priority Services medical-equipment uplift** for households running CPAP ventilators, stairlifts, nebulisers, or home dialysis.
* **Water and Digital Inclusion:** Funds statutory Ofwat PR24 water (**140 litres per day** for the first adult plus **110 litres per day** per extra occupant, averaging **£490 per year**) alongside an Ofcom **50 Mbps FTTP broadband and 50GB 5G mobile** social bundle (**£310 per year**).
* **Fuel-Vector Parity:** Funds actual heating tariffs across **82% mains-gas** and **18% electric-only** homes so all-electric tenants are never penalised, with regional litre-equivalent seasonal delivery payments applied at enactment for off-grid rural kerosene and LPG homes.

### Feasibility Proof: Live UK Rails and the Break-Even Test

This mechanism requires no speculative IT inventions. It runs directly on three live UK statutory and commercial rails already operating today: **Section 36 of the Digital Economy Act 2017** (the exact automated DWP-to-supplier data-matching spine already delivering the Warm Home Discount), the **MHCLG Open EPC Register**, and **Crown Commercial Service Framework RM6251**.

Under Project DELTA's delivery-neutral rule, direct-to-meter bulk procurement must beat unrestricted retail cash on net public cost. Running Section 36 matching and administration costs roughly 1.5% to 2.7% of gross energy spend, meaning **direct meter payments break even against retail cash at just a 2.0% to 3.0% net bulk discount**. By comparison, regulated Ofgem retail-ceiling non-physical overheads—supplier profit-margin compression (1.8%), customer acquisition and switching (2.2%), and bad-debt levies (3.0%)—alone account for **roughly 7.0%** even before 24-month sovereign wholesale hedging (10.5% gross hypothesis). For full transparency, achieving only a 5.0% discount adds **£0.6 billion per year**, and 0% retail cash parity adds **£1.15 billion per year**.

**Built-In Safety Valve:** Where a household lives in an unmapped House in Multiple Occupation (HMO) or uses a legacy non-smart prepayment meter, the system automatically pays the exact cash equivalent while prioritising a free smart-meter upgrade.

![Two-panel chart across EPC Bands A through G. Left panel shows annual delivered heating energy rising more than fourfold from 5,600 kWh in Band A to 26,000 kWh in Band G alongside blended net utility costs rising from £1,900 to £3,400 per year. Right panel shows the automated landlord energy-efficiency charge: £0 for Bands A, B, and C, stepping up to £230 in Band D, £510 in Band E, £850 in Band F, and £1,200 per year in Band G.](../../outputs/locked_tables/charts/ex1_2_epc_heating_and_penalties.png)
*Figure 2: Delivered 19°C heating demand, blended net utility cost, and the automated landlord energy-efficiency charge across EPC Bands A to G. Source: Project DELTA Fiscal Model v0.6.0 (Model v0.6.0 Portfolio A+ Locked Tables), MHCLG EHS 2024–25, and RP-1 Table 2.2B.*

> **Why Working-Age Utilities (roughly £2,270 per year) Match Policy Paper 2 Student Halls (£446, roughly £450 per year):** Both figures obey the exact same building physics. Working-age households are funded for **52 weeks** rather than a **40-week** academic term; they heat standalone **67 m²** older homes (39% EPC Bands D to G) rather than **19 m²** shared EPC A/B student flats; they pay **roughly £1,110 per year** in unsplit gas, electricity, water, and broadband fixed standing charges; and they have higher daytime home occupancy (**0.68 to 0.92**).

---

## Housing Security, Stopping Landlord Evasion and Community Health Gains

### How Housing Security Locks the System Together

Warm homes only work when families can keep the roof over their heads. Component 5 rebases housing reform cleanly onto **£26.20 billion** of existing Universal Credit housing support and adds **£3.3 billion per year net** (**£29.5 billion gross**) across four interlocking reforms:

* **Live 34th-Percentile Local Housing Allowance:** Updated annually via Valuation Office Agency data with zero multi-year freezes, and lowering the Shared Accommodation Rate age limit from 35 back to 25. Full Day-1 catch-up from frozen April 2024 nominal ceilings is transparently disclosed as an upper sensitivity of **£1.1 billion to £1.6 billion per year**, which sits slightly above Portfolio A+'s **£0.83 billion** Year 5 baseline surplus and would draw on the remaining **£2.70 billion** quarantined Optional Inheritance Tax Reserve (or the unbooked **£1.8 billion** mechanical VAT memo).
* **Permanent Bedroom Tax Repeal:** Restores an average of **£19 per week** to roughly **480,000 to 520,000** social-renting households, around two-thirds of whom include a disabled adult.
* **Central 100% Council Tax Reduction:** Capped at the local Band D ceiling, ending England's **15% to 30%** out-of-work minimum council tax bills, removing stacking **20% to 25%** local earnings tapers, and stopping council tax bailiff enforcement.
* **Portable 5-Week Digital Deposit Guarantee and £350 Moving Grant:** Replaces repayable crisis/deposit loans across up to **350,000 relocations per year**, while permanently retaining a **£60 million per year** council clinical housing adaptation reserve.

### Hard Anti-Gaming Safeguards Against Landlord Evasion

Because the landlord energy-efficiency charge (**£230 to £1,200 per year** for Bands D to G) is deducted automatically from direct LHA rent payments, landlords face a clear commercial return on carrying out the **£7,040** mean upgrade to EPC Band C—without waiting on council inspectors. Four statutory safeguards block evasion:

1. **Mandatory Registration:** Direct rent disbursement requires active registration on the **MHCLG Private Rented Sector (PRS) Database**.
2. **Missing EPC Default:** Any private rental lacking a valid lodged EPC automatically defaults to a **Band E charge (£510 per year)** until a certified EPC is uploaded.
3. **Protected Municipal Escrow:** If an unregistered landlord refuses to register, rent is routed into a **protected municipal escrow account**, legally shielding the tenant from eviction while the local council enforces Rent Repayment Orders.
4. **Anti-Pass-Through Covenants:** Statutory covenants prohibit landlords from passing the efficiency charge back onto tenants through retaliatory rent surcharges.

### The Community Payoff — With Zero Ledger 1 Gimmicks

Guaranteeing 19°C homes and live rent support delivers a major dividend for the wider public: fewer winter respiratory and cardiovascular hospital admissions free up NHS beds and GP appointments for everyone, while halting rent-shortfall evictions eases England's **£2.93 billion** gross (**£1.47 billion** net council General Fund) Temporary Accommodation burden that currently crowds out local bin collections, road repairs, and libraries. Yet under Project DELTA's two separate ledgers, **£0.00 of those future NHS or council gains are counted upfront in Ledger 1.**

---

Previous: EX-1-1 Physical Floor | Next: EX-1-3 48-Hour Entry | EX-1-4 Right-to-Repair | EX-1-5 Voluntary Hubs | Plain-English Fiscal Terms Guide at /fiscal-terms

> **Independent Commission Notice:** Project DELTA is an independent analytical research and policy-design workstream. No UK political party, government department, statutory regulator, or external research institute has commissioned, reviewed, or endorsed these papers. All comparisons against HM Treasury, OBR, ONS, or regulatory appraisal standards—and against published party manifestos or think-tank frameworks—reflect the author's independent analysis of publicly available documents as of December 2026. All underlying code, configurations, and automated verification tests are published openly for independent audit.