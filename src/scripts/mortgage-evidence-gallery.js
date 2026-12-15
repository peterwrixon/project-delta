import Chart from 'chart.js/auto';

const specEl = document.getElementById('delta-mp-charts-spec');
const SPEC = specEl ? JSON.parse(specEl.textContent || '{}') : null;
const FONT = '"Inter", "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
Chart.defaults.font.family = FONT;
Chart.defaults.color = '#1D2B3A';

const fmtGBP = (v) => `£${Math.round(Number(v)).toLocaleString('en-GB')}`;
const fmtInt = (v) => Math.round(Number(v)).toLocaleString('en-GB');
const isMobile = () => window.matchMedia('(max-width: 640px)').matches;

const tooltipCfg = {
  backgroundColor: '#0F172A',
  titleColor: '#FFFFFF',
  bodyColor: '#F1F5F9',
  footerColor: '#F4C6DF',
  borderColor: '#801650',
  borderWidth: 1,
  padding: 12,
  cornerRadius: 4,
  titleFont: { family: FONT, size: 12.5, weight: 'bold' },
  bodyFont: { family: FONT, size: 12 },
  footerFont: { family: FONT, size: 11.5, weight: 'bold' },
  boxPadding: 5,
};

// Vertical reference line plugin (used for £750 obsolete flat cap in Fig 1 & £16,001 cliff in Fig 2)
const verticalRefLinePlugin = {
  id: 'verticalRefLine',
  afterDatasetsDraw(chart, _args, opts) {
    if (!opts || opts.xValue === undefined) return;
    const { ctx, chartArea, scales } = chart;
    const xScale = scales.x;
    if (!xScale || !chartArea) return;
    const xPix = xScale.getPixelForValue(opts.xValue);
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = opts.color || '#801650';
    ctx.lineWidth = 2;
    ctx.moveTo(xPix, chartArea.top);
    ctx.lineTo(xPix, chartArea.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    if (opts.label) {
      ctx.font = `700 11px ${FONT}`;
      ctx.fillStyle = opts.color || '#801650';
      ctx.textAlign = opts.align || 'left';
      ctx.textBaseline = 'top';
      const dx = opts.align === 'right' ? -6 : 6;
      ctx.fillText(opts.label, xPix + dx, chartArea.top + 4);
    }
    ctx.restore();
  },
};

// Simple end-of-bar value label plugin
const barValueLabelPlugin = {
  id: 'barValueLabels',
  afterDatasetsDraw(chart, _args, opts) {
    const labels = opts?.labels;
    if (!labels || !labels.length) return;
    const { ctx } = chart;
    const meta = chart.getDatasetMeta(0);
    if (!meta?.data) return;
    ctx.save();
    ctx.font = `700 11.5px ${FONT}`;
    ctx.fillStyle = '#0F172A';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    meta.data.forEach((bar, i) => {
      if (labels[i]) ctx.fillText(labels[i], bar.x + 7, bar.y);
    });
    ctx.restore();
  },
};

const instances = {};

function buildFig1() {
  if (instances.fig1 || !SPEC?.figure_1) return;
  const canvas = document.getElementById('mp-chart-fig1');
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const d = SPEC.figure_1.exact_data;
  const mob = isMobile();
  const shortLabels = {
    'UK Recent First-Time Buyers': 'Recent FTBs',
    'UK Composite Active Stock': 'UK Active Stock',
    'England ex-London and SE': 'Eng. ex-Lon/SE',
    'Northern Ireland': 'N. Ireland',
  };
  const labels = d.labels.map((l) => (mob && shortLabels[l] ? shortLabels[l] : l));

  instances.fig1 = new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'P25 to P85 Contractual Range (£/month)',
          data: d.p25.map((p25, i) => [p25, d.p85[i]]),
          backgroundColor: d.labels.map((l) => (l.includes('First-Time') ? '#F46A25' : '#28A197')),
          borderRadius: 3,
          barPercentage: 0.65,
        },
        {
          type: 'scatter',
          label: 'P50 Median (£/month)',
          data: d.p50_median.map((med, i) => ({ x: med, y: labels[i] })),
          backgroundColor: '#12436D',
          borderColor: '#FFFFFF',
          borderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: {
          min: 0,
          max: 2800,
          grid: { color: '#E2E8F0' },
          ticks: {
            stepSize: mob ? 700 : 500,
            callback: (v) => fmtGBP(v),
            font: { size: mob ? 10.5 : 11.5 },
          },
          title: {
            display: true,
            text: 'Contractual monthly mortgage payment (£, 2026 prices)',
            font: { size: 11.5, weight: 'bold' },
            color: '#12436D',
          },
        },
        y: {
          grid: { display: false },
          ticks: { font: { size: mob ? 10.5 : 11.5, weight: 'bold' } },
        },
      },
      plugins: {
        legend: {
          position: 'top',
          align: 'start',
          labels: { usePointStyle: true, padding: 14, font: { size: 11.5, weight: 'bold' } },
        },
        tooltip: {
          ...tooltipCfg,
          callbacks: {
            title: (items) => d.labels[items[0].dataIndex],
            label: (ctx) => {
              const i = ctx.dataIndex;
              if (ctx.datasetIndex === 0) {
                return ` P25–P85 Range: ${fmtGBP(d.p25[i])} to ${fmtGBP(d.p85[i])}/mo`;
              }
              return ` P50 Median: ${fmtGBP(d.p50_median[i])}/mo (Mean: ${fmtGBP(d.stock_mean[i])}/mo)`;
            },
            footer: (items) => {
              const i = items[0].dataIndex;
              return `P75: ${fmtGBP(d.p75[i])}/mo · Obsolete flat cap: £750/mo`;
            },
          },
        },
        verticalRefLine: {
          xValue: 750,
          color: '#801650',
          label: '£750 obsolete flat cap',
          align: 'left',
        },
      },
    },
    plugins: [verticalRefLinePlugin],
  });
}

function buildFig2() {
  if (instances.fig2 || !SPEC?.figure_2) return;
  const canvas = document.getElementById('mp-chart-fig2');
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const d = SPEC.figure_2.exact_data;
  const mob = isMobile();

  instances.fig2 = new Chart(canvas, {
    type: 'line',
    data: {
      datasets: [
        {
          label: 'RP-3 Architecture C (Smooth 10% Excess Co-Pay)',
          data: d.savings_gbp.map((x, i) => ({ x, y: d.arch_c_gbp[i] })),
          borderColor: '#12436D',
          backgroundColor: 'rgba(18, 67, 109, 0.1)',
          borderWidth: 3,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 7,
        },
        {
          label: 'Universal Credit Architecture A (£16,001 Hard Cliff)',
          data: d.savings_gbp.map((x, i) => ({ x, y: d.uc_arch_a_gbp[i] })),
          borderColor: '#801650',
          borderWidth: 2.5,
          borderDash: [6, 4],
          pointRadius: 3.5,
          pointHoverRadius: 7,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'nearest', axis: 'x', intersect: false },
      scales: {
        x: {
          type: 'linear',
          min: 0,
          max: 20000,
          grid: { color: '#E2E8F0' },
          ticks: {
            stepSize: mob ? 5000 : 2000,
            callback: (v) => (v === 0 ? '£0' : `£${Number(v) / 1000}k`),
            font: { size: mob ? 10.5 : 11.5 },
          },
          title: {
            display: true,
            text: 'Accessible liquid household savings (£)',
            font: { size: 11.5, weight: 'bold' },
            color: '#12436D',
          },
        },
        y: {
          min: 0,
          max: 1350,
          grid: { color: '#E2E8F0' },
          ticks: { callback: (v) => fmtGBP(v), font: { size: mob ? 10.5 : 11.5 } },
          title: {
            display: true,
            text: 'Monthly mortgage support on £1,200 payment (£)',
            font: { size: 11.5, weight: 'bold' },
            color: '#12436D',
          },
        },
      },
      plugins: {
        legend: {
          position: 'top',
          align: 'start',
          labels: { usePointStyle: true, padding: 14, font: { size: 11.5, weight: 'bold' } },
        },
        tooltip: {
          ...tooltipCfg,
          callbacks: {
            title: (items) => `Accessible Savings: ${fmtGBP(items[0].parsed.x)}`,
            label: (ctx) => ` ${ctx.dataset.label.split(' (')[0]}: £${Number(ctx.parsed.y).toFixed(2)}/mo`,
            footer: (items) => {
              const sav = items[0].parsed.x;
              if (sav >= 16000 && sav <= 16001) {
                return 'UC wipes out £1,026/mo at £16,001; Architecture C drops just £0.10';
              }
              return 'Protected floor: max(£6,000, 2x monthly mortgage)';
            },
          },
        },
        verticalRefLine: {
          xValue: 16001,
          color: '#C44D12',
          label: '£16,001 UC cliff',
          align: 'right',
        },
      },
    },
    plugins: [verticalRefLinePlugin],
  });
}

function buildFig3() {
  if (instances.fig3 || !SPEC?.figure_3) return;
  const canvas = document.getElementById('mp-chart-fig3');
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const d = SPEC.figure_3.exact_data;
  const mob = isMobile();
  const shortMap = {
    'rUK £32k FTB (Plan 5, 9%)': 'rUK £32k FTB',
    'rUK £41k Median FT (Plan 2, 9%)': 'rUK £41k Med.',
    'rUK £55k Higher Rate (Plan 2, 9%)': 'rUK £55k HR',
    'Scotland £46k Higher Cliff (Plan 4, 9%)': 'Scot £46k HR',
    'rUK £65k plus 2 Children HICBC (Plan 2, 9%)': 'rUK £65k HICBC',
    'Scotland £65k plus 2 Children HICBC (Plan 4, 9%)': 'Scot £65k HICBC',
    'Scotland £46k Higher Cliff (Plan 2 plus PGL, 15%)': 'Scot £46k +PGL',
  };

  instances.fig3 = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: d.labels.map((l) => (mob && shortMap[l] ? shortMap[l] : l)),
      datasets: [
        {
          label: 'Base EMTR (No RP-3)',
          data: d.base_emtr_pct,
          backgroundColor: '#3D3D3D',
          borderRadius: 2,
        },
        {
          label: 'RP-3 Uncapped (3% / 6%)',
          data: d.uncapped_rp3_emtr_pct,
          backgroundColor: '#801650',
          borderRadius: 2,
        },
        {
          label: 'RP-3 With 11% ICR Stacking Cap (2% Max)',
          data: d.capped_11pct_rp3_emtr_pct,
          backgroundColor: '#28A197',
          borderRadius: 2,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: {
          min: 0,
          max: 80,
          grid: { color: '#E2E8F0' },
          ticks: { callback: (v) => `${v}%`, stepSize: 20, font: { size: mob ? 10.5 : 11.5 } },
          title: {
            display: true,
            text: 'Effective Marginal Tax Rate (%, 2026–27)',
            font: { size: 11.5, weight: 'bold' },
            color: '#12436D',
          },
        },
        y: {
          grid: { display: false },
          ticks: { font: { size: mob ? 10 : 11, weight: 'bold' } },
        },
      },
      plugins: {
        legend: {
          position: 'top',
          align: 'start',
          labels: { usePointStyle: true, padding: 12, font: { size: mob ? 10.5 : 11.5, weight: 'bold' } },
        },
        tooltip: {
          ...tooltipCfg,
          callbacks: {
            title: (items) => d.labels[items[0].dataIndex],
            label: (ctx) => ` ${ctx.dataset.label}: ${Number(ctx.raw).toFixed(1)}%`,
            footer: (items) => {
              const i = items[0].dataIndex;
              const cut = (d.uncapped_rp3_emtr_pct[i] - d.capped_11pct_rp3_emtr_pct[i]).toFixed(1);
              return `11% Stacking Cap cuts peak EMTR by ${cut} percentage points`;
            },
          },
        },
      },
    },
  });
}

function buildFig4() {
  if (instances.fig4 || !SPEC?.figure_4) return;
  const canvas = document.getElementById('mp-chart-fig4');
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const d = SPEC.figure_4.exact_data;
  const mob = isMobile();

  instances.fig4 = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: d.labels.map((l, i) =>
        mob && l === 'UK Weighted Total' ? 'UK Total' : `${l} (${d.median_clearance_years[i]}y)`
      ),
      datasets: [
        {
          label: 'HMRC RTI Payroll Recovery PV (%)',
          data: d.rti_pv_pct,
          backgroundColor: '#12436D',
        },
        {
          label: 'Equity Sale + Bank Clawback PV (%)',
          data: d.equity_sale_pv_pct,
          backgroundColor: '#28A197',
        },
        {
          label: 'Ex-Admin FReM RAB Impairment (%)',
          data: d.ex_admin_rab_pct,
          backgroundColor: '#801650',
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: {
          stacked: true,
          min: 0,
          max: 100,
          grid: { color: '#E2E8F0' },
          ticks: { callback: (v) => `${v}%`, stepSize: 20, font: { size: mob ? 10.5 : 11.5 } },
          title: {
            display: true,
            text: 'Share of Present-Value Loan Outlay (%, PES 2.45% nominal)',
            font: { size: 11.5, weight: 'bold' },
            color: '#12436D',
          },
        },
        y: {
          stacked: true,
          grid: { display: false },
          ticks: { autoSkip: false, font: { size: mob ? 10.5 : 11.5, weight: 'bold' } },
        },
      },
      plugins: {
        legend: {
          position: 'top',
          align: 'start',
          labels: { usePointStyle: true, padding: 12, font: { size: mob ? 10.5 : 11.5, weight: 'bold' } },
        },
        tooltip: {
          ...tooltipCfg,
          callbacks: {
            title: (items) => {
              const i = items[0].dataIndex;
              return `${d.labels[i]} — Median clearance: ${d.median_clearance_years[i]} years`;
            },
            label: (ctx) => ` ${ctx.dataset.label.replace(' (%)', '')}: ${Number(ctx.raw).toFixed(2)}%`,
            footer: (items) => {
              const i = items[0].dataIndex;
              const pvRepaid = (100 - d.ex_admin_rab_pct[i]).toFixed(2);
              return `Total PV recovered: ${pvRepaid}%`;
            },
          },
        },
      },
    },
  });
}

function buildFig5() {
  if (instances.fig5 || !SPEC?.figure_5) return;
  const canvas = document.getElementById('mp-chart-fig5');
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const d = SPEC.figure_5.exact_data;
  const mob = isMobile();
  const shortLabels = [
    'Opt 1 Low-Strict',
    'Opt 2B (3m Wait)',
    'Opt 2B Primary Lead',
    'Opt 2B −15% Crash',
    'Opt 2B (0d Wait)',
    'Joint Recession',
    '100% Take-Up Cap',
    'Opt 2A (0% Core)',
    'Opt 3 Universal 0d',
  ];

  instances.fig5 = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: mob ? shortLabels : d.labels,
      datasets: [
        {
          label: 'All-In Annual Managed OBC Net Fiscal Cost (£m)',
          data: d.managed_obc_net_m,
          backgroundColor: d.colors,
          borderRadius: 3,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { right: 56 } },
      scales: {
        x: {
          min: 0,
          max: 195,
          grid: { color: '#E2E8F0' },
          ticks: { callback: (v) => `£${v}m`, stepSize: 50, font: { size: mob ? 10.5 : 11.5 } },
          title: {
            display: true,
            text: 'All-in annual Managed OBC net fiscal cost (£m, 2026 prices)',
            font: { size: 11.5, weight: 'bold' },
            color: '#12436D',
          },
        },
        y: {
          grid: { display: false },
          ticks: { autoSkip: false, font: { size: mob ? 10.5 : 11, weight: 'bold' } },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...tooltipCfg,
          callbacks: {
            title: (items) => d.labels[items[0].dataIndex],
            label: (ctx) => ` Annual Managed OBC net cost: £${Number(ctx.raw).toFixed(1)}m/yr`,
            footer: (items) => {
              const val = Number(d.managed_obc_net_m[items[0].dataIndex]);
              const pctHeadroom = ((val / 15000) * 100).toFixed(2);
              return `Share of OBR £15.0bn Stability Rule headroom: ${pctHeadroom}%`;
            },
          },
        },
        barValueLabels: {
          labels: d.managed_obc_net_m.map((v) => `£${Number(v).toFixed(1)}m`),
        },
      },
    },
    plugins: [barValueLabelPlugin],
  });
}

function buildFig6() {
  if (!SPEC?.figure_6) return;
  const d = SPEC.figure_6.exact_data;
  const mob = isMobile();

  if (!instances.fig6a) {
    const ca = document.getElementById('mp-chart-fig6a');
    if (ca instanceof HTMLCanvasElement) {
      instances.fig6a = new Chart(ca, {
        type: 'bar',
        data: {
          labels: mob
            ? ['Civic\nInfra.', 'Borrower\nProtect.', 'Residual\nLender']
            : ['Lean Civic\nInfrastructure', 'Borrower\nProtection', 'Residual Lender\nExposure'],
          datasets: [
            {
              label: 'Share of Option 2B Net Cost (%)',
              data: d.panel_a.shares_pct,
              backgroundColor: d.panel_a.colors,
              borderRadius: 3,
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: mob ? 50 : 86 } },
          scales: {
            x: {
              min: 0,
              max: 75,
              grid: { color: '#E2E8F0' },
              ticks: { callback: (v) => `${v}%`, font: { size: 11 } },
            },
            y: {
              grid: { display: false },
              ticks: {
                font: { size: 11, weight: 'bold' },
                callback: function (v) { return this.getLabelForValue(v).split('\n'); },
              },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...tooltipCfg,
              callbacks: {
                title: (items) => d.panel_a.labels_flat[items[0].dataIndex],
                label: (ctx) => {
                  const i = ctx.dataIndex;
                  return ` ${d.panel_a.shares_pct[i]}% (£${d.panel_a.per_hh_gbp[i]} per assisted household)`;
                },
                footer: () => `Total Option 2B net cost: £${d.panel_a.total_per_hh_gbp} per household`,
              },
            },
            barValueLabels: {
              labels: d.panel_a.shares_pct.map((pct, i) =>
                mob ? `${pct}%` : `${pct}% (£${d.panel_a.per_hh_gbp[i]})`
              ),
            },
          },
        },
        plugins: [barValueLabelPlugin],
      });
    }
  }

  if (!instances.fig6b) {
    const cb = document.getElementById('mp-chart-fig6b');
    if (cb instanceof HTMLCanvasElement) {
      instances.fig6b = new Chart(cb, {
        type: 'bar',
        data: {
          labels: mob
            ? ['RP-3 2B', 'UC LHA', 'TA (1-Yr)', 'TA (2-Yr)', 'MRS Grant']
            : [
                'RP-3 Option 2B',
                'UC LHA (1-Yr)',
                'Temp. Accomm. (1-Yr)',
                'Temp. Accomm. (2-Yr)',
                '2009–14 MRS Grant',
              ],
          datasets: [
            {
              label: 'Net Exchequer Cost per Household (£)',
              data: d.panel_b.values_gbp,
              backgroundColor: d.panel_b.colors,
              borderRadius: 3,
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: mob ? 50 : 64 } },
          scales: {
            x: {
              min: 0,
              max: 105000,
              grid: { color: '#E2E8F0' },
              ticks: {
                stepSize: mob ? 50000 : 25000,
                callback: (v) => (v === 0 ? '£0' : `£${Number(v) / 1000}k`),
                font: { size: 11 },
              },
            },
            y: {
              grid: { display: false },
              ticks: { font: { size: 11, weight: 'bold' } },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...tooltipCfg,
              callbacks: {
                title: (items) => d.panel_b.labels_flat[items[0].dataIndex],
                label: (ctx) => ` Net Exchequer cost: ${fmtGBP(ctx.raw)} per household`,
                footer: (items) => {
                  const val = d.panel_b.values_gbp[items[0].dataIndex];
                  if (items[0].dataIndex === 0) return '94.43% PV recovered (99.9% nominal)';
                  return `${(val / 776).toFixed(1)}x the net unit cost of RP-3 Option 2B`;
                },
              },
            },
            barValueLabels: {
              labels: d.panel_b.values_gbp.map((v) => fmtGBP(v)),
            },
          },
        },
        plugins: [barValueLabelPlugin],
      });
    }
  }
}

function buildFig7() {
  if (instances.fig7 || !SPEC?.figure_7) return;
  const canvas = document.getElementById('mp-chart-fig7');
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const d = SPEC.figure_7.exact_data;
  const mob = isMobile();

  instances.fig7 = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: mob
        ? ['Total Stock (>=2.5%)', 'Moderate (2.5–10%)', 'Severe (>10%)']
        : d.labels_flat,
      datasets: [
        {
          label: 'Total Q3 2026 Homeowner Arrears Stock',
          data: d.stock_accounts,
          backgroundColor: '#3D3D3D',
          borderRadius: 2,
        },
        {
          label: 'Rescued: Central (£53.3m Net)',
          data: d.central_rescued,
          backgroundColor: '#28A197',
          borderRadius: 2,
        },
        {
          label: 'Rescued: Upper Stress (£70.5m Net)',
          data: d.upper_rescued,
          backgroundColor: '#12436D',
          borderRadius: 2,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: {
          min: 0,
          max: 84000,
          grid: { color: '#E2E8F0' },
          ticks: {
            stepSize: 20000,
            callback: (v) => fmtInt(v),
            font: { size: mob ? 10.5 : 11.5 },
          },
          title: {
            display: true,
            text: 'UK homeowner mortgage accounts (Q3 2026 UK Finance stock)',
            font: { size: 11.5, weight: 'bold' },
            color: '#12436D',
          },
        },
        y: {
          grid: { display: false },
          ticks: { font: { size: mob ? 10.5 : 11.5, weight: 'bold' } },
        },
      },
      plugins: {
        legend: {
          position: 'top',
          align: 'start',
          labels: { usePointStyle: true, padding: 12, font: { size: mob ? 10.5 : 11.5, weight: 'bold' } },
        },
        tooltip: {
          ...tooltipCfg,
          callbacks: {
            title: (items) => d.labels_flat[items[0].dataIndex],
            label: (ctx) => ` ${ctx.dataset.label}: ${fmtInt(ctx.raw)} households`,
            footer: (items) => {
              const i = items[0].dataIndex;
              const cShare = ((d.central_rescued[i] / d.stock_accounts[i]) * 100).toFixed(1);
              const uShare = ((d.upper_rescued[i] / d.stock_accounts[i]) * 100).toFixed(1);
              return `Share cured: ${cShare}% Central (£${d.central_per_hh_gbp}/hh) · ${uShare}% Upper (£${d.upper_per_hh_gbp}/hh)`;
            },
          },
        },
      },
    },
  });
}

function ensureChart(tabId) {
  if (tabId === 'fig1') { buildFig1(); instances.fig1?.resize(); }
  if (tabId === 'fig2') { buildFig2(); instances.fig2?.resize(); }
  if (tabId === 'fig3') { buildFig3(); instances.fig3?.resize(); }
  if (tabId === 'fig4') { buildFig4(); instances.fig4?.resize(); }
  if (tabId === 'fig5') { buildFig5(); instances.fig5?.resize(); }
  if (tabId === 'fig6') { buildFig6(); instances.fig6a?.resize(); instances.fig6b?.resize(); }
  if (tabId === 'fig7') { buildFig7(); instances.fig7?.resize(); }
}

const mpTabs = Array.from(document.querySelectorAll('[role="tab"][data-mp-tab]'));
function activateMpTab(btn, moveFocus) {
  const id = btn.getAttribute('data-mp-tab');
  mpTabs.forEach((t) => {
    const active = t === btn;
    t.setAttribute('aria-selected', active ? 'true' : 'false');
    t.setAttribute('tabindex', active ? '0' : '-1');
    const pid = t.getAttribute('aria-controls');
    const panel = pid ? document.getElementById(pid) : null;
    if (panel) panel.hidden = !active;
  });
  if (moveFocus) btn.focus();
  if (id) requestAnimationFrame(() => ensureChart(id));
}

mpTabs.forEach((btn, idx) => {
  btn.addEventListener('click', () => activateMpTab(btn, false));
  btn.addEventListener('keydown', (e) => {
    let next = null;
    if (e.key === 'ArrowRight') next = (idx + 1) % mpTabs.length;
    if (e.key === 'ArrowLeft') next = (idx - 1 + mpTabs.length) % mpTabs.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = mpTabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      activateMpTab(mpTabs[next], true);
    }
  });
});

// Interactive 5-stage Two-Tier Bridge selector
const stageBtns = Array.from(document.querySelectorAll('[data-bridge-step]'));
const stagePanels = Array.from(document.querySelectorAll('[data-bridge-detail]'));
function activateStage(step) {
  stageBtns.forEach((b) => {
    const match = b.getAttribute('data-bridge-step') === String(step);
    b.classList.toggle('is-active', match);
    b.setAttribute('aria-pressed', match ? 'true' : 'false');
  });
  stagePanels.forEach((p) => {
    p.hidden = p.getAttribute('data-bridge-detail') !== String(step);
  });
}

stageBtns.forEach((b) => {
  const step = b.getAttribute('data-bridge-step');
  b.addEventListener('click', () => activateStage(step));
  b.addEventListener('mouseenter', () => activateStage(step));
  b.addEventListener('focus', () => activateStage(step));
});
