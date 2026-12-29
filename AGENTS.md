# Project DELTA Website — Editorial, Attribution & QA Rules

- **Policy-Attribution Separation:** Any explainer, interactive tool, or campaign page covering an enacted or scheduled UK Government policy (such as the Plan 2 repayment threshold freeze under `SI 2026/1175`) must display a prominent, unambiguous attribution notice stating that it is UK Government law/policy and **not** a Project DELTA proposal.
- **Data & Number Integrity:** Never alter locked model figures or silently substitute estimates. Clearly distinguish illustrative cohort modelling from personal financial advice and from official DfE, OBR, or HMT forecasts.
- **Visualisation & Mobile QA:**
  - Use strictly single-axis Chart.js panels on `#FFFFFF` backgrounds with the UK Government Analysis Function accessible palette (`#12436D`, `#28A197`, `#801650`, `#F46A25`, `#3D3D3D`, `#A285D1`).
  - Prefer interactive, sortable Visual Bar Tables over cramped 40+ bar charts for multi-subject comparisons.
  - Verify zero horizontal overflow and legible layout at both desktop (`1440×900`) and mobile (`390×844`) viewports before declaring UI work complete.
- **Markdown & Git Hygiene:**
  - Keep `remark-gfm` configured with `{ singleTilde: false }` so single approximation tildes (`~`) never render as strikethroughs.
  - Stage explicit file paths in git — never run blind `git add -A`, as macOS iCloud Drive can leave temporary duplicate files (e.g., `* 2.astro`) in the workspace.
