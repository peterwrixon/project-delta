import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  LinearScale,
  Tooltip,
  type ChartDataset,
} from 'chart.js';
import macroRaw from '../data/student_loans_macro_matrix_v0.6.0.json';

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip
);

type GrantChoice = 'default' | 'full_14_subject_grants' | 'capped_fees_only';
type ChartView = 'decile' | 'subject';
type PresetId = 'plan5' | 'delta' | 'zero' | 'boe4' | 'prog' | 'awe';
type SubjectSortKey = 'repaid' | 'delta' | 'debt' | 'name';

interface MacroScenario {
  mean_debt_gbp: number;
  dfe_frem_rab_pct: number;
  ons_d99_pct: number;
  dfe_ons_gap_pp: number;
  full_repay_pct: number;
  cohort_rab_outlay_bn: number;
  direct_uni_grants_bn: number;
  total_core_he_subsidy_bn: number;
  unpaid_trac_deficit_bn: number;
  decile_mean_lifetime_repaid_gbp: number[];
}

interface MacroMatrix {
  entrants: number;
  presets: Record<string, string>;
  decile_mean_43yr_earnings_gbp: number[];
  scenarios: Record<string, MacroScenario>;
}

interface SubjectMeta {
  code: string;
  name: string;
  funding_tier: string;
  study_yrs: number;
  full_grant_uni_grant_gbp: number;
}

interface SubjectMatrix {
  columns: string[];
  subjects: SubjectMeta[];
  scenarios: Record<string, number[][]>;
}

interface ExplorerState {
  ir: string;
  rep: string;
  term: string;
  idx: string;
  bs: string;
  gc: GrantChoice;
  r2: string;
  view: ChartView;
}

interface PresetDef {
  id: PresetId;
  label: string;
  params: Omit<ExplorerState, 'view'>;
}

const macro = macroRaw as unknown as MacroMatrix;
const PLAN5_KEY = macro.presets.plan5_baseline;
const PLAN2_KEY = macro.presets.live_plan2;
const PLAN5 = macro.scenarios[PLAN5_KEY];
const PLAN2 = macro.scenarios[PLAN2_KEY];

// UK Government Analysis Function Accessible Palette (Plan 2 -> Plan 5 -> Selected)
const COL = {
  plan2: '#3D3D3D',
  plan2Hover: '#262626',
  plan5: '#28A197',
  plan5Hover: '#1D7A72',
  selected: '#12436D',
  selectedHover: '#0B2D4B',
  grid: '#F1F5F9',
  ink: '#0F172A',
};

const PRESETS: PresetDef[] = [
  {
    id: 'plan5',
    label: 'Current Law (Plan 5)',
    params: { ir: 'plan5_rpi', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'plan5_private', gc: 'default', r2: '1000' },
  },
  {
    id: 'delta',
    label: 'Lower Debt (DELTA)',
    params: { ir: 'pes_245', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000' },
  },
  {
    id: 'zero',
    label: '0% Interest',
    params: { ir: 'zero_nominal', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000' },
  },
  {
    id: 'boe4',
    label: 'Higher Interest (4%)',
    params: { ir: 'boe_base_400', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000' },
  },
  {
    id: 'prog',
    label: 'Lower Rate for Mid-Earners (6% / 12%)',
    params: { ir: 'pes_245', rep: 'prog_6_12', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000' },
  },
  {
    id: 'awe',
    label: 'Wages-Linked Threshold',
    params: { ir: 'pes_245', rep: 'flat_9', term: '40', idx: 'awe_real_12', bs: 'spts_net_trac', gc: 'default', r2: '1000' },
  },
];

// Compact horizontal labels for narrow viewports (full official names always appear in tooltips)
const SUBJECT_SHORT_LABELS: Record<string, { desktop: string; mobile: string }> = {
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

let state: ExplorerState = {
  ir: 'pes_245',
  rep: 'flat_9',
  term: '40',
  idx: 'rpi',
  bs: 'spts_net_trac',
  gc: 'default',
  r2: '1000',
  view: 'decile',
};

let subjectData: SubjectMatrix | null = null;
let subjectPromise: Promise<SubjectMatrix> | null = null;
let activeChart: Chart<'bar', number[], string | string[]> | null = null;
let subjectSortKey: SubjectSortKey = 'repaid';
let subjectSortDir: 1 | -1 = -1;
const expandedSubjects = new Set<string>();

const DECILE_AVG_ANNUAL_K = macro.decile_mean_43yr_earnings_gbp.map((tot) => Math.round(tot / 43 / 1000));

const IR_LABELS: Record<string, string> = {
  zero_nominal: '0.00% nominal interest (real balance falls with inflation)',
  cpi_200: '2.00% nominal fixed (OBR long-run CPI steady-state target)',
  pes_245:
    '2.45% HMT FReM rate (PES 2025 09: −0.55% real to Feb 2030 at ~3.0% RPI; +0.35% real post-2030 at ~2.1% RPI/CPIH)',
  plan5_rpi:
    'Plan 5 RPI interest (~3.0% nominal medium term to Feb 2030; ~2.1% nominal OBR long-run post-2030 after RPI→CPIH alignment; 0% real vs. RPI)',
  boe_base_400: '4.00% nominal illustrative rate (~1.0% real to Feb 2030; ~1.9% real post-2030)',
};
const REP_LABELS: Record<string, string> = {
  flat_8: '8% repayment rate (above £25,000)',
  flat_9: '9% repayment rate (above £25,000)',
  flat_10: '10% repayment rate (above £25,000)',
  prog_6_12: '6% / 12% stepped repayment rate (6% from £25,000–£50,270; 12% above £50,270)',
};
const TERM_LABELS: Record<string, string> = {
  '35': '35-year repayment term',
  '40': '40-year repayment term',
  spa_68: 'Repayment term to State Pension Age (age 68)',
};
const IDX_LABELS: Record<string, string> = {
  rpi: 'RPI-linked threshold (~3.0%/yr medium term to Feb 2030; ~2.1%/yr OBR long-run post-2030 after RPI→CPIH alignment; CPI 2.0%)',
  awe_real_12:
    'AWE wages-linked threshold (ONS EARN01 KAI9: ~4.2%/yr nominal to 2030; ~3.3%/yr OBR long-run = +1.2%/yr real)',
};

function getActiveSpecHtml(s: ExplorerState): string {
  const fundingBase =
    s.bs === 'plan5_private'
      ? '£9,790 fee cap + private rent maintenance loans'
      : s.bs === 'spts_cap_fee'
        ? 'Public Trust housing (SPTSA) + £9,790 fee cap'
        : s.bs === 'spts_net_trac'
          ? 'Public Trust housing (SPTSA) + targeted Net TRAC grants'
          : s.gc === 'capped_fees_only'
            ? 'Public Trust housing (SPTSA) + capped fees only'
            : 'Public Trust housing (SPTSA) + full 14-subject grants';
  const fundingLabel =
    s.bs !== 'plan5_private'
      ? `${fundingBase} (£${Number(getEffectiveR2(s)).toLocaleString('en-GB')}/yr optional essentials cap)`
      : fundingBase;

  const items: Array<[string, string]> = [
    ['Interest', IR_LABELS[s.ir] || s.ir],
    ['Repayment rate', REP_LABELS[s.rep] || s.rep],
    ['Repayment term', TERM_LABELS[s.term] || s.term],
    ['Threshold uprating', IDX_LABELS[s.idx] || s.idx],
    ['Funding & housing', fundingLabel],
  ];

  return (
    `<span class="sle-spec-heading">Active policy levers:</span>` +
    `<ul class="sle-spec-list">` +
    items.map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`).join('') +
    `</ul>`
  );
}

// Formatters
const fmtGBP = (n: number) => `${n < 0 ? '−' : ''}£${Math.round(Math.abs(n)).toLocaleString('en-GB')}`;
const fmtSignedGBP = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}£${Math.round(Math.abs(n)).toLocaleString('en-GB')}`;
const fmtBn = (n: number) => `${n < 0 ? '−' : ''}£${Math.abs(n).toFixed(2)}bn`;
const fmtSignedBn = (n: number) => `${n > 0.004 ? '+' : n < -0.004 ? '−' : ''}£${Math.abs(n).toFixed(2)}bn`;
const fmtGap = (n: number) =>
  `${n > 0.004 ? '+' : n < -0.004 ? '−' : ''}${Math.abs(n) < 0.005 ? '0.00' : Math.abs(n).toFixed(2)}pp`;

function getEffectiveR2(s: ExplorerState): string {
  if (s.bs === 'spts_net_trac' && s.term === '40' && s.idx === 'rpi') {
    return s.r2;
  }
  return '1000';
}

function getScenarioKey(s: ExplorerState): string {
  const effR2 = getEffectiveR2(s);
  const candidate = `${s.ir}|${s.rep}|${s.term}|${s.idx}|${s.bs}|${effR2}`;
  if (macro.scenarios[candidate]) return candidate;
  const fallback = `${s.ir}|${s.rep}|${s.term}|${s.idx}|${s.bs}|1000`;
  if (macro.scenarios[fallback]) return fallback;
  return macro.presets.delta_lead;
}

function getMatchedPreset(s: ExplorerState): PresetDef | null {
  for (const p of PRESETS) {
    const k = p.params;
    const sameR2 = s.bs === 'plan5_private' ? true : getEffectiveR2(s) === k.r2;
    const sameGc = s.bs === 'spts_capped_non_priority' ? s.gc === k.gc : true;
    if (
      s.ir === k.ir &&
      s.rep === k.rep &&
      s.term === k.term &&
      s.idx === k.idx &&
      s.bs === k.bs &&
      sameR2 &&
      sameGc
    ) {
      return p;
    }
  }
  return null;
}

interface ComputedScenario {
  key: string;
  label: string;
  matchedPreset: PresetDef | null;
  raw: MacroScenario;
  meanDebt: number;
  dfeRab: number;
  onsD99: number;
  gap: number;
  fullRepay: number;
  rabOutlayBn: number;
  grantsBn: number;
  totalSubsidyBn: number;
  roundedDeltaVsPlan5Bn: number;
  deficitBn: number;
}

function computeScenario(s: ExplorerState): ComputedScenario {
  const key = getScenarioKey(s);
  const raw = macro.scenarios[key];
  const matchedPreset = getMatchedPreset(s);

  let grantsBn = raw.direct_uni_grants_bn;
  let deficitBn = raw.unpaid_trac_deficit_bn;
  let totalSubsidyBn = raw.total_core_he_subsidy_bn;

  if (s.bs === 'spts_capped_non_priority' && s.gc === 'capped_fees_only') {
    grantsBn = 2.771;
    deficitBn = -1.29;
    totalSubsidyBn = raw.cohort_rab_outlay_bn + grantsBn;
  }

  // Compute delta directly from rounded 2-d.p. displayed values so 7.94 - 7.42 always reads +£0.52bn
  const roundedActive = Number(totalSubsidyBn.toFixed(2));
  const roundedPlan5 = Number(PLAN5.total_core_he_subsidy_bn.toFixed(2));
  const roundedDeltaVsPlan5Bn = Number((roundedActive - roundedPlan5).toFixed(2));

  return {
    key,
    label: matchedPreset ? matchedPreset.label : 'Custom Selection',
    matchedPreset,
    raw,
    meanDebt: raw.mean_debt_gbp,
    dfeRab: raw.dfe_frem_rab_pct,
    onsD99: raw.ons_d99_pct,
    gap: raw.dfe_ons_gap_pp,
    fullRepay: raw.full_repay_pct,
    rabOutlayBn: raw.cohort_rab_outlay_bn,
    grantsBn,
    totalSubsidyBn,
    roundedDeltaVsPlan5Bn,
    deficitBn,
  };
}

function getFundingSelectValue(s: ExplorerState): string {
  if (s.bs === 'plan5_private') return 'plan5_private';
  if (s.bs === 'spts_cap_fee') return 'spts_cap_fee';
  if (s.bs === 'spts_net_trac') return 'spts_net_trac';
  if (s.bs === 'spts_capped_non_priority') {
    return s.gc === 'capped_fees_only' ? 'capped_fees_only' : 'full_14_subject_grants';
  }
  return 'spts_net_trac';
}

const nw = (s: string) => `<span class="sle-nowrap">${s}</span>`;

function getTakeawayHtml(m: ComputedScenario): string {
  const deltaStr = nw(fmtSignedBn(m.roundedDeltaVsPlan5Bn));
  if (m.matchedPreset?.id === 'plan5') {
    return `Current Plan 5 rules hold total taxpayer subsidy at ${nw('£7.42bn')}, while leaving a ${nw('−£1.67bn')} university teaching funding gap.`;
  }
  if (m.matchedPreset?.id === 'delta') {
    return `Lower starting debt cuts lifetime repayments for middle and higher earners, while raising taxpayer subsidy by ${deltaStr} to close university funding gaps.`;
  }
  if (m.matchedPreset?.id === 'zero') {
    return `Zero interest cuts lifetime repayments for higher earners, while raising taxpayer subsidy by ${deltaStr}.`;
  }
  if (m.matchedPreset?.id === 'boe4') {
    return `A ${nw('4%')} interest rate increases lifetime repayments for upper-middle earners and reduces measured taxpayer subsidy by ${nw(fmtBn(Math.abs(m.roundedDeltaVsPlan5Bn)))}.`;
  }
  if (m.matchedPreset?.id === 'prog') {
    return `A ${nw('6% / 12%')} repayment rate lowers lifetime repayments for lower and middle earners, while raising taxpayer subsidy by ${deltaStr} versus Plan 5.`;
  }
  if (m.matchedPreset?.id === 'awe') {
    return `Linking the ${nw('£25,000')} threshold to wage growth lowers bills for lower and middle earners, while raising taxpayer subsidy by ${deltaStr} versus Plan 5.`;
  }
  if (m.deficitBn < -0.004) {
    return `These custom rules set taxpayer subsidy at ${nw(fmtBn(m.totalSubsidyBn))} (${deltaStr} vs. Plan 5) and typical debt at ${nw(fmtGBP(m.meanDebt))}, leaving a ${nw(fmtBn(m.deficitBn))} university funding gap.`;
  }
  return `These custom rules set taxpayer subsidy at ${nw(fmtBn(m.totalSubsidyBn))} (${deltaStr} vs. Plan 5), with typical debt of ${nw(fmtGBP(m.meanDebt))} and ${nw(m.fullRepay.toFixed(1) + '%')} repaying in full.`;
}

function buildPermalink(): string {
  const params = new URLSearchParams();
  params.set('ir', state.ir);
  params.set('rep', state.rep);
  params.set('term', state.term);
  params.set('idx', state.idx);
  params.set('bs', state.bs);
  if (state.bs === 'spts_capped_non_priority') params.set('gc', state.gc);
  if (state.bs !== 'plan5_private') params.set('r2', state.r2);
  params.set('view', state.view);
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

function hydrateFromUrl(): void {
  const p = new URLSearchParams(window.location.search);
  const ir = p.get('ir');
  const rep = p.get('rep');
  const term = p.get('term');
  const idx = p.get('idx');
  const bs = p.get('bs');
  const gc = p.get('gc');
  const r2 = p.get('r2');
  const view = p.get('view') || (p.get('tab') === 'subject' ? 'subject' : null);

  if (ir && ['plan5_rpi', 'pes_245', 'zero_nominal', 'cpi_200', 'boe_base_400'].includes(ir)) state.ir = ir;
  if (rep && ['flat_8', 'flat_9', 'flat_10', 'prog_6_12'].includes(rep)) state.rep = rep;
  if (term && ['35', '40', 'spa_68'].includes(term)) state.term = term;
  if (idx && ['rpi', 'awe_real_12'].includes(idx)) state.idx = idx;
  if (bs && ['plan5_private', 'spts_cap_fee', 'spts_net_trac', 'spts_capped_non_priority'].includes(bs)) state.bs = bs;
  if (gc && ['default', 'full_14_subject_grants', 'capped_fees_only'].includes(gc)) state.gc = gc as GrantChoice;
  if (r2 && ['0', '750', '1000'].includes(r2)) state.r2 = r2;
  if (view === 'decile' || view === 'subject') state.view = view;
}

function setStatusMessage(msg: string): void {
  const el = document.getElementById('sle-action-status');
  if (!el) return;
  el.textContent = msg;
  window.setTimeout(() => {
    if (el.textContent === msg) el.textContent = '';
  }, 2800);
}

async function ensureSubjectData(): Promise<SubjectMatrix> {
  if (subjectData) return subjectData;
  const loadingEl = document.getElementById('sle-chart-loading');
  if (loadingEl) loadingEl.hidden = false;

  if (!subjectPromise) {
    subjectPromise = fetch('/data/student_loans_subject_matrix_v0.6.0.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SubjectMatrix>;
      })
      .then((data) => {
        subjectData = data;
        return data;
      })
      .finally(() => {
        if (loadingEl) loadingEl.hidden = true;
      });
  }
  return subjectPromise;
}

function getEffectiveSubjectMetrics(data: SubjectMatrix, scenarioKey: string, idx: number, isActiveScenario: boolean) {
  const rows = data.scenarios[scenarioKey] || data.scenarios[macro.presets.delta_lead];
  const r = rows[idx];
  const meta = data.subjects[idx];
  let directUniGrant = r[3];

  if (
    isActiveScenario &&
    state.bs === 'spts_capped_non_priority' &&
    state.gc === 'capped_fees_only' &&
    meta.funding_tier === 'Full TRAC Fee'
  ) {
    directUniGrant = 0;
  }

  return {
    code: meta.code,
    fullName: meta.name,
    fundingTier: meta.funding_tier,
    meanDebt: r[0],
    writeOffPct: r[2],
    fullRepayPct: Number((100 - r[2]).toFixed(1)),
    directUniGrant,
    expectedRepaid: r[6],
  };
}

function syncControls(m: ComputedScenario): void {
  // Preset pills
  document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((btn) => {
    const active = m.matchedPreset?.id === btn.dataset.preset;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  // Custom dot on Customise parameters toggle
  const customDot = document.getElementById('sle-custom-dot');
  if (customDot) customDot.hidden = m.matchedPreset !== null;

  // Funding dropdown
  const fundSelect = document.getElementById('sle-funding-select') as HTMLSelectElement | null;
  if (fundSelect) fundSelect.value = getFundingSelectValue(state);

  // Lever buttons
  document.querySelectorAll<HTMLButtonElement>('[data-lever]').forEach((btn) => {
    const lever = btn.dataset.lever as keyof Omit<ExplorerState, 'view'>;
    const val = btn.dataset.value || '';
    const isActive = lever === 'r2' ? getEffectiveR2(state) === val : String(state[lever]) === val;
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  // Progressive 6%/12% helper note
  const progNote = document.getElementById('sle-prog-note');
  if (progNote) progNote.hidden = state.rep !== 'prog_6_12';

  // Rail 2 cap enablement (clickable on all Public Trust SPTSA settings; clearly disabled on Current Law Plan 5)
  const r2Fieldset = document.getElementById('sle-rail2-fieldset');
  const r2Note = document.getElementById('sle-rail2-note');
  const isPrivate = state.bs === 'plan5_private';
  const r2FullGrid = state.bs === 'spts_net_trac' && state.term === '40' && state.idx === 'rpi';
  if (r2Fieldset) {
    r2Fieldset.classList.toggle('is-disabled', isPrivate);
    r2Fieldset.querySelectorAll<HTMLButtonElement>('button[data-lever="r2"]').forEach((btn) => {
      btn.disabled = isPrivate;
      if (isPrivate) {
        btn.title = 'Applies only to Public Trust housing settings';
      } else if (!r2FullGrid && btn.dataset.value !== '1000') {
        btn.title = 'Switches to Audited Net TRAC (40-year term, RPI-linked) to compare this cap';
      } else {
        btn.removeAttribute('title');
      }
    });
  }
  if (r2Note) {
    if (isPrivate) {
      r2Note.textContent =
        'Not applicable under Current Law (Plan 5). Choose any Public Trust housing option to compare £0, £750, and £1,000 caps.';
    } else if (!r2FullGrid) {
      r2Note.textContent =
        'Showing £1,000 cap here. Clicking £0 or £750 switches to Audited Net TRAC (40-year term, RPI-linked) where those caps are pre-computed.';
    } else {
      r2Note.textContent =
        'Optional study-essentials loan cap (60% take-up) on Public Trust housing settings.';
    }
  }

  // Segmented chart view switch & view-specific header chrome
  document.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.view === state.view ? 'true' : 'false');
  });

  const decileLegend = document.getElementById('sle-legend-decile');
  const subjLegend = document.getElementById('sle-legend-subject');
  const pngBtn = document.getElementById('sle-download-png');
  const canvasWrap = document.getElementById('sle-canvas-wrap');
  const tableWrap = document.getElementById('sle-subject-table-wrap');
  const isSubject = state.view === 'subject';

  if (decileLegend) decileLegend.hidden = isSubject;
  if (subjLegend) subjLegend.hidden = !isSubject;
  if (pngBtn) pngBtn.hidden = isSubject;
  if (canvasWrap) canvasWrap.hidden = isSubject;
  if (tableWrap) tableWrap.hidden = !isSubject;

  // Structured active policy levers summary
  const specEl = document.getElementById('sle-active-spec');
  if (specEl) specEl.innerHTML = getActiveSpecHtml(state);
}

function updateFiscalStrip(m: ComputedScenario): void {
  const setText = (id: string, text: string) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Card 3 headline & 2nd line
  setText('sle-sel-subsidy', fmtBn(m.totalSubsidyBn));
  setText('sle-sel-foot', `Typical debt: ${fmtGBP(m.meanDebt)} · Repay in full: ${m.fullRepay.toFixed(1)}%`);

  const deltaEl = document.getElementById('sle-sel-delta');
  if (deltaEl) {
    if (Math.abs(m.roundedDeltaVsPlan5Bn) < 0.005) {
      deltaEl.textContent = '£0.00bn vs. Plan 5';
      deltaEl.className = 'sle-delta-pill is-neutral';
    } else if (m.roundedDeltaVsPlan5Bn > 0) {
      deltaEl.textContent = fmtSignedBn(m.roundedDeltaVsPlan5Bn);
      deltaEl.className = 'sle-delta-pill is-higher';
    } else {
      deltaEl.textContent = fmtSignedBn(m.roundedDeltaVsPlan5Bn);
      deltaEl.className = 'sle-delta-pill is-lower';
    }
    deltaEl.title = `${fmtSignedBn(m.roundedDeltaVsPlan5Bn)} compared with Current Law (Plan 5)`;
  }

  // Public-accounts disclosure (pinned Plan 2 & Plan 5 from locked JSON + selected option)
  setText('sle-acc-p2-rame', `${fmtBn(PLAN2.cohort_rab_outlay_bn)} (${PLAN2.dfe_frem_rab_pct.toFixed(1)}%)`);
  setText('sle-acc-p2-rdel', fmtBn(PLAN2.direct_uni_grants_bn));
  setText('sle-acc-p2-ons', `${PLAN2.ons_d99_pct.toFixed(1)}% (${fmtGap(PLAN2.dfe_ons_gap_pp)} gap)`);
  setText(
    'sle-acc-p2-deficit',
    PLAN2.unpaid_trac_deficit_bn < -0.004 ? fmtBn(PLAN2.unpaid_trac_deficit_bn) : '£0.00bn (closed)'
  );

  setText('sle-acc-p5-rame', `${fmtBn(PLAN5.cohort_rab_outlay_bn)} (${PLAN5.dfe_frem_rab_pct.toFixed(1)}%)`);
  setText('sle-acc-p5-rdel', fmtBn(PLAN5.direct_uni_grants_bn));
  setText('sle-acc-p5-ons', `${PLAN5.ons_d99_pct.toFixed(1)}% (${fmtGap(PLAN5.dfe_ons_gap_pp)} gap)`);
  setText(
    'sle-acc-p5-deficit',
    PLAN5.unpaid_trac_deficit_bn < -0.004 ? fmtBn(PLAN5.unpaid_trac_deficit_bn) : '£0.00bn (closed)'
  );

  setText('sle-acc-sel-title', `Selected: ${m.label}`);
  setText('sle-acc-sel-rame', `${fmtBn(m.rabOutlayBn)} (${m.dfeRab.toFixed(1)}%)`);
  setText('sle-acc-sel-rdel', fmtBn(m.grantsBn));
  setText('sle-acc-sel-ons', `${m.onsD99.toFixed(1)}% (${fmtGap(m.gap)} gap)`);

  const selDefEl = document.getElementById('sle-acc-sel-deficit');
  if (selDefEl) {
    if (m.deficitBn < -0.004) {
      selDefEl.textContent = `${fmtBn(m.deficitBn)} unpaid`;
      selDefEl.classList.add('is-deficit');
    } else {
      selDefEl.textContent = '£0.00bn (closed)';
      selDefEl.classList.remove('is-deficit');
    }
  }

  // Auto-show small amber badge on closed disclosure ONLY if an unpaid TRAC deficit is active
  const tracBadge = document.getElementById('sle-trac-badge');
  if (tracBadge) {
    if (m.deficitBn < -0.004) {
      tracBadge.hidden = false;
      tracBadge.textContent = `Unpaid TRAC deficit: ${fmtBn(m.deficitBn)}`;
    } else {
      tracBadge.hidden = true;
      tracBadge.textContent = '';
    }
  }

  // Chart legend & FT/IFS takeaway headline above the chart
  setText('sle-legend-selected', 'Selected');
  setText('sle-legend-selected-subj', m.label);
  const takeawayEl = document.getElementById('sle-takeaway');
  if (takeawayEl) takeawayEl.innerHTML = getTakeawayHtml(m);
}

function renderDecileChart(m: ComputedScenario): void {
  const canvas = document.getElementById('sle-chart-canvas') as HTMLCanvasElement | null;
  const wrap = document.getElementById('sle-canvas-wrap');
  if (!canvas || !wrap) return;

  wrap.className = 'sle-canvas-wrap is-decile';
  if (activeChart) activeChart.destroy();

  // Salary anchors on D1, D5, and D10 directly from Model v0.6.0 (compact D1–D10 on narrow mobile to prevent label overlap)
  const isNarrow = window.innerWidth < 480;
  const labels: (string | string[])[] = isNarrow
    ? ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10']
    : [
        ['D1', `~£${DECILE_AVG_ANNUAL_K[0]}k/yr`],
        'D2',
        'D3',
        'D4',
        ['D5', `~£${DECILE_AVG_ANNUAL_K[4]}k/yr`],
        'D6',
        'D7',
        'D8',
        'D9',
        ['D10', `~£${DECILE_AVG_ANNUAL_K[9]}k/yr`],
      ];
  const plan2Data = PLAN2.decile_mean_lifetime_repaid_gbp;
  const plan5Data = PLAN5.decile_mean_lifetime_repaid_gbp;
  const selectedData = m.raw.decile_mean_lifetime_repaid_gbp;

  const datasets: ChartDataset<'bar', number[]>[] = [
    {
      type: 'bar',
      label: 'Plan 2',
      data: plan2Data,
      backgroundColor: COL.plan2,
      hoverBackgroundColor: COL.plan2Hover,
      borderColor: '#FFFFFF',
      borderWidth: 1,
      borderRadius: 2,
      categoryPercentage: 0.74,
      barPercentage: 0.84,
    },
    {
      type: 'bar',
      label: 'Plan 5',
      data: plan5Data,
      backgroundColor: COL.plan5,
      hoverBackgroundColor: COL.plan5Hover,
      borderColor: '#FFFFFF',
      borderWidth: 1,
      borderRadius: 2,
      categoryPercentage: 0.74,
      barPercentage: 0.84,
    },
    {
      type: 'bar',
      label: m.label,
      data: selectedData,
      backgroundColor: COL.selected,
      hoverBackgroundColor: COL.selectedHover,
      borderColor: '#FFFFFF',
      borderWidth: 1,
      borderRadius: 2,
      categoryPercentage: 0.74,
      barPercentage: 0.84,
    },
  ];

  canvas.dataset.seriesTypes = datasets.map((d) => d.type || 'bar').join(',');
  canvas.dataset.seriesLabels = datasets.map((d) => d.label || '').join('|');
  canvas.dataset.selectedD10 = String(selectedData[9]);

  try {
    activeChart = new Chart<'bar', number[], string | string[]>(canvas, {
    type: 'bar',
    data: { labels, datasets },
    options: {
      indexAxis: 'x',
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: 'index', intersect: false },
      layout: { padding: { top: 12, right: 8, left: 2, bottom: 4 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: COL.ink,
          padding: 12,
          callbacks: {
            title: (items) => {
              const i = items[0]?.dataIndex ?? 0;
              return `Earnings Decile D${i + 1} (43-yr avg ~£${DECILE_AVG_ANNUAL_K[i]}k/yr)`;
            },
            label: (ctx) => {
              const idx = ctx.dataIndex;
              const val = Number(ctx.raw || 0);
              if (ctx.datasetIndex === 2) {
                const diff = val - plan5Data[idx];
                return ` ${m.label}: ${fmtGBP(val)} (${fmtSignedGBP(diff)} vs. Plan 5)`;
              }
              return ` ${ctx.dataset.label}: ${fmtGBP(val)}`;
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
            text: isNarrow
              ? 'Lifetime graduate earnings decile (D1 lowest to D10 highest)'
              : 'Lifetime graduate earnings decile (43-yr average annual pay shown for D1, D5, D10)',
            color: '#475569',
            font: { size: 13, weight: 600 },
            padding: { top: 10 },
          },
        },
        y: {
          beginAtZero: true,
          border: { display: false },
          grid: { color: COL.grid },
          title: {
            display: true,
            text: 'Expected lifetime repayment (£)',
            color: '#475569',
            font: { size: 13, weight: 600 },
            padding: { bottom: 8 },
          },
          ticks: {
            color: '#475569',
            font: { size: 12 },
            padding: 8,
            callback: (val) => {
              const n = Number(val);
              return n === 0 ? '£0' : `£${Math.round(n / 1000)}k`;
            },
          },
        },
      },
    },
  });
  } catch (err) {
    console.error('[Student Loans Explorer] Chart render error:', err);
    const loadingEl = document.getElementById('sle-chart-loading');
    if (loadingEl) {
      loadingEl.hidden = false;
      loadingEl.textContent = 'Interactive chart could not initialise in this browser view. Try refreshing the page.';
    }
  }
}

function getTierBadge(tier: string): { label: string; cls: string } {
  if (tier.includes('NHS')) return { label: 'NHS', cls: 'is-nhs' };
  if (tier.includes('Priority')) return { label: 'STEM', cls: 'is-stem' };
  return { label: 'Standard', cls: 'is-trac' };
}

function renderSubjectVisualTable(m: ComputedScenario, data: SubjectMatrix): void {
  const bodyEl = document.getElementById('sle-vbt-body');
  const scaleEl = document.getElementById('sle-vbt-scale');
  if (!bodyEl) return;

  const rows = data.subjects.map((subj, i) => {
    const sel = getEffectiveSubjectMetrics(data, m.key, i, true);
    const p5 = getEffectiveSubjectMetrics(data, PLAN5_KEY, i, false);
    const p2 = getEffectiveSubjectMetrics(data, PLAN2_KEY, i, false);
    const shortMap = SUBJECT_SHORT_LABELS[subj.code];
    return {
      code: subj.code,
      displayName: shortMap ? shortMap.desktop : subj.name,
      fullName: subj.name,
      tier: getTierBadge(subj.funding_tier),
      meanDebt: sel.meanDebt,
      directUniGrant: sel.directUniGrant,
      fullRepayPct: sel.fullRepayPct,
      selectedRepaid: sel.expectedRepaid,
      plan5Repaid: p5.expectedRepaid,
      plan2Repaid: p2.expectedRepaid,
      deltaVsPlan5: sel.expectedRepaid - p5.expectedRepaid,
    };
  });

  // Sort rows based on active sort column & direction
  rows.sort((a, b) => {
    if (subjectSortKey === 'name') {
      return a.displayName.localeCompare(b.displayName) * subjectSortDir;
    }
    if (subjectSortKey === 'debt') {
      return (a.meanDebt - b.meanDebt) * subjectSortDir;
    }
    if (subjectSortKey === 'delta') {
      return (a.deltaVsPlan5 - b.deltaVsPlan5) * subjectSortDir;
    }
    return (a.selectedRepaid - b.selectedRepaid) * subjectSortDir;
  });

  const rawMax = Math.max(
    ...rows.map((r) => Math.max(r.selectedRepaid, r.plan5Repaid)),
    60000
  );
  const scaleMax = Math.ceil(rawMax / 10000) * 10000;

  document.querySelectorAll<HTMLButtonElement>('.sle-vbt-th[data-vbt-sort]').forEach((th) => {
    const active = th.dataset.vbtSort === subjectSortKey;
    th.classList.toggle('is-sorted', active);
    th.setAttribute('aria-pressed', active ? 'true' : 'false');
    const arrow = th.querySelector('.sle-sort-arrow');
    if (arrow) {
      if (!active) arrow.textContent = '';
      else arrow.textContent = subjectSortDir === -1 ? '▾' : '▴';
    }
  });
  document.querySelectorAll<HTMLButtonElement>('.sle-vbt-sort-pill[data-vbt-sort]').forEach((pill) => {
    pill.setAttribute('aria-pressed', pill.dataset.vbtSort === subjectSortKey ? 'true' : 'false');
  });

  bodyEl.innerHTML = rows
    .map((r) => {
      const barPct = Math.min(100, (r.selectedRepaid / scaleMax) * 100).toFixed(2);
      const p5Pct = Math.min(100, (r.plan5Repaid / scaleMax) * 100).toFixed(2);
      const isOpen = expandedSubjects.has(r.code);
      const pillClass =
        r.deltaVsPlan5 <= -50 ? 'is-saving' : r.deltaVsPlan5 >= 50 ? 'is-cost' : 'is-even';
      const deltaLabel = Math.abs(r.deltaVsPlan5) < 50 ? '£0' : fmtSignedGBP(r.deltaVsPlan5);
      const detailId = `sle-vbt-detail-${r.code}`;

      return `
        <div class="sle-vbt-item" data-subject-code="${r.code}">
          <button
            type="button"
            class="sle-vbt-row-btn"
            aria-expanded="${isOpen ? 'true' : 'false'}"
            aria-controls="${detailId}"
            data-expand-subject="${r.code}"
          >
            <span class="sle-vbt-subj-cell">
              <span class="sle-vbt-chevron" aria-hidden="true">&#9656;</span>
              <span class="sle-vbt-subj-text">
                <span class="sle-vbt-name">${r.displayName}</span>
                <span class="sle-tier-tag ${r.tier.cls}">${r.tier.label}</span>
              </span>
            </span>

            <span class="sle-vbt-debt">${fmtGBP(r.meanDebt)}</span>

            <span class="sle-vbt-bar-cell">
              <span class="sle-vbt-track" title="Selected: ${fmtGBP(r.selectedRepaid)} | Plan 5: ${fmtGBP(r.plan5Repaid)}">
                <span class="sle-vbt-fill" style="width:${barPct}%"></span>
                <span class="sle-vbt-p5-tick" style="left:${p5Pct}%"></span>
              </span>
              <span class="sle-vbt-val">${fmtGBP(r.selectedRepaid)}</span>
            </span>

            <span class="sle-vbt-delta-cell">
              <span class="sle-vbt-pill ${pillClass}">${deltaLabel}</span>
            </span>

            <span class="sle-vbt-mob-meta">Typical debt: ${fmtGBP(r.meanDebt)} &middot; Plan 5: ${fmtGBP(r.plan5Repaid)} &middot; Tap for details</span>
          </button>

          <div id="${detailId}" class="sle-vbt-detail" ${isOpen ? '' : 'hidden'}>
            <div class="sle-vbt-detail-grid">
              <div class="sle-vbt-metric">
                <span>Plan 2 Repaid</span>
                <strong>${fmtGBP(r.plan2Repaid)}</strong>
              </div>
              <div class="sle-vbt-metric">
                <span>Plan 5 Repaid</span>
                <strong>${fmtGBP(r.plan5Repaid)}</strong>
              </div>
              <div class="sle-vbt-metric">
                <span>Direct Teaching Grant</span>
                <strong>${fmtGBP(r.directUniGrant)}</strong>
              </div>
              <div class="sle-vbt-metric">
                <span>Repay in Full</span>
                <strong>${r.fullRepayPct.toFixed(1)}%</strong>
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  bodyEl.querySelectorAll<HTMLButtonElement>('[data-expand-subject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.expandSubject;
      if (!code) return;
      const nextOpen = !expandedSubjects.has(code);
      if (nextOpen) expandedSubjects.add(code);
      else expandedSubjects.delete(code);
      btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      const panel = document.getElementById(`sle-vbt-detail-${code}`);
      if (panel) panel.hidden = !nextOpen;
    });
  });

  if (scaleEl) {
    const mid = Math.round(scaleMax / 2 / 1000);
    const top = Math.round(scaleMax / 1000);
    scaleEl.innerHTML = `
      <span></span>
      <span></span>
      <span class="sle-vbt-scale-bar">
        <span>£0</span>
        <span>£${mid}k</span>
        <span>£${top}k</span>
      </span>
      <span></span>
    `;
  }
}

async function renderAll(): Promise<void> {
  const m = computeScenario(state);
  syncControls(m);
  updateFiscalStrip(m);

  if (state.view === 'subject') {
    try {
      const data = await ensureSubjectData();
      if (state.view === 'subject') {
        renderSubjectVisualTable(m, data);
      }
    } catch {
      const loadingEl = document.getElementById('sle-chart-loading');
      if (loadingEl) {
        loadingEl.hidden = false;
        loadingEl.textContent = 'Could not load 14-subject matrix. Please try again.';
      }
    }
  } else {
    renderDecileChart(m);
  }
}

function downloadChartPng(): void {
  if (!activeChart) return;
  const src = activeChart.canvas;
  const off = document.createElement('canvas');
  const padTop = 36;
  off.width = src.width;
  off.height = src.height + padTop;
  const ctx = off.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, off.width, off.height);
  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 14px system-ui, -apple-system, sans-serif';
  const m = computeScenario(state);
  const viewLabel = state.view === 'subject' ? 'By Degree Subject' : 'By Earnings Decile';
  ctx.fillText(`UK Student Loans Explorer — ${m.label} (${viewLabel}, £ 2026 prices)`, 16, 24);
  ctx.drawImage(src, 0, padTop);

  const a = document.createElement('a');
  a.download = `student-loans-${state.view}-${m.key.replaceAll('|', '_')}.png`;
  a.href = off.toDataURL('image/png');
  a.click();
}

function downloadCsv(): void {
  const m = computeScenario(state);
  const lines: string[] = [];

  lines.push('Section,Option,Total_Taxpayer_Subsidy_bn,Delta_vs_Plan5_bn,Loan_RAB_RAME_bn,DfE_RAB_pct,Grants_RDEL_bn,ONS_D99_pct,DfE_ONS_Gap_pp,Unpaid_TRAC_Deficit_bn,Mean_Debt_GBP,Full_Repayers_pct');
  lines.push(
    `Fiscal Strip,"Live Plan 2 (2026-30)",${PLAN2.total_core_he_subsidy_bn.toFixed(2)},${(Number(PLAN2.total_core_he_subsidy_bn.toFixed(2)) - Number(PLAN5.total_core_he_subsidy_bn.toFixed(2))).toFixed(2)},${PLAN2.cohort_rab_outlay_bn.toFixed(2)},${PLAN2.dfe_frem_rab_pct.toFixed(1)},${PLAN2.direct_uni_grants_bn.toFixed(2)},${PLAN2.ons_d99_pct.toFixed(1)},${PLAN2.dfe_ons_gap_pp.toFixed(2)},${PLAN2.unpaid_trac_deficit_bn.toFixed(2)},${PLAN2.mean_debt_gbp},${PLAN2.full_repay_pct.toFixed(1)}`
  );
  lines.push(
    `Fiscal Strip,"Current Law (Plan 5)",${PLAN5.total_core_he_subsidy_bn.toFixed(2)},0.00,${PLAN5.cohort_rab_outlay_bn.toFixed(2)},${PLAN5.dfe_frem_rab_pct.toFixed(1)},${PLAN5.direct_uni_grants_bn.toFixed(2)},${PLAN5.ons_d99_pct.toFixed(1)},${PLAN5.dfe_ons_gap_pp.toFixed(2)},${PLAN5.unpaid_trac_deficit_bn.toFixed(2)},${PLAN5.mean_debt_gbp},${PLAN5.full_repay_pct.toFixed(1)}`
  );
  lines.push(
    `Fiscal Strip,"${m.label}",${m.totalSubsidyBn.toFixed(2)},${m.roundedDeltaVsPlan5Bn.toFixed(2)},${m.rabOutlayBn.toFixed(2)},${m.dfeRab.toFixed(1)},${m.grantsBn.toFixed(2)},${m.onsD99.toFixed(1)},${m.gap.toFixed(2)},${m.deficitBn.toFixed(2)},${m.meanDebt},${m.fullRepay.toFixed(1)}`
  );

  lines.push('');
  lines.push('Decile,Selected_Expected_Repaid_GBP,Plan5_Expected_Repaid_GBP,Delta_vs_Plan5_GBP,Plan2_Expected_Repaid_GBP');
  for (let i = 0; i < 10; i++) {
    const sel = m.raw.decile_mean_lifetime_repaid_gbp[i];
    const p5 = PLAN5.decile_mean_lifetime_repaid_gbp[i];
    const p2 = PLAN2.decile_mean_lifetime_repaid_gbp[i];
    lines.push(`D${i + 1},${sel},${p5},${sel - p5},${p2}`);
  }

  if (subjectData) {
    lines.push('');
    lines.push('Subject_Code,Subject_Name,Selected_Expected_Repaid_GBP,Plan5_Expected_Repaid_GBP,Delta_vs_Plan5_GBP,Plan2_Expected_Repaid_GBP,Selected_Mean_Debt_GBP,Selected_Direct_Uni_Grant_GBP');
    subjectData.subjects.forEach((subj, i) => {
      const sel = getEffectiveSubjectMetrics(subjectData!, m.key, i, true);
      const p5 = getEffectiveSubjectMetrics(subjectData!, PLAN5_KEY, i, false);
      const p2 = getEffectiveSubjectMetrics(subjectData!, PLAN2_KEY, i, false);
      lines.push(
        `"${subj.code}","${subj.name}",${sel.expectedRepaid},${p5.expectedRepaid},${sel.expectedRepaid - p5.expectedRepaid},${p2.expectedRepaid},${sel.meanDebt},${sel.directUniGrant}`
      );
    });
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `project-delta-student-loans-${m.key.replaceAll('|', '_')}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  setStatusMessage('CSV downloaded');
}

function bindEvents(): void {
  const root = document.querySelector<HTMLElement>('.sle-page');
  if (!root || root.dataset.sleBound === 'true') return;
  root.dataset.sleBound = 'true';

  // Delegated click handler so button clicks (including inner spans/icons) always fire reliably
  root.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const presetBtn = target.closest<HTMLButtonElement>('[data-preset]');
    if (presetBtn) {
      const preset = PRESETS.find((p) => p.id === presetBtn.dataset.preset);
      if (!preset) return;
      Object.assign(state, preset.params);
      void renderAll();
      return;
    }

    const toggleBtn = target.closest<HTMLButtonElement>('#sle-toggle-params');
    if (toggleBtn) {
      const drawer = document.getElementById('sle-params-drawer');
      if (!drawer) return;
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      drawer.hidden = isOpen;
      return;
    }

    const leverBtn = target.closest<HTMLButtonElement>('[data-lever]');
    if (leverBtn && !leverBtn.disabled) {
      const lever = leverBtn.dataset.lever as keyof Omit<ExplorerState, 'view'>;
      const val = leverBtn.dataset.value;
      if (!val) return;
      if (lever === 'r2' && val !== '1000') {
        const needsSnap =
          state.bs !== 'spts_net_trac' || state.term !== '40' || state.idx !== 'rpi';
        if (needsSnap) {
          state.bs = 'spts_net_trac';
          state.gc = 'default';
          state.term = '40';
          state.idx = 'rpi';
          setStatusMessage(
            `Switched to Audited Net TRAC (40-yr, RPI) for £${Number(val).toLocaleString('en-GB')} cap`
          );
        }
      }
      (state[lever] as string) = val;
      void renderAll();
      return;
    }

    const viewBtn = target.closest<HTMLButtonElement>('[data-view]');
    if (viewBtn) {
      const next = viewBtn.dataset.view as ChartView;
      if (next !== 'decile' && next !== 'subject') return;
      state.view = next;
      void renderAll();
      return;
    }

    if (target.closest('#sle-share-link')) {
      const url = buildPermalink();
      window.history.replaceState({}, '', url);
      void (async () => {
        try {
          await navigator.clipboard.writeText(url);
          setStatusMessage('Link copied');
        } catch {
          setStatusMessage('URL updated');
        }
      })();
      return;
    }

    if (target.closest('#sle-download-csv')) {
      downloadCsv();
      return;
    }

    if (target.closest('#sle-download-png')) {
      downloadChartPng();
      return;
    }

    const sortBtn = target.closest<HTMLButtonElement>('[data-vbt-sort]');
    if (sortBtn) {
      const key = sortBtn.dataset.vbtSort as SubjectSortKey;
      if (!key) return;
      if (subjectSortKey === key) {
        subjectSortDir = subjectSortDir === -1 ? 1 : -1;
      } else {
        subjectSortKey = key;
        subjectSortDir = key === 'name' || key === 'delta' ? 1 : -1;
      }
      if (subjectData) {
        renderSubjectVisualTable(computeScenario(state), subjectData);
      }
    }
  });

  // Funding dropdown
  const fundSelect = document.getElementById('sle-funding-select') as HTMLSelectElement | null;
  fundSelect?.addEventListener('change', () => {
    const val = fundSelect.value;
    if (val === 'full_14_subject_grants') {
      state.bs = 'spts_capped_non_priority';
      state.gc = 'full_14_subject_grants';
    } else if (val === 'capped_fees_only') {
      state.bs = 'spts_capped_non_priority';
      state.gc = 'capped_fees_only';
    } else {
      state.bs = val;
      state.gc = 'default';
    }
    void renderAll();
  });

  // Re-render decile axis labels cleanly when crossing narrow mobile threshold
  let lastNarrow = window.innerWidth < 480;
  window.addEventListener('resize', () => {
    const nowNarrow = window.innerWidth < 480;
    if (nowNarrow !== lastNarrow) {
      lastNarrow = nowNarrow;
      if (state.view === 'decile') {
        renderDecileChart(computeScenario(state));
      }
    }
  });
}

function init(): void {
  hydrateFromUrl();
  bindEvents();
  void renderAll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
document.addEventListener('astro:page-load', init);
