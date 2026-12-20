import Chart from 'chart.js/auto';

const FONT = '"Inter", "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
Chart.defaults.font.family = FONT;
Chart.defaults.color = '#1D2B3A';

const fmtGBP = (v: unknown) => `£${Math.round(Number(v)).toLocaleString('en-GB')}`;
const fmtInt = (v: unknown) => Math.round(Number(v)).toLocaleString('en-GB');
const isMobile = () => window.matchMedia('(max-width: 640px)').matches;

const baseTooltip = (accent = '#28A197') => ({
  backgroundColor: '#0F172A',
  titleColor: '#FFFFFF',
  bodyColor: '#F1F5F9',
  footerColor: '#CBE7E5',
  borderColor: accent,
  borderWidth: 1,
  padding: 12,
  cornerRadius: 4,
  titleFont: { family: FONT, size: 12.5, weight: 'bold' as const },
  bodyFont: { family: FONT, size: 12 },
  footerFont: { family: FONT, size: 11.5, weight: 'bold' as const },
  boxPadding: 5,
});

const verticalRefLinePlugin = {
  id: 'dcVerticalRefLine',
  afterDatasetsDraw(chart: any, _args: any, opts: any) {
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
      ctx.fillText(opts.label, xPix + (opts.align === 'right' ? -6 : 6), chartArea.top + 4);
    }
    ctx.restore();
  },
};

const endBarLabelPlugin = {
  id: 'dcEndBarLabels',
  afterDatasetsDraw(chart: any, _args: any, opts: any) {
    const labels: string[] | undefined = opts?.labels;
    if (!labels?.length) return;
    const { ctx, scales } = chart;
    const isStacked = Boolean(opts.stacked);
    const isHoriz = chart.options.indexAxis === 'y';

    ctx.save();
    ctx.font = `700 ${isMobile() ? 10 : 11.5}px ${FONT}`;
    ctx.fillStyle = '#12436D';

    if (isStacked && isHoriz) {
      const xScale = scales.x;
      const yScale = scales.y;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      labels.forEach((lbl, idx) => {
        let sum = 0;
        chart.data.datasets.forEach((ds: any, dsIdx: number) => {
          if (chart.isDatasetVisible(dsIdx)) sum += Number(ds.data[idx] || 0);
        });
        if (sum <= 0) return;
        const allVisible = chart.data.datasets.every((_: any, i: number) => chart.isDatasetVisible(i));
        const text = allVisible ? lbl : fmtGBP(sum);
        ctx.fillText(text, xScale.getPixelForValue(sum) + 6, yScale.getPixelForValue(idx));
      });
    } else {
      const meta = chart.getDatasetMeta(0);
      if (!meta?.data) return;
      meta.data.forEach((bar: any, idx: number) => {
        const text = labels[idx];
        if (!text) return;
        if (isHoriz) {
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(text, bar.x + 7, bar.y);
        } else {
          const val = Number(chart.data.datasets[0].data[idx] || 0);
          ctx.textAlign = 'center';
          ctx.textBaseline = val < 0 ? 'top' : 'bottom';
          ctx.fillText(text, bar.x, bar.y + (val < 0 ? 7 : -7));
        }
      });
    }
    ctx.restore();
  },
};

function compactCourseLabel(label: string): string {
  const map: Record<string, string> = {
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
  return map[label] || label;
}

function compactNetTracLabel(label: string): string {
  const map: Record<string, string> = {
    'Medicine and Dentistry': 'Medicine',
    'Engineering (3-Yr and 4-Yr)': 'Engineering',
    'Sciences (3-Yr and 4-Yr)': 'Sciences',
    'Creative Arts': 'Creative Arts',
    'Allied Health': 'Allied Health',
    'Nursing and Midwifery': 'Nursing',
    'Social Sciences and Psychology': 'Social Sci.',
  };
  return map[label] || label;
}

function compactRegionLabel(label: string): string {
  const map: Record<string, string> = {
    'UK Recent First-Time Buyers': 'UK FTBs',
    'UK Composite Active Stock': 'UK Stock',
    'England ex-London and SE': 'Eng ex-Lon/SE',
    'Northern Ireland': 'N. Ireland',
  };
  return map[label] || label;
}

function compactEmtrLabel(label: string): string {
  const map: Record<string, string> = {
    'rUK £32k FTB (Plan 5, 9%)': 'rUK £32k (P5)',
    'rUK £41k Median FT (Plan 2, 9%)': 'rUK £41k (P2)',
    'rUK £55k Higher Rate (Plan 2, 9%)': 'rUK £55k (P2)',
    'Scotland £46k Higher Cliff (Plan 4, 9%)': 'Scot £46k (P4)',
    'rUK £65k plus 2 Children HICBC (Plan 2, 9%)': 'rUK £65k HICBC',
    'Scotland £65k plus 2 Children HICBC (Plan 4, 9%)': 'Scot £65k HICBC',
    'Scotland £46k Higher Cliff (Plan 2 plus PGL, 15%)': 'Scot £46k +PGL',
  };
  return map[label] || label;
}

function compactSensitivityLabel(label: string): string {
  const map: Record<string, string> = {
    'Option 1 Low-Strict (1m Wait, <£6k Gate)': 'Opt 1 Strict',
    'Option 2B at 3-Month Wait (Credit Scarring)': 'Opt 2B (3m Wait)',
    'Option 2B Primary Lead (1m Wait, 62% Take-Up)': 'Opt 2B Lead',
    'Option 2B Stress: 15% Year-1 HPI Crash (With Clawback)': 'Opt 2B −15% HPI',
    'Option 2B at 0-Day Wait (55% Take-Up)': 'Opt 2B (0d Wait)',
    'Option 2B: Joint Recession (1.5x Inflow + 15% Crash)': 'Joint Recession',
    'Option 2B Stress: 100% Eligible Take-Up Ceiling': '100% Take-Up',
    'Option 2A Sensitivity (0% Core Rate)': 'Opt 2A (0% Core)',
    'Option 3 Universal 0-Day (Uncapped, 0% Core)': 'Opt 3 Universal',
  };
  return map[label] || label;
}

function compactLegacyLabel(label: string): string {
  const map: Record<string, string> = {
    'Total Q3 2026 Arrears Stock (2.5% or More)': 'Total Arrears\n(2.5%+)',
    'Moderate to High Band (2.5% to 10.0% Arrears)': 'Moderate–High\n(2.5–10%)',
    'Severe Legacy Band (Over 10.0% Arrears)': 'Severe Band\n(>10%)',
  };
  return map[label] || label;
}

function mountChartContainer(container: HTMLElement) {
  if (container.dataset.mounted === 'true') return;
  const chartId = container.dataset.chartId || '';
  const payloadEl = container.querySelector('script.delta-chart-payload');
  if (!payloadEl?.textContent) return;

  const spec = JSON.parse(payloadEl.textContent);
  const ed = spec.exact_data || {};
  const mob = isMobile();
  const canvases = Array.from(container.querySelectorAll('canvas'));
  if (!canvases.length) return;

  container.dataset.mounted = 'true';

  const c0 = canvases[0];
  const c1 = canvases[1];

  switch (chartId) {
    case 'pp1:figure_1': {
      const labels: string[] = ed.labels || [];
      const shortLabels = mob
        ? ['DWP Total', 'Ordinary', 'Housing', 'LCWRA/Carer', 'Other Spec.', 'Residual']
        : labels;
      const floatingData = (ed.bottoms || []).map((b: number, i: number) =>
        i === labels.length - 1 ? [0, 0.5] : [b, b + (ed.heights[i] || 0)]
      );
      const colors = ['#12436D', '#28A197', '#5B84B1', '#801650', '#F46A25', '#3D3D3D'];
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: shortLabels,
          datasets: [
            {
              label: 'DWP 2026–27 GB UC Budget Bridge (£bn)',
              data: floatingData,
              backgroundColor: colors,
              borderRadius: 3,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 22 } },
          scales: {
            x: {
              grid: { display: false },
              ticks: {
                font: { size: mob ? 9.5 : 10.5, weight: 'bold' },
                callback: function (v: any) { return String(this.getLabelForValue(v)).split('\n'); },
              },
            },
            y: {
              min: 0,
              max: 96,
              grid: { color: '#E2E8F0' },
              ticks: { callback: (v) => `£${v}bn`, font: { size: mob ? 10 : 11 } },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...baseTooltip('#12436D'),
              callbacks: {
                title: (items: any[]) => labels[items[0].dataIndex].replace(/\n/g, ' '),
                label: (ctx: any) => {
                  const val = ed.values[ctx.dataIndex];
                  return ` ${val < 0 ? 'Allocated/replaced' : 'Forecast/residual'}: ${val < 0 ? '−' : ''}£${Math.abs(val).toFixed(2)}bn`;
                },
              },
            },
            dcEndBarLabels: {
              labels: (ed.values || []).map((v: number) => `${v < 0 ? '−' : ''}£${Math.abs(v).toFixed(2)}bn`),
            },
          } as any,
        },
        plugins: [endBarLabelPlugin],
      });
      break;
    }

    case 'pp1:figure_2': {
      const labels: string[] = ed.labels || [];
      const shortLabels = mob
        ? [
            'Food & Care (£60/wk)',
            '19°C EPC Utilities',
            'RUC21 Transport',
            'Circular Clothing',
            'Housing Security',
            'Voluntary Hubs',
            'NHS Pharmacy/Mat.',
            'Delivery Admin',
            'Appliance Grants',
            'Specialist Tier',
            'Less: Replaced UC',
            'TOTAL Net PSCBD',
          ]
        : labels;
      const vals: number[] = ed.net_values || [];
      const colors = vals.map((v, i) =>
        i === vals.length - 1 ? '#801650' : v < 0 ? '#28A197' : v === 0 ? '#94A3B8' : '#12436D'
      );
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: shortLabels,
          datasets: [{ label: 'Net Marginal PSCBD (£bn/yr)', data: vals, backgroundColor: colors, borderRadius: 3 }],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: mob ? 48 : 64, left: 4 } },
          scales: {
            x: {
              min: -50,
              max: 36,
              grid: {
                color: (ctx) => (ctx.tick.value === 0 ? '#12436D' : '#E2E8F0'),
                lineWidth: (ctx) => (ctx.tick.value === 0 ? 2 : 1),
              },
              ticks: { stepSize: mob ? 20 : 10, callback: (v) => `£${v}bn`, font: { size: mob ? 10 : 11 } },
            },
            y: { grid: { display: false }, ticks: { autoSkip: false, font: { size: mob ? 9.5 : 11, weight: 'bold' } } },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...baseTooltip('#12436D'),
              callbacks: {
                title: (items: any[]) => labels[items[0].dataIndex],
                label: (ctx: any) => {
                  const v = Number(ctx.raw);
                  return ` Net marginal impact: ${v < 0 ? '−' : v > 0 ? '+' : ''}£${Math.abs(v).toFixed(1)}bn/yr`;
                },
              },
            },
          },
        },
      });
      break;
    }

    case 'pp1:figure_3': {
      const tenures: string[] = ed.tenures || [];
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: mob ? ['Social\nRented', 'Owner-\nOcc.', 'Private\nRented'] : tenures,
          datasets: [
            { label: 'EPC A–C (%)', data: ed.epc_ac, backgroundColor: '#28A197', borderRadius: 2 },
            { label: 'EPC D (%)', data: ed.epc_d, backgroundColor: '#12436D', borderRadius: 2 },
            { label: 'EPC E–G (%)', data: ed.epc_eg, backgroundColor: '#F46A25', borderRadius: 2 },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { stacked: true, min: 0, max: 100, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `${v}%` } },
            y: {
              stacked: true,
              grid: { display: false },
              ticks: {
                font: { size: mob ? 10 : 11, weight: 'bold' },
                callback: function (v: any) { return String(this.getLabelForValue(v)).split('\n'); },
              },
            },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 11, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#28A197'),
              callbacks: {
                title: (items: any[]) => tenures[items[0].dataIndex].replace(/\n/g, ' '),
                label: (ctx: any) => ` ${ctx.dataset.label}: ${Number(ctx.raw).toFixed(0)}%`,
              },
            },
          },
        },
      });
      if (c1) {
        const subComps: string[] = ed.sub_comps || [];
        new Chart(c1, {
          type: 'bar',
          data: {
            labels: mob ? ['Urban Primary', 'Rural Primary', '5–18 Passes', 'Urban 2nd', 'Rural 2nd'] : subComps,
            datasets: [
              {
                label: 'Annual Outlay (£bn)',
                data: ed.outlays,
                backgroundColor: ['#12436D', '#28A197', '#801650', '#F46A25', '#3D3D3D'],
                borderRadius: 3,
              },
            ],
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            layout: { padding: { right: mob ? 48 : 64 } },
            scales: {
              x: { min: 0, max: 7.5, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `£${v}bn` } },
              y: {
                grid: { display: false },
                ticks: {
                  font: { size: mob ? 10 : 10.5, weight: 'bold' },
                  callback: function (v: any) { return String(this.getLabelForValue(v)).split('\n'); },
                },
              },
            },
            plugins: {
              legend: { display: false },
              tooltip: {
                ...baseTooltip('#12436D'),
                callbacks: {
                  title: (items: any[]) => subComps[items[0].dataIndex].replace(/\n/g, ' '),
                  label: (ctx: any) => ` Outlay: £${Number(ctx.raw).toFixed(2)}bn (${ed.shares[ctx.dataIndex]}% share)`,
                },
              },
              dcEndBarLabels: { labels: (ed.outlays || []).map((v: number) => `£${v.toFixed(2)}bn`) },
            } as any,
          },
          plugins: [endBarLabelPlugin],
        });
      }
      break;
    }

    case 'pp1:figure_4': {
      new Chart(c0, {
        type: 'line',
        data: {
          labels: ed.horizons,
          datasets: [
            { label: 'Portfolio A+ PSCBD (£bn)', data: ed.pa_pscbd, borderColor: '#12436D', borderWidth: 3, tension: 0.2, pointRadius: 4 },
            { label: 'Portfolio A+ PSNB (£bn)', data: ed.pa_psnb, borderColor: '#28A197', borderWidth: 2.5, borderDash: [6, 4], tension: 0.2, pointRadius: 3.5 },
            { label: 'Portfolio B PSCBD (£bn)', data: ed.pb_pscbd, borderColor: '#801650', borderWidth: 2.5, tension: 0.2, pointRadius: 3.5 },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { grid: { display: false }, ticks: { font: { size: 10.5, weight: 'bold' } } },
            y: {
              min: -8,
              max: 16,
              grid: {
                color: (ctx) => (ctx.tick.value === 0 ? '#12436D' : '#E2E8F0'),
                lineWidth: (ctx) => (ctx.tick.value === 0 ? 2 : 1),
              },
              ticks: { callback: (v) => `${Number(v) > 0 ? '+' : ''}£${v}bn` },
            },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 10.5, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#12436D'),
              callbacks: {
                label: (ctx: any) => {
                  const v = Number(ctx.raw);
                  return ` ${ctx.dataset.label.replace(' (£bn)', '')}: ${v < 0 ? '−' : '+'}£${Math.abs(v).toFixed(1)}bn`;
                },
              },
            },
          },
        },
      });
      if (c1) {
        const ch: string[] = ed.channels || [];
        const shortCh = mob
          ? ['Tax Yield', '£66 Basket', 'Energy ±20%', '+100bps', 'LHA Catch-Up', '7.20m Cases', 'CCS 0%', 'Vol. Hubs', 'Labour Sup.', '5–15 Passes']
          : ch;
        const rangeData = ch.map((_: string, i: number) => [ed.low_deltas[i], ed.high_deltas[i]]);
        new Chart(c1, {
          type: 'bar',
          data: {
            labels: shortCh,
            datasets: [
              {
                label: 'Annual Fiscal Range vs Central (£bn)',
                data: rangeData,
                backgroundColor: '#F46A25',
                borderRadius: 3,
              },
            ],
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: {
                min: -4,
                max: 4,
                grid: {
                  color: (ctx) => (ctx.tick.value === 0 ? '#12436D' : '#E2E8F0'),
                  lineWidth: (ctx) => (ctx.tick.value === 0 ? 2 : 1),
                },
                ticks: { callback: (v) => `${Number(v) > 0 ? '+' : ''}£${v}bn`, font: { size: 10 } },
              },
              y: { grid: { display: false }, ticks: { autoSkip: false, font: { size: mob ? 9.5 : 10, weight: 'bold' } } },
            },
            plugins: {
              legend: { display: false },
              tooltip: {
                ...baseTooltip('#F46A25'),
                callbacks: {
                  title: (items: any[]) => ch[items[0].dataIndex],
                  label: (ctx: any) => {
                    const i = ctx.dataIndex;
                    return ` Range: ${ed.low_deltas[i]}bn to +${ed.high_deltas[i]}bn/yr`;
                  },
                },
              },
            },
          },
        });
      }
      break;
    }

    case 'pp1:figure_5': {
      new Chart(c0, {
        type: 'line',
        data: {
          labels: ed.horizons,
          datasets: [
            { label: 'Ledger 2 High (£bn)', data: ed.l2_high, borderColor: '#28A197', borderWidth: 2, borderDash: [5, 4], tension: 0.2, pointRadius: 3 },
            { label: 'Ledger 2 Central (£bn)', data: ed.l2_central, borderColor: '#12436D', backgroundColor: 'rgba(18, 67, 109, 0.1)', borderWidth: 3, fill: true, tension: 0.2, pointRadius: 4 },
            { label: 'Ledger 2 Low (£bn)', data: ed.l2_low, borderColor: '#5B84B1', borderWidth: 2, borderDash: [3, 3], tension: 0.2, pointRadius: 3 },
            { label: 'TA Prevention Cap (£bn)', data: ed.ta_capped, borderColor: '#F46A25', borderWidth: 2.5, tension: 0.2, pointRadius: 3.5 },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { grid: { display: false }, ticks: { font: { size: 10.5, weight: 'bold' } } },
            y: { min: 0, max: 30, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `£${v}bn` } },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 10, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#28A197'),
              callbacks: {
                label: (ctx: any) => ` ${ctx.dataset.label.replace(' (£bn)', '')}: £${Number(ctx.raw).toFixed(2)}bn/yr`,
                footer: () => 'Strictly quarantined in Ledger 2 (£0.0bn counted in core budget)',
              },
            },
          },
        },
      });
      if (c1) {
        const streams: string[] = ed.streams || [];
        new Chart(c1, {
          type: 'bar',
          data: {
            labels: mob ? ['Household\nTime', 'Food Bank\nStaff', 'MP Office\nCasework'] : streams,
            datasets: [
              { label: 'Low (m hrs)', data: ed.low_hrs, backgroundColor: '#5B84B1', borderRadius: 2 },
              { label: 'Central (m hrs)', data: ed.central_hrs, backgroundColor: '#12436D', borderRadius: 2 },
              { label: 'High (m hrs)', data: ed.high_hrs, backgroundColor: '#28A197', borderRadius: 2 },
            ],
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
              x: { type: 'logarithmic', min: 0.1, max: 3000, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `${v}m` } },
              y: {
                grid: { display: false },
                ticks: {
                  font: { size: mob ? 10 : 10.5, weight: 'bold' },
                  callback: function (v: any) { return String(this.getLabelForValue(v)).split('\n'); },
                },
              },
            },
            plugins: {
              legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 10.5, weight: 'bold' } } },
              tooltip: {
                ...baseTooltip('#12436D'),
                callbacks: {
                  title: (items: any[]) => streams[items[0].dataIndex].replace(/\n/g, ' '),
                  label: (ctx: any) => ` ${ctx.dataset.label}: ${ctx.raw} million hours/yr`,
                },
              },
            },
          },
        });
      }
      break;
    }

    case 'p4:who_pays': {
      const aLabels: string[] = ed.panel_a_labels || [];
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: mob ? ['Standalone\nHE', 'Portfolio A\n(Eng-Only)', 'Portfolio B\n(Co-Lead)', 'Portfolio A+\n(UK Lead)'] : aLabels,
          datasets: [
            {
              label: 'UK Households Paying £0 Extra Direct Tax (%)',
              data: ed.panel_a_values,
              backgroundColor: ['#28A197', '#801650', '#5B84B1', '#12436D'],
              borderRadius: 3,
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: mob ? 64 : 82 } },
          scales: {
            x: { min: 0, max: 112, grid: { color: '#E2E8F0' }, ticks: { stepSize: mob ? 50 : 25, callback: (v) => (Number(v) <= 100 ? `${v}%` : '') } },
            y: {
              grid: { display: false },
              ticks: {
                font: { size: mob ? 10 : 10.5, weight: 'bold' },
                callback: function (v: any) { return String(this.getLabelForValue(v)).split('\n'); },
              },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...baseTooltip('#12436D'),
              callbacks: {
                title: (items: any[]) => aLabels[items[0].dataIndex].replace(/\n/g, ' '),
                label: (ctx: any) => ` Untouched UK households: ${ed.panel_a_text_labels[ctx.dataIndex]}`,
              },
            },
            dcEndBarLabels: { labels: ed.panel_a_text_labels || [] },
          } as any,
        },
        plugins: [endBarLabelPlugin],
      });
      if (c1) {
        const comps: Record<string, number[]> = ed.panel_b_components || {};
        const compEntries = Object.entries(comps);
        const palette = ['#12436D', '#F46A25', '#28A197', '#801650', '#5B84B1', '#3D3D3D'];
        new Chart(c1, {
          type: 'bar',
          data: {
            labels: mob ? ['Standalone\n(£6.1bn)', 'Port. B\n(£29.6bn)', 'Port. A+\n(£30.7bn)'] : ed.panel_b_portfolios,
            datasets: compEntries.map(([name, vals], i) => ({
              label: name,
              data: vals,
              backgroundColor: palette[i % palette.length],
              borderRadius: 2,
            })),
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
              x: {
                stacked: true,
                grid: { display: false },
                ticks: {
                  font: { size: mob ? 10 : 10.5, weight: 'bold' },
                  callback: function (v: any) { return String(this.getLabelForValue(v)).split('\n'); },
                },
              },
              y: { stacked: true, min: 0, max: 35, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `£${v}bn` } },
            },
            plugins: {
              legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 10, font: { size: 9.5 } } },
              tooltip: {
                ...baseTooltip('#12436D'),
                filter: (item) => Number(item.raw) > 0,
                callbacks: {
                  label: (ctx: any) => ` ${ctx.dataset.label}: £${Number(ctx.raw).toFixed(1)}bn`,
                  footer: (items: any[]) => `Total mature annual yield: £${ed.panel_b_totals[items[0].dataIndex].toFixed(1)}bn/yr`,
                },
              },
            },
          },
        });
      }
      break;
    }

    case 'p4:trajectory': {
      new Chart(c0, {
        type: 'line',
        data: {
          labels: ed.horizons,
          datasets: [
            { label: 'Portfolio A+ PSCBD (£bn)', data: ed.pa_plus_pscbd, borderColor: '#12436D', borderWidth: 3, tension: 0.2, pointRadius: 4 },
            { label: 'Portfolio A+ PSNB (£bn)', data: ed.pa_plus_psnb, borderColor: '#28A197', borderWidth: 2.5, borderDash: [6, 4], tension: 0.2, pointRadius: 3.5 },
            { label: 'Portfolio B PSNB (£bn)', data: ed.pb_psnb, borderColor: '#801650', borderWidth: 2.5, tension: 0.2, pointRadius: 3.5 },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { grid: { display: false }, ticks: { font: { size: 10.5, weight: 'bold' } } },
            y: {
              min: -8,
              max: 16,
              grid: {
                color: (ctx) => (ctx.tick.value === 0 ? '#12436D' : '#E2E8F0'),
                lineWidth: (ctx) => (ctx.tick.value === 0 ? 2 : 1),
              },
              ticks: { callback: (v) => `${Number(v) > 0 ? '+' : ''}£${v}bn` },
            },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 10.5, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#12436D'),
              callbacks: {
                label: (ctx: any) => {
                  const v = Number(ctx.raw);
                  return ` ${ctx.dataset.label.replace(' (£bn)', '')}: ${v < 0 ? '−' : '+'}£${Math.abs(v).toFixed(1)}bn`;
                },
              },
            },
          },
        },
      });
      if (c1) {
        new Chart(c1, {
          type: 'line',
          data: {
            labels: ed.horizons,
            datasets: [
              {
                label: 'SPTSA PWLB Debt Stock (£bn)',
                data: ed.spts_pwlb_debt,
                borderColor: '#12436D',
                backgroundColor: 'rgba(18, 67, 109, 0.12)',
                borderWidth: 3,
                fill: true,
                tension: 0.2,
                pointRadius: 4,
              },
              {
                label: 'Track B Short Bridge (£bn — £0 from Yr 4)',
                data: ed.track_b_bridge_pa_plus,
                borderColor: '#F46A25',
                borderWidth: 2.5,
                borderDash: [5, 4],
                tension: 0.1,
                pointRadius: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
              x: { grid: { display: false }, ticks: { font: { size: 10.5, weight: 'bold' } } },
              y: { min: 0, max: 85, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `£${v}bn` } },
            },
            plugins: {
              legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 10.5, weight: 'bold' } } },
              tooltip: {
                ...baseTooltip('#12436D'),
                callbacks: { label: (ctx: any) => ` ${ctx.dataset.label.split(' (£')[0]}: £${Number(ctx.raw).toFixed(1)}bn` },
              },
            },
          },
        });
      }
      break;
    }

    case 'p4:stress_matrix': {
      const scens: string[] = ed.scenarios || [];
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: mob ? ['Central', '−5% Shock', '+10pp CGT', '−10% Shock'] : scens,
          datasets: [
            { label: 'Portfolio A+ (UK Lead)', data: ed.pa_plus_stress, backgroundColor: '#12436D', borderRadius: 2 },
            { label: 'Portfolio B (Co-Lead)', data: ed.pb_stress, backgroundColor: '#28A197', borderRadius: 2 },
            { label: 'Portfolio A (Eng-Only)', data: ed.pa_stress, backgroundColor: '#801650', borderRadius: 2 },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: {
              grid: { display: false },
              ticks: {
                font: { size: mob ? 9.5 : 10.5, weight: 'bold' },
                callback: function (v: any) { return String(this.getLabelForValue(v)).split('\n'); },
              },
            },
            y: {
              min: -3,
              max: 5,
              grid: {
                color: (ctx) => (ctx.tick.value === 0 ? '#12436D' : '#E2E8F0'),
                lineWidth: (ctx) => (ctx.tick.value === 0 ? 2 : 1),
              },
              ticks: { callback: (v) => `${Number(v) > 0 ? '+' : ''}£${v}bn` },
            },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 10.5, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#12436D'),
              callbacks: {
                title: (items: any[]) => scens[items[0].dataIndex].replace(/\n/g, ' '),
                label: (ctx: any) => {
                  const v = Number(ctx.raw);
                  return ` ${ctx.dataset.label}: ${v < 0 ? '−' : '+'}£${Math.abs(v).toFixed(2)}bn (${v < 0 ? 'surplus' : 'gap'})`;
                },
              },
            },
          },
        },
      });
      if (c1) {
        const hhiLabels: string[] = ed.hhi_labels || [];
        new Chart(c1, {
          type: 'bar',
          data: {
            labels: mob ? ['Port. B\n(Co-Lead)', 'Port. A+\n(UK Lead)', 'Port. A\n(Eng-Only)'] : hhiLabels,
            datasets: [
              {
                label: 'Revenue Concentration (HHI)',
                data: ed.hhi_values,
                backgroundColor: ['#28A197', '#12436D', '#801650'],
                borderRadius: 3,
              },
            ],
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            layout: { padding: { right: mob ? 50 : 62 } },
            scales: {
              x: { min: 0, max: 2800, grid: { color: '#E2E8F0' }, ticks: { stepSize: mob ? 1000 : 500 } },
              y: {
                grid: { display: false },
                ticks: {
                  font: { size: mob ? 10 : 11, weight: 'bold' },
                  callback: function (v: any) { return String(this.getLabelForValue(v)).split('\n'); },
                },
              },
            },
            plugins: {
              legend: { display: false },
              tooltip: {
                ...baseTooltip('#28A197'),
                callbacks: {
                  title: (items: any[]) => hhiLabels[items[0].dataIndex].replace(/\n/g, ' '),
                  label: (ctx: any) => ` HHI score: ${fmtInt(ctx.raw)} (lower = more diversified)`,
                  footer: (items: any[]) => ed.hhi_annotations[items[0].dataIndex].replace(/\n/g, ' — '),
                },
              },
              dcEndBarLabels: { labels: (ed.hhi_values || []).map((v: number) => fmtInt(v)) },
            } as any,
          },
          plugins: [endBarLabelPlugin],
        });
      }
      break;
    }

    case 'pp2:figure_1': {
      const labels = (ed.labels || []).map((l: string) => l.replace(/\n/g, ' '));
      const shortX = mob
        ? ['Plan 5', 'PES', 'Housing', 'Final', 'Plan 2']
        : labels.map((l: string) => l.split(': ')[1] || l);
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: shortX,
          datasets: [
            {
              label: 'Mean Graduation Debt (£)',
              data: ed.mean_debt_gbp,
              backgroundColor: ['#3D3D3D', '#12436D', '#28A197', '#801650', '#F46A25'],
              borderRadius: 3,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 20 } },
          scales: {
            y: {
              min: 0,
              max: 60000,
              grid: { color: '#E2E8F0' },
              ticks: { callback: (v) => (v === 0 ? '£0' : `£${Number(v) / 1000}k`) },
            },
            x: { grid: { display: false }, ticks: { font: { size: 11, weight: 'bold' } } },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...baseTooltip('#28A197'),
              callbacks: {
                title: (items: any[]) => labels[items[0].dataIndex],
                label: (ctx: any) => ` Mean graduation debt: ${fmtGBP(ctx.raw)}`,
                footer: (items: any[]) => `Cohort RAB outlay: £${ed.rab_outlay_bn[items[0].dataIndex]}bn`,
              },
            },
            dcEndBarLabels: { labels: spec.rounded_display_labels?.mean_debt || [] },
          } as any,
        },
        plugins: [endBarLabelPlugin],
      });

      if (c1) {
        new Chart(c1, {
          type: 'bar',
          data: {
            labels: shortX,
            datasets: [
              { label: 'DfE FReM RAB (%)', data: ed.dfe_rab_pct, backgroundColor: '#12436D', borderRadius: 2 },
              { label: 'ONS D.99 Transfer (%)', data: ed.ons_d99_pct, backgroundColor: '#28A197', borderRadius: 2 },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
              y: { min: 0, max: 60, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `${v}%` } },
              x: { grid: { display: false }, ticks: { font: { size: 11, weight: 'bold' } } },
            },
            plugins: {
              legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 11.5, weight: 'bold' } } },
              tooltip: {
                ...baseTooltip('#28A197'),
                callbacks: {
                  title: (items) => labels[items[0].dataIndex],
                  label: (ctx) => ` ${ctx.dataset.label}: ${Number(ctx.raw).toFixed(2)}%`,
                  footer: (items) => {
                    const i = items[0].dataIndex;
                    const gap = Math.abs(ed.dfe_rab_pct[i] - ed.ons_d99_pct[i]).toFixed(2);
                    return `DfE–ONS accounting wedge: ${gap} percentage points`;
                  },
                },
              },
            },
          },
        });
      }
      break;
    }

    case 'pp2:figure_2': {
      new Chart(c0, {
        type: 'bar',
        data: spec.chartjs_panels.panel_a.data,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { stacked: true, grid: { display: false } },
            y: { stacked: true, min: 0, max: 180, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `${v}k` } },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 11, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#28A197'),
              callbacks: {
                footer: (items) => `Cumulative active beds: ${ed.cumulative_active_k[items[0].dataIndex]}k`,
              },
            },
          },
        },
      });
      if (c1) {
        new Chart(c1, {
          type: 'line',
          data: {
            labels: ed.years,
            datasets: [
              {
                label: 'Unplaced Living-Away Queue (000s)',
                data: ed.unplaced_queue_k,
                borderColor: '#801650',
                backgroundColor: 'rgba(128, 22, 80, 0.12)',
                borderWidth: 3,
                fill: true,
                tension: 0.2,
                pointRadius: 4,
                pointHoverRadius: 7,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: { grid: { display: false } },
              y: { min: 0, max: 1000, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `${v}k` } },
            },
            plugins: {
              legend: { display: false },
              tooltip: {
                ...baseTooltip('#801650'),
                callbacks: {
                  label: (ctx) => ` Unplaced queue: ${fmtInt(Number(ctx.raw) * 1000)} students`,
                  footer: () => `Total Years 1–9 Option T1-B credit student-years: ${fmtInt(ed.total_unplaced_student_years_k * 1000)}`,
                },
              },
            },
          },
        });
      }
      break;
    }

    case 'pp2:figure_3': {
      const subjects = ed.subjects || [];
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: subjects.map((s: any) => (mob ? compactNetTracLabel(s.label) : s.label)),
          datasets: [
            { label: 'Graduate Tuition Fee (£/yr)', data: subjects.map((s: any) => s.fee), backgroundColor: '#12436D', borderRadius: 2 },
            { label: 'Direct University Teaching Grant (£/yr)', data: subjects.map((s: any) => s.grant), backgroundColor: '#28A197', borderRadius: 2 },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: mob ? 44 : 56 } },
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: {
              stacked: true,
              min: 0,
              max: 24500,
              grid: { color: '#E2E8F0' },
              ticks: { stepSize: mob ? 5000 : undefined, callback: (v) => (v === 0 ? '£0' : `£${Number(v) / 1000}k`), font: { size: mob ? 10 : 11 } },
            },
            y: { stacked: true, grid: { display: false }, ticks: { autoSkip: false, font: { size: mob ? 10 : 11.5, weight: 'bold' } } },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: mob ? 10.5 : 11.5, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#28A197'),
              callbacks: {
                title: (items: any[]) => subjects[items[0].dataIndex].label,
                label: (ctx: any) => ` ${ctx.dataset.label}: ${fmtGBP(ctx.raw)}`,
                footer: (items: any[]) => `Total audited Net TRAC: ${fmtGBP(subjects[items[0].dataIndex].trac)}/yr`,
              },
            },
            dcEndBarLabels: {
              stacked: true,
              labels: (spec.rounded_display_labels || []).map((r: any) => r.trac_disp),
            },
          } as any,
        },
        plugins: [endBarLabelPlugin],
      });
      break;
    }

    case 'pp2:figure_4': {
      new Chart(c0, {
        type: 'bar',
        data: spec.chartjs_panels.main.data,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { grid: { display: false }, ticks: { font: { size: 11, weight: 'bold' } } },
            y: { min: 0, max: 100, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `${v}%` } },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 11.5, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#12436D'),
              callbacks: {
                label: (ctx) => ` ${ctx.dataset.label}: ${Number(ctx.raw).toFixed(1)}%`,
                footer: (items) => {
                  const i = items[0].dataIndex;
                  const diff = (ed.plan5_rab_pct[i] - ed.layer3_rab_pct[i]).toFixed(1);
                  return `RAB change vs Plan 5: −${diff} percentage points`;
                },
              },
            },
          },
        },
      });
      break;
    }

    case 'pp2:figure_5': {
      new Chart(c0, {
        type: 'line',
        data: {
          labels: (ed.years || []).map((y: number) => `Year ${y}`),
          datasets: [
            {
              label: 'SPTSA Closing PWLB Debt (£bn)',
              data: ed.pwlb_debt_bn,
              borderColor: '#12436D',
              backgroundColor: 'rgba(18, 67, 109, 0.12)',
              borderWidth: 3,
              fill: true,
              tension: 0.22,
              pointRadius: (ed.years || []).map((y: number) => (y === 10 || y === 50 ? 6 : 4)),
              pointBackgroundColor: (ed.years || []).map((y: number) => (y === 10 ? '#F46A25' : y === 50 ? '#28A197' : '#12436D')),
              pointBorderColor: '#FFFFFF',
              pointBorderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { grid: { display: false }, ticks: { font: { size: 11, weight: 'bold' } } },
            y: { min: 0, max: 85, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `£${v}bn` } },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...baseTooltip('#12436D'),
              callbacks: { label: (ctx) => ` Closing PWLB debt stock: £${Number(ctx.raw).toFixed(1)}bn` },
            },
          },
        },
      });
      if (c1) {
        new Chart(c1, {
          type: 'bar',
          data: {
            labels: ['Portfolio A+\n(UK Lead)', 'Portfolio B\n(Co-Lead)', 'Portfolio A\n(Eng-Only)'],
            datasets: [
              {
                label: 'Year 5 Post-Tax PSCBD incl. Barnett (£bn)',
                data: ed.yr5_pscbd_incl_barnett_exact_bn,
                backgroundColor: ['#28A197', '#12436D', '#F46A25'],
                borderRadius: 3,
                maxBarThickness: 60,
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
                  callback: function (v: any) { return this.getLabelForValue(v).split('\n'); },
                },
              },
              y: {
                min: -3.0,
                max: 2.2,
                grid: {
                  color: (ctx) => (ctx.tick.value === 0 ? '#12436D' : '#E2E8F0'),
                  lineWidth: (ctx) => (ctx.tick.value === 0 ? 2 : 1),
                },
                ticks: { callback: (v) => (v === 0 ? '£0.0bn' : Number(v) > 0 ? `+£${v}bn` : `−£${Math.abs(Number(v))}bn`) },
              },
            },
            plugins: {
              legend: { display: false },
              tooltip: {
                ...baseTooltip('#28A197'),
                callbacks: {
                  label: (ctx: any) => {
                    const val = Number(ctx.raw);
                    return ` ${val < 0 ? 'Current surplus' : 'Current gap'}: £${Math.abs(val).toFixed(2)}bn`;
                  },
                },
              },
              dcEndBarLabels: { labels: spec.rounded_display_labels?.yr5_pscbd_labels || [] },
            } as any,
          },
          plugins: [endBarLabelPlugin],
        });
      }
      break;
    }

    case 'pp2:pb2a_figure_2': {
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: mob
            ? ['Non-Grad\nHeadcount', 'Core Tax\nShare', 'Grad Self-\nFunding']
            : ['Non-Graduate\nHeadcount', 'Core Household\nTax Share', 'Graduate\nSelf-Funding'],
          datasets: [
            { label: 'Non-Graduate Headcount (%)', data: [ed.non_grat_adult_headcount_pct, 0, 0], backgroundColor: '#3D3D3D', borderRadius: 2 },
            { label: 'Graduate Tax Share (%)', data: [0, ed.grat_core_tax_share_pct, 0], backgroundColor: '#12436D', borderRadius: 2 },
            { label: 'Non-Graduate Tax Share (%)', data: [0, ed.non_grat_core_tax_share_pct, 0], backgroundColor: '#F46A25', borderRadius: 2 },
            { label: 'Graduate Self-Funding (%)', data: [0, 0, ed.grad_self_funding_share_pct], backgroundColor: '#28A197', borderRadius: 2 },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { stacked: true, min: 0, max: 100, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `${v}%` } },
            y: {
              stacked: true,
              grid: { display: false },
              ticks: {
                font: { size: 11, weight: 'bold' },
                callback: function (v: any) { return this.getLabelForValue(v).split('\n'); },
              },
            },
          },
          plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 10, font: { size: 10.5 } } },
            tooltip: {
              ...baseTooltip('#28A197'),
              filter: (item) => Number(item.raw) > 0,
              callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${Number(ctx.raw).toFixed(1)}%` },
            },
          },
        },
      });
      if (c1) {
        new Chart(c1, {
          type: 'bar',
          data: {
            labels: ['Nursing\nDebt Cut', 'Parents (£55k)\n3-Yr Saving', 'Away Housing\n3-Yr Saving', 'Typical Student\nDebt Cut'],
            datasets: [
              {
                label: 'Household Relief (£)',
                data: [
                  ed.nursing_debt_cut_gbp,
                  ed.parents_3yr_cashflow_saving_gbp,
                  ed.away_housing_3yr_saving_gbp,
                  ed.typical_student_debt_cut_gbp,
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
            layout: { padding: { right: mob ? 50 : 60 } },
            scales: {
              x: { min: 0, max: 27500, grid: { color: '#E2E8F0' }, ticks: { stepSize: mob ? 10000 : 5000, callback: (v) => (v === 0 ? '£0' : `£${Number(v) / 1000}k`), font: { size: mob ? 10 : 11 } } },
              y: {
                grid: { display: false },
                ticks: {
                  font: { size: mob ? 10 : 11, weight: 'bold' },
                  callback: function (v: any) { return this.getLabelForValue(v).split('\n'); },
                },
              },
            },
            plugins: {
              legend: { display: false },
              tooltip: { ...baseTooltip('#28A197'), callbacks: { label: (ctx: any) => ` Exact relief: ${fmtGBP(ctx.raw)}` } },
              dcEndBarLabels: { labels: ['£23,700', '£13,500', '£7,500', '£6,300'] },
            } as any,
          },
          plugins: [endBarLabelPlugin],
        });
      }
      break;
    }

    case 'pp2:pb2_course_funding_split': {
      const subjects = ed.subjects || [];
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: subjects.map((s: any) => (mob ? compactCourseLabel(s.label) : s.label)),
          datasets: [
            { label: 'Non-Repayable Grants (£)', data: subjects.map((s: any) => s.non_repayable_grants_gbp), backgroundColor: '#28A197', borderRadius: 2 },
            { label: 'Expected Loan Write-Off Subsidy (£)', data: subjects.map((s: any) => s.loan_writeoff_rab_gbp), backgroundColor: '#F46A25', borderRadius: 2 },
            { label: 'Expected Student Loan Repayment (£)', data: subjects.map((s: any) => s.expected_student_repaid_gbp), backgroundColor: '#12436D', borderRadius: 2 },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: mob ? 38 : 48 } },
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: {
              stacked: true,
              min: 0,
              max: 150000,
              grid: { color: '#E2E8F0' },
              ticks: { stepSize: mob ? 50000 : 25000, callback: (v) => (v === 0 ? '£0' : `£${Number(v) / 1000}k`) },
            },
            y: { stacked: true, grid: { display: false }, ticks: { autoSkip: false, font: { size: mob ? 10.5 : 11.5, weight: 'bold' } } },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: mob ? 10.5 : 11.5, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#28A197'),
              callbacks: {
                title: (items: any[]) => {
                  const s = subjects[items[0].dataIndex];
                  return `${s.label} — ${s.study_yrs} yrs (${s.lease_weeks}-wk lease)`;
                },
                label: (ctx: any) => ` ${ctx.dataset.label.replace(' (£)', '')}: ${fmtGBP(ctx.raw)}`,
                afterBody: (items: any[]) => {
                  const s = subjects[items[0].dataIndex];
                  return [`  Direct Uni Grant: ${fmtGBP(s.direct_uni_grant_gbp)} | Living/Utility/Starter: ${fmtGBP(s.living_utility_starter_gbp)}`];
                },
                footer: (items: any[]) => `Total lifetime funding: ${fmtGBP(subjects[items[0].dataIndex].total_course_funding_gbp)}`,
              },
            },
            dcEndBarLabels: {
              stacked: true,
              labels: (spec.rounded_display_labels || []).map((r: any) => r.total_k.replace(' total', '')),
            },
          } as any,
        },
        plugins: [endBarLabelPlugin],
      });
      break;
    }

    case 'pp3:figure_1': {
      const labels = ed.labels || [];
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: labels.map((l: string) => (mob ? compactRegionLabel(l) : l)),
          datasets: [
            {
              label: 'P25 to P85 Contractual Range (£/mo)',
              data: ed.p25.map((p: number, i: number) => [p, ed.p85[i]]),
              backgroundColor: labels.map((l: string) => (l.includes('First-Time') ? '#F46A25' : '#28A197')),
              borderRadius: 3,
              barPercentage: 0.65,
            },
            {
              type: 'scatter' as any,
              label: 'P50 Median (£/mo)',
              data: ed.p50_median.map((m: number, i: number) => ({ x: m, y: labels[i] })),
              backgroundColor: '#12436D',
              borderColor: '#FFFFFF',
              borderWidth: 2,
              pointRadius: 6,
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { min: 0, max: 2800, grid: { color: '#E2E8F0' }, ticks: { callback: (v: any) => fmtGBP(v) } },
            y: { grid: { display: false }, ticks: { font: { size: mob ? 10 : 11.5, weight: 'bold' } } },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 11.5, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#801650'),
              callbacks: {
                title: (items: any[]) => labels[items[0].dataIndex],
                label: (ctx: any) => {
                  const i = ctx.dataIndex;
                  return ctx.datasetIndex === 0
                    ? ` P25–P85: ${fmtGBP(ed.p25[i])} to ${fmtGBP(ed.p85[i])}/mo`
                    : ` Median: ${fmtGBP(ed.p50_median[i])}/mo (Mean: ${fmtGBP(ed.stock_mean[i])}/mo)`;
                },
              },
            },
            dcVerticalRefLine: { xValue: 750, color: '#801650', label: '£750 obsolete cap', align: 'left' },
          } as any,
        },
        plugins: [verticalRefLinePlugin],
      });
      break;
    }

    case 'pp3:figure_2': {
      new Chart(c0, {
        type: 'line',
        data: {
          datasets: [
            {
              label: 'RP-3 Architecture C (Smooth 10% Excess Co-Pay)',
              data: ed.savings_gbp.map((x: number, i: number) => ({ x, y: ed.arch_c_gbp[i] })),
              borderColor: '#12436D',
              backgroundColor: 'rgba(18, 67, 109, 0.1)',
              borderWidth: 3,
              fill: true,
              pointRadius: 4,
            },
            {
              label: 'Universal Credit Architecture A (£16,001 Hard Cliff)',
              data: ed.savings_gbp.map((x: number, i: number) => ({ x, y: ed.uc_arch_a_gbp[i] })),
              borderColor: '#801650',
              borderWidth: 2.5,
              borderDash: [6, 4],
              pointRadius: 3.5,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'nearest', axis: 'x', intersect: false },
          scales: {
            x: { type: 'linear', min: 0, max: 20000, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => (v === 0 ? '£0' : `£${Number(v) / 1000}k`) } },
            y: { min: 0, max: 1350, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => fmtGBP(v) } },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 11.5, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#801650'),
              callbacks: {
                title: (items: any[]) => `Accessible Savings: ${fmtGBP(items[0].parsed.x)}`,
                label: (ctx: any) => ` ${ctx.dataset.label.split(' (')[0]}: £${Number(ctx.parsed.y).toFixed(2)}/mo`,
              },
            },
            dcVerticalRefLine: { xValue: 16001, color: '#C44D12', label: '£16,001 UC cliff', align: 'right' },
          } as any,
        },
        plugins: [verticalRefLinePlugin],
      });
      break;
    }

    case 'pp3:figure_3': {
      const fullLabels = spec.chartjs.data.labels || [];
      new Chart(c0, {
        type: 'bar',
        data: {
          ...spec.chartjs.data,
          labels: fullLabels.map((l: string) => (mob ? compactEmtrLabel(l) : l)),
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { min: 0, max: 80, grid: { color: '#E2E8F0' }, ticks: { stepSize: mob ? 20 : 10, callback: (v) => `${v}%`, font: { size: mob ? 10 : 11 } } },
            y: { grid: { display: false }, ticks: { autoSkip: false, font: { size: mob ? 9.5 : 11, weight: 'bold' } } },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: mob ? 10 : 11, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#801650'),
              callbacks: {
                title: (items: any[]) => fullLabels[items[0].dataIndex],
                label: (ctx: any) => ` ${ctx.dataset.label}: ${Number(ctx.raw).toFixed(1)}%`,
              },
            },
          },
        },
      });
      break;
    }

    case 'pp3:figure_4': {
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: (ed.labels || []).map((l: string, i: number) => `${l} (${ed.median_clearance_years[i]}y)`),
          datasets: spec.chartjs.data.datasets,
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { stacked: true, min: 0, max: 100, grid: { color: '#E2E8F0' }, ticks: { callback: (v) => `${v}%` } },
            y: { stacked: true, grid: { display: false }, ticks: { autoSkip: false, font: { size: 11, weight: 'bold' } } },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: 11, weight: 'bold' } } },
            tooltip: { ...baseTooltip('#801650'), callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${Number(ctx.raw).toFixed(2)}%` } },
          },
        },
      });
      break;
    }

    case 'pp3:figure_5': {
      const fullLabels = spec.chartjs.data.labels || [];
      new Chart(c0, {
        type: 'bar',
        data: {
          ...spec.chartjs.data,
          labels: fullLabels.map((l: string) => (mob ? compactSensitivityLabel(l) : l)),
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: mob ? 48 : 56 } },
          scales: {
            x: { min: 0, max: 195, grid: { color: '#E2E8F0' }, ticks: { stepSize: mob ? 50 : undefined, callback: (v) => `£${v}m`, font: { size: mob ? 10 : 11 } } },
            y: { grid: { display: false }, ticks: { autoSkip: false, font: { size: mob ? 9.5 : 11, weight: 'bold' } } },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...baseTooltip('#801650'),
              callbacks: {
                title: (items: any[]) => fullLabels[items[0].dataIndex],
                label: (ctx: any) => ` All-in Managed OBC net cost: £${Number(ctx.raw).toFixed(1)}m/yr`,
              },
            },
            dcEndBarLabels: { labels: ed.managed_obc_net_m.map((v: number) => `£${Number(v).toFixed(1)}m`) },
          } as any,
        },
        plugins: [endBarLabelPlugin],
      });
      break;
    }

    case 'pp3:figure_6': {
      const a = ed.panel_a;
      const b = ed.panel_b;
      new Chart(c0, {
        type: 'bar',
        data: {
          labels: mob
            ? ['Civic\nInfra.', 'Borrower\nProtect.', 'Residual\nLender']
            : ['Lean Civic\nInfrastructure', 'Borrower\nProtection', 'Residual Lender\nExposure'],
          datasets: [{ label: 'Share (%)', data: a.shares_pct, backgroundColor: a.colors, borderRadius: 3 }],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: mob ? 62 : 86 } },
          scales: {
            x: { min: 0, max: 75, grid: { color: '#E2E8F0' }, ticks: { stepSize: mob ? 25 : undefined, callback: (v) => `${v}%`, font: { size: mob ? 10 : 11 } } },
            y: {
              grid: { display: false },
              ticks: { font: { size: mob ? 10 : 11, weight: 'bold' }, callback: function (v: any) { return this.getLabelForValue(v).split('\n'); } },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              ...baseTooltip('#801650'),
              callbacks: {
                title: (items: any[]) => a.labels_flat[items[0].dataIndex],
                label: (ctx: any) => ` ${a.shares_pct[ctx.dataIndex]}% (${fmtGBP(a.per_hh_gbp[ctx.dataIndex])}/hh)`,
              },
            },
            dcEndBarLabels: {
              labels: a.shares_pct.map((p: number, i: number) =>
                mob ? `${p}%` : `${p}% (${fmtGBP(a.per_hh_gbp[i])})`
              ),
            },
          } as any,
        },
        plugins: [endBarLabelPlugin],
      });
      if (c1) {
        new Chart(c1, {
          type: 'bar',
          data: {
            labels: mob
              ? ['RP-3 2B', 'UC LHA', 'TA (1-Yr)', 'TA (2-Yr)', 'MRS Grant']
              : ['RP-3 Option 2B', 'UC LHA (1-Yr)', 'Temp. Accomm. (1-Yr)', 'Temp. Accomm. (2-Yr)', '2009–14 MRS Grant'],
            datasets: [{ label: 'Net Cost (£)', data: b.values_gbp, backgroundColor: b.colors, borderRadius: 3 }],
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            layout: { padding: { right: mob ? 48 : 62 } },
            scales: {
              x: { min: 0, max: 105000, grid: { color: '#E2E8F0' }, ticks: { stepSize: mob ? 50000 : undefined, callback: (v) => (v === 0 ? '£0' : `£${Number(v) / 1000}k`), font: { size: mob ? 10 : 11 } } },
              y: { grid: { display: false }, ticks: { font: { size: mob ? 10 : 11, weight: 'bold' } } },
            },
            plugins: {
              legend: { display: false },
              tooltip: {
                ...baseTooltip('#801650'),
                callbacks: {
                  title: (items: any[]) => b.labels_flat[items[0].dataIndex],
                  label: (ctx: any) => ` Net Exchequer cost: ${fmtGBP(ctx.raw)}/hh`,
                },
              },
              dcEndBarLabels: { labels: b.values_gbp.map((v: number) => fmtGBP(v)) },
            } as any,
          },
          plugins: [endBarLabelPlugin],
        });
      }
      break;
    }

    case 'pp3:figure_7': {
      const fullLabels = spec.chartjs.data.labels || [];
      new Chart(c0, {
        type: 'bar',
        data: {
          ...spec.chartjs.data,
          labels: fullLabels.map((l: string) => (mob ? compactLegacyLabel(l) : l)),
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: { min: 0, max: 84000, grid: { color: '#E2E8F0' }, ticks: { stepSize: mob ? 20000 : undefined, callback: (v) => (mob ? `${Number(v) / 1000}k` : fmtInt(v)), font: { size: mob ? 10 : 11 } } },
            y: {
              grid: { display: false },
              ticks: {
                font: { size: mob ? 10 : 11, weight: 'bold' },
                callback: function (v: any) { return String(this.getLabelForValue(v)).split('\n'); },
              },
            },
          },
          plugins: {
            legend: { position: 'top', align: 'start', labels: { usePointStyle: true, font: { size: mob ? 10 : 11, weight: 'bold' } } },
            tooltip: {
              ...baseTooltip('#801650'),
              callbacks: {
                title: (items: any[]) => fullLabels[items[0].dataIndex],
                label: (ctx: any) => ` ${ctx.dataset.label}: ${fmtInt(ctx.raw)} households`,
              },
            },
          },
        },
      });
      break;
    }
  }
}

export function initAllDeltaCharts() {
  document.querySelectorAll<HTMLElement>('.delta-chart-card[data-chart-id]').forEach((el) => {
    mountChartContainer(el);
  });

  // Bind interactive flow-diagram selectors inside any DeltaChart flow block
  document.querySelectorAll<HTMLElement>('.dc-flow-root').forEach((root) => {
    if (root.dataset.flowBound === 'true') return;
    root.dataset.flowBound = 'true';
    const btns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-flow-step]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-flow-detail]'));
    const activate = (step: string) => {
      btns.forEach((b) => {
        const match = b.dataset.flowStep === step;
        b.classList.toggle('is-active', match);
        b.setAttribute('aria-pressed', match ? 'true' : 'false');
      });
      panels.forEach((p) => {
        p.hidden = p.dataset.flowDetail !== step;
      });
    };
    btns.forEach((b) => {
      const step = b.dataset.flowStep || '1';
      b.addEventListener('click', () => activate(step));
      b.addEventListener('mouseenter', () => activate(step));
      b.addEventListener('focus', () => activate(step));
    });
  });
}

if (typeof window !== 'undefined') {
  const resizeVisibleCharts = () => {
    document.querySelectorAll<HTMLCanvasElement>('.delta-chart-card canvas').forEach((canvas) => {
      const inst = Chart.getChart(canvas);
      if (inst) inst.resize();
    });
  };
  window.addEventListener('delta:tab-shown', () => {
    initAllDeltaCharts();
    requestAnimationFrame(resizeVisibleCharts);
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllDeltaCharts);
  } else {
    initAllDeltaCharts();
  }
}
