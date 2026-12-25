import pp1Spec from '../data/pp1_charts_spec.json';
import pp2Spec from '../data/pp2_charts_spec.json';
import pp3Spec from '../data/pp3_charts_spec.json';
import p4Spec from '../data/p4_charts_spec.json';

export interface DataTableModel {
  headers: string[];
  rows: string[][];
}

export interface ResolvedChartMeta {
  chartId: string;
  suite: 'pp1' | 'pp2' | 'pp3' | 'p4' | 'static';
  figKey: string;
  title: string;
  type: string;
  sourceTables: string[];
  engineVersion: string;
  altText: string;
  panelLayout: 'flow' | 'single' | 'dual' | 'image';
  panelTitles: [string, string?];
  heightClass: 'tall' | 'std' | 'medium';
  dpiLabel?: string;
  table: DataTableModel;
  spec: Record<string, any>;
}

const fmtGBP = (n: number) => `£${Math.round(n).toLocaleString('en-GB')}`;

const STATIC_TITLES: Record<string, { title: string; tables: string[] }> = {
  ex1_1_delivery_neutrality_flow: {
    title: 'Delivery Neutrality Matrix: Matching Essential Physical Needs to Lowest-Cost Delivery',
    tables: ['Table 1', 'Table 2'],
  },
  ex1_1_budget_waterfall: {
    title: 'Zero-Residual DWP 2026–27 UC Budget Bridge and Net Marginal Costing',
    tables: ['Table 1', 'Table 2'],
  },
  ex1_2_19c_landlord_loop: {
    title: '19°C Warm Homes: Meter-Matched Energy Pipe and Fair Private-Landlord Retrofit Loop',
    tables: ['Table 2', 'RP-1 §3.2'],
  },
  ex1_2_epc_heating_and_penalties: {
    title: 'Tenure EPC Distribution, 19°C Heating Calibration and Landlord Penalty Schedule',
    tables: ['Table 2', 'RP-1 §3.2'],
  },
  ex1_3_48hr_onboarding_and_fallback: {
    title: 'T+48h Provisional Universal Credit Entry, Smooth Pay Alignment and Verification Fallback',
    tables: ['RP-1 §4'],
  },
  ex1_3_debt_deduction_composition: {
    title: 'In-Benefit Debt Deductions (£53/mo Average Across 3.3m Households) and 0% Freeze Relief',
    tables: ['RP-1 §4'],
  },
  ex1_4_three_stage_appliance_portal: {
    title: '48-Hour Right-to-Repair and Circular White-Goods Portal Architecture',
    tables: ['RP-1 §3.6'],
  },
  ex1_4_appliance_economics_and_recovery: {
    title: 'Circular Appliance Unit Economics, Recovery Rates and Poverty-Premium Elimination',
    tables: ['RP-1 §3.6'],
  },
  ex1_5_ledger2_and_reclaimed_time: {
    title: 'Quarantined Ledger 2 Prevention Envelope (£0.0bn Counted Upfront) and Reclaimed Time',
    tables: ['Table 1', 'RP-1 §6'],
  },
  ex1_5_hub_waves_and_estate_taper: {
    title: 'Voluntary Co-Located Library Employment Hub Rollout Waves and Capital Estate Taper',
    tables: ['RP-1 §3.7'],
  },
  pb1d_fig2_fairness_and_relief: {
    title: 'Who Pays Zero Extra Direct Tax and Concrete Household Relief Under Pillar 1',
    tables: ['Table 1', 'Table 2', 'RP-1 §5'],
  },
};

const PP1_META: Record<
  string,
  {
    specKey: string;
    title: string;
    tables: string[];
    panelLayout: 'single' | 'dual' | 'image';
    panelTitles: [string, string?];
    heightClass: 'tall' | 'std' | 'medium';
  }
> = {
  figure_0: {
    specKey: 'pp1_fig0_subsistence_architecture',
    title: 'Pillar 1 Architecture: Zero-Residual £87.65bn UC Perimeter & Two-Ledger Firewall',
    tables: ['Table 1', 'Table 2'],
    panelLayout: 'image',
    panelTitles: ['Pillar 1 Architecture'],
    heightClass: 'std',
  },
  figure_1: {
    specKey: 'pp1_fig1_perimeter_bridge',
    title: 'Zero-Residual Reconciliation of DWP’s £87.65bn 2026–27 GB Universal Credit Budget',
    tables: ['Table 2'],
    panelLayout: 'single',
    panelTitles: ['Zero-Residual UC Perimeter Bridge (£bn)'],
    heightClass: 'std',
  },
  figure_2: {
    specKey: 'pp1_fig2_components_breakdown',
    title: 'Component-by-Component Net Marginal PSCBD Build (+£23.1bn/yr)',
    tables: ['Table 2'],
    panelLayout: 'single',
    panelTitles: ['Net Marginal PSCBD Components (£bn/yr)'],
    heightClass: 'tall',
  },
  figure_3: {
    specKey: 'pp1_fig3_transport_and_epc',
    title: 'Tenure EPC Calibration (19°C Warmth) and RUC21 Transport & 5–18 Pass Outlays',
    tables: ['Table 2'],
    panelLayout: 'dual',
    panelTitles: ['Panel A: Paid UC Tenure EPC Shares (%)', 'Panel B: RUC21 Transport & 5–18 Pass Outlays (£bn)'],
    heightClass: 'medium',
  },
  figure_4: {
    specKey: 'pp1_fig4_fiscal_and_sensitivities',
    title: '50-Year Consolidated Fiscal Trajectory and 10-Channel Sensitivity Stress Matrix',
    tables: ['Table 1', 'Table 1A'],
    panelLayout: 'dual',
    panelTitles: ['Panel A: 50-Year Consolidated PSCBD & PSNB (£bn)', 'Panel B: 10-Channel Annual Sensitivity Ranges (£bn)'],
    heightClass: 'medium',
  },
  figure_5: {
    specKey: 'pp1_fig5_ledger2_prevention',
    title: 'Quarantined Ledger 2 Prevention Envelope (£0.0bn in Core Budget) & Reclaimed Time',
    tables: ['Table 1', 'RP-1 §6'],
    panelLayout: 'dual',
    panelTitles: ['Panel A: Ledger 2 Annual Prevention Envelope (£bn)', 'Panel B: Annual Reclaimed Time (Million Hours)'],
    heightClass: 'medium',
  },
};

const P4_META: Record<
  string,
  {
    specKey: string;
    title: string;
    tables: string[];
    panelTitles: [string, string?];
  }
> = {
  who_pays: {
    specKey: 'fig_p4_who_pays',
    title: 'Who Pays: UK Households Paying £0 Extra Direct Tax & Mature Revenue Mix',
    tables: ['Table F1', 'Table 1', 'Table 1A'],
    panelTitles: ['Panel A: Share of UK Households Paying £0 Extra Direct Tax (%)', 'Panel B: Mature Year 5+ Annual Revenue Mix (£bn)'],
  },
  trajectory: {
    specKey: 'fig_p4_50yr_trajectory',
    title: '50-Year Consolidated UK Fiscal Trajectory, Track B Bridge & SPTSA Debt Paydown',
    tables: ['Table 1', 'Table 1A', 'Table 4'],
    panelTitles: ['Panel A: Consolidated PSNB & Current Budget PSCBD (£bn)', 'Panel B: Track B Bridge (Ends Yr 4) & SPTSA PWLB Debt (£bn)'],
  },
  stress_matrix: {
    specKey: 'fig_p4_stress_matrix',
    title: 'Year 5 Yield-Stress Scorecard and Tax Portfolio Concentration (HHI)',
    tables: ['Table F1', 'Table 1A'],
    panelTitles: ['Panel A: Year 5 Post-Tax PSCBD Under Yield Shocks (£bn)', 'Panel B: Revenue Concentration Index (HHI — Lower Is Better)'],
  },
};

export function resolveChartMeta(chartId: string): ResolvedChartMeta {
  const [suite, figKey] = chartId.split(':') as ['pp1' | 'pp2' | 'pp3' | 'p4' | 'static', string];

  if (suite === 'static') {
    const info = STATIC_TITLES[figKey] || {
      title: figKey.replace(/_/g, ' '),
      tables: ['Model v0.5.1'],
    };
    return {
      chartId,
      suite: 'static',
      figKey,
      title: info.title,
      type: 'static_infographic',
      sourceTables: info.tables,
      engineVersion: String(pp1Spec.engine_version || '0.5.1'),
      altText: info.title,
      panelLayout: 'image',
      panelTitles: [info.title],
      heightClass: 'std',
      dpiLabel: '400 DPI',
      table: { headers: [], rows: [] },
      spec: {},
    };
  }

  if (suite === 'pp1') {
    const cfg = PP1_META[figKey];
    const chartObj: any = cfg ? (pp1Spec.charts as Record<string, any>)[cfg.specKey] : null;
    if (!cfg || !chartObj) {
      throw new Error(`Unknown chartId "${chartId}" — not found in pp1_charts_spec.json`);
    }
    return {
      chartId,
      suite: 'pp1',
      figKey,
      title: cfg.title,
      type: cfg.panelLayout,
      sourceTables: cfg.tables,
      engineVersion: String(pp1Spec.engine_version || '0.5.1'),
      altText: cfg.title,
      panelLayout: cfg.panelLayout,
      panelTitles: cfg.panelTitles,
      heightClass: cfg.heightClass,
      dpiLabel: '300 DPI',
      table: buildAccessibleTable(chartId, chartObj),
      spec: { exact_data: chartObj.data, type: cfg.panelLayout },
    };
  }

  if (suite === 'p4') {
    const cfg = P4_META[figKey];
    const chartObj: any = cfg ? (p4Spec.charts as Record<string, any>)[cfg.specKey] : null;
    if (!cfg || !chartObj) {
      throw new Error(`Unknown chartId "${chartId}" — not found in p4_charts_spec.json`);
    }
    return {
      chartId,
      suite: 'p4',
      figKey,
      title: cfg.title,
      type: 'dual',
      sourceTables: cfg.tables,
      engineVersion: String(p4Spec.engine_version || '0.5.1'),
      altText: cfg.title,
      panelLayout: 'dual',
      panelTitles: cfg.panelTitles,
      heightClass: 'medium',
      dpiLabel: '300 DPI',
      table: buildAccessibleTable(chartId, chartObj),
      spec: { exact_data: chartObj.data, type: 'dual' },
    };
  }

  const rootSpec: any = suite === 'pp2' ? pp2Spec : pp3Spec;
  const fig: any = rootSpec?.figures?.[figKey];
  if (!fig) {
    throw new Error(`Unknown chartId "${chartId}" — not found in ${suite}_charts_spec.json`);
  }

  const engineVersion = String(rootSpec.engine_version || (suite === 'pp2' ? '0.5.1' : '0.5.0'));
  const sourceTables: string[] = Array.isArray(fig.source_tables) ? fig.source_tables : [];

  let panelLayout: 'flow' | 'single' | 'dual' = 'single';
  let panelTitles: [string, string?] = [fig.title];
  let heightClass: 'tall' | 'std' | 'medium' = 'std';

  if (figKey === 'figure_0') {
    panelLayout = 'flow';
  } else if (fig.chartjs_panels && Object.keys(fig.chartjs_panels).length === 2) {
    panelLayout = 'dual';
    heightClass = 'medium';
  }

  // Assign crisp panel titles & heights per figure
  if (chartId === 'pp2:figure_1') {
    panelTitles = ['Panel A: Mean Graduation Debt (£)', 'Panel B: DfE FReM RAB vs. ONS D.99 Subsidy (%)'];
  } else if (chartId === 'pp2:figure_2') {
    panelTitles = ['Panel A: Annual SPTSA Bed Additions (000s)', 'Panel B: Unplaced Living-Away Student Queue (000s)'];
  } else if (chartId === 'pp2:figure_3') {
    heightClass = 'tall';
  } else if (chartId === 'pp2:figure_5') {
    panelTitles = ['Panel A: SPTSA Closing PWLB Debt Stock (£bn)', 'Panel B: Year 5 Post-Tax PSCBD incl. Barnett (£bn)'];
  } else if (chartId === 'pp2:pb2a_figure_2') {
    panelTitles = ['Panel A: Who Really Pays for Higher Education (%)', 'Panel B: Concrete Relief for Local Families (£)'];
  } else if (chartId === 'pp2:pb2_course_funding_split') {
    heightClass = 'tall';
  } else if (chartId === 'pp3:figure_4' || chartId === 'pp3:figure_5') {
    heightClass = 'std';
  } else if (chartId === 'pp3:figure_6') {
    panelTitles = ['Panel A: Where Option 2B’s £776 Net Cost Goes (%)', 'Panel B: Net Exchequer Cost per Household (£)'];
  }

  return {
    chartId,
    suite,
    figKey,
    title: fig.title,
    type: fig.type,
    sourceTables,
    engineVersion,
    altText: fig.alt_text || fig.title,
    panelLayout,
    panelTitles,
    heightClass,
    table: buildAccessibleTable(chartId, fig),
    spec: fig,
  };
}

function buildAccessibleTable(chartId: string, fig: any): DataTableModel {
  const ed = fig.exact_data || fig.data || {};

  switch (chartId) {
    case 'pp1:figure_0': {
      return {
        headers: ['Pillar 1 Headline Anchor', 'Locked Model v0.5.1 Value'],
        rows: [
          ['DWP 2026–27 GB UC Forecast Total', `£${ed.dwp_total}bn`],
          ['Replaced Ordinary Allowances (SA + Child)', `£${ed.ord_rep}bn`],
          ['Status Quo Housing Element (UCHE)', `£${ed.uche}bn`],
          ['Retained Specialist Tier (100% Untouched)', `£${ed.specialist}bn`],
          ['Net Marginal Day-to-Day PSCBD', `+£${ed.net_pscbd}bn/yr`],
          ['Year 5 Consolidated Portfolio A+ PSCBD', `${ed.yr5_pscbd_pa_plus}bn (Surplus)`],
        ],
      };
    }
    case 'pp1:figure_1': {
      const rows = (ed.labels || []).map((l: string, i: number) => [
        l.replace(/\n/g, ' '),
        `${ed.values[i] < 0 ? '−' : ''}£${Math.abs(ed.values[i]).toFixed(2)}bn`,
      ]);
      return { headers: ['Perimeter Component', 'Annual Budget (£bn)'], rows };
    }
    case 'pp1:figure_2': {
      const rows = (ed.labels || []).map((l: string, i: number) => [
        l,
        `${ed.net_values[i] < 0 ? '−' : ed.net_values[i] > 0 ? '+' : ''}£${Math.abs(ed.net_values[i]).toFixed(1)}bn`,
      ]);
      return { headers: ['Pillar 1 Component', 'Net Marginal PSCBD (£bn/yr)'], rows };
    }
    case 'pp1:figure_3': {
      const epcRows = (ed.tenures || []).map((t: string, i: number) => [
        `EPC — ${t.replace(/\n/g, ' ')}`,
        `A–C: ${ed.epc_ac[i]}% | D: ${ed.epc_d[i]}% | E–G: ${ed.epc_eg[i]}%`,
      ]);
      const trRows = (ed.sub_comps || []).map((s: string, i: number) => [
        `Transport — ${s.replace(/\n/g, ' ')}`,
        `£${ed.outlays[i].toFixed(2)}bn (${ed.shares[i]}%)`,
      ]);
      return { headers: ['Tenure / Transport Group', 'Locked Share / Outlay'], rows: [...epcRows, ...trRows] };
    }
    case 'pp1:figure_4': {
      const hRows = (ed.horizons || []).map((h: string, i: number) => [
        `Horizon ${h}`,
        `A+ PSCBD: ${ed.pa_pscbd[i]}bn | A+ PSNB: ${ed.pa_psnb[i]}bn | B PSCBD: ${ed.pb_pscbd[i]}bn`,
      ]);
      const sRows = (ed.channels || []).map((c: string, i: number) => [
        `Sensitivity — ${c}`,
        `${ed.low_deltas[i]}bn to +${ed.high_deltas[i]}bn`,
      ]);
      return { headers: ['Horizon / Sensitivity Channel', 'Fiscal Impact (£bn)'], rows: [...hRows, ...sRows] };
    }
    case 'pp1:figure_5': {
      const lRows = (ed.horizons || []).map((h: string, i: number) => [
        `Ledger 2 — ${h}`,
        `Low £${ed.l2_low[i]}bn | Central £${ed.l2_central[i]}bn | High £${ed.l2_high[i]}bn (TA cap £${ed.ta_capped[i]}bn)`,
      ]);
      const tRows = (ed.streams || []).map((s: string, i: number) => [
        `Reclaimed Time — ${s.replace(/\n/g, ' ')}`,
        `${ed.low_hrs[i]}m–${ed.high_hrs[i]}m hrs/yr (Central ${ed.central_hrs[i]}m)`,
      ]);
      return { headers: ['Prevention / Time Stream', 'Quarantined Range (£0.0bn in Ledger 1)'], rows: [...lRows, ...tRows] };
    }
    case 'p4:who_pays': {
      const aRows = (ed.panel_a_labels || []).map((l: string, i: number) => [
        `£0 Extra Direct Tax — ${l.replace(/\n/g, ' ')}`,
        ed.panel_a_text_labels[i],
      ]);
      const bRows = (ed.panel_b_portfolios || []).map((p: string, i: number) => [
        `Mature Revenue — ${p.replace(/\n/g, ' ')}`,
        `£${ed.panel_b_totals[i].toFixed(1)}bn/yr`,
      ]);
      return { headers: ['Portfolio / Measure', 'Locked Value'], rows: [...aRows, ...bRows] };
    }
    case 'p4:trajectory': {
      const rows = (ed.horizons || []).map((h: string, i: number) => [
        h,
        `${ed.pa_plus_pscbd[i] > 0 ? '+' : ''}£${ed.pa_plus_pscbd[i].toFixed(1)}bn`,
        `${ed.pa_plus_psnb[i] > 0 ? '+' : ''}£${ed.pa_plus_psnb[i].toFixed(1)}bn`,
        `${ed.pb_psnb[i] > 0 ? '+' : ''}£${ed.pb_psnb[i].toFixed(1)}bn`,
        `£${ed.track_b_bridge_pa_plus[i].toFixed(1)}bn`,
        `£${ed.spts_pwlb_debt[i].toFixed(1)}bn`,
      ]);
      return {
        headers: ['Horizon', 'A+ PSCBD', 'A+ PSNB', 'B PSNB', 'Track B Bridge', 'SPTSA Debt'],
        rows,
      };
    }
    case 'p4:stress_matrix': {
      const sRows = (ed.scenarios || []).map((s: string, i: number) => [
        `Stress — ${s.replace(/\n/g, ' ')}`,
        `A+: ${ed.pa_plus_stress[i]}bn | B: ${ed.pb_stress[i]}bn | A: ${ed.pa_stress[i]}bn`,
      ]);
      const hRows = (ed.hhi_labels || []).map((h: string, i: number) => [
        `Concentration — ${h.replace(/\n/g, ' ')}`,
        `HHI ${ed.hhi_values[i]} (${ed.hhi_annotations[i].replace(/\n/g, '; ')})`,
      ]);
      return { headers: ['Scenario / Portfolio', 'Year 5 PSCBD / HHI'], rows: [...sRows, ...hRows] };
    }
    case 'pp2:figure_0': {
      const nodes: any[] = fig.nodes || [];
      const m1 = nodes[0]?.metrics_exact || {};
      const m2 = nodes[1]?.metrics_exact || {};
      const m3 = nodes[2]?.metrics_exact || {};
      const m4 = nodes[3]?.metrics_exact || {};
      return {
        headers: ['Step', 'Stage', 'Locked Model Metrics'],
        rows: [
          [
            'Step 1',
            nodes[0]?.label || 'Layer 1 — Accounting Unity',
            `HM Treasury nominal PES rate: ${Number(m1.pes_nominal_rate_pct ?? 2.45).toFixed(2)}%; DfE–ONS gap: ${Number(m1.dfe_ons_gap_pp ?? 0).toFixed(2)} pp; Full-repayer RAB: ${Number(m1.surviving_full_repayer_rab_pct ?? 0).toFixed(2)}%`,
          ],
          [
            'Step 2',
            nodes[1]?.label || 'Pocket 1 — Student Living and S.11001 Housing',
            `Mean debt: ${fmtGBP(m2.mean_debt_layer0_gbp ?? 45190)} → ${fmtGBP(m2.mean_debt_layer2_gbp ?? 35239)}; 40-week rent (ex-utilities): £${Number(m2.national_40wk_rent_wk_gbp ?? 127.5).toFixed(2)}/wk National, £${Number(m2.london_40wk_rent_wk_gbp ?? 172.5).toFixed(2)}/wk London; Write-offs: £${Number(m2.rab_outlay_layer0_bn ?? 6.57).toFixed(2)}bn → £${Number(m2.rab_outlay_layer2_bn ?? 4.33).toFixed(2)}bn`,
          ],
          [
            'Step 3',
            nodes[2]?.label || 'Causal Bridge — Reinvested Headroom',
            `Pocket 1 write-off saving: £${Number(m3.pocket1_rab_saving_bn ?? 2.24).toFixed(2)}bn per cohort`,
          ],
          [
            'Step 4',
            nodes[3]?.label || 'Pocket 2 — Audited Net TRAC Solvency',
            `Direct university teaching grants: £${Number(m4.direct_uni_grants_bn ?? 2.77).toFixed(2)}bn; Final mean debt: ${fmtGBP(m4.final_mean_debt_gbp ?? 38925)}; Nursing fee: ${fmtGBP(m4.nursing_fee_gbp ?? 4500)}; Allied Health fee: ${fmtGBP(m4.allied_health_fee_gbp ?? 5500)}`,
          ],
        ],
      };
    }
    case 'pp2:figure_1': {
      const labels: string[] = ed.labels || [];
      const rows = labels.map((l, i) => [
        l.replace(/\n/g, ' '),
        fmtGBP(ed.mean_debt_gbp[i]),
        `${ed.dfe_rab_pct[i]}%`,
        `${ed.ons_d99_pct[i]}%`,
        `£${ed.rab_outlay_bn[i]}bn`,
      ]);
      return {
        headers: ['Policy Layer', 'Mean Debt', 'DfE RAB', 'ONS D.99', 'RAB Outlay'],
        rows,
      };
    }
    case 'pp2:figure_2': {
      const years: string[] = ed.years || [];
      const rows = years.map((y, i) => [
        y,
        `${ed.tier1a_transfers_k[i]}k`,
        `${ed.tier1b_turnkey_k[i]}k`,
        `${ed.tier2_newbuild_k[i]}k`,
        `${ed.cumulative_active_k[i]}k`,
        `${ed.unplaced_queue_k[i]}k`,
      ]);
      return {
        headers: ['Year', 'Transfers', 'Turnkey', 'New Build', 'Cumulative Beds', 'Unplaced Queue'],
        rows,
      };
    }
    case 'pp2:figure_3': {
      const rows = (ed.subjects || []).map((s: any) => [
        s.label,
        fmtGBP(s.fee),
        fmtGBP(s.grant),
        fmtGBP(s.trac),
      ]);
      return { headers: ['Subject Group', 'Tuition Fee', 'Direct Uni Grant', 'Total Net TRAC'], rows };
    }
    case 'pp2:figure_4': {
      const rows = (ed.deciles || []).map((d: string, i: number) => [
        d,
        `${ed.plan5_rab_pct[i]}%`,
        `${ed.layer3_rab_pct[i]}%`,
      ]);
      return { headers: ['Earnings Decile', 'Plan 5 RAB', 'Layer 3 Lead RAB'], rows };
    }
    case 'pp2:figure_5': {
      const debtRows = (ed.years || []).map((y: number, i: number) => [
        `SPTSA Debt — Year ${y}`,
        `£${ed.pwlb_debt_bn[i]}bn`,
      ]);
      const pscbdRows = (ed.portfolio_labels || []).map((p: string, i: number) => [
        `Yr 5 PSCBD — ${p.replace(/\n/g, ' ')}`,
        `${ed.yr5_pscbd_incl_barnett_exact_bn[i] > 0 ? '+' : ''}£${ed.yr5_pscbd_incl_barnett_exact_bn[i]}bn`,
      ]);
      return { headers: ['Metric / Horizon', 'Locked Value (2026 Prices)'], rows: [...debtRows, ...pscbdRows] };
    }
    case 'pp2:pb2a_figure_2': {
      return {
        headers: ['Metric', 'Locked Value'],
        rows: [
          ['Non-Graduate Adult Headcount', `${ed.non_grat_adult_headcount_pct}%`],
          ['Graduate Share of Core Household Taxes', `${ed.grat_core_tax_share_pct}%`],
          ['Non-Graduate Share of Core Household Taxes', `${ed.non_grat_core_tax_share_pct}%`],
          ['Graduate Self-Funding Share of Core HE Costs', `${ed.grad_self_funding_share_pct}%`],
          ['Clinical Nursing Graduation Debt Cut', fmtGBP(ed.nursing_debt_cut_gbp)],
          ['Squeezed-Middle Parents 3-Year Saving (£55k)', fmtGBP(ed.parents_3yr_cashflow_saving_gbp)],
          ['Away-from-Home Housing Loan Saving (3 Years)', fmtGBP(ed.away_housing_3yr_saving_gbp)],
          ['Typical Student Mean Graduation Debt Cut', fmtGBP(ed.typical_student_debt_cut_gbp)],
        ],
      };
    }
    case 'pp2:pb2_course_funding_split': {
      const rows = (ed.subjects || []).map((s: any) => [
        s.label,
        fmtGBP(s.non_repayable_grants_gbp),
        fmtGBP(s.loan_writeoff_rab_gbp),
        fmtGBP(s.expected_student_repaid_gbp),
        fmtGBP(s.total_course_funding_gbp),
      ]);
      return {
        headers: ['Subject Group', 'Non-Repayable Grants', 'Loan Write-Off (RAB)', 'Expected Repaid', 'Total Funding'],
        rows,
      };
    }
    case 'pp3:figure_0': {
      const m = fig.exact_metrics || {};
      return {
        headers: ['Metric', 'Locked Model v0.5.0 Value'],
        rows: [
          ['Gross Annual Gate 1 Outlay', `£${m.gross_outlay_m}m`],
          ['All-In Managed OBC Net Cost', `£${m.net_obc_m}m/yr`],
          ['Ex-Admin Loan RAB Impairment', `£${m.ex_admin_rab_m}m/yr`],
          ['Present-Value Recovery (PES 2.45%)', `${m.pv_recovery_pct}% (${m.nominal_repay_pct}% nominal)`],
          ['Transitional Legacy Rescue (Central / Upper)', `${Number(m.central_legacy_rescued).toLocaleString('en-GB')} (£${m.central_legacy_net_m}m) / ${Number(m.upper_legacy_rescued).toLocaleString('en-GB')} (£${m.upper_legacy_net_m}m)`],
        ],
      };
    }
    case 'pp3:figure_1': {
      const rows = (ed.labels || []).map((l: string, i: number) => [
        l,
        fmtGBP(ed.p25[i]),
        fmtGBP(ed.p50_median[i]),
        fmtGBP(ed.p75[i]),
        fmtGBP(ed.p85[i]),
        fmtGBP(ed.stock_mean[i]),
      ]);
      return { headers: ['Region / Group', 'P25', 'P50 Median', 'P75', 'P85', 'Mean'], rows };
    }
    case 'pp3:figure_2': {
      const rows = (ed.savings_gbp || []).map((s: number, i: number) => [
        fmtGBP(s),
        `£${Number(ed.arch_c_gbp[i]).toFixed(2)}`,
        `£${Number(ed.uc_arch_a_gbp[i]).toFixed(2)}`,
      ]);
      return {
        headers: ['Accessible Savings', 'RP-3 Architecture C (/mo)', 'Universal Credit Arch A (/mo)'],
        rows,
      };
    }
    case 'pp3:figure_3': {
      const rows = (ed.labels || []).map((l: string, i: number) => [
        l,
        `${ed.base_emtr_pct[i]}%`,
        `${ed.uncapped_rp3_emtr_pct[i]}%`,
        `${ed.capped_11pct_rp3_emtr_pct[i]}%`,
      ]);
      return {
        headers: ['Borrower Profile', 'Base EMTR', 'Uncapped RP-3', 'With 11% Stacking Cap'],
        rows,
      };
    }
    case 'pp3:figure_4': {
      const rows = (ed.labels || []).map((l: string, i: number) => [
        l,
        `${ed.rti_pv_pct[i]}%`,
        `${ed.equity_sale_pv_pct[i]}%`,
        `${ed.ex_admin_rab_pct[i]}%`,
        `${ed.median_clearance_years[i]} yrs`,
      ]);
      return {
        headers: ['Income Decile', 'RTI Payroll PV', 'Equity + Clawback PV', 'Ex-Admin RAB', 'Median Clearance'],
        rows,
      };
    }
    case 'pp3:figure_5': {
      const rows = (ed.labels || []).map((l: string, i: number) => [
        l,
        `£${Number(ed.managed_obc_net_m[i]).toFixed(1)}m/yr`,
      ]);
      return { headers: ['Scenario / Sensitivity', 'Managed OBC Net Cost'], rows };
    }
    case 'pp3:figure_6': {
      const a = ed.panel_a || {};
      const b = ed.panel_b || {};
      const rowsA = (a.labels_flat || []).map((l: string, i: number) => [
        `Incidence — ${l}`,
        `${a.shares_pct[i]}% (${fmtGBP(a.per_hh_gbp[i])}/hh)`,
      ]);
      const rowsB = (b.labels_flat || []).map((l: string, i: number) => [
        `Counterfactual — ${l}`,
        `${fmtGBP(b.values_gbp[i])}/hh`,
      ]);
      return { headers: ['Component / Comparator', 'Net Cost / Share'], rows: [...rowsA, ...rowsB] };
    }
    case 'pp3:figure_7': {
      const rows = (ed.labels_flat || []).map((l: string, i: number) => [
        l,
        Number(ed.stock_accounts[i]).toLocaleString('en-GB'),
        Number(ed.central_rescued[i]).toLocaleString('en-GB'),
        Number(ed.upper_rescued[i]).toLocaleString('en-GB'),
      ]);
      return {
        headers: ['Arrears Band', 'Q3 2026 Stock', 'Central Rescued (£53.3m)', 'Upper Stress (£70.5m)'],
        rows,
      };
    }
    default:
      return { headers: ['Field', 'Value'], rows: [] };
  }
}
