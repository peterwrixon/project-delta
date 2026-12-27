import Chart from 'chart.js/auto';
import macroRaw from '../data/student_loans_macro_matrix_v0.6.0.json';

type TaxKey = 'low' | 'central' | 'high';
type GrantChoice = 'default' | 'full_14_subject_grants' | 'capped_fees_only';
type TabId = 'macro' | 'subject' | 'walkthrough';
type ChartView = 'decile' | 'cost';
type DecileMetric = 'rab' | 'cash';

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
  graduate_funded_share_pct: number;
  non_grat_bill_central_bn: number;
  non_grat_per_adult_central_gbp: number;
  surviving_full_repayer_rab_pct: number;
  mean_repayment_years_full_repayers: number;
  decile_rab_pct: number[];
  decile_mean_lifetime_repaid_gbp: number[];
  decile_full_repay_pct: number[];
}

interface MacroMatrix {
  entrants: number;
  statutory_anchors: {
    plan5_threshold_2026_27_gbp: number;
    plan2_threshold_2026_27_frozen_to_apr_2030_gbp: number;
    pgl_threshold_2026_27_gbp: number;
    higher_rate_step_threshold_2026_27_gbp: number;
    uk_non_graduate_adults: number;
    non_grat_tax_shares_pct: Record<TaxKey, number>;
  };
  presets: Record<string, string>;
  scenarios: Record<string, MacroScenario>;
}

interface SubjectMeta {
  code: string;
  name: string;
  funding_tier: string;
  entrants: number;
  study_yrs: number;
  lease_weeks: number;
  trac_cost_gbp: number;
  lead_fee_gbp: number;
  lead_uni_grant_gbp: number;
  full_grant_fee_gbp: number;
  full_grant_uni_grant_gbp: number;
}

interface SubjectMatrix {
  columns: string[];
  subjects: SubjectMeta[];
  scenarios: Record<string, number[][]>;
}

interface ReckonerState {
  ir: string;
  rep: string;
  term: string;
  idx: string;
  bs: string;
  gc: GrantChoice;
  r2: string;
  tax: TaxKey;
  cmp: '' | 'live_plan2';
  tab: TabId;
  sub: string;
  chartView: ChartView;
  decileMetric: DecileMetric;
  salary: number;
  pgl: boolean;
  step: number;
  myth4: boolean;
}

const macro = macroRaw as unknown as MacroMatrix;
const PLAN5_KEY = macro.presets.plan5_baseline;
const PLAN2_KEY = macro.presets.live_plan2;
const PLAN5 = macro.scenarios[PLAN5_KEY];
const PLAN2 = macro.scenarios[PLAN2_KEY];
const ADULTS = macro.statutory_anchors.uk_non_graduate_adults;
const TAX_SHARES: Record<TaxKey, number> = {
  low: macro.statutory_anchors.non_grat_tax_shares_pct.low / 100,
  central: macro.statutory_anchors.non_grat_tax_shares_pct.central / 100,
  high: macro.statutory_anchors.non_grat_tax_shares_pct.high / 100,
};

// UK Government Analysis Function Accessible Palette
const COL = {
  navy: '#12436D',
  teal: '#28A197',
  plum: '#801650',
  orange: '#F46A25',
  grey: '#3D3D3D',
  grid: '#E2E8F0',
};

const WATERFALL_STEPS = [
  {
    step: 0,
    presetKey: 'plan5_baseline',
    title: 'Step 0 — Baseline: Current Law (Plan 5)',
    desc: '£9,790 fee cap with private-rent maintenance loans and RPI interest (3.00% to Feb 2030, then 2.10%). Produces a −2.03pp DfE–ONS valuation gap and a −£1.67bn/cohort domestic university TRAC deficit.',
    apply: { ir: 'plan5_rpi', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'plan5_private', gc: 'default' as GrantChoice, r2: '1000', cmp: '' as const },
  },
  {
    step: 1,
    presetKey: 'layer1_pes',
    title: 'Step 1 — Floating 2.45% PES Alignment',
    desc: 'Matching prospective loan interest to HM Treasury’s floating 2.45% PES (2025) 09 discount rate collapses the DfE–ONS gap to 0.00pp and lowers core cohort subsidy by £0.21bn.',
    apply: { ir: 'pes_245', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'plan5_private', gc: 'default' as GrantChoice, r2: '1000', cmp: '' as const },
  },
  {
    step: 2,
    presetKey: 'layer2_spts',
    title: 'Step 2 — Public Trust SPTSA Accommodation',
    desc: 'Replacing high-cost private rent borrowing with non-profit S.11001 public student housing (£127.50/wk national rent) cuts mean debt by £9,951 (to £35,239), raises full repayers to 57.2%, and reduces Non-GraT bills to £66/adult.',
    apply: { ir: 'pes_245', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_cap_fee', gc: 'default' as GrantChoice, r2: '1000', cmp: '' as const },
  },
  {
    step: 3,
    presetKey: 'delta_lead',
    title: 'Step 3 — Audited Net TRAC + Priority Grants',
    desc: 'Combining £2.77bn of clinical, STEM, and priority teaching grants with audited Net TRAC fees eliminates the domestic teaching deficit (£0.00bn) while keeping mean debt £6,265 below Plan 5.',
    apply: { ir: 'pes_245', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default' as GrantChoice, r2: '1000', cmp: '' as const },
  },
];

let state: ReckonerState = {
  ir: 'pes_245',
  rep: 'flat_9',
  term: '40',
  idx: 'rpi',
  bs: 'spts_net_trac',
  gc: 'default',
  r2: '1000',
  tax: 'central',
  cmp: '',
  tab: 'macro',
  sub: '11',
  chartView: 'decile',
  decileMetric: 'rab',
  salary: 35000,
  pgl: false,
  step: 0,
  myth4: false,
};

let subjectData: SubjectMatrix | null = null;
let subjectFetchPromise: Promise<SubjectMatrix> | null = null;
let sortCol: 'name' | 'fee' | 'debt' | 'rab' | 'grants' | 'repaid' | 'total' = 'debt';
let sortDir: 1 | -1 = -1;

let primaryChart: Chart<'bar', number[], string | string[]> | null = null;
let subjectChart: Chart<'bar', number[], string> | null = null;
let waterfallChart: Chart<'bar', number[], string[]> | null = null;

// Formatters
const fmtGBP = (n: number) => `${n < 0 ? '−' : ''}£${Math.round(Math.abs(n)).toLocaleString('en-GB')}`;
const fmtSignedGBP = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}£${Math.round(Math.abs(n)).toLocaleString('en-GB')}`;
const fmtBn = (n: number) => `${n < 0 ? '−' : ''}£${Math.abs(n).toFixed(2)}bn`;
const fmtSignedBn = (n: number) => `${n > 0.004 ? '+' : n < -0.004 ? '−' : ''}£${Math.abs(n).toFixed(2)}bn`;
const fmtPct = (n: number, dp = 2) => `${n.toFixed(dp)}%`;
const fmtGap = (n: number) =>
  `${n > 0.004 ? '+' : n < -0.004 ? '−' : ''}${Math.abs(n) < 0.005 ? '0.00' : Math.abs(n).toFixed(2)}pp`;

function getEffectiveR2(s: ReckonerState): string {
  if (s.bs === 'spts_net_trac' && s.term === '40' && s.idx === 'rpi') {
    return s.r2;
  }
  return '1000';
}

function getScenarioKey(s: ReckonerState): string {
  if (s.cmp === 'live_plan2') return PLAN2_KEY;
  const effR2 = getEffectiveR2(s);
  const candidate = `${s.ir}|${s.rep}|${s.term}|${s.idx}|${s.bs}|${effR2}`;
  if (macro.scenarios[candidate]) return candidate;
  const fallback = `${s.ir}|${s.rep}|${s.term}|${s.idx}|${s.bs}|1000`;
  if (macro.scenarios[fallback]) return fallback;
  return macro.presets.delta_lead;
}

interface ComputedMetrics {
  key: string;
  raw: MacroScenario;
  meanDebt: number;
  dfeRab: number;
  onsD99: number;
  gap: number;
  fullRepay: number;
  rabOutlayBn: number;
  onsOutlayBn: number;
  grantsBn: number;
  totalSubsidyBn: number;
  deficitBn: number;
  nonGratBillBn: number;
  nonGratPerAdult: number;
  taxSharePct: number;
}

function computeMetrics(s: ReckonerState): ComputedMetrics {
  const key = getScenarioKey(s);
  const raw = macro.scenarios[key];
  const lendingBn = (raw.mean_debt_gbp * macro.entrants) / 1e9;
  const onsOutlayBn = lendingBn * (raw.ons_d99_pct / 100);

  let grantsBn = raw.direct_uni_grants_bn;
  let deficitBn = raw.unpaid_trac_deficit_bn;
  let totalSubsidyBn = raw.total_core_he_subsidy_bn;

  if (s.cmp !== 'live_plan2' && s.bs === 'spts_capped_non_priority' && s.gc === 'capped_fees_only') {
    grantsBn = 2.771;
    deficitBn = -1.29;
    totalSubsidyBn = raw.cohort_rab_outlay_bn + grantsBn;
  }

  const share = TAX_SHARES[s.tax];
  const nonGratBillBn = totalSubsidyBn * share;
  const nonGratPerAdult = Math.round((nonGratBillBn * 1e9) / ADULTS);

  return {
    key,
    raw,
    meanDebt: raw.mean_debt_gbp,
    dfeRab: raw.dfe_frem_rab_pct,
    onsD99: raw.ons_d99_pct,
    gap: raw.dfe_ons_gap_pp,
    fullRepay: raw.full_repay_pct,
    rabOutlayBn: raw.cohort_rab_outlay_bn,
    onsOutlayBn,
    grantsBn,
    totalSubsidyBn,
    deficitBn,
    nonGratBillBn,
    nonGratPerAdult,
    taxSharePct: macro.statutory_anchors.non_grat_tax_shares_pct[s.tax],
  };
}

function getRoundedSubsidyDelta(activeBn: number): number {
  return Number((Number(activeBn.toFixed(2)) - Number(PLAN5.total_core_he_subsidy_bn.toFixed(2))).toFixed(2));
}

function getFundingSelectValue(s: ReckonerState): string {
  if (s.bs === 'plan5_private') return 'plan5_private';
  if (s.bs === 'spts_cap_fee') return 'spts_cap_fee';
  if (s.bs === 'spts_net_trac') return 'spts_net_trac';
  if (s.bs === 'spts_capped_non_priority') {
    return s.gc === 'capped_fees_only' ? 'capped_fees_only' : 'full_14_subject_grants';
  }
  return 'spts_net_trac';
}

function buildPermalink(): string {
  const params = new URLSearchParams();
  params.set('ir', state.ir);
  params.set('rep', state.rep);
  params.set('term', state.term);
  params.set('idx', state.idx);
  params.set('bs', state.bs);
  params.set('gc', state.gc);
  params.set('r2', state.r2);
  params.set('tax', state.tax);
  if (state.cmp) params.set('cmp', state.cmp);
  params.set('tab', state.tab);
  params.set('sub', state.sub);
  params.set('cv', state.chartView);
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
  const tax = p.get('tax');
  const cmp = p.get('cmp');
  const tab = p.get('tab');
  const sub = p.get('sub');
  const cv = p.get('cv');

  if (ir && ['plan5_rpi', 'pes_245', 'zero_nominal', 'cpi_200', 'boe_base_400'].includes(ir)) state.ir = ir;
  if (rep && ['flat_8', 'flat_9', 'flat_10', 'prog_6_12'].includes(rep)) state.rep = rep;
  if (term && ['35', '40', 'spa_68'].includes(term)) state.term = term;
  if (idx && ['rpi', 'awe_real_12'].includes(idx)) state.idx = idx;
  if (bs && ['plan5_private', 'spts_cap_fee', 'spts_net_trac', 'spts_capped_non_priority'].includes(bs)) state.bs = bs;
  if (gc && ['default', 'full_14_subject_grants', 'capped_fees_only'].includes(gc)) state.gc = gc as GrantChoice;
  if (r2 && ['0', '750', '1000'].includes(r2)) state.r2 = r2;
  if (tax && ['low', 'central', 'high'].includes(tax)) state.tax = tax as TaxKey;
  if (cmp === 'live_plan2') state.cmp = 'live_plan2';
  if (tab && ['macro', 'subject', 'walkthrough'].includes(tab)) state.tab = tab as TabId;
  if (sub) state.sub = sub;
  if (cv && ['decile', 'cost'].includes(cv)) state.chartView = cv as ChartView;
}

function setStatusMessage(msg: string): void {
  const el = document.getElementById('rr-action-status');
  if (!el) return;
  el.textContent = msg;
  window.setTimeout(() => {
    if (el.textContent === msg) el.textContent = '';
  }, 3000);
}

function getMechanismMessage(m: ComputedMetrics): { title: string; text: string; tone: '' | 'is-explorer' | 'is-warning' } {
  if (state.cmp === 'live_plan2') {
    return {
      title: 'How this setting changes the numbers — Live Plan 2 Comparator',
      text: 'Plan 2 pairs a £52,000 debt with a frozen £29,385 threshold and RPI to RPI+3% interest, leaving 19.3% repaying in full. That creates a +14.47pp DfE–ONS wedge (38.33% DfE RAB vs. 52.80% ONS D.99).',
      tone: 'is-warning',
    };
  }
  if (state.ir === 'zero_nominal') {
    return {
      title: 'How this setting changes the numbers — 0% Nominal Interest',
      text: 'Zero interest cuts ONS D.99 to 19.93% (£3.49bn) while pushing DfE FReM RAB to 46.58% (£8.16bn, a −26.65pp gap). Higher-earning Deciles 7–10 receive the largest lifetime cash reduction compared with lower earners.',
      tone: 'is-explorer',
    };
  }
  if (state.ir === 'boe_base_400') {
    return {
      title: 'How this setting changes the numbers — 4.0% BoE Rate',
      text: 'Charging 155 bps above 2.45% PES cuts full repayers to 45.2% and lifts ONS D.99 to 36.62% (£6.41bn). Profits on full repayers depress DfE FReM RAB to 15.79%, creating a +20.83pp accounting wedge.',
      tone: 'is-explorer',
    };
  }
  if (state.ir === 'cpi_200') {
    return {
      title: 'How this setting changes the numbers — 2.0% Constant CPI',
      text: 'Holding nominal interest 45 bps below HM Treasury’s 2.45% PES discount rate opens a negative DfE–ONS wedge. This constant-rate rail illustrates sensitivity rather than a Bank Rate or CPI forecast.',
      tone: 'is-explorer',
    };
  }
  if (state.bs === 'spts_capped_non_priority' && state.gc === 'capped_fees_only') {
    return {
      title: 'How this setting changes the numbers — Unpaid TRAC Deficit',
      text: 'Capping non-priority fees without additional teaching grants leaves a −£1.29bn/cohort unpaid domestic university TRAC deficit. Direct Exchequer grants remain at £2.77bn.',
      tone: 'is-warning',
    };
  }
  if (state.bs === 'spts_capped_non_priority' && state.gc === 'full_14_subject_grants') {
    return {
      title: 'How this setting changes the numbers — Full 14-Subject Grants',
      text: 'Extending direct teaching grants across all 14 subject groups raises grants to £4.06bn/cohort and clears the university TRAC deficit (£0.00bn). Mean graduation debt falls to £36,668.',
      tone: '',
    };
  }
  if (state.rep === 'prog_6_12') {
    return {
      title: 'How this setting changes the numbers — Progressive 6% / 12%',
      text: 'Cutting 9% to 6% between £25,000 and £50,270 lowers lifetime collections from non-full-repayers, while 12% above £50,270 mainly accelerates full repayers (PV-neutral at 2.45% PES). That raises core cohort cost by +£0.83bn on the DELTA Benchmark.',
      tone: '',
    };
  }
  if (state.rep === 'flat_8' || state.rep === 'flat_10') {
    const dir = state.rep === 'flat_8' ? 'Lowering the rate to 8%' : 'Raising the rate to 10%';
    return {
      title: `How this setting changes the numbers — ${state.rep === 'flat_8' ? '8%' : '10%'} Repayment Rate`,
      text: `${dir} moves cohort subsidy by roughly £0.30bn–£0.35bn relative to 9%. Higher flat rates shorten terms for top earners while raising lifetime cash paid by non-full-repayers.`,
      tone: '',
    };
  }
  if (state.idx === 'awe_real_12') {
    return {
      title: 'How this setting changes the numbers — AWE (+1.2% Real) Indexation',
      text: 'Indexing the £25,000 threshold to average earnings (+1.2%/yr real) shifts +£1.81bn/cohort (+10.3pp RAB on the DELTA Benchmark) back to taxpayers. Middle-earning Deciles 4–7 capture the largest reduction in repayments.',
      tone: '',
    };
  }
  if (state.term === '35' || state.term === 'spa_68') {
    const text =
      state.term === 'spa_68'
        ? 'Extending the write-off term to State Pension Age 68 collects more late-career repayments from middle-earning Deciles 3–6. On the DELTA Benchmark it saves £0.59bn/cohort.'
        : 'Shortening the write-off term to 35 years shields middle-earning Deciles 3–6 from late-career tail repayments, increasing cohort write-off subsidy.';
    return {
      title: `How this setting changes the numbers — ${state.term === 'spa_68' ? 'SPA 68' : '35-Year'} Term`,
      text,
      tone: '',
    };
  }
  if (state.bs === 'plan5_private') {
    return {
      title: 'How this setting changes the numbers — Current Law Funding Model',
      text: `Holding the £9,790 fee cap and private-rent maintenance loans puts mean debt at ${fmtGBP(m.meanDebt)}. It leaves an unpaid −£1.67bn/cohort domestic university TRAC deficit.`,
      tone: 'is-warning',
    };
  }
  if (state.bs === 'spts_cap_fee') {
    return {
      title: 'How this setting changes the numbers — Public Trust SPTSA + £9,790 Fee Cap',
      text: 'Non-profit public student housing lowers mean debt by nearly £10,000 and cuts core HE subsidy sharply. Holding the £9,790 fee cap still leaves a −£1.67bn domestic university deficit.',
      tone: 'is-warning',
    };
  }
  return {
    title: 'How this setting changes the numbers',
    text: 'Matching interest to HM Treasury’s 2.45% PES discount rate aligns DfE and ONS accounting (0.00pp gap), while public student housing reduces mean debt by £6,265 versus Plan 5. Audited Net TRAC fees plus priority grants clear the domestic university teaching deficit (£0.00bn).',
    tone: '',
  };
}

function getActiveScenarioLabel(): string {
  if (state.cmp === 'live_plan2') return 'Live Plan 2 (2026–30)';
  if (
    state.ir === 'pes_245' &&
    state.rep === 'flat_9' &&
    state.term === '40' &&
    state.idx === 'rpi' &&
    state.bs === 'spts_net_trac' &&
    state.r2 === '1000'
  ) {
    return 'Project DELTA Benchmark';
  }
  if (
    state.ir === 'plan5_rpi' &&
    state.rep === 'flat_9' &&
    state.term === '40' &&
    state.idx === 'rpi' &&
    state.bs === 'plan5_private'
  ) {
    return 'Current Law (Plan 5)';
  }
  return 'Custom Scenario';
}

function downloadChartPng(
  chart: Chart<'bar', number[], string> | Chart<'bar', number[], string[]> | Chart<'bar', number[], string | string[]> | null,
  filename: string
): void {
  if (!chart) return;
  const srcCanvas = chart.canvas;
  const off = document.createElement('canvas');
  off.width = srcCanvas.width;
  off.height = srcCanvas.height;
  const ctx = off.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, off.width, off.height);
  ctx.drawImage(srcCanvas, 0, 0);
  const a = document.createElement('a');
  a.download = filename;
  a.href = off.toDataURL('image/png');
  a.click();
}

function syncControlStates(m: ComputedMetrics): void {
  document.querySelectorAll<HTMLButtonElement>('[data-lever]').forEach((btn) => {
    const lever = btn.dataset.lever as keyof ReckonerState;
    const val = btn.dataset.value;
    const active = lever === 'tax' ? state.tax === val : state.cmp !== 'live_plan2' && String(state[lever]) === val;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  // Funding dropdown
  const fundSelect = document.getElementById('rr-funding-select') as HTMLSelectElement | null;
  if (fundSelect && state.cmp !== 'live_plan2') {
    fundSelect.value = getFundingSelectValue(state);
  }

  // Sidebar solvency badge
  const sideSolv = document.getElementById('rr-sidebar-solvency');
  if (sideSolv) {
    if (Math.abs(m.deficitBn) < 0.005) {
      sideSolv.className = 'rr-sidebar-solvency is-ok';
      sideSolv.textContent = '£0.00bn Domestic TRAC Deficit';
    } else {
      sideSolv.className = 'rr-sidebar-solvency is-bad';
      sideSolv.textContent = `${fmtBn(m.deficitBn)} Unpaid University Deficit`;
    }
  }

  // 6%/12% helper caption
  const progCap = document.getElementById('rr-prog-caption');
  if (progCap) {
    progCap.hidden = state.cmp === 'live_plan2' || state.rep !== 'prog_6_12';
  }

  // Rail 2 visibility & helper note
  const r2Group = document.getElementById('rr-rail2-group');
  const r2Note = document.getElementById('rr-rail2-note');
  if (r2Group) {
    r2Group.hidden = state.bs === 'plan5_private' || state.cmp === 'live_plan2';
  }
  if (r2Note) {
    const fullSupport = state.bs === 'spts_net_trac' && state.term === '40' && state.idx === 'rpi';
    r2Note.textContent = fullSupport
      ? 'Optional study-essentials loan cap (60% take-up). All three caps are pre-computed here.'
      : '£0 and £750 sensitivities are pre-computed on Audited Net TRAC (40-yr, RPI); showing £1,000 baseline.';
  }

  // Advanced badges when non-default
  const badgesEl = document.getElementById('rr-adv-badges');
  if (badgesEl) {
    const pills: string[] = [];
    if (state.idx !== 'rpi') pills.push('AWE');
    if (state.r2 !== '1000' && state.bs !== 'plan5_private') pills.push(`£${state.r2}`);
    if (state.tax !== 'central') pills.push(`${macro.statutory_anchors.non_grat_tax_shares_pct[state.tax]}%`);
    badgesEl.innerHTML = pills.map((p) => `<span class="rr-adv-badge">${p}</span>`).join('');
  }

  // Comparator note
  const compNote = document.getElementById('rr-comparator-note');
  if (compNote) compNote.hidden = state.cmp !== 'live_plan2';

  // 4 Benchmark presets
  const setPresetPressed = (id: string, on: boolean) => {
    const el = document.querySelector<HTMLButtonElement>(`[data-preset="${id}"]`);
    if (el) el.setAttribute('aria-pressed', on ? 'true' : 'false');
  };
  setPresetPressed(
    'plan5',
    state.cmp === '' && state.ir === 'plan5_rpi' && state.rep === 'flat_9' && state.term === '40' && state.idx === 'rpi' && state.bs === 'plan5_private'
  );
  setPresetPressed(
    'delta_lead',
    state.cmp === '' && state.ir === 'pes_245' && state.rep === 'flat_9' && state.term === '40' && state.idx === 'rpi' && state.bs === 'spts_net_trac' && state.r2 === '1000'
  );
  setPresetPressed('live_plan2', state.cmp === 'live_plan2');
  setPresetPressed(
    'zero_stress',
    state.cmp === '' && state.ir === 'zero_nominal' && state.rep === 'flat_9' && state.term === '40' && state.idx === 'rpi' && state.bs === 'spts_net_trac'
  );

  // Chart view & decile metric toggles
  document.querySelectorAll<HTMLButtonElement>('[data-chart-view]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.chartView === state.chartView ? 'true' : 'false');
  });
  const decileGroup = document.getElementById('rr-decile-metric-group');
  if (decileGroup) {
    decileGroup.hidden = state.chartView !== 'decile';
  }
  document.querySelectorAll<HTMLButtonElement>('[data-decile-metric]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.decileMetric === state.decileMetric ? 'true' : 'false');
  });
}

function updateKpisAndAccounting(m: ComputedMetrics): void {
  const p5Share = TAX_SHARES[state.tax];
  const p5NonGratAdult = Math.round((PLAN5.total_core_he_subsidy_bn * p5Share * 1e9) / ADULTS);

  const dDebt = m.meanDebt - PLAN5.mean_debt_gbp;
  const dSubRounded = getRoundedSubsidyDelta(m.totalSubsidyBn);
  const dNonGrat = m.nonGratPerAdult - p5NonGratAdult;

  const setText = (id: string, txt: string) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  const setClass = (id: string, cls: string) => {
    const el = document.getElementById(id);
    if (el) el.className = cls;
  };

  // Hero KPI 1: Mean Graduation Debt
  setText('kpi-debt', fmtGBP(m.meanDebt));
  setText('kpi-debt-delta', dDebt === 0 ? 'Same as Plan 5' : `${fmtSignedGBP(dDebt)} vs. Plan 5`);
  setClass('kpi-debt-delta', `rr-kpi-delta ${dDebt < 0 ? 'is-good' : dDebt > 0 ? 'is-warn' : ''}`);

  // Hero KPI 2: DfE RAB / ONS D.99
  if (Math.abs(m.gap) < 0.005) {
    setText('kpi-rab', fmtPct(m.dfeRab));
    setClass('kpi-rab', 'rr-kpi-value');
    setText('kpi-rab-delta', '0.00pp DfE–ONS gap');
    setClass('kpi-rab-delta', 'rr-kpi-delta is-good');
  } else {
    setText('kpi-rab', `${m.dfeRab.toFixed(2)}% DfE / ${m.onsD99.toFixed(2)}% ONS`);
    setClass('kpi-rab', 'rr-kpi-value is-dual');
    setText('kpi-rab-delta', `${fmtGap(m.gap)} accounting wedge`);
    setClass('kpi-rab-delta', 'rr-kpi-delta is-warn');
  }

  // Hero KPI 3: Total Core HE Subsidy (delta strictly from rounded 2-d.p. values!)
  setText('kpi-subsidy', fmtBn(m.totalSubsidyBn));
  setText('kpi-subsidy-delta', `${fmtSignedBn(dSubRounded)} vs. Plan 5`);
  setClass('kpi-subsidy-delta', `rr-kpi-delta ${dSubRounded < -0.004 ? 'is-good' : dSubRounded > 0.004 ? 'is-warn' : ''}`);

  // Hero KPI 4: Non-Graduate Bill
  setText('kpi-nongrat', `${fmtGBP(m.nonGratPerAdult)} / adult`);
  setText('kpi-nongrat-delta', `${fmtSignedGBP(dNonGrat)} vs. Plan 5`);
  setClass('kpi-nongrat-delta', `rr-kpi-delta ${dNonGrat < 0 ? 'is-good' : dNonGrat > 0 ? 'is-warn' : ''}`);

  // Collapsible Accounting Strip (6 items)
  setText('acc-full-repay', fmtPct(m.fullRepay, 1));
  setText('acc-dfe-outlay', fmtBn(m.rabOutlayBn));
  setText('acc-ons-outlay', fmtBn(m.onsOutlayBn));
  setText('acc-grants', fmtBn(m.grantsBn));
  setText('acc-deficit', fmtBn(m.deficitBn));
  setText('acc-grad-share', fmtPct(m.raw.graduate_funded_share_pct, 1));

  const defBadge = document.getElementById('acc-deficit-badge');
  if (defBadge) {
    if (Math.abs(m.deficitBn) < 0.005) {
      defBadge.className = 'rr-solvency-badge is-ok';
      defBadge.textContent = 'Solvent';
    } else {
      defBadge.className = 'rr-solvency-badge is-bad';
      defBadge.textContent = 'Deficit';
    }
  }

  // Reactive Mechanism Card
  const mech = getMechanismMessage(m);
  const banner = document.getElementById('rr-mechanism-banner');
  if (banner) {
    banner.className = `rr-mechanism-banner ${mech.tone}`.trim();
  }
  setText('rr-mechanism-title', mech.title);
  setText('rr-mechanism-text', mech.text);
}

function renderPrimaryChart(m: ComputedMetrics): void {
  const canvas = document.getElementById('rr-chart-primary') as HTMLCanvasElement | null;
  if (!canvas) return;
  const srcEl = document.getElementById('rr-primary-source');

  if (primaryChart) primaryChart.destroy();

  if (state.chartView === 'cost') {
    const labels = [['Current Law', '(Plan 5)'], ['Live Plan 2', '(2026–30)'], getActiveScenarioLabel()];
    primaryChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Cohort RAB Outlay (£bn)',
            data: [PLAN5.cohort_rab_outlay_bn, PLAN2.cohort_rab_outlay_bn, m.rabOutlayBn],
            backgroundColor: COL.navy,
            stack: 'cost',
          },
          {
            label: 'Direct University Grants (£bn)',
            data: [PLAN5.direct_uni_grants_bn, PLAN2.direct_uni_grants_bn, m.grantsBn],
            backgroundColor: COL.teal,
            stack: 'cost',
          },
          {
            label: 'Unpaid Domestic TRAC Deficit (£bn)',
            data: [Math.abs(PLAN5.unpaid_trac_deficit_bn), Math.abs(PLAN2.unpaid_trac_deficit_bn), Math.abs(m.deficitBn)],
            backgroundColor: COL.plum,
            stack: 'cost',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 8, right: 12, left: 4, bottom: 2 } },
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14, font: { size: 11.5 } } },
          tooltip: {
            backgroundColor: '#0F172A',
            callbacks: {
              label: (ctx) => {
                const v = Number(ctx.raw || 0);
                if (ctx.datasetIndex === 2 && v > 0) return ` Unpaid TRAC Deficit: −£${v.toFixed(2)}bn`;
                return ` ${ctx.dataset.label?.replace(' (£bn)', '')}: £${v.toFixed(2)}bn`;
              },
            },
          },
        },
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: {
            stacked: true,
            beginAtZero: true,
            title: { display: true, text: '£bn per cohort (single axis)' },
            grid: { color: COL.grid },
          },
        },
      },
    });
    if (srcEl) {
      srcEl.textContent = 'Source: Project DELTA Model v0.6.0 (75,000-borrower CRN cohort, constant 2026 prices).';
    }
    return;
  }

  // Default: 10-Decile Distributional Impact
  const isRab = state.decileMetric === 'rab';
  const labels = ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10'];
  const p5Data = isRab ? PLAN5.decile_rab_pct : PLAN5.decile_mean_lifetime_repaid_gbp;
  const actData = isRab ? m.raw.decile_rab_pct : m.raw.decile_mean_lifetime_repaid_gbp;

  primaryChart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Current Law (Plan 5)', data: p5Data, backgroundColor: COL.grey, borderRadius: 2 },
        { label: getActiveScenarioLabel(), data: actData, backgroundColor: COL.teal, borderRadius: 2 },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { top: 8, right: 12, left: 4, bottom: 2 } },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14, font: { size: 11.5 } } },
        tooltip: {
          backgroundColor: '#0F172A',
          callbacks: {
            label: (ctx) => {
              const v = Number(ctx.raw || 0);
              return isRab ? ` ${ctx.dataset.label}: ${v.toFixed(1)}%` : ` ${ctx.dataset.label}: ${fmtGBP(v)}`;
            },
          },
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: false,
          title: { display: true, text: isRab ? 'DfE FReM RAB (%)' : 'Mean Lifetime Cash Repaid (£)' },
          grid: { color: COL.grid },
          ticks: {
            callback: (val) => (isRab ? `${val}%` : `£${Math.round(Number(val) / 1000)}k`),
          },
        },
      },
    },
  });
  if (srcEl) {
    srcEl.textContent = 'Source: Project DELTA Model v0.6.0 (43-year lifetime earnings deciles, DfE LEO 2023–24 calibrated, constant 2026 prices).';
  }
}

// Lazy-load Tab 2 subject matrix ONLY when needed
async function ensureSubjectData(): Promise<SubjectMatrix> {
  if (subjectData) return subjectData;
  if (!subjectFetchPromise) {
    subjectFetchPromise = fetch('/data/student_loans_subject_matrix_v0.6.0.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SubjectMatrix>;
      })
      .then((data) => {
        subjectData = data;
        populateSubjectDropdown(data);
        const loadingEl = document.getElementById('rr-subject-loading');
        const contentEl = document.getElementById('rr-subject-content');
        if (loadingEl) loadingEl.hidden = true;
        if (contentEl) contentEl.hidden = false;
        return data;
      });
  }
  return subjectFetchPromise;
}

function populateSubjectDropdown(data: SubjectMatrix): void {
  const select = document.getElementById('rr-subject-select') as HTMLSelectElement | null;
  if (!select) return;
  select.innerHTML = '';
  for (const s of data.subjects) {
    const opt = document.createElement('option');
    opt.value = s.code;
    opt.textContent = s.name;
    if (s.code === state.sub) opt.selected = true;
    select.appendChild(opt);
  }
}

function getEffectiveSubjectRow(data: SubjectMatrix, key: string, idx: number): {
  meanDebt: number;
  rabPct: number;
  writeOffPct: number;
  directUniGrant: number;
  livingGrants: number;
  rabSubsidyGbp: number;
  expectedRepaidGbp: number;
  totalCourseFunding: number;
  feePerYear: number;
  grantPerYear: number;
  unpaidTracGapTotal: number;
} {
  const rows = data.scenarios[key] || data.scenarios[macro.presets.delta_lead];
  const r = rows[idx];
  const meta = data.subjects[idx];
  let directUniGrant = r[3];
  let totalCourseFunding = r[7];
  let unpaidTracGapTotal = 0;
  let feePerYear = meta.lead_fee_gbp;
  let grantPerYear = meta.lead_uni_grant_gbp;

  if (key === PLAN5_KEY || key === PLAN2_KEY) {
    feePerYear = 9790;
    grantPerYear = Math.round(r[3] / meta.study_yrs);
  } else if (state.bs === 'spts_cap_fee') {
    feePerYear = 9790;
    grantPerYear = Math.round(r[3] / meta.study_yrs);
  } else if (state.bs === 'spts_capped_non_priority') {
    feePerYear = meta.full_grant_fee_gbp;
    if (state.gc === 'capped_fees_only' && meta.funding_tier === 'Full TRAC Fee') {
      unpaidTracGapTotal = directUniGrant;
      totalCourseFunding -= directUniGrant;
      directUniGrant = 0;
      grantPerYear = 0;
    } else {
      grantPerYear = meta.full_grant_uni_grant_gbp;
    }
  }

  return {
    meanDebt: r[0],
    rabPct: r[1],
    writeOffPct: r[2],
    directUniGrant,
    livingGrants: r[4],
    rabSubsidyGbp: r[5],
    expectedRepaidGbp: r[6],
    totalCourseFunding,
    feePerYear,
    grantPerYear,
    unpaidTracGapTotal,
  };
}

function calcMonthlyRepayment(salary: number, pgl: boolean, schedule: string, threshold: number): number {
  let annual = 0;
  if (schedule === 'flat_8') annual = Math.max(0, salary - threshold) * 0.08;
  else if (schedule === 'flat_10') annual = Math.max(0, salary - threshold) * 0.1;
  else if (schedule === 'prog_6_12') {
    const step = macro.statutory_anchors.higher_rate_step_threshold_2026_27_gbp;
    annual =
      Math.max(0, Math.min(salary, step) - threshold) * 0.06 +
      Math.max(0, salary - step) * 0.12;
  } else {
    annual = Math.max(0, salary - threshold) * 0.09;
  }
  if (pgl) {
    annual += Math.max(0, salary - macro.statutory_anchors.pgl_threshold_2026_27_gbp) * 0.06;
  }
  return Math.round(annual / 12);
}

function renderTab2(m: ComputedMetrics): void {
  if (!subjectData) return;
  const data = subjectData;
  const idx = Math.max(0, data.subjects.findIndex((s) => s.code === state.sub));
  const meta = data.subjects[idx];
  state.sub = meta.code;

  const p5 = getEffectiveSubjectRow(data, PLAN5_KEY, idx);
  const act = getEffectiveSubjectRow(data, m.key, idx);

  const setText = (id: string, txt: string) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };

  setText('rr-subj-card-title', `${meta.name} — Lifetime Funding`);
  setText(
    'rr-subj-fee-note',
    `Audited Net TRAC: ${fmtGBP(meta.trac_cost_gbp)}/yr | Active Fee: ${fmtGBP(act.feePerYear)}/yr | Uni Grant: ${fmtGBP(act.grantPerYear)}/yr (${meta.study_yrs} yrs)` +
      (act.unpaidTracGapTotal > 0 ? ` | Unpaid TRAC gap: −${fmtGBP(act.unpaidTracGapTotal)}/completer` : '')
  );

  const decompRows = [
    ['Mean Graduation Debt', p5.meanDebt, act.meanDebt],
    ['Direct University Teaching Grant', p5.directUniGrant, act.directUniGrant],
    ['Living, Utility & £350 Starter Grants', p5.livingGrants, act.livingGrants],
    ['Expected Loan Write-Off (RAB)', p5.rabSubsidyGbp, act.rabSubsidyGbp],
    ['Expected Graduate Repaid', p5.expectedRepaidGbp, act.expectedRepaidGbp],
    ['Total Course Funding', p5.totalCourseFunding, act.totalCourseFunding],
  ];
  const tbody = document.getElementById('rr-subj-decomp-body');
  if (tbody) {
    tbody.innerHTML = decompRows
      .map(([label, v5, va]) => {
        const diff = (va as number) - (v5 as number);
        return `<tr><td>${label}</td><td>${fmtGBP(v5 as number)}</td><td><strong>${fmtGBP(va as number)}</strong></td><td>${fmtSignedGBP(diff)}</td></tr>`;
      })
      .join('');
  }

  const plan2Mo = calcMonthlyRepayment(state.salary, state.pgl, 'flat_9', macro.statutory_anchors.plan2_threshold_2026_27_frozen_to_apr_2030_gbp);
  const plan5Mo = calcMonthlyRepayment(state.salary, state.pgl, 'flat_9', macro.statutory_anchors.plan5_threshold_2026_27_gbp);
  const activeMo =
    state.cmp === 'live_plan2'
      ? plan2Mo
      : calcMonthlyRepayment(state.salary, state.pgl, state.rep, macro.statutory_anchors.plan5_threshold_2026_27_gbp);

  setText('rr-salary-readout', fmtGBP(state.salary));
  setText('rr-monthly-sub', `At ${fmtGBP(state.salary)} gross salary${state.pgl ? ' (including +6% Postgraduate Loan)' : ''}`);
  setText('rr-mo-plan2', fmtGBP(plan2Mo));
  setText('rr-mo-plan5', fmtGBP(plan5Mo));
  setText('rr-mo-active', fmtGBP(activeMo));
  setText('rr-mo-active-label', getActiveScenarioLabel());

  const myth4El = document.getElementById('rr-myth4-callout');
  if (myth4El) {
    if (state.myth4 || meta.code === '11' || meta.code === '10') {
      const nursIdx = data.subjects.findIndex((s) => s.code === '11');
      const artsIdx = data.subjects.findIndex((s) => s.code === '10');
      const nurs = getEffectiveSubjectRow(data, m.key, nursIdx);
      const arts = getEffectiveSubjectRow(data, m.key, artsIdx);
      myth4El.hidden = false;
      myth4El.innerHTML =
        `<strong>Sticker Fees vs. Real Incidence — Nursing vs. Creative Arts (${getActiveScenarioLabel()}):</strong> ` +
        `Nursing &amp; Midwifery carries a <strong>${fmtGBP(nurs.feePerYear)}/yr</strong> fee (${fmtGBP(nurs.meanDebt)} debt, <strong>${nurs.rabPct.toFixed(1)}%</strong> RAB), ` +
        `while Creative Arts carries a <strong>${fmtGBP(arts.feePerYear)}/yr</strong> fee (${fmtGBP(arts.meanDebt)} debt, <strong>${arts.rabPct.toFixed(1)}%</strong> RAB) — meaning the Exchequer writes off over half of Creative Arts balances automatically.`;
    } else {
      myth4El.hidden = true;
    }
  }

  const canvas = document.getElementById('rr-chart-subject') as HTMLCanvasElement | null;
  if (canvas) {
    if (subjectChart) subjectChart.destroy();
    subjectChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['Current Law (Plan 5)', getActiveScenarioLabel()],
        datasets: [
          {
            label: 'Direct & Living Grants (£)',
            data: [p5.directUniGrant + p5.livingGrants, act.directUniGrant + act.livingGrants],
            backgroundColor: COL.teal,
            stack: 's',
          },
          {
            label: 'Expected Loan Write-Off / RAB (£)',
            data: [p5.rabSubsidyGbp, act.rabSubsidyGbp],
            backgroundColor: COL.orange,
            stack: 's',
          },
          {
            label: 'Expected Graduate Repaid (£)',
            data: [p5.expectedRepaidGbp, act.expectedRepaidGbp],
            backgroundColor: COL.navy,
            stack: 's',
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12, font: { size: 11 } } },
          tooltip: {
            backgroundColor: '#0F172A',
            callbacks: {
              label: (ctx) => ` ${ctx.dataset.label?.replace(' (£)', '')}: ${fmtGBP(Number(ctx.raw || 0))}`,
            },
          },
        },
        scales: {
          x: {
            stacked: true,
            beginAtZero: true,
            title: { display: true, text: '£ per completer (single axis)' },
            grid: { color: COL.grid },
            ticks: { callback: (v) => `£${Math.round(Number(v) / 1000)}k` },
          },
          y: { stacked: true, grid: { display: false } },
        },
      },
    });
  }

  const rows = data.subjects.map((subj, i) => {
    const r = getEffectiveSubjectRow(data, m.key, i);
    return {
      code: subj.code,
      name: subj.name,
      fee: r.feePerYear,
      debt: r.meanDebt,
      rab: r.rabPct,
      grants: r.directUniGrant + r.livingGrants,
      repaid: r.expectedRepaidGbp,
      total: r.totalCourseFunding,
    };
  });
  rows.sort((a, b) => {
    const av = a[sortCol];
    const bv = b[sortCol];
    if (typeof av === 'string' && typeof bv === 'string') return av.localeCompare(bv) * sortDir;
    return ((av as number) - (bv as number)) * sortDir;
  });

  const tblBody = document.getElementById('rr-subject-table-body');
  if (tblBody) {
    tblBody.innerHTML = rows
      .map(
        (r) =>
          `<tr class="rr-subject-row ${r.code === state.sub ? 'is-selected' : ''}" data-sub-code="${r.code}">` +
          `<td>${r.name}</td>` +
          `<td>${fmtGBP(r.fee)}</td>` +
          `<td>${fmtGBP(r.debt)}</td>` +
          `<td>${r.rab.toFixed(1)}%</td>` +
          `<td>${fmtGBP(r.grants)}</td>` +
          `<td>${fmtGBP(r.repaid)}</td>` +
          `<td>${fmtGBP(r.total)}</td>` +
          `</tr>`
      )
      .join('');
    tblBody.querySelectorAll<HTMLTableRowElement>('tr[data-sub-code]').forEach((tr) => {
      tr.addEventListener('click', () => {
        state.sub = tr.dataset.subCode || '11';
        const sel = document.getElementById('rr-subject-select') as HTMLSelectElement | null;
        if (sel) sel.value = state.sub;
        renderTab2(computeMetrics(state));
      });
    });
  }
}

function renderWalkthrough(): void {
  const stepCfg = WATERFALL_STEPS[state.step] || WATERFALL_STEPS[0];
  const s = macro.scenarios[macro.presets[stepCfg.presetKey]];

  document.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((btn) => {
    btn.setAttribute('aria-pressed', Number(btn.dataset.step) === state.step ? 'true' : 'false');
  });

  const titleEl = document.getElementById('rr-step-title');
  const descEl = document.getElementById('rr-step-desc');
  const metricsEl = document.getElementById('rr-step-metrics');
  if (titleEl) titleEl.textContent = stepCfg.title;
  if (descEl) descEl.textContent = stepCfg.desc;
  if (metricsEl) {
    metricsEl.innerHTML = [
      ['Mean Debt', fmtGBP(s.mean_debt_gbp)],
      ['DfE RAB / ONS D.99', `${s.dfe_frem_rab_pct.toFixed(2)}% / ${s.ons_d99_pct.toFixed(2)}%`],
      ['Core HE Subsidy', fmtBn(s.total_core_he_subsidy_bn)],
      ['University TRAC Deficit', fmtBn(s.unpaid_trac_deficit_bn)],
      ['Full Repayers', `${s.full_repay_pct.toFixed(1)}%`],
      ['Non-GraT Bill', `${fmtGBP(s.non_grat_per_adult_central_gbp)}/adult`],
    ]
      .map(([k, v]) => `<div class="rr-step-metric"><span>${k}</span><strong>${v}</strong></div>`)
      .join('');
  }

  const prevBtn = document.getElementById('rr-step-prev') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('rr-step-next') as HTMLButtonElement | null;
  if (prevBtn) prevBtn.disabled = state.step === 0;
  if (nextBtn) nextBtn.disabled = state.step === WATERFALL_STEPS.length - 1;

  const canvas = document.getElementById('rr-chart-waterfall') as HTMLCanvasElement | null;
  if (canvas) {
    const vals = WATERFALL_STEPS.map((st) => macro.scenarios[macro.presets[st.presetKey]].total_core_he_subsidy_bn);
    const colors = WATERFALL_STEPS.map((_, i) => (i === state.step ? COL.teal : COL.navy));
    if (waterfallChart) waterfallChart.destroy();
    waterfallChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: [['Step 0:', 'Plan 5'], ['Step 1:', '2.45% PES'], ['Step 2:', 'SPTSA'], ['Step 3:', 'Net TRAC']],
        datasets: [{ label: 'Total Core HE Subsidy (£bn)', data: vals, backgroundColor: colors, borderRadius: 3 }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0F172A',
            callbacks: { label: (ctx) => ` Core HE Subsidy: £${Number(ctx.raw).toFixed(2)}bn` },
          },
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            title: { display: true, text: '£bn per cohort' },
            grid: { color: COL.grid },
          },
        },
      },
    });
  }
}

function switchTab(nextTab: TabId, focusTab = false): void {
  state.tab = nextTab;
  document.querySelectorAll<HTMLButtonElement>('[data-rr-tab]').forEach((btn) => {
    const active = btn.dataset.rrTab === nextTab;
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
    btn.setAttribute('tabindex', active ? '0' : '-1');
    const panel = document.getElementById(btn.getAttribute('aria-controls') || '');
    if (panel) panel.hidden = !active;
    if (active && focusTab) btn.focus();
  });

  const m = computeMetrics(state);
  if (nextTab === 'macro') {
    renderPrimaryChart(m);
  } else if (nextTab === 'subject') {
    ensureSubjectData()
      .then(() => renderTab2(computeMetrics(state)))
      .catch(() => {
        const el = document.getElementById('rr-subject-loading');
        if (el) el.textContent = 'Unable to load subject matrix JSON. Please refresh and try again.';
      });
  } else if (nextTab === 'walkthrough') {
    renderWalkthrough();
  }
}

function updateAll(): void {
  const m = computeMetrics(state);
  syncControlStates(m);
  updateKpisAndAccounting(m);
  if (state.tab === 'macro') {
    renderPrimaryChart(m);
  } else if (state.tab === 'subject' && subjectData) {
    renderTab2(m);
  } else if (state.tab === 'walkthrough') {
    renderWalkthrough();
  }
}

function buildFactCard(): string {
  const m = computeMetrics(state);
  const p5NonGrat = Math.round((PLAN5.total_core_he_subsidy_bn * TAX_SHARES[state.tax] * 1e9) / ADULTS);
  const dSubRounded = getRoundedSubsidyDelta(m.totalSubsidyBn);
  const line1 = `${getActiveScenarioLabel()}: ${fmtGBP(m.meanDebt)} mean debt (${fmtSignedGBP(m.meanDebt - PLAN5.mean_debt_gbp)} vs. Plan 5), ${fmtPct(m.dfeRab)} DfE RAB / ${fmtPct(m.onsD99)} ONS D.99 (${fmtGap(m.gap)} gap).`;
  const line2 = `Total core HE subsidy: ${fmtBn(m.totalSubsidyBn)} (${fmtSignedBn(dSubRounded)}), TRAC deficit: ${fmtBn(m.deficitBn)}, Non-GraT bill: ${fmtGBP(m.nonGratPerAdult)}/adult (${fmtSignedGBP(m.nonGratPerAdult - p5NonGrat)}).`;
  const line3 = `Source: Project DELTA Model v0.6.0 (75,000-borrower CRN cohort) — ${buildPermalink()}`;
  return `${line1}\n${line2}\n${line3}`;
}

function downloadCsv(): void {
  const m = computeMetrics(state);
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const lines: string[] = [
    ['Section', 'Metric / Item', 'Active Value', 'Plan 5 Baseline'].map(esc).join(','),
    ['Macro', 'Scenario', getActiveScenarioLabel(), 'Current Law (Plan 5)'].map(esc).join(','),
    ['Macro', 'Mean Graduation Debt (GBP)', m.meanDebt, PLAN5.mean_debt_gbp].map(esc).join(','),
    ['Macro', 'DfE FReM RAB (%)', m.dfeRab, PLAN5.dfe_frem_rab_pct].map(esc).join(','),
    ['Macro', 'ONS D.99 Write-Off (%)', m.onsD99, PLAN5.ons_d99_pct].map(esc).join(','),
    ['Macro', 'DfE-ONS Accounting Gap (pp)', m.gap, PLAN5.dfe_ons_gap_pp].map(esc).join(','),
    ['Macro', 'Full Repayers (%)', m.fullRepay, PLAN5.full_repay_pct].map(esc).join(','),
    ['Macro', 'Total Core HE Subsidy (GBP bn)', m.totalSubsidyBn.toFixed(3), PLAN5.total_core_he_subsidy_bn.toFixed(3)].map(esc).join(','),
    ['Macro', 'University Domestic TRAC Deficit (GBP bn)', m.deficitBn.toFixed(3), PLAN5.unpaid_trac_deficit_bn.toFixed(3)].map(esc).join(','),
    ['Macro', `Non-Graduate Taxpayer Bill (GBP/adult/yr @ ${m.taxSharePct}%)`, m.nonGratPerAdult, Math.round((PLAN5.total_core_he_subsidy_bn * TAX_SHARES[state.tax] * 1e9) / ADULTS)].map(esc).join(','),
    '',
    ['Decile', 'Active DfE RAB (%)', 'Plan 5 DfE RAB (%)', 'Active Mean Repaid (GBP)', 'Plan 5 Mean Repaid (GBP)'].map(esc).join(','),
  ];

  for (let d = 0; d < 10; d += 1) {
    lines.push(
      [
        `D${d + 1}`,
        m.raw.decile_rab_pct[d],
        PLAN5.decile_rab_pct[d],
        m.raw.decile_mean_lifetime_repaid_gbp[d],
        PLAN5.decile_mean_lifetime_repaid_gbp[d],
      ]
        .map(esc)
        .join(',')
    );
  }

  if (subjectData) {
    lines.push('');
    lines.push(['Subject', 'Fee/yr (GBP)', 'Mean Debt (GBP)', 'RAB (%)', 'All Grants (GBP)', 'Expected Repaid (GBP)', 'Total Funding (GBP)'].map(esc).join(','));
    subjectData.subjects.forEach((subj, idx) => {
      const r = getEffectiveSubjectRow(subjectData!, m.key, idx);
      lines.push(
        [subj.name, r.feePerYear, r.meanDebt, r.rabPct, r.directUniGrant + r.livingGrants, r.expectedRepaidGbp, r.totalCourseFunding]
          .map(esc)
          .join(',')
      );
    });
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'project-delta-icr-explorer.csv';
  a.click();
  URL.revokeObjectURL(url);
  setStatusMessage('CSV downloaded.');
}

function bindEvents(): void {
  const mobToggle = document.getElementById('rr-mobile-controls-toggle');
  const sidebar = document.getElementById('rr-controls');
  if (mobToggle && sidebar) {
    mobToggle.addEventListener('click', () => {
      const open = sidebar.classList.toggle('is-open');
      mobToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // 4 Benchmark Presets
  document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.preset;
      state.cmp = '';
      state.myth4 = false;
      if (p === 'plan5') {
        Object.assign(state, { ir: 'plan5_rpi', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'plan5_private', gc: 'default', r2: '1000' });
      } else if (p === 'delta_lead') {
        Object.assign(state, { ir: 'pes_245', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000' });
      } else if (p === 'live_plan2') {
        state.cmp = 'live_plan2';
      } else if (p === 'zero_stress') {
        Object.assign(state, { ir: 'zero_nominal', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000' });
      }
      updateAll();
    });
  });

  // Reset
  document.getElementById('rr-reset-lead')?.addEventListener('click', () => {
    Object.assign(state, { ir: 'pes_245', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000', tax: 'central', cmp: '', myth4: false });
    updateAll();
  });

  // Funding <select>
  document.getElementById('rr-funding-select')?.addEventListener('change', (e) => {
    const f = (e.target as HTMLSelectElement).value;
    state.cmp = '';
    if (f === 'plan5_private') {
      state.bs = 'plan5_private';
      state.gc = 'default';
    } else if (f === 'spts_cap_fee') {
      state.bs = 'spts_cap_fee';
      state.gc = 'default';
    } else if (f === 'spts_net_trac') {
      state.bs = 'spts_net_trac';
      state.gc = 'default';
    } else if (f === 'full_14_subject_grants') {
      state.bs = 'spts_capped_non_priority';
      state.gc = 'full_14_subject_grants';
    } else if (f === 'capped_fees_only') {
      state.bs = 'spts_capped_non_priority';
      state.gc = 'capped_fees_only';
    }
    updateAll();
  });

  // Button levers (including advanced)
  document.querySelectorAll<HTMLButtonElement>('[data-lever]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lever = btn.dataset.lever as 'ir' | 'rep' | 'term' | 'idx' | 'r2' | 'tax';
      const val = btn.dataset.value || '';
      if (lever !== 'tax') state.cmp = '';
      if (lever === 'tax') state.tax = val as TaxKey;
      else state[lever] = val;
      updateAll();
    });
  });

  // Tabs
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-rr-tab]'));
  tabs.forEach((btn, i) => {
    btn.addEventListener('click', () => switchTab((btn.dataset.rrTab as TabId) || 'macro', false));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        switchTab(tabs[(i + 1) % tabs.length].dataset.rrTab as TabId, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        switchTab(tabs[(i - 1 + tabs.length) % tabs.length].dataset.rrTab as TabId, true);
      }
    });
  });

  // Chart view switcher
  document.querySelectorAll<HTMLButtonElement>('[data-chart-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chartView = (btn.dataset.chartView as ChartView) || 'decile';
      const m = computeMetrics(state);
      syncControlStates(m);
      renderPrimaryChart(m);
    });
  });

  // Decile metric toggle
  document.querySelectorAll<HTMLButtonElement>('[data-decile-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.decileMetric = (btn.dataset.decileMetric as DecileMetric) || 'rab';
      const m = computeMetrics(state);
      syncControlStates(m);
      renderPrimaryChart(m);
    });
  });

  // Toolbar actions
  document.getElementById('rr-copy-link')?.addEventListener('click', async () => {
    const url = buildPermalink();
    window.history.replaceState(null, '', url);
    try {
      await navigator.clipboard.writeText(url);
      setStatusMessage('Link copied.');
    } catch {
      setStatusMessage('URL updated.');
    }
  });

  document.getElementById('rr-copy-fact')?.addEventListener('click', async () => {
    const text = buildFactCard();
    try {
      await navigator.clipboard.writeText(text);
      setStatusMessage('Summary copied.');
    } catch {
      setStatusMessage('Clipboard unavailable.');
    }
  });

  document.getElementById('rr-download-csv')?.addEventListener('click', downloadCsv);

  // PNG downloads
  document.getElementById('rr-download-primary-png')?.addEventListener('click', () => {
    const name =
      state.chartView === 'cost'
        ? 'project-delta-exchequer-cost-solvency.png'
        : `project-delta-decile-${state.decileMetric}.png`;
    downloadChartPng(primaryChart, name);
  });

  document.querySelectorAll<HTMLButtonElement>('[data-download-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.downloadChart === 'subject') {
        downloadChartPng(subjectChart, `project-delta-subject-${state.sub}.png`);
      }
    });
  });

  // Tab 2 controls
  document.getElementById('rr-subject-select')?.addEventListener('change', (e) => {
    state.sub = (e.target as HTMLSelectElement).value;
    state.myth4 = false;
    renderTab2(computeMetrics(state));
  });
  document.getElementById('rr-salary-slider')?.addEventListener('input', (e) => {
    state.salary = Number((e.target as HTMLInputElement).value);
    renderTab2(computeMetrics(state));
  });
  document.getElementById('rr-pgl-toggle')?.addEventListener('change', (e) => {
    state.pgl = (e.target as HTMLInputElement).checked;
    renderTab2(computeMetrics(state));
  });
  document.querySelectorAll<HTMLButtonElement>('.rr-sort-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const col = btn.dataset.sort as typeof sortCol;
      if (sortCol === col) sortDir = sortDir === 1 ? -1 : 1;
      else {
        sortCol = col;
        sortDir = col === 'name' ? 1 : -1;
      }
      renderTab2(computeMetrics(state));
    });
  });

  // Tab 3 stepper & cards
  document.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.step = Number(btn.dataset.step || 0);
      renderWalkthrough();
    });
  });
  document.getElementById('rr-step-prev')?.addEventListener('click', () => {
    if (state.step > 0) {
      state.step -= 1;
      renderWalkthrough();
    }
  });
  document.getElementById('rr-step-next')?.addEventListener('click', () => {
    if (state.step < WATERFALL_STEPS.length - 1) {
      state.step += 1;
      renderWalkthrough();
    }
  });
  document.getElementById('rr-step-load')?.addEventListener('click', () => {
    Object.assign(state, WATERFALL_STEPS[state.step].apply);
    switchTab('macro');
    updateAll();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-myth]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.myth;
      state.cmp = '';
      if (id === '1') {
        Object.assign(state, { ir: 'zero_nominal', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000', chartView: 'decile', decileMetric: 'cash', myth4: false });
        switchTab('macro');
        updateAll();
      } else if (id === '2') {
        Object.assign(state, { ir: 'boe_base_400', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000', chartView: 'cost', myth4: false });
        switchTab('macro');
        updateAll();
      } else if (id === '3') {
        Object.assign(state, { ir: 'pes_245', rep: 'prog_6_12', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000', chartView: 'cost', myth4: false });
        switchTab('macro');
        updateAll();
      } else if (id === '4') {
        Object.assign(state, { ir: 'pes_245', rep: 'flat_9', term: '40', idx: 'rpi', bs: 'spts_net_trac', gc: 'default', r2: '1000', sub: '11', myth4: true });
        const m = computeMetrics(state);
        syncControlStates(m);
        updateKpisAndAccounting(m);
        switchTab('subject');
      }
    });
  });
}

function init(): void {
  if (!document.getElementById('rr-panel-macro')) return;
  hydrateFromUrl();
  bindEvents();
  const m = computeMetrics(state);
  syncControlStates(m);
  updateKpisAndAccounting(m);
  switchTab(state.tab);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
