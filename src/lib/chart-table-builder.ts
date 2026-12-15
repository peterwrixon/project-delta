import pp2Spec from '../data/pp2_charts_spec.json';
import pp3Spec from '../data/pp3_charts_spec.json';

export interface DataTableModel {
  headers: string[];
  rows: string[][];
}

export interface ResolvedChartMeta {
  chartId: string;
  suite: 'pp2' | 'pp3';
  figKey: string;
  title: string;
  type: string;
  sourceTables: string[];
  engineVersion: string;
  altText: string;
  panelLayout: 'flow' | 'single' | 'dual';
  panelTitles: [string, string?];
  heightClass: 'tall' | 'std' | 'medium';
  table: DataTableModel;
  spec: Record<string, any>;
}

const fmtGBP = (n: number) => `£${Math.round(n).toLocaleString('en-GB')}`;

export function resolveChartMeta(chartId: string): ResolvedChartMeta {
  const [suite, figKey] = chartId.split(':') as ['pp2' | 'pp3', string];
  const rootSpec: any = suite === 'pp2' ? pp2Spec : pp3Spec;
  const fig: any = rootSpec?.figures?.[figKey];
  if (!fig) {
    throw new Error(`Unknown chartId "${chartId}" — not found in ${suite}_charts_spec.json`);
  }

  const engineVersion = String(rootSpec.engine_version || (suite === 'pp2' ? '0.5.1' : '0.5.0')).replace(
    /-dev$/,
    ''
  );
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
  const ed = fig.exact_data || {};

  switch (chartId) {
    case 'pp2:figure_0': {
      const rows = (fig.nodes || []).map((n: any) => [
        `Step ${n.step}`,
        n.label,
        Object.entries(n.metrics_exact || {})
          .map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`)
          .join('; '),
      ]);
      return { headers: ['Step', 'Stage', 'Locked Metrics'], rows };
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
