# Project DELTA — Editorial UI Design System

> Scope: Binding visual, typographic, and copy rules for every interactive tool and explainer page in `project-delta` (`/tools/*`). Extends `src/styles/global.css` tokens and pairs with `AGENTS.md` editorial, attribution, and QA rules.

## 1. Visual Benchmark

- Design for **clean editorial journalism** (*Financial Times*, Institute for Fiscal Studies, *Our World in Data*).
- Never ship a cramped enterprise dashboard, dense filter sidebar, or spreadsheet box grid.
- Every section should read top-to-bottom like an annotated briefing: headline takeaway first, visual second, optional technical disclosure last.

## 2. Layout & Surfaces

Tool pages apply focused editorial overrides on top of `src/styles/global.css` (which sets `--container-max: 1160px` and `--color-canvas: #F8FAFC` for broader site pages):

| Token / Rule | Tool-Page Standard | Notes |
| --- | --- | --- |
| Page canvas | `#FFFFFF` (`--color-bg`) | Pure white page background for editorial clarity |
| Content column | Single centred column, `max-width: 1040px` | Replaces `1160px` site container on tool pages |
| Section rhythm | `48px–64px` vertical spacing between sections | Generous breathing room; never stack tight strips |
| Card padding | `24px–32px` internal padding | Comfortable touch targets and scannable whitespace |
| Tinted surfaces | `#F8FAFC` (`--color-canvas`) / `#F3F4F6` | Use soft fills instead of harsh `1px` dark borders |
| Hairline dividers | Optional `#E2E8F0` (`--color-border`) only where needed | Never wrap every stat box in dark outlines |

## 3. Typography

Uses `--font-sans` (`Inter`, system UI stack) from `src/styles/global.css`:

- **Page `h1`:** `32px–38px`, bold (`700`), tight leading (`1.15–1.2`), ink `#0F172A` (`--color-ink`).
- **Dynamic chart headline:** `20px–22px`, semibold (`600`), placed **above** the chart, stating the plain-English takeaway of the active selection.
- **Body prose:** `16px` (`1rem`), `line-height: 1.6`, ink `#1D2B3A` (`--color-text`).
- **Muted captions, footnotes & labels:** `13px–14px`, `#475569` (`--color-muted`). Never render sub-`12px` walls of text.

## 4. Summary Card Density Cap

- Cap every summary KPI card at **maximum 2 headline numbers + 1 short sub-line (`<= 15` words)**.
- Keep technical public-accounts splits (`RAME`, `RDEL`, `ONS D.99`, `F.4`, RAB-charge breakdowns) inside a **closed-by-default** collapsible `<details>` disclosure drawer beneath the summary row.
- Prefer clarity over completeness on first paint: progressive disclosure beats overcrowded cards.

## 5. Charts, Tables & Accessible Palette

All charts use **Chart.js on `#FFFFFF` backgrounds** with **strictly single y-axes** (zero secondary y-axes) and the UK Government Analysis Function accessible palette (WCAG 2.1 AA):

| Hex | Global Token | Role on Student-Loan Tools |
| --- | --- | --- |
| `#3D3D3D` | — (Dark grey) | Plan 2 / baseline comparison |
| `#28A197` | `--color-teal` | Plan 5 / pure repayment-threshold freeze |
| `#12436D` | `--color-navy` | Selected policy option / combined impact |
| `#F46A25` | `--color-orange` | Interest-taper accent only (use sparingly) |

- **Reserved site accents (`AGENTS.md` / `global.css`):** `#801650` (`--color-plum`, Pillar 3 / Mortgage Protection) and `#A285D1` (lavender overflow) stay outside the 4-colour student-loan chart mapping.
- **Multi-subject comparisons:** Prefer interactive, sortable **Visual Bar Tables** over cramped 40+ bar charts (`AGENTS.md`).
- **Responsive QA:** Verify **zero horizontal overflow** and legible controls at both mobile (`390×844`) and desktop (`1440×900`) viewports before marking UI work complete.

## 6. Copy Register, Attribution & Data Integrity

- **Separate registers strictly:**
  - *Technical Whitehall spec register* (`src/content/documents/` and engine specs in `delta-antigravity-engine` `docs/models/*.md`): formal fiscal accounting, statutory citations, equation notation.
  - *Public web tool register* (`/tools/*`): plain everyday English, active verbs, concrete pounds-per-year examples, **zero unexplained acronyms**.
- **Policy-Attribution Separation (`AGENTS.md`):** Any tool or explainer analysing an enacted or scheduled UK Government policy (such as the Plan 2 repayment threshold freeze under `SI 2026/1175`) must show a prominent, unambiguous notice stating it is UK Government law/policy and **not** a Project DELTA proposal.
- **Data & Number Integrity (`AGENTS.md`):** Never alter locked model JSON figures or silently substitute estimates. Always distinguish illustrative 75,000-borrower cohort modelling from personal financial advice and official DfE, OBR, or HMT forecasts.
