import Chart from 'chart.js/auto';

interface CbgBox {
  id: string;
  shortLabel: string;
  label: string;
  valueBn: number;
  color: string;
  tags: string[];
  fullTitle: string;
  paysFor: string;
  onsLink: string;
  barnettRule: string;
  deltaExample: string;
}

const FONT = '"Inter", "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
Chart.defaults.font.family = FONT;
Chart.defaults.color = '#1D2B3A';

const isMobile = () => window.matchMedia('(max-width: 640px)').matches;

const endLabelPlugin = {
  id: 'cbgEndLabels',
  afterDatasetsDraw(chart: any, _args: any, opts: any) {
    const boxes: CbgBox[] = opts?.boxes || [];
    const activeMask: boolean[] = opts?.activeMask || boxes.map(() => true);
    const meta = chart.getDatasetMeta(0);
    if (!meta?.data) return;
    const { ctx } = chart;
    ctx.save();
    ctx.font = `700 ${isMobile() ? 11 : 12}px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    meta.data.forEach((bar: any, idx: number) => {
      const box = boxes[idx];
      if (!box) return;
      ctx.fillStyle = activeMask[idx] ? '#12436D' : '#94A3B8';
      ctx.fillText(`£${box.valueBn}bn`, bar.x + 8, bar.y);
    });
    ctx.restore();
  },
};

function initCbgControlPanel() {
  const specEl = document.getElementById('delta-cbg-spec');
  const canvas = document.getElementById('cbg-four-box-canvas');
  if (!specEl?.textContent || !(canvas instanceof HTMLCanvasElement)) return;

  const boxes: CbgBox[] = JSON.parse(specEl.textContent);
  const filterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-cbg-filter]'));
  const boxBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-cbg-box-btn]'));
  const boxPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-cbg-box-panel]'));

  let selectedId = boxes[0]?.id || 'RAME';

  const getMask = (filterId: string) =>
    boxes.map((b) => filterId === 'all' || b.tags.includes(filterId));

  const getColors = (mask: boolean[]) =>
    boxes.map((b, i) => (mask[i] ? b.color : '#CBD5E1'));

  const mob = isMobile();

  const chart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: boxes.map((b) => (mob ? b.shortLabel : b.label)),
      datasets: [
        {
          label: 'Illustrative UK Annual Scale (£bn)',
          data: boxes.map((b) => b.valueBn),
          backgroundColor: getColors(getMask('all')),
          borderRadius: 6,
          barThickness: mob ? 28 : 34,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { right: mob ? 56 : 68, top: 4, bottom: 4 } },
      onClick: (_event: any, elements: any[]) => {
        if (!elements.length) return;
        const idx = elements[0].index;
        if (boxes[idx]) selectBox(boxes[idx].id);
      },
      onHover: (event: any, elements: any[]) => {
        const target = event?.native?.target as HTMLElement | undefined;
        if (target) target.style.cursor = elements.length ? 'pointer' : 'default';
      },
      scales: {
        x: {
          min: 0,
          max: 680,
          grid: { color: '#E2E8F0' },
          ticks: {
            stepSize: mob ? 200 : 100,
            callback: (v) => `£${v}bn`,
            font: { size: mob ? 10.5 : 11.5 },
          },
          title: {
            display: true,
            text: mob ? 'Illustrative Annual Outlay (£bn)' : 'Illustrative UK Annual Outlay (£ billion)',
            font: { size: mob ? 11 : 12, weight: 'bold' },
            color: '#12436D',
          },
        },
        y: {
          grid: { display: false },
          ticks: {
            autoSkip: false,
            font: { size: mob ? 11.5 : 12, weight: 'bold' },
            color: '#0F172A',
          },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0F172A',
          titleColor: '#FFFFFF',
          bodyColor: '#F1F5F9',
          footerColor: '#CBE7E5',
          borderColor: '#28A197',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 4,
          callbacks: {
            title: (items: any[]) => boxes[items[0].dataIndex]?.fullTitle || '',
            label: (ctx: any) => ` Illustrative annual scale: £${ctx.raw}bn`,
            footer: () => 'Click bar to inspect ONS & Barnett details below',
          },
        },
        cbgEndLabels: {
          boxes,
          activeMask: getMask('all'),
        },
      } as any,
    },
    plugins: [endLabelPlugin],
  });

  function selectBox(boxId: string) {
    selectedId = boxId;
    boxBtns.forEach((btn) => {
      const match = btn.dataset.cbgBoxBtn === boxId;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });
    boxPanels.forEach((panel) => {
      panel.hidden = panel.dataset.cbgBoxPanel !== boxId;
    });
  }

  function applyFilter(filterId: string) {
    const mask = getMask(filterId);
    filterBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.cbgFilter === filterId ? 'true' : 'false');
    });
    chart.data.datasets[0].backgroundColor = getColors(mask);
    (chart.options.plugins as any).cbgEndLabels.activeMask = mask;
    chart.update();

    // If the currently selected box is dimmed out by the filter, snap inspector to the first matching box
    const currentIdx = boxes.findIndex((b) => b.id === selectedId);
    if (currentIdx === -1 || !mask[currentIdx]) {
      const firstMatchIdx = mask.findIndex(Boolean);
      if (firstMatchIdx !== -1) selectBox(boxes[firstMatchIdx].id);
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.cbgFilter || 'all'));
  });

  boxBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectBox(btn.dataset.cbgBoxBtn || 'RAME'));
  });

  // Adapt y-axis labels cleanly across viewport resizes
  const mq = window.matchMedia('(max-width: 640px)');
  if (mq.addEventListener) {
    mq.addEventListener('change', (ev) => {
      const narrow = ev.matches;
      chart.data.labels = boxes.map((b) => (narrow ? b.shortLabel : b.label));
      if (chart.options.layout?.padding && typeof chart.options.layout.padding === 'object') {
        (chart.options.layout.padding as any).right = narrow ? 56 : 68;
      }
      if (chart.options.scales?.x?.ticks) {
        (chart.options.scales.x.ticks as any).stepSize = narrow ? 200 : 100;
      }
      chart.update('none');
    });
  }
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCbgControlPanel);
  } else {
    initCbgControlPanel();
  }
}
