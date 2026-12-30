import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import freezeRaw from '../data/plan2_freeze_summary_v0.6.0.json';

Chart.register(
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip
);

type CohortId = 'midcareer_22yr_45k' | 'midcareer_22yr_52k' | 'fresh_30yr';
type DecileView = 'lifetime' | 'cash3yr' | 'split';

interface HeadlineRow {
  cohort: CohortId;
  cohort_label: string;
  term_years: number;
  starting_mean_balance_gbp: number;
  scenario: string;
  mean_real_lifetime_repaid_gbp: number;
  extra_lifetime_repaid_vs_s2_gbp: number;
  extra_lifetime_repaid_vs_s3_gbp: number;
  cum_3yr_real_cash_hit_2027_30_vs_s2_gbp: number;
  cum_3yr_real_cash_hit_2027_30_vs_s3_gbp: number;
  full_repayment_share_pct: number;
}

interface DecileRow {
  decile: number;
  extra_lifetime_s1_minus_s2_gbp: number;
  extra_lifetime_s1_minus_s3_gbp: number;
  extra_lifetime_d1_minus_s2_gbp: number;
  extra_lifetime_s1_minus_d1_gbp: number;
  cash_hit_3yr_2027_30_vs_s2_gbp: number;
  cash_hit_3yr_2027_30_vs_s3_gbp: number;
  newly_dragged_any_2027_30_vs_s2_pct: number;
  newly_dragged_any_2027_30_vs_s3_pct: number;
  full_repay_s1_pct: number;
}

interface SubjectRow {
  code: string;
  subject_group: string;
  extra_lifetime_s1_minus_s2_gbp: number;
  extra_lifetime_s1_minus_s3_gbp: number;
  cash_hit_3yr_2027_30_vs_s2_gbp: number;
  cash_hit_3yr_2027_30_vs_s3_gbp: number;
  full_repay_s1_pct: number;
  midcareer_45k_extra_lifetime_s1_minus_s2_gbp: number;
  midcareer_45k_extra_lifetime_s1_minus_s3_gbp: number;
  midcareer_45k_cash_hit_3yr_vs_s2_gbp: number;
  midcareer_45k_cash_hit_3yr_vs_s3_gbp: number;
}

interface ThresholdRow {
  fiscal_year: string;
  real_lower_s1_gbp: number;
  real_lower_s2_gbp: number;
  real_lower_s3_gbp: number;
  real_upper_s1_gbp: number;
  real_upper_s2_gbp: number;
  real_upper_s3_gbp: number;
}

interface FreezeDataset {
  headline: HeadlineRow[];
  deciles: Record<CohortId, DecileRow[]>;
  subjects_14: SubjectRow[];
  threshold_trajectory_10yr: ThresholdRow[];
}

const data = freezeRaw as unknown as FreezeDataset;

const COL = {
  grey: '#3D3D3D',
  teal: '#28A197',
  tealHover: '#1D7A72',
  navy: '#12436D',
  navyHover: '#0B2D4B',
  orange: '#F46A25',
  orangeHover: '#C44D12',
  grid: '#F1F5F9',
  zeroLine: '#94A3B8',
  ink: '#0F172A',
};

const COHORT_SHORT: Record<CohortId, string> = {
  midcareer_22yr_45k: 'Mid-Career (£45k balance, 22 yrs left)',
  midcareer_22yr_52k: 'Mid-Career (£52k balance, 22 yrs left)',
  fresh_30yr: 'Fresh Graduate Cohort (30-yr term, £52k mean debt)',
};

const SUBJECT_SHORT: Record<string, { desktop: string; mobile: string }> = {
  '1': { desktop: 'Medicine & Dentistry', mobile: 'Medicine' },
  '2A': { desktop: 'Engineering (3-Yr BEng/BSc)', mobile: 'Eng. (3-Yr)' },
  '2B': { desktop: 'Engineering (4-Yr MEng)', mobile: 'Eng. (4-Yr)' },
  '3': { desktop: 'Computing', mobile: 'Computing' },
  '4A': { desktop: 'Sciences & Biosciences (3-Yr)', mobile: 'Sciences (3-Yr)' },
  '4B': { desktop: 'Phys., Math & Nat. Sci. (4-Yr)', mobile: 'Phys./Math (4-Yr)' },
  '5': { desktop: 'Economics', mobile: 'Economics' },
  '6': { desktop: 'Business & Management', mobile: 'Business' },
  '7': { desktop: 'Law', mobile: 'Law' },
  '8': { desktop: 'Social Sciences & Psychology', mobile: 'Social Sci.' },
  '9': { desktop: 'Humanities, History & Lang.', mobile: 'Humanities' },
  '10': { desktop: 'Creative & Performing Arts', mobile: 'Creative Arts' },
  '11': { desktop: 'Nursing & Midwifery', mobile: 'Nursing' },
  '12': { desktop: 'Allied Health (ex-Nursing)', mobile: 'Allied Health' },
};

const MP_LETTER_TEMPLATE = `Subject: Concern over retrospective Plan 2 student loan threshold freeze (SI 2026/1175)

Dear [MP Name],

I am writing as a constituent to raise serious concerns about The Education (Student Loans) (Repayment) (Amendment) Regulations 2026 (SI 2026/1175), laid on 11 November 2026 and scheduled to take effect on 6 April 2027. By freezing the Plan 2 repayment threshold at £29,385 and upper interest threshold at £52,885 for three years until April 2030, the regulations impose a permanent 8.5% real-terms cut in the threshold (to £26,891 in 2026 prices), taking an extra £224 a year through PAYE from earners above £29,385 by 2029-30.

When Plan 2 loans were introduced, students were told thresholds would rise annually with average earnings. Across the 14 repayment years from 2016 to 2030, successive governments—both Conservative and Labour—will have actively frozen the threshold for 8 years and uprated it with ONS Average Weekly Earnings (EARN01) for just 3. Independent microsimulation modelling (Project DELTA Model v0.6.0, constant 2026 prices) shows that while every decile pays more in 2027-30 cash, the permanent lifetime burden falls heavily on middle-earning graduates and public-sector professions such as Nursing & Midwifery (+£3,525 vs. unfrozen RPI; +£11,807 vs. the original 2010 earnings commitment), whereas the highest-earning 10% of graduates (D10) can break even or pay less (-£41 to -£709) because faster repayment trims RPI + 3% compounding.

The House of Lords Secondary Legislation Scrutiny Committee formally drew both SI 2022/1335 and SI 2026/1175 to Parliament's special attention because negative-resolution Statutory Instruments under Section 22 of the Teaching and Higher Education Act 1998 alter loan terms retrospectively without a binding Commons vote. Please will you oppose retrospective freezes to Plan 2 thresholds before 6 April 2027, ask ministers to review SI 2026/1175, and support requiring primary legislation before any government changes repayment terms for existing borrowers after they have signed up?

Yours sincerely,
[Your Name]
[Your Postcode]`;

const KEY_STATS_SUMMARY = `The UK Government's April 2027-2030 Plan 2 Student Loan Threshold Freeze (SI 2026/1175) — Verified Key Facts (Project DELTA Model v0.6.0, constant 2026 prices):

• 8 of 14 repayment years (2016-2030) frozen across successive Conservative and Labour governments — only 3 years uprated by ONS Average Weekly Earnings (EARN01) as promised in 2010.
• From 6 April 2027, a 3-year freeze cuts the real threshold permanently by 8.5% (£29,385 -> £26,891 in 2026 prices), adding +£224/yr in extra PAYE by 2029-30 (+£453 over 3 years vs. unfrozen RPI).
• Regressive lifetime impact: every earnings decile pays more in 2027-30 cash and Deciles 1-9 pay permanently more — led by Nursing & Midwifery (+£3,525 vs. RPI; +£11,807 vs. 2010 AWE) — while top 10% earners (D10) break even or save -£41 to -£709 as faster repayment trims RPI + 3% compounding.
• Full interactive charts, statutory record, and open CSV data: https://deltapolicy.org.uk/tools/plan2-threshold-freeze`;

let activeCohort: CohortId = 'midcareer_22yr_45k';
let activeDecileView: DecileView = 'lifetime';

let thresholdChart: Chart<'line', number[], string> | null = null;
let decileChart: Chart<'bar', number[], string> | null = null;
let subjectChart: Chart<'bar', number[], string> | null = null;

const fmtGBP = (n: number) => `${n < 0 ? '−' : ''}£${Math.round(Math.abs(n)).toLocaleString('en-GB')}`;
const fmtSignedGBP = (n: number) =>
  `${n > 0 ? '+' : n < 0 ? '−' : ''}£${Math.round(Math.abs(n)).toLocaleString('en-GB')}`;
const nw = (s: string) => `<span class="p2f-nowrap">${s}</span>`;

function getHeadlineS1(cohort: CohortId): HeadlineRow {
  const row = data.headline.find((h) => h.cohort === cohort && h.scenario === 'S1_enacted_freeze');
  return row || data.headline[0];
}

function hydrateFromUrl(): void {
  const p = new URLSearchParams(window.location.search);
  const c = p.get('cohort');
  const v = p.get('view');
  if (c === 'midcareer_22yr_45k' || c === 'midcareer_22yr_52k' || c === 'fresh_30yr') {
    activeCohort = c;
  }
  if (v === 'lifetime' || v === 'cash3yr' || v === 'split') {
    activeDecileView = v;
  }
}

function syncUrl(): void {
  const p = new URLSearchParams(window.location.search);
  p.set('cohort', activeCohort);
  p.set('view', activeDecileView);
  window.history.replaceState({}, '', `${window.location.pathname}?${p.toString()}`);
}

function updateBannerAndControls(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-cohort]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.cohort === activeCohort ? 'true' : 'false');
  });
  document.querySelectorAll<HTMLButtonElement>('[data-decile-view]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.decileView === activeDecileView ? 'true' : 'false');
  });

  const h = getHeadlineS1(activeCohort);
  const s2El = document.getElementById('p2f-stat-s2');
  const s2Sub = document.getElementById('p2f-stat-s2-sub');
  const s3El = document.getElementById('p2f-stat-s3');
  const s3yrEl = document.getElementById('p2f-stat-3yr');

  if (s2El) s2El.innerHTML = nw(fmtSignedGBP(h.extra_lifetime_repaid_vs_s2_gbp));
  if (s2Sub) s2Sub.textContent = `Pure 2027–30 freeze — ${COHORT_SHORT[activeCohort]}`;
  if (s3El) s3El.innerHTML = nw(fmtSignedGBP(h.extra_lifetime_repaid_vs_s3_gbp));
  if (s3yrEl) {
    s3yrEl.innerHTML = `${nw(fmtSignedGBP(h.cum_3yr_real_cash_hit_2027_30_vs_s2_gbp))} <small class="p2f-banner-alt">vs. RPI (${nw(fmtSignedGBP(h.cum_3yr_real_cash_hit_2027_30_vs_s3_gbp))} vs. AWE)</small>`;
  }

  // Decile legend labels & swatch colour
  const l1 = document.getElementById('p2f-dleg-1');
  const l2 = document.getElementById('p2f-dleg-2');
  const s2Swatch = document.getElementById('p2f-dleg-2-swatch');
  if (activeDecileView === 'split') {
    if (l1) l1.textContent = 'Repayment-threshold freeze (D1 − S2)';
    if (l2) l2.textContent = 'Interest-taper freeze (S1 − D1)';
    if (s2Swatch) s2Swatch.className = 'p2f-bar-swatch is-orange';
  } else if (activeDecileView === 'cash3yr') {
    if (l1) l1.textContent = '3-Yr Cash Squeeze vs. RPI (S1 − S2)';
    if (l2) l2.textContent = '3-Yr Cash Squeeze vs. AWE (S1 − S3)';
    if (s2Swatch) s2Swatch.className = 'p2f-bar-swatch is-navy';
  } else {
    if (l1) l1.textContent = 'Pure 2027–30 Freeze (S1 − S2)';
    if (l2) l2.textContent = 'Freeze + AWE Scrapped (S1 − S3)';
    if (s2Swatch) s2Swatch.className = 'p2f-bar-swatch is-navy';
  }
}

function renderThresholdChart(): void {
  const canvas = document.getElementById('p2f-chart-threshold') as HTMLCanvasElement | null;
  if (!canvas) return;
  if (thresholdChart) thresholdChart.destroy();

  const rows = data.threshold_trajectory_10yr;
  const labels = rows.map((r) => r.fiscal_year);
  const s1 = rows.map((r) => r.real_lower_s1_gbp);
  const s2 = rows.map((r) => r.real_lower_s2_gbp);
  const s3 = rows.map((r) => r.real_lower_s3_gbp);

  canvas.dataset.seriesCount = '3';

  thresholdChart = new Chart<'line', number[], string>(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'S1: UK Gov. Enacted Freeze (2027–30, then RPI)',
          data: s1,
          borderColor: COL.grey,
          backgroundColor: COL.grey,
          borderWidth: 2.5,
          pointRadius: 3.5,
          pointHoverRadius: 6,
          tension: 0,
        },
        {
          label: 'S2: Unfrozen RPI Counterfactual',
          data: s2,
          borderColor: COL.teal,
          backgroundColor: COL.teal,
          borderWidth: 2.5,
          borderDash: [6, 4],
          pointRadius: 3,
          pointHoverRadius: 5.5,
          tension: 0,
        },
        {
          label: 'S3: Original 2010 AWE Commitment',
          data: s3,
          borderColor: COL.navy,
          backgroundColor: COL.navy,
          borderWidth: 2.5,
          pointRadius: 3.5,
          pointHoverRadius: 6,
          tension: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: 'index', intersect: false },
      layout: { padding: { top: 8, right: 14, left: 4, bottom: 2 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: COL.ink,
          padding: 12,
          callbacks: {
            title: (items) => `Tax Year ${rows[items[0]?.dataIndex ?? 0]?.fiscal_year || ''}`,
            label: (ctx) => ` ${ctx.dataset.label}: ${fmtGBP(Number(ctx.raw || 0))}`,
            afterBody: (items) => {
              const r = rows[items[0]?.dataIndex ?? 0];
              if (!r) return [];
              const extraRpi = 0.09 * (r.real_lower_s2_gbp - r.real_lower_s1_gbp);
              const extraAwe = 0.09 * (r.real_lower_s3_gbp - r.real_lower_s1_gbp);
              return [
                ` Statutory PAYE hit above threshold: ${fmtSignedGBP(extraRpi)}/yr vs. RPI | ${fmtSignedGBP(extraAwe)}/yr vs. AWE`,
                ` Upper interest threshold (S1): ${fmtGBP(r.real_upper_s1_gbp)} (vs. ${fmtGBP(r.real_upper_s2_gbp)} RPI)`,
              ];
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          border: { color: '#E2E8F0' },
          ticks: {
            maxRotation: 45,
            autoSkipPadding: 8,
            color: '#475569',
            font: { size: 12 },
          },
        },
        y: {
          min: 25000,
          max: 34000,
          border: { display: false },
          grid: { color: COL.grid },
          title: {
            display: true,
            text: 'Real repayment threshold (£, constant 2026 prices)',
            color: '#475569',
            font: { size: 13, weight: 600 },
          },
          ticks: {
            color: '#475569',
            font: { size: 12 },
            callback: (val) => `£${(Number(val) / 1000).toFixed(0)}k`,
          },
        },
      },
    },
  });
}

function getDecileTakeawayHtml(rows: DecileRow[]): string {
  const d10 = rows[9];
  const d9 = rows[8];
  const d5 = rows[4];
  const d6 = rows[5];
  const peakS2 = rows.reduce((best, r) =>
    r.extra_lifetime_s1_minus_s2_gbp > best.extra_lifetime_s1_minus_s2_gbp ? r : best
  );
  const peakS3 = rows.reduce((best, r) =>
    r.extra_lifetime_s1_minus_s3_gbp > best.extra_lifetime_s1_minus_s3_gbp ? r : best
  );

  if (activeDecileView === 'cash3yr') {
    return (
      `Every earnings decile (D1–D10) pays more in immediate 2027–30 cash, rising to ${nw(fmtSignedGBP(d10.cash_hit_3yr_2027_30_vs_s2_gbp))} vs. RPI (${nw(fmtSignedGBP(d10.cash_hit_3yr_2027_30_vs_s3_gbp))} vs. AWE) in D10. ` +
      `At the threshold boundary, ${nw(d5.newly_dragged_any_2027_30_vs_s2_pct.toFixed(1) + '%')} of D5 borrowers and ${nw(d6.newly_dragged_any_2027_30_vs_s2_pct.toFixed(1) + '%')} of D6 borrowers are newly pulled into making repayments during 2027–30 solely by the freeze.`
    );
  }
  if (activeDecileView === 'split') {
    return (
      `Middle deciles (D5–D8) are hit almost entirely by the repayment-threshold freeze (${nw(fmtSignedGBP(peakS2.extra_lifetime_d1_minus_s2_gbp))} in D${peakS2.decile}), while upper earners in D9–D10 are hit by the simultaneous interest-taper freeze (${nw(fmtSignedGBP(d9.extra_lifetime_s1_minus_d1_gbp))} in D9; ${nw(fmtSignedGBP(d10.extra_lifetime_s1_minus_d1_gbp))} offsetting ${nw(fmtSignedGBP(d10.extra_lifetime_d1_minus_s2_gbp))} in D10). ` +
      `Higher interest accrual in D9–D10 partially or wholly offsets the interest saved by faster early principal repayment.`
    );
  }
  return (
    `Every decile pays more in immediate 2027–30 cash, and D1–D9 pay permanently more over their remaining term—peaking in D${peakS2.decile} at ${nw(fmtSignedGBP(peakS2.extra_lifetime_s1_minus_s2_gbp))} vs. RPI and in D${peakS3.decile} at ${nw(fmtSignedGBP(peakS3.extra_lifetime_s1_minus_s3_gbp))} vs. 2010 AWE. ` +
    `By contrast, top earners in D10 (${nw(d10.full_repay_s1_pct.toFixed(1) + '%')} full clearance) show ${nw(fmtSignedGBP(d10.extra_lifetime_s1_minus_s2_gbp))} vs. RPI (${nw(fmtSignedGBP(d10.extra_lifetime_s1_minus_s3_gbp))} vs. AWE) because faster early repayment trims years of RPI + 3% compounding.`
  );
}

function renderDecileChart(): void {
  const canvas = document.getElementById('p2f-chart-deciles') as HTMLCanvasElement | null;
  if (!canvas) return;
  if (decileChart) decileChart.destroy();

  const rows = data.deciles[activeCohort];
  const labels = rows.map((r) => `D${r.decile}`);

  let ds1Label = 'Pure 2027–30 Freeze (S1 − S2)';
  let ds2Label = 'Freeze + AWE Scrapped (S1 − S3)';
  let ds1Data = rows.map((r) => Math.round(r.extra_lifetime_s1_minus_s2_gbp));
  let ds2Data = rows.map((r) => Math.round(r.extra_lifetime_s1_minus_s3_gbp));
  let ds2Color = COL.navy;
  let ds2Hover = COL.navyHover;
  let yTitle = 'Extra lifetime repayment (£, constant 2026 prices)';

  if (activeDecileView === 'cash3yr') {
    ds1Label = '3-Yr Cash Squeeze vs. RPI (S1 − S2)';
    ds2Label = '3-Yr Cash Squeeze vs. AWE (S1 − S3)';
    ds1Data = rows.map((r) => Math.round(r.cash_hit_3yr_2027_30_vs_s2_gbp));
    ds2Data = rows.map((r) => Math.round(r.cash_hit_3yr_2027_30_vs_s3_gbp));
    yTitle = 'Cumulative 2027–30 extra PAYE (£, constant 2026 prices)';
  } else if (activeDecileView === 'split') {
    ds1Label = 'Repayment-threshold freeze (D1 − S2)';
    ds2Label = 'Interest-taper freeze (S1 − D1)';
    ds1Data = rows.map((r) => Math.round(r.extra_lifetime_d1_minus_s2_gbp));
    ds2Data = rows.map((r) => Math.round(r.extra_lifetime_s1_minus_d1_gbp));
    ds2Color = COL.orange;
    ds2Hover = COL.orangeHover;
    yTitle = 'Decomposition of pure freeze S1 − S2 (£, constant 2026 prices)';
  }

  canvas.dataset.cohort = activeCohort;
  canvas.dataset.view = activeDecileView;
  canvas.dataset.d10Primary = String(ds1Data[9]);
  canvas.dataset.d10Secondary = String(ds2Data[9]);

  decileChart = new Chart<'bar', number[], string>(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: ds1Label,
          data: ds1Data,
          backgroundColor: COL.teal,
          hoverBackgroundColor: COL.tealHover,
          borderColor: '#FFFFFF',
          borderWidth: 1,
          borderRadius: 2,
          categoryPercentage: 0.74,
          barPercentage: 0.84,
        },
        {
          label: ds2Label,
          data: ds2Data,
          backgroundColor: ds2Color,
          hoverBackgroundColor: ds2Hover,
          borderColor: '#FFFFFF',
          borderWidth: 1,
          borderRadius: 2,
          categoryPercentage: 0.74,
          barPercentage: 0.84,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: 'index', intersect: false },
      layout: { padding: { top: 10, right: 12, left: 4, bottom: 2 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: COL.ink,
          padding: 12,
          callbacks: {
            title: (items) => {
              const r = rows[items[0]?.dataIndex ?? 0];
              return `Earnings Decile D${r.decile} — ${COHORT_SHORT[activeCohort]}`;
            },
            label: (ctx) => ` ${ctx.dataset.label}: ${fmtSignedGBP(Number(ctx.raw || 0))}`,
            afterBody: (items) => {
              const r = rows[items[0]?.dataIndex ?? 0];
              if (!r) return [];
              if (activeDecileView === 'cash3yr') {
                return [
                  ` Newly dragged into repaying (2027–30 vs. RPI): ${r.newly_dragged_any_2027_30_vs_s2_pct.toFixed(1)}%`,
                  ` Newly dragged into repaying (2027–30 vs. AWE): ${r.newly_dragged_any_2027_30_vs_s3_pct.toFixed(1)}%`,
                ];
              }
              if (activeDecileView === 'split') {
                return [
                  ` Combined pure freeze (S1 − S2): ${fmtSignedGBP(r.extra_lifetime_s1_minus_s2_gbp)}`,
                  ` Full clearance share under S1: ${r.full_repay_s1_pct.toFixed(1)}%`,
                ];
              }
              return [
                ` Immediate 3-yr cash squeeze (2027–30): ${fmtSignedGBP(r.cash_hit_3yr_2027_30_vs_s2_gbp)} vs. RPI`,
                ` Full clearance share under S1: ${r.full_repay_s1_pct.toFixed(1)}%`,
              ];
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          border: { color: '#E2E8F0' },
          ticks: {
            autoSkip: false,
            maxRotation: 0,
            color: '#475569',
            font: { size: 12, weight: 500 },
          },
          title: {
            display: true,
            text: 'Lifetime graduate earnings decile (D1 lowest to D10 highest)',
            color: '#475569',
            font: { size: 13, weight: 600 },
            padding: { top: 8 },
          },
        },
        y: {
          border: { display: false },
          grid: {
            color: (ctx) => (ctx.tick.value === 0 ? COL.zeroLine : COL.grid),
            lineWidth: (ctx) => (ctx.tick.value === 0 ? 1.5 : 1),
          },
          title: {
            display: true,
            text: yTitle,
            color: '#475569',
            font: { size: 13, weight: 600 },
          },
          ticks: {
            color: '#475569',
            font: { size: 12 },
            callback: (val) => {
              const n = Number(val);
              if (n === 0) return '£0';
              if (Math.abs(n) >= 1000) {
                return `${n < 0 ? '−' : '+'}£${(Math.abs(n) / 1000).toFixed(Math.abs(n) % 1000 === 0 ? 0 : 1)}k`;
              }
              return `${n < 0 ? '−' : '+'}£${Math.abs(n)}`;
            },
          },
        },
      },
    },
  });

  const takeawayEl = document.getElementById('p2f-decile-takeaway');
  if (takeawayEl) takeawayEl.innerHTML = getDecileTakeawayHtml(rows);
}

function renderSubjectChart(): void {
  const canvas = document.getElementById('p2f-chart-subjects') as HTMLCanvasElement | null;
  if (!canvas) return;
  if (subjectChart) subjectChart.destroy();

  const isFresh = activeCohort === 'fresh_30yr';
  const isMid52 = activeCohort === 'midcareer_22yr_52k';
  const isNarrow = window.innerWidth < 640;

  const titleEl = document.getElementById('p2f-subj-title');
  const note52 = document.getElementById('p2f-subj-52k-note');
  if (titleEl) {
    titleEl.textContent = isFresh
      ? 'Extra lifetime repayment across all 14 degree subjects (Fresh 30-year cohort, constant 2026 prices), sorted by combined impact.'
      : 'Extra lifetime repayment across all 14 degree subjects (Mid-Career £45k balance, constant 2026 prices), sorted by combined impact.';
  }
  if (note52) note52.hidden = !isMid52;

  const rows = data.subjects_14.map((s) => {
    const shortMap = SUBJECT_SHORT[s.code];
    return {
      code: s.code,
      fullName: s.subject_group,
      axisLabel: shortMap ? (isNarrow ? shortMap.mobile : shortMap.desktop) : s.subject_group,
      s1MinusS2: Math.round(
        isFresh ? s.extra_lifetime_s1_minus_s2_gbp : s.midcareer_45k_extra_lifetime_s1_minus_s2_gbp
      ),
      s1MinusS3: Math.round(
        isFresh ? s.extra_lifetime_s1_minus_s3_gbp : s.midcareer_45k_extra_lifetime_s1_minus_s3_gbp
      ),
      cash3yrS2: Math.round(
        isFresh ? s.cash_hit_3yr_2027_30_vs_s2_gbp : s.midcareer_45k_cash_hit_3yr_vs_s2_gbp
      ),
      cash3yrS3: Math.round(
        isFresh ? s.cash_hit_3yr_2027_30_vs_s3_gbp : s.midcareer_45k_cash_hit_3yr_vs_s3_gbp
      ),
      fullRepayPct: s.full_repay_s1_pct,
    };
  });

  rows.sort((a, b) => b.s1MinusS3 - a.s1MinusS3);

  canvas.dataset.cohort = isFresh ? 'fresh_30yr' : 'midcareer_22yr_45k';
  canvas.dataset.topSubject = `${rows[0].code}:${rows[0].s1MinusS3}`;
  canvas.dataset.subjectCount = String(rows.length);

  subjectChart = new Chart<'bar', number[], string>(canvas, {
    type: 'bar',
    data: {
      labels: rows.map((r) => r.axisLabel),
      datasets: [
        {
          label: 'Pure Freeze (S1 − S2 vs. RPI)',
          data: rows.map((r) => r.s1MinusS2),
          backgroundColor: COL.teal,
          hoverBackgroundColor: COL.tealHover,
          borderColor: '#FFFFFF',
          borderWidth: 1,
          borderRadius: 2,
          categoryPercentage: 0.74,
          barPercentage: 0.84,
        },
        {
          label: 'Freeze + AWE Scrapped (S1 − S3)',
          data: rows.map((r) => r.s1MinusS3),
          backgroundColor: COL.navy,
          hoverBackgroundColor: COL.navyHover,
          borderColor: '#FFFFFF',
          borderWidth: 1,
          borderRadius: 2,
          categoryPercentage: 0.74,
          barPercentage: 0.84,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: 'index', axis: 'y', intersect: false },
      layout: { padding: { top: 6, right: 16, left: 2, bottom: 2 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: COL.ink,
          padding: 12,
          callbacks: {
            title: (items) => rows[items[0]?.dataIndex ?? 0]?.fullName || '',
            label: (ctx) => ` ${ctx.dataset.label}: ${fmtSignedGBP(Number(ctx.raw || 0))}`,
            afterBody: (items) => {
              const r = rows[items[0]?.dataIndex ?? 0];
              if (!r) return [];
              return [
                ` Immediate 3-yr cash squeeze (2027–30): ${fmtSignedGBP(r.cash3yrS2)} vs. RPI (${fmtSignedGBP(r.cash3yrS3)} vs. AWE)`,
                ` Fresh-cohort full clearance share (S1): ${r.fullRepayPct.toFixed(1)}%`,
              ];
            },
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          border: { display: false },
          grid: { color: COL.grid },
          title: {
            display: true,
            text: 'Extra lifetime repayment (£, constant 2026 prices)',
            color: '#475569',
            font: { size: 13, weight: 600 },
          },
          ticks: {
            color: '#475569',
            font: { size: 12 },
            callback: (val) => {
              const n = Number(val);
              return n === 0 ? '£0' : `+£${Math.round(n / 1000)}k`;
            },
          },
        },
        y: {
          grid: { display: false },
          border: { color: '#E2E8F0' },
          ticks: {
            autoSkip: false,
            color: '#1D2B3A',
            font: { size: 12, weight: 600 },
          },
        },
      },
    },
  });
}

function downloadDecilePng(): void {
  if (!decileChart) return;
  const src = decileChart.canvas;
  const off = document.createElement('canvas');
  const padTop = 36;
  off.width = src.width;
  off.height = src.height + padTop;
  const ctx = off.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, off.width, off.height);
  ctx.fillStyle = COL.ink;
  ctx.font = 'bold 14px system-ui, -apple-system, sans-serif';
  ctx.fillText(
    `Plan 2 Threshold Freeze (2027–30) — ${COHORT_SHORT[activeCohort]} (${activeDecileView}, £ 2026 prices)`,
    16,
    24
  );
  ctx.drawImage(src, 0, padTop);

  const a = document.createElement('a');
  a.download = `plan2-threshold-freeze-${activeCohort}-${activeDecileView}.png`;
  a.href = off.toDataURL('image/png');
  a.click();
}

function downloadCsv(): void {
  const h = getHeadlineS1(activeCohort);
  const deciles = data.deciles[activeCohort];
  const isFresh = activeCohort === 'fresh_30yr';
  const lines: string[] = [];

  lines.push(
    'Section,Cohort,Mean_Extra_Lifetime_vs_RPI_GBP,Mean_Extra_Lifetime_vs_AWE_GBP,Mean_3Yr_Cash_Hit_vs_RPI_GBP,Mean_3Yr_Cash_Hit_vs_AWE_GBP,Full_Repay_S1_Pct'
  );
  lines.push(
    `Headline,"${h.cohort_label}",${h.extra_lifetime_repaid_vs_s2_gbp.toFixed(2)},${h.extra_lifetime_repaid_vs_s3_gbp.toFixed(2)},${h.cum_3yr_real_cash_hit_2027_30_vs_s2_gbp.toFixed(2)},${h.cum_3yr_real_cash_hit_2027_30_vs_s3_gbp.toFixed(2)},${h.full_repayment_share_pct.toFixed(2)}`
  );

  lines.push('');
  lines.push(
    'Decile,Extra_Lifetime_S1_minus_S2_GBP,Extra_Lifetime_S1_minus_S3_GBP,Repayment_Freeze_D1_minus_S2_GBP,Interest_Freeze_S1_minus_D1_GBP,Cash_3Yr_vs_S2_GBP,Cash_3Yr_vs_S3_GBP,Newly_Dragged_2027_30_vs_S2_Pct,Full_Repay_S1_Pct'
  );
  for (const r of deciles) {
    lines.push(
      `D${r.decile},${r.extra_lifetime_s1_minus_s2_gbp.toFixed(2)},${r.extra_lifetime_s1_minus_s3_gbp.toFixed(2)},${r.extra_lifetime_d1_minus_s2_gbp.toFixed(2)},${r.extra_lifetime_s1_minus_d1_gbp.toFixed(2)},${r.cash_hit_3yr_2027_30_vs_s2_gbp.toFixed(2)},${r.cash_hit_3yr_2027_30_vs_s3_gbp.toFixed(2)},${r.newly_dragged_any_2027_30_vs_s2_pct.toFixed(2)},${r.full_repay_s1_pct.toFixed(2)}`
    );
  }

  lines.push('');
  lines.push(
    `Subject_Code,Subject_Group,Basis,Extra_Lifetime_S1_minus_S2_GBP,Extra_Lifetime_S1_minus_S3_GBP,Cash_3Yr_vs_S2_GBP,Cash_3Yr_vs_S3_GBP`
  );
  const basis = isFresh ? 'fresh_30yr' : 'midcareer_22yr_45k';
  for (const s of data.subjects_14) {
    const s2 = isFresh ? s.extra_lifetime_s1_minus_s2_gbp : s.midcareer_45k_extra_lifetime_s1_minus_s2_gbp;
    const s3 = isFresh ? s.extra_lifetime_s1_minus_s3_gbp : s.midcareer_45k_extra_lifetime_s1_minus_s3_gbp;
    const c2 = isFresh ? s.cash_hit_3yr_2027_30_vs_s2_gbp : s.midcareer_45k_cash_hit_3yr_vs_s2_gbp;
    const c3 = isFresh ? s.cash_hit_3yr_2027_30_vs_s3_gbp : s.midcareer_45k_cash_hit_3yr_vs_s3_gbp;
    lines.push(
      `"${s.code}","${s.subject_group}","${basis}",${s2.toFixed(2)},${s3.toFixed(2)},${c2.toFixed(2)},${c3.toFixed(2)}`
    );
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `project-delta-plan2-threshold-freeze-${activeCohort}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function fallbackCopyText(text: string): boolean {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

async function copyWithFeedback(
  button: HTMLButtonElement,
  text: string,
  confirmedLabel: string,
  announcement: string
): Promise<void> {
  const defaultLabel = button.dataset.defaultLabel || button.textContent?.trim() || 'Copy';
  button.dataset.defaultLabel = defaultLabel;

  let copied = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch {
    copied = false;
  }
  if (!copied) {
    copied = fallbackCopyText(text);
  }

  button.textContent = confirmedLabel;
  button.classList.add('is-copied');
  button.dataset.copied = 'true';

  const statusEl = document.getElementById('p2f-action-status');
  if (statusEl) statusEl.textContent = announcement;

  const prevTimer = Number(button.dataset.copyTimer || 0);
  if (prevTimer) window.clearTimeout(prevTimer);
  const timer = window.setTimeout(() => {
    button.textContent = defaultLabel;
    button.classList.remove('is-copied');
    delete button.dataset.copied;
  }, 2400);
  button.dataset.copyTimer = String(timer);
}

function renderDynamic(): void {
  updateBannerAndControls();
  renderDecileChart();
  renderSubjectChart();
}

function bindEvents(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-cohort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = btn.dataset.cohort as CohortId;
      if (!c) return;
      activeCohort = c;
      syncUrl();
      renderDynamic();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-decile-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.decileView as DecileView;
      if (!v) return;
      activeDecileView = v;
      syncUrl();
      updateBannerAndControls();
      renderDecileChart();
    });
  });

  document.getElementById('p2f-download-png')?.addEventListener('click', downloadDecilePng);
  document.getElementById('p2f-download-csv')?.addEventListener('click', downloadCsv);
  document.getElementById('p2f-action-csv')?.addEventListener('click', downloadCsv);

  const mpBtn = document.getElementById('p2f-copy-mp') as HTMLButtonElement | null;
  mpBtn?.addEventListener('click', () => {
    void copyWithFeedback(
      mpBtn,
      MP_LETTER_TEMPLATE,
      'MP letter copied ✓',
      'MP letter template copied to clipboard.'
    );
  });

  const statsBtn = document.getElementById('p2f-copy-stats') as HTMLButtonElement | null;
  statsBtn?.addEventListener('click', () => {
    void copyWithFeedback(
      statsBtn,
      KEY_STATS_SUMMARY,
      'Key stats copied ✓',
      'Key statistics summary copied to clipboard.'
    );
  });

  let lastNarrow = window.innerWidth < 640;
  window.addEventListener('resize', () => {
    const nowNarrow = window.innerWidth < 640;
    if (nowNarrow !== lastNarrow) {
      lastNarrow = nowNarrow;
      renderSubjectChart();
    }
  });
}

function init(): void {
  hydrateFromUrl();
  bindEvents();
  renderThresholdChart();
  renderDynamic();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
