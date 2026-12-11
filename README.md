# Project DELTA — Public Launch Pad & Publication Archive

**Live Site:** [https://peterwrixon.github.io/project-delta/](https://peterwrixon.github.io/project-delta/)  
**Open-Source Fiscal Model:** [peterwrixon/delta-antigravity-engine](https://github.com/peterwrixon/delta-antigravity-engine)

## Published Zenodo Suites

| Pillar | Release & Model | Verification | Zenodo Concept DOI |
|---|---|---|---|
| **Pillar 2 — Higher Education Finance & Public Trust Student Housing** | Release Edition v2.1 · Model `v0.4.1` | 43/43 automated checks passing | [![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25068905.svg)](https://doi.org/10.5281/zenodo.25068905) (`10.5281/zenodo.25068905`) |
| **Pillar 3 — Preventative Two-Tier Mortgage Protection** | Release Edition v3.0 · Model `v0.5.0` | 62/62 automated checks passing | [![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25107772.svg)](https://doi.org/10.5281/zenodo.25107772) (`10.5281/zenodo.25107772`) |
| **Reproducible Fiscal Microsimulation Engine (Software Archive)** | Open-Source Python RAP | Automated `pytest` suite | [![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25068831.svg)](https://doi.org/10.5281/zenodo.25068831) (`10.5281/zenodo.25068831`) |

> **Independent Commission Notice:** Project DELTA is an independent analytical research and policy-design workstream. No UK political party, government department, statutory regulator, or external research institute has commissioned, reviewed, or endorsed these papers. All underlying code, configurations, and automated verification tests are published openly for independent audit.

---

## Pillar 2 — Higher Education Suite (`10.5281/zenodo.25068905`)

| Code | Document | Pages | Local Path | Zenodo Download |
|---|---|---:|---|---|
| **PB-2A** | Parliamentary and Constituency Briefing | 4 | `public/downloads/PB-2A_Parliamentary_and_Constituency_Briefing.pdf` | [Zenodo PDF](https://zenodo.org/records/25068906/files/PB-2A_Parliamentary_and_Constituency_Briefing.pdf?download=1) |
| **PB-2B** | Sector Solvency, Student Protection and OfS 2026.63 | 4 | `public/downloads/PB-2B_Sector_Solvency_and_OfS_2026_63_Consultation.pdf` | [Zenodo PDF](https://zenodo.org/records/25068906/files/PB-2B_Sector_Solvency_and_OfS_2026_63_Consultation.pdf?download=1) |
| **PB-2C** | Fiscal Rules, Public Accounting and S.11001 Capital Delivery | 4 | `public/downloads/PB-2C_Fiscal_Rules_Public_Accounting_and_S11001_Capital_Delivery.pdf` | [Zenodo PDF](https://zenodo.org/records/25068906/files/PB-2C_Fiscal_Rules_Public_Accounting_and_S11001_Capital_Delivery.pdf?download=1) |
| **PP-2** | Higher Education Policy Paper | 18 | `public/downloads/PP-2_Higher_Education_Policy_Paper.pdf` | [Zenodo PDF](https://zenodo.org/records/25068906/files/PP-2_Higher_Education_Policy_Paper.pdf?download=1) |
| **RP-2** | Higher Education Research Paper | 58 | `public/downloads/RP-2_Higher_Education_Research_Paper.pdf` | [Zenodo PDF](https://zenodo.org/records/25068906/files/RP-2_Higher_Education_Research_Paper.pdf?download=1) |

## Pillar 3 — Mortgage Protection Suite (`10.5281/zenodo.25107772`)

| Code | Document | Pages | Local Path | Zenodo Download |
|---|---|---:|---|---|
| **PB-3A** | Parliamentary, Constituency and Local Government Briefing | 4 | `public/downloads/PB-3A_Parliamentary_Constituency_and_Local_Government_Briefing.pdf` | [Zenodo PDF](https://zenodo.org/records/25107773/files/PB-3A_Parliamentary_Constituency_and_Local_Government_Briefing.pdf?download=1) |
| **PB-3B** | Prudential Lending and Regulatory Clearance Briefing | 4 | `public/downloads/PB-3B_Prudential_Lending_and_Regulatory_Clearance_Briefing.pdf` | [Zenodo PDF](https://zenodo.org/records/25107773/files/PB-3B_Prudential_Lending_and_Regulatory_Clearance_Briefing.pdf?download=1) |
| **PB-3C** | Fiscal Rules, Public Accounting and Green Book Delivery | 4 | `public/downloads/PB-3C_Fiscal_Rules_Public_Accounting_and_Green_Book_Delivery.pdf` | [Zenodo PDF](https://zenodo.org/records/25107773/files/PB-3C_Fiscal_Rules_Public_Accounting_and_Green_Book_Delivery.pdf?download=1) |
| **PB-3D** | A Better Mortgage Safety Net (Homeowner Brief) | 4 | `public/downloads/PB-3D_A_Better_Mortgage_Safety_Net_Homeowner_Brief.pdf` | [Zenodo PDF](https://zenodo.org/records/25107773/files/PB-3D_A_Better_Mortgage_Safety_Net_Homeowner_Brief.pdf?download=1) |
| **PP-3** | Mortgage Protection Policy Paper | 30 | `public/downloads/PP-3_Mortgage_Protection_Policy_Paper.pdf` | [Zenodo PDF](https://zenodo.org/records/25107773/files/PP-3_Mortgage_Protection_Policy_Paper.pdf?download=1) |
| **RP-3** | Mortgage Protection Research Paper | 50 | `public/downloads/RP-3_Mortgage_Protection_Research_Paper.pdf` | [Zenodo PDF](https://zenodo.org/records/25107773/files/RP-3_Mortgage_Protection_Research_Paper.pdf?download=1) |

---

## Development & Sync Commands

```bash
# Sync and verify all Pillar 2 & Pillar 3 PDFs from Zenodo (MD5 + PDF page counts + manifest)
npm run sync:zenodo

# Sync Pillar 3 only from Zenodo (DOI 10.5281/zenodo.25107772)
npm run sync:rp3

# Verify local files against Zenodo checksums without downloading
python3 scripts/sync_from_zenodo.py --all --verify-only

# Sync Pillar 2 PDFs and charts directly from sibling engine repo
npm run sync

# Build and preview the Astro static site
npm run build
npm run preview
```

## Publication Manifest & Licensing

- Central publication manifest: [`src/data/publications.json`](src/data/publications.json)
- Site metadata and DOI registry: [`src/config.ts`](src/config.ts)
- Dual Licence: **CC BY 4.0** for all papers, policy briefs, charts, and reference tables; **MIT Licence** for site code and scripts.
