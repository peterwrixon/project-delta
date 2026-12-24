import Chart from 'chart.js/auto';

const specEl = document.getElementById('delta-charts-spec');
const SPEC = specEl ? JSON.parse(specEl.textContent || '{}') : null;

const FONT_FAMILY = 'Arial, "Liberation Sans", system-ui, -apple-system, sans-serif';
Chart.defaults.font.family = FONT_FAMILY;
Chart.defaults.color = '#1A1F24';

const fmtGBP = (val) => `£${Math.round(val).toLocaleString('en-GB')}`;
const fmtPct = (val) => `${Number(val).toFixed(1)}%`;

const tooltipDefaults = {
  backgroundColor: '#0C2F4D',
  titleColor: '#FFFFFF',
  bodyColor: '#F4F7FA',
  footerColor: '#CBE7E5',
  borderColor: '#28A197',
  borderWidth: 1,
  padding: 12,
  cornerRadius: 4,
  titleFont: { family: FONT_FAMILY, size: 13, weight: 'bold' },
  bodyFont: { family: FONT_FAMILY, size: 12.5 },
  footerFont: { family: FONT_FAMILY, size: 12, weight: 'bold' },
  displayColors: true,
  boxPadding: 5,
};

// Plugin to draw crisp ONS-style end-of-bar total labels on horizontal stacked charts
const stackedTotalLabelPlugin = {
  id: 'stackedTotalLabels',
  afterDatasetsDraw(chart, _args, pluginOptions) {
    const labels = pluginOptions?.labels;
    if (!labels || !labels.length) return;
    const { ctx, scales } = chart;
    const xScale = scales.x;
    const yScale = scales.y;
    if (!xScale || !yScale) return;

    ctx.save();
    ctx.font = `700 11.5px ${FONT_FAMILY}`;
    ctx.fillStyle = '#12436D';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    const totals = pluginOptions.totals || [];
    totals.forEach((_totalVal, index) => {
      // Sum only currently visible datasets so toggling legend updates totals accurately
      let visibleSum = 0;
      chart.data.datasets.forEach((ds, dsIdx) => {
        if (chart.isDatasetVisible(dsIdx)) {
          visibleSum += Number(ds.data[index] || 0);
        }
      });
      if (visibleSum <= 0) return;
      const xPos = xScale.getPixelForValue(visibleSum) + 6;
      const yPos = yScale.getPixelForValue(index);
      const allVisible = chart.data.datasets.every((_d, i) => chart.isDatasetVisible(i));
      const text = allVisible ? labels[index] : `£${Math.round(visibleSum / 1000)}k`;
      ctx.fillText(text, xPos, yPos);
    });
    ctx.restore();
  },
};

// Plugin to draw crisp value labels on Panel B horizontal bars or vertical bars
const simpleBarLabelPlugin = {
  id: 'simpleBarLabels',
  afterDatasetsDraw(chart, _args, pluginOptions) {
    const items = pluginOptions?.labels;
    if (!items || !items.length) return;
    const { ctx } = chart;
    const meta = chart.getDatasetMeta(0);
    if (!meta || !meta.data) return;

    ctx.save();
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillStyle = '#12436D';

    const isHorizontal = chart.options.indexAxis === 'y';
    meta.data.forEach((bar, i) => {
      const text = items[i];
      if (!text) return;
      if (isHorizontal) {
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, bar.x + 8, bar.y);
      } else {
        const val = Number(chart.data.datasets[0].data[i] || 0);
        ctx.textAlign = 'center';
        ctx.textBaseline = val < 0 ? 'top' : 'bottom';
        const offset = val < 0 ? 7 : -7;
        ctx.fillText(text, bar.x, bar.y + offset);
      }
    });
    ctx.restore();
  },
};

const chartInstances = {};

function compactSubjectLabel(label) {
  const mobileMap = {
    'Medicine & Dentistry (5-Yr, 52-wk)': 'Medicine (5y)',
    'Engineering (4-Yr MEng)': 'Eng. (4y MEng)',
    'Phys., Math & Nat. Sci. (4-Yr)': 'Phys/Math (4y)',
    'Nursing & Midwifery (3-Yr, 52-wk)': 'Nursing (3y)',
    'Allied Health (3-Yr, 52-wk)': 'Allied Health',
    'Engineering (3-Yr BEng/BSc)': 'Eng. (3y BEng)',
    'Sciences & Biosciences (3-Yr)': 'Sciences (3y)',
    'Creative Arts & Design (3-Yr)': 'Creative Arts',
    'Humanities & Languages (3.1-Yr)': 'Humanities',
    'Computing (3.1-Yr)': 'Computing',
    'Business & Management (3-Yr)': 'Business',
    'Social Sciences & Psych. (3-Yr)': 'Social Sci.',
    'Economics (3-Yr)': 'Economics',
    'Law (3-Yr)': 'Law (3y)',
  };
  return mobileMap[label] || label;
}

function isMobileViewport() {
  return window.matchMedia('(max-width: 640px)').matches;
}

function buildCourseFundingChart() {
  if (chartInstances.courseFunding || !SPEC?.pb2_course_funding_split) return;
  const canvas = document.getElementById('chart-course-funding');
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const fig = SPEC.pb2_course_funding_split;
  const subjects = fig.exact_data.subjects;
  const rounded = fig.rounded_display_labels;
  const totals = subjects.map((s) => s.total_course_funding_gbp);
  const totalLabels = rounded.map((r) => r.total_k.replace(' total', ''));
  const mobile = isMobileViewport();

  chartInstances.courseFunding = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: subjects.map((s) => (mobile ? compactSubjectLabel(s.label) : s.label)),
      datasets: [
        {
          label: 'Non-Repayable Grants (£)',
          data: subjects.map((s) => s.non_repayable_grants_gbp),
          backgroundColor: '#28A197',
          hoverBackgroundColor: '#1E827A',
          borderRadius: 2,
        },
        {
          label: 'Expected Loan Write-Off Subsidy (£)',
          data: subjects.map((s) => s.loan_writeoff_rab_gbp),
          backgroundColor: '#F46A25',
          hoverBackgroundColor: '#D95616',
          borderRadius: 2,
        },
        {
          label: 'Expected Student Loan Repayment (£)',
          data: subjects.map((s) => s.expected_student_repaid_gbp),
          backgroundColor: '#12436D',
          hoverBackgroundColor: '#0C2F4D',
          borderRadius: 2,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { right: mobile ? 38 : 48, top: 4, bottom: 4 } },
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: {
          stacked: true,
          min: 0,
          max: 150000,
          grid: { color: '#E2E8F0' },
          border: { color: '#94A3B8' },
          ticks: {
            stepSize: mobile ? 50000 : 25000,
            callback: (v) => (v === 0 ? '£0' : `£${Number(v) / 1000}k`),
            font: { size: mobile ? 10.5 : 11.5 },
          },
          title: {
            display: true,
            text: mobile
              ? 'Lifetime funding per completer (£, 2026 prices)'
              : 'Total lifetime course funding per completer (£, constant 2026 prices)',
            font: { size: mobile ? 11 : 12, weight: 'bold' },
            color: '#12436D',
            padding: { top: 8 },
          },
        },
        y: {
          stacked: true,
          grid: { display: false },
          border: { color: '#94A3B8' },
          ticks: {
            autoSkip: false,
            font: { size: mobile ? 10.5 : 11.5, weight: 'bold' },
            color: '#1A1F24',
          },
        },
      },
      plugins: {
        legend: {
          position: 'top',
          align: 'start',
          labels: {
            usePointStyle: true,
            pointStyle: 'rectRounded',
            padding: mobile ? 10 : 16,
            font: { size: mobile ? 11 : 12, weight: 'bold' },
          },
        },
        tooltip: {
          ...tooltipDefaults,
          callbacks: {
            title: (items) => {
              const s = subjects[items[0].dataIndex];
              return `${s.label} — ${s.study_yrs} yrs (${s.lease_weeks}-week lease)`;
            },
            label: (ctx) => {
              const s = subjects[ctx.dataIndex];
              const share = ((Number(ctx.raw) / s.total_course_funding_gbp) * 100).toFixed(1);
              return ` ${ctx.dataset.label.replace(' (£)', '')}: ${fmtGBP(ctx.raw)} (${share}%)`;
            },
            afterBody: (items) => {
              const s = subjects[items[0].dataIndex];
              return [
                '',
                `  Grants split: Direct Uni ${fmtGBP(s.direct_uni_grant_gbp)} + Living/Utility/Starter ${fmtGBP(s.living_utility_starter_gbp)}`,
              ];
            },
            footer: (items) => {
              const s = subjects[items[0].dataIndex];
              return `Total lifetime funding: ${fmtGBP(s.total_course_funding_gbp)}`;
            },
          },
        },
        stackedTotalLabels: {
          labels: totalLabels,
          totals,
        },
      },
    },
    plugins: [stackedTotalLabelPlugin],
  });

  // Keep labels and tick density cleanly adapted across mobile/desktop viewport changes
  const mq = window.matchMedia('(max-width: 640px)');
  const syncCourseChartLayout = (ev) => {
    const chart = chartInstances.courseFunding;
    if (!chart) return;
    const isNarrow = ev.matches;
    chart.data.labels = subjects.map((s) => (isNarrow ? compactSubjectLabel(s.label) : s.label));
    chart.options.layout.padding.right = isNarrow ? 38 : 48;
    chart.options.scales.x.ticks.stepSize = isNarrow ? 50000 : 25000;
    chart.options.scales.x.ticks.font.size = isNarrow ? 10.5 : 11.5;
    chart.options.scales.x.title.text = isNarrow
      ? 'Lifetime funding per completer (£, 2026 prices)'
      : 'Total lifetime course funding per completer (£, constant 2026 prices)';
    chart.options.scales.y.ticks.font.size = isNarrow ? 10.5 : 11.5;
    chart.options.plugins.legend.labels.font.size = isNarrow ? 11 : 12;
    chart.options.plugins.legend.labels.padding = isNarrow ? 10 : 16;
    chart.update('none');
  };
  if (mq.addEventListener) {
    mq.addEventListener('change', syncCourseChartLayout);
  }
}

function buildFairnessCharts() {
  if (!SPEC?.pb2a_figure_2) return;
  const fig = SPEC.pb2a_figure_2;
  const exact = fig.exact_data;

  const mobile = isMobileViewport();

  if (!chartInstances.fairnessA) {
    const canvasA = document.getElementById('chart-fairness-a');
    if (canvasA instanceof HTMLCanvasElement) {
      chartInstances.fairnessA = new Chart(canvasA, {
        type: 'bar',
        data: {
          labels: mobile
            ? ['Non-Grad\nHeadcount', 'Core Tax\nShare', 'Grad Self-\nFunding']
            : [
                'Non-Graduate Adult\nHeadcount',
                'Core Household\nTax Share',
                'Graduate Self-Funding\nof Core HE Costs',
              ],
          datasets: [
            {
              label: 'Non-Graduate Headcount (%)',
              data: [exact.non_grat_adult_headcount_pct, 0, 0],
              backgroundColor: '#3D3D3D',
              borderRadius: 2,
            },
            {
              label: 'Graduate Tax Share (%)',
              data: [0, exact.grat_core_tax_share_pct, 0],
              backgroundColor: '#12436D',
              borderRadius: 2,
            },
            {
              label: 'Non-Graduate Tax Share (%)',
              data: [0, exact.non_grat_core_tax_share_pct, 0],
              backgroundColor: '#F46A25',
              borderRadius: 2,
            },
            {
              label: 'Graduate Self-Funding (%)',
              data: [0, 0, exact.grad_self_funding_share_pct],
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
              stacked: true,
              min: 0,
              max: 100,
              grid: { color: '#E2E8F0' },
              ticks: { callback: (v) => `${v}%`, stepSize: 20, font: { size: 11 } },
            },
            y: {
              stacked: true,
              grid: { display: false },
              ticks: {
                font: { size: mobile ? 10 : 11.5, weight: 'bold' },
                callback: function (value) {
                  const label = this.getLabelForValue(value);
                  return label.split('\n');
                },
              },
            },
          },
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                usePointStyle: true,
                pointStyle: 'rectRounded',
                boxWidth: 10,
                padding: 10,
                font: { size: 11 },
              },
            },
            tooltip: {
              ...tooltipDefaults,
              filter: (item) => Number(item.raw) > 0,
              callbacks: {
                title: (items) => items[0].label.replace(/\n/g, ' '),
                label: (ctx) => ` ${ctx.dataset.label.replace(' (%)', '')}: ${fmtPct(ctx.raw)}`,
                footer: (items) => {
                  const idx = items[0].dataIndex;
                  if (idx === 0) return 'Adult population share without a degree (67% display)';
                  if (idx === 1) return 'Progressive Income Tax & NICs bands sum strictly to 100%';
                  return `Statistical non-graduate average: £${exact.non_grat_per_adult_gbp}/adult (+£${exact.non_grat_delta_vs_plan5_gbp} vs Plan 5)`;
                },
              },
            },
          },
        },
      });
    }
  }

  if (!chartInstances.fairnessB) {
    const canvasB = document.getElementById('chart-fairness-b');
    if (canvasB instanceof HTMLCanvasElement) {
      const reliefNotes = [
        `Plan 5 £45,190 → £21,507 (−${fmtGBP(exact.nursing_debt_cut_gbp)} exact), plus £500–£590/yr free laundry`,
        'Parental means-test abolished at age 18 (£4,500/yr × 3 years for £55,000 family)',
        'Non-profit public Housing Loan (£127.50/wk) vs £190/wk regional commercial rent',
        `Plan 5 £45,190 → £38,925 (−${fmtGBP(exact.typical_student_debt_cut_gbp)} exact mean cohort cut)`,
      ];

      chartInstances.fairnessB = new Chart(canvasB, {
        type: 'bar',
        data: {
          labels: mobile
            ? ['Nursing\nDebt Cut', 'Parents (£55k)\n3-Yr Saving', 'Away Housing\n3-Yr Saving', 'Typical\nDebt Cut']
            : [
                'Clinical Nursing\nDebt Cut',
                'Squeezed-Middle\nParents (3-Yr)',
                'Away Housing\nLoan Saving (3-Yr)',
                'Typical Student\nDebt Cut',
              ],
          datasets: [
            {
              label: 'Household Cashflow or Debt Relief (£)',
              data: [
                exact.nursing_debt_cut_gbp,
                exact.parents_3yr_cashflow_saving_gbp,
                exact.away_housing_3yr_saving_gbp,
                exact.typical_student_debt_cut_gbp,
              ],
              backgroundColor: ['#801650', '#12436D', '#F46A25', '#28A197'],
              borderRadius: 3,
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: mobile ? 52 : 62 } },
          scales: {
            x: {
              min: 0,
              max: 27000,
              grid: { color: '#E2E8F0' },
              ticks: {
                stepSize: mobile ? 10000 : 5000,
                callback: (v) => (v === 0 ? '£0' : `£${Number(v) / 1000}k`),
                font: { size: mobile ? 10 : 11 },
              },
            },
            y: {
              grid: { display: false },
              ticks: {
                font: { size: mobile ? 10 : 11.5, weight: 'bold' },
                callback: function (value) {
                  const label = this.getLabelForValue(value);
                  return label.split('\n');
                },
              },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...tooltipDefaults,
              callbacks: {
                title: (items) => items[0].label.replace(/\n/g, ' '),
                label: (ctx) => ` Exact Model ${'v0.5.1'} relief: ${fmtGBP(ctx.raw)}`,
                footer: (items) => reliefNotes[items[0].dataIndex],
              },
            },
            simpleBarLabels: {
              labels: ['£23,700', '£13,500', '£7,500', '£6,300'],
            },
          },
        },
        plugins: [simpleBarLabelPlugin],
      });
    }
  }
}

function buildDebtFiscalCharts() {
  if (!SPEC?.figure_5) return;
  const fig = SPEC.figure_5;
  const exact = fig.exact_data;

  if (!chartInstances.debtA) {
    const canvasA = document.getElementById('chart-debt-a');
    if (canvasA instanceof HTMLCanvasElement) {
      const milestoneNotes = [
        'Year 1: 150,000 initial beds active (voluntary hall transfers + Option T3)',
        'Year 5: Construction ramp mid-point toward 1.02m non-profit beds',
        'Year 10: Peak standalone PWLB debt (£75.2bn) once all 1.02m beds complete',
        'Year 15: Net debt falling steadily from student Housing Loan rental receipts',
        'Year 20: Self-amortisation well underway with zero general taxation subsidy',
        'Year 25: Over one-third of peak debt retired alongside lifecycle sinking fund',
        'Year 50: £0.0bn debt — 1.02m public housing beds fully owned debt-free',
      ];

      chartInstances.debtA = new Chart(canvasA, {
        type: 'line',
        data: {
          labels: exact.years.map((y) => `Year ${y}`),
          datasets: [
            {
              label: 'SPTSA Closing PWLB Debt (£bn)',
              data: exact.pwlb_debt_bn,
              borderColor: '#12436D',
              backgroundColor: 'rgba(18, 67, 109, 0.12)',
              borderWidth: 3,
              fill: true,
              tension: 0.22,
              pointRadius: exact.years.map((y) => (y === 10 || y === 50 ? 6 : 4)),
              pointHoverRadius: 8,
              pointBackgroundColor: exact.years.map((y) =>
                y === 10 ? '#F46A25' : y === 50 ? '#28A197' : '#12436D'
              ),
              pointBorderColor: '#FFFFFF',
              pointBorderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: {
              grid: { display: false },
              ticks: { font: { size: 11.5, weight: 'bold' } },
            },
            y: {
              min: 0,
              max: 85,
              grid: { color: '#E2E8F0' },
              ticks: {
                stepSize: 20,
                callback: (v) => `£${v}bn`,
                font: { size: 11 },
              },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...tooltipDefaults,
              callbacks: {
                title: (items) => `SPTSA Public Housing Trust — ${items[0].label}`,
                label: (ctx) => ` Closing PWLB debt stock: £${Number(ctx.raw).toFixed(1)} billion`,
                footer: (items) => milestoneNotes[items[0].dataIndex],
              },
            },
          },
        },
      });
    }
  }

  if (!chartInstances.debtB) {
    const canvasB = document.getElementById('chart-debt-b');
    if (canvasB instanceof HTMLCanvasElement) {
      const portfolioNotes = [
        'UK Lead (£30.7bn tax yield): £2.05bn exact Year 5 current-budget surplus after UK Barnett',
        'UK Co-Lead (£29.6bn tax yield): £0.95bn exact Year 5 current-budget surplus after UK Barnett',
        'England-Only (£27.5bn tax yield): £1.34bn exact gap once 19.86% UK Barnett is added',
      ];

      chartInstances.debtB = new Chart(canvasB, {
        type: 'bar',
        data: {
          labels: [
            'Portfolio A+\n(UK Lead, £30.7bn)',
            'Portfolio B\n(Co-Lead, £29.6bn)',
            'Portfolio A\n(England-Only, £27.5bn)',
          ],
          datasets: [
            {
              label: 'Year 5 Post-Tax PSCBD incl. Barnett (£bn)',
              data: exact.yr5_pscbd_incl_barnett_exact_bn,
              backgroundColor: ['#28A197', '#12436D', '#F46A25'],
              borderRadius: 3,
              maxBarThickness: 64,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 20, bottom: 18 } },
          scales: {
            x: {
              grid: { display: false },
              ticks: {
                font: { size: 11, weight: 'bold' },
                callback: function (value) {
                  const label = this.getLabelForValue(value);
                  return label.split('\n');
                },
              },
            },
            y: {
              min: -3.0,
              max: 2.2,
              grid: {
                color: (ctx) => (ctx.tick.value === 0 ? '#12436D' : '#E2E8F0'),
                lineWidth: (ctx) => (ctx.tick.value === 0 ? 2 : 1),
              },
              ticks: {
                stepSize: 1.0,
                callback: (v) =>
                  v === 0 ? '£0.0bn' : v > 0 ? `+£${v.toFixed(1)}bn` : `−£${Math.abs(v).toFixed(1)}bn`,
                font: { size: 11 },
              },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...tooltipDefaults,
              callbacks: {
                title: (items) => items[0].label.replace(/\n/g, ' '),
                label: (ctx) => {
                  const val = Number(ctx.raw);
                  const status = val < 0 ? 'Current-budget surplus' : 'Current-budget deficit';
                  return ` ${status}: £${Math.abs(val).toFixed(2)}bn (ONS sign: ${val > 0 ? '+' : '−'}£${Math.abs(val).toFixed(2)}bn)`;
                },
                footer: (items) => portfolioNotes[items[0].dataIndex],
              },
            },
            simpleBarLabels: {
              labels: ['£2.1bn surplus', '£0.9bn surplus', '£1.3bn gap'],
            },
          },
        },
        plugins: [simpleBarLabelPlugin],
      });
    }
  }
}

function ensureChartsForTab(tabId) {
  if (tabId === 'course-funding') {
    buildCourseFundingChart();
    chartInstances.courseFunding?.resize();
  } else if (tabId === 'fairness-relief') {
    buildFairnessCharts();
    chartInstances.fairnessA?.resize();
    chartInstances.fairnessB?.resize();
  } else if (tabId === 'debt-fiscal') {
    buildDebtFiscalCharts();
    chartInstances.debtA?.resize();
    chartInstances.debtB?.resize();
  }
}

// Initialise active default tab chart immediately
ensureChartsForTab('course-funding');

// Wire WAI-ARIA tabs + lazy chart initialisation on tab switch
const tabButtons = Array.from(document.querySelectorAll('[role="tab"][data-tab-target]'));
function activateTab(selectedBtn, moveFocus) {
  const targetId = selectedBtn.getAttribute('data-tab-target');
  tabButtons.forEach((btn) => {
    const isActive = btn === selectedBtn;
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.setAttribute('tabindex', isActive ? '0' : '-1');
    const panelId = btn.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (panel) panel.hidden = !isActive;
  });
  if (moveFocus) selectedBtn.focus();
  if (targetId) {
    requestAnimationFrame(() => ensureChartsForTab(targetId));
  }
}

tabButtons.forEach((btn, idx) => {
  btn.addEventListener('click', () => activateTab(btn, false));
  btn.addEventListener('keydown', (event) => {
    let nextIdx = null;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % tabButtons.length;
    if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
    if (event.key === 'Home') nextIdx = 0;
    if (event.key === 'End') nextIdx = tabButtons.length - 1;
    if (nextIdx !== null) {
      event.preventDefault();
      activateTab(tabButtons[nextIdx], true);
    }
  });
});

// Interactive Two Separate Pockets Architecture stage selector (click, keyboard, and hover)
const pocketBtns = Array.from(document.querySelectorAll('[data-pocket-step]'));
const pocketPanels = Array.from(document.querySelectorAll('[data-pocket-detail]'));
function activatePocketStep(step) {
  pocketBtns.forEach((b) => {
    const match = b.getAttribute('data-pocket-step') === String(step);
    b.classList.toggle('is-active', match);
    b.setAttribute('aria-pressed', match ? 'true' : 'false');
  });
  pocketPanels.forEach((p) => {
    p.hidden = p.getAttribute('data-pocket-detail') !== String(step);
  });
}

pocketBtns.forEach((b) => {
  const step = b.getAttribute('data-pocket-step');
  b.addEventListener('click', () => activatePocketStep(step));
  b.addEventListener('mouseenter', () => activatePocketStep(step));
  b.addEventListener('focus', () => activatePocketStep(step));
});
