# Project DELTA — Public Launch Pad & Publication Archive

**Live Site:** [https://deltapolicy.org.uk/](https://deltapolicy.org.uk/)  
**Zenodo Community:** [https://zenodo.org/communities/project-delta](https://zenodo.org/communities/project-delta)  
**Open-Source Fiscal Model:** [peterwrixon/delta-antigravity-engine](https://github.com/peterwrixon/delta-antigravity-engine)  
**Contact:** `contact@deltapolicy.org.uk`

## Published Zenodo Suites (Document Suite `v1.1` — Public Release v1.1, December 2026 | `Model v0.6.0`)

| Pillar | Release & Model | Verification | Zenodo Concept DOI |
|---|---|---|---|
| **Pillar 1 — Working-Age Welfare Reform (Universal Credit Floor)** | Document Suite `v1.1` · Model `v0.6.0` | 69/69 automated checks passing | [10.5281/zenodo.25633294](https://doi.org/10.5281/zenodo.25633294) |
| **Pillar 2 — Higher Education Finance & Student Housing** | Document Suite `v1.1` · Model `v0.6.0` | 69/69 automated checks passing | [10.5281/zenodo.25633486](https://doi.org/10.5281/zenodo.25633486) |
| **Pillar 3 — Mortgage Arrears Protection** | Document Suite `v1.1` · Model `v0.6.0` | 69/69 automated checks passing | [10.5281/zenodo.25633651](https://doi.org/10.5281/zenodo.25633651) |
| **Pillar 4 — Macroeconomic Tax Governance (Unified Fiscal Envelope)** | Document Suite `v1.1` · Model `v0.6.0` | 69/69 automated checks passing | [10.5281/zenodo.25633771](https://doi.org/10.5281/zenodo.25633771) |
| **Reproducible Fiscal Microsimulation Engine (Software Archive)** | Open-Source Python RAP (`v0.6.0`) | Automated `pytest` suite | [10.5281/zenodo.25068831](https://doi.org/10.5281/zenodo.25068831) |

> **Independent Commission Notice:** Project DELTA is an independent analytical research and policy-design workstream. No UK political party, government department, statutory regulator, or external research institute has commissioned, reviewed, or endorsed these papers. All underlying code, configurations, and automated verification tests are published openly for independent audit.

---

## Hosted Publication Catalogue (`32` PDFs + `35` Lossless Markdown Files)

- **Pillar 1 (`11` documents):** `PB-1A`–`PB-1D`, `EX-1-1`–`EX-1-5`, `PP-1`, `RP-1` — served at `/universal-credit/`, `/pdfs/`, and `/markdown/` ([Zenodo DOI 10.5281/zenodo.25633294](https://doi.org/10.5281/zenodo.25633294))
- **Pillar 2 (`11` documents):** `PB-2A`–`PB-2D`, `EX-2-1`–`EX-2-4`, `PP-2`, `RP-2`, `MN-2` — served at `/higher-education/`, `/pdfs/`, and `/markdown/` ([Zenodo DOI 10.5281/zenodo.25633486](https://doi.org/10.5281/zenodo.25633486))
- **Pillar 3 (`6` documents):** `PB-3A`–`PB-3D`, `PP-3`, `RP-3` — served at `/mortgage-protection/`, `/pdfs/`, and `/markdown/` ([Zenodo DOI 10.5281/zenodo.25633651](https://doi.org/10.5281/zenodo.25633651))
- **Pillar 4 (`4` documents):** `EX-4-1`, `PB-4A`, `PB-4B`, `RP-4` — served at `/fiscal-envelope/`, `/pdfs/`, and `/markdown/` ([Zenodo DOI 10.5281/zenodo.25633771](https://doi.org/10.5281/zenodo.25633771))
- **Locked Reference Tables:** `DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md`, `DELTA_v0.6.0_PortfolioB_Locked_Tables.md`, and `DELTA_v0.5.0_RP3_Tables.md` under `public/markdown/`.

---

## Development & Sync Commands

```bash
# Sync all 32 PDFs, 35 Markdown exports, 41 PNGs, 10 JSON specs, and 32 MDX editions from sibling engine repo
npm run sync:engine

# Type-check, build static site, and preview locally
npm run check
npm run build
npm run preview
```

## Publication Manifest & Licensing

- Central synced document index: [`src/data/documents-index.json`](src/data/documents-index.json)
- Zenodo publication manifest: [`src/data/publications.json`](src/data/publications.json)
- Site metadata and DOI registry: [`src/config.ts`](src/config.ts)
- Machine-readable site index: [`public/llms.txt`](public/llms.txt)
- Citation metadata: [`CITATION.cff`](CITATION.cff)
- Dual Licence: **CC BY 4.0** for all papers, policy briefs, charts, and reference tables; **MIT Licence** for site code and scripts.
