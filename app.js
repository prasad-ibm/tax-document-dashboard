/* =========================================================
 * Finance Agent Dashboard — App
 * Renders 4 tabs from DASHBOARD_DATA (see data.js)
 * ========================================================= */
(function () {
  const D = window.DASHBOARD_DATA;
  if (!D) {
    document.body.innerHTML = '<div style="padding:40px;font-family:sans-serif">Missing data.js — DASHBOARD_DATA not found.</div>';
    return;
  }

  // ===== Inject theme =====
  document.documentElement.style.setProperty('--accent', D.theme.accent);
  document.documentElement.style.setProperty('--accent-soft', D.theme.accentSoft);

  // ===== Header =====
  document.getElementById('brand-title').textContent = D.meta.title;
  document.getElementById('brand-subtitle').textContent = D.meta.subtitle;
  document.getElementById('period-badge').textContent = D.meta.period;
  document.getElementById('logo-mark').textContent = D.theme.logo;
  document.title = D.meta.title + ' — Dashboard';

  const regionSelect = document.getElementById('region-select');
  D.meta.regions.forEach(r => {
    const o = document.createElement('option');
    o.value = r; o.textContent = r; regionSelect.appendChild(o);
  });

  document.getElementById('footer-version').textContent = `v${D.meta.version || '1.0.0'}  •  ${D.meta.period}`;

  // ===== Tabs =====
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const id = 'tab-' + btn.dataset.tab;
      document.getElementById(id).classList.add('active');
      // Lazy init canvas (so sizing is correct)
      if (btn.dataset.tab === 'agents' && !agentCanvasInitialized) {
        agentCanvasInitialized = true;
        initAgentCanvas();
      }
    });
  });

  // ===== TAB 1: PROCESS FLOW =====
  function renderProcessFlow() {
    const el = document.getElementById('tab-process-flow');
    const pf = D.processFlow;
    const phases = groupBy(pf.steps, 'phase');
    const phaseOrder = pf.phases || [...new Set(pf.steps.map(s => s.phase))];

    el.innerHTML = `
      <div class="pf-header">
        <h2>${escapeHtml(pf.title)}</h2>
        <p>${escapeHtml(pf.subtitle)}</p>
      </div>
      <div class="pf-phases">
        ${phaseOrder.map((phase, i) => {
          const steps = phases[phase] || [];
          return `
          <div class="pf-phase">
            <div class="pf-phase-header">
              <div class="pf-phase-num">${i + 1}</div>
              <div class="pf-phase-title">${escapeHtml(phase)}</div>
              <div class="pf-phase-desc">${steps.length} step${steps.length === 1 ? '' : 's'}</div>
            </div>
            <div class="pf-steps">
              ${steps.map(s => `
                <div class="pf-step" title="${escapeAttr(s.desc || '')}">
                  ${s.ai ? '<div class="pf-step-ai" title="AI-powered step">AI</div>' : ''}
                  <div class="pf-step-title">${escapeHtml(s.name)}</div>
                  <div class="pf-step-desc">${escapeHtml(s.desc || '')}</div>
                  <div class="pf-step-systems">
                    ${(s.systems || []).map(sys => `<span class="pf-step-system">${escapeHtml(sys)}</span>`).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>`;
        }).join('')}
      </div>
    `;
  }

  // ===== TAB 2: ANALYSIS =====
  function renderAnalysis() {
    const el = document.getElementById('tab-analysis');
    const a = D.analysis;

    const kpiCards = a.kpis.map(k => `
      <div class="kpi">
        <div class="kpi-accent"></div>
        <div class="kpi-label">${escapeHtml(k.label)}</div>
        <div class="kpi-value">${escapeHtml(k.value)}</div>
        ${k.delta ? `<div class="kpi-delta ${k.trend || 'neutral'}">${escapeHtml(k.delta)}</div>` : ''}
      </div>
    `).join('');

    const tableCols = a.table.columns;
    const tableRows = a.table.rows.map(row => `
      <tr>
        ${tableCols.map(c => {
          const v = row[c.key];
          if (c.kind === 'pill') {
            return `<td><span class="pill ${row[c.pillClassKey] || 'neutral'}">${escapeHtml(v)}</span></td>`;
          }
          if (c.kind === 'num') return `<td class="num">${escapeHtml(v)}</td>`;
          return `<td>${escapeHtml(v)}</td>`;
        }).join('')}
      </tr>
    `).join('');

    // Bar chart data
    const bars = a.barChart.data;
    const max = Math.max(...bars.map(b => b.value));
    const barMarkup = bars.map(b => `
      <div class="bar-row">
        <div class="bar-row-label" title="${escapeAttr(b.label)}">${escapeHtml(b.label)}</div>
        <div class="bar-track"><div class="bar-fill" style="width: ${(b.value / max * 100).toFixed(1)}%"></div></div>
        <div class="bar-row-value">${escapeHtml(b.valueLabel || b.value)}</div>
      </div>
    `).join('');

    // Donut
    const donut = a.donut;

    el.innerHTML = `
      <div class="kpi-grid">${kpiCards}</div>

      <div class="card" style="margin-bottom:14px;">
        <div class="card-title">${escapeHtml(a.table.title)}</div>
        <div class="card-subtitle">${escapeHtml(a.table.subtitle || '')}</div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr>${tableCols.map(c => `<th>${escapeHtml(c.label)}</th>`).join('')}</tr></thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </div>

      <div class="chart-grid">
        <div class="card">
          <div class="card-title">${escapeHtml(a.barChart.title)}</div>
          <div class="card-subtitle">${escapeHtml(a.barChart.subtitle || '')}</div>
          <div class="bar-chart">${barMarkup}</div>
        </div>
        <div class="card">
          <div class="card-title">${escapeHtml(donut.title)}</div>
          <div class="card-subtitle">${escapeHtml(donut.subtitle || '')}</div>
          <div class="donut-wrap">
            ${renderDonutSVG(donut.data)}
            <div class="donut-legend">
              ${donut.data.map(s => `
                <div class="donut-legend-item">
                  <span class="donut-swatch" style="background:${s.color}"></span>
                  <span class="donut-legend-label">${escapeHtml(s.label)}</span>
                  <span class="donut-legend-value">${escapeHtml(s.valueLabel || s.value)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderDonutSVG(data) {
    const total = data.reduce((s, d) => s + d.value, 0) || 1;
    const r = 68, cx = 90, cy = 90, strokeW = 22;
    let acc = 0;
    const C = 2 * Math.PI * r;
    return `<svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="Donut chart">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eef1f6" stroke-width="${strokeW}" />
      ${data.map(d => {
        const frac = d.value / total;
        const dashArray = `${frac * C} ${C}`;
        const rot = -90 + (acc / total) * 360;
        acc += d.value;
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${d.color}" stroke-width="${strokeW}"
          stroke-dasharray="${dashArray}" transform="rotate(${rot} ${cx} ${cy})" stroke-linecap="butt"></circle>`;
      }).join('')}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family="DM Mono" font-size="18" font-weight="700" fill="#1a2340">${total.toLocaleString()}</text>
      <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-family="DM Sans" font-size="10" fill="#5a6475" letter-spacing="1">TOTAL</text>
    </svg>`;
  }

  // ===== TAB 3: AGENT INSIGHT =====
  function renderAgentInsight() {
    const el = document.getElementById('tab-agent-insight');
    const ai = D.agentInsight;

    el.innerHTML = `
      <div class="pf-header">
        <h2>${escapeHtml(ai.title)}</h2>
        <p>${escapeHtml(ai.subtitle)}</p>
      </div>
      <div class="insight-summary">
        ${ai.stats.map(s => `
          <div class="insight-stat">
            <div class="insight-stat-label">${escapeHtml(s.label)}</div>
            <div class="insight-stat-value" style="color:${s.color || 'var(--navy)'}">${escapeHtml(s.value)}</div>
          </div>
        `).join('')}
      </div>
      <div class="insight-grid">
        ${ai.insights.map(ins => `
          <div class="insight-card">
            <div class="insight-card-head">
              <div>
                <div class="insight-card-title">${escapeHtml(ins.title)}</div>
                <div class="insight-card-sub">${escapeHtml(ins.subject)}</div>
              </div>
              <span class="pill ${ins.priorityClass || 'neutral'}">${escapeHtml(ins.priority)}</span>
            </div>
            <div class="insight-agent-line">
              <div class="insight-agent-dot"></div>
              Generated by <strong>${escapeHtml(ins.agent)}</strong> · ${escapeHtml(ins.timestamp)}
            </div>
            <div class="insight-body">${escapeHtml(ins.body)}</div>
            <div class="insight-footer">
              <div class="confidence">
                <span>Confidence</span>
                <div class="confidence-bar"><div class="confidence-fill" style="width:${ins.confidence}%;background:${ins.confidence >= 85 ? 'var(--success)' : ins.confidence >= 70 ? 'var(--warning)' : 'var(--alert)'}"></div></div>
                <span>${ins.confidence}%</span>
              </div>
              <div class="insight-actions">
                <button class="btn-xs">Dismiss</button>
                <button class="btn-xs primary">Take Action</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ===== TAB 4: AGENTS =====
  let agentCanvasInitialized = false;
  let agentSimRunning = false;

  function renderAgentsTab() {
    const el = document.getElementById('tab-agents');
    const ag = D.agents;

    el.innerHTML = `
      <div class="agents-header">
        <div>
          <h2>${escapeHtml(ag.title)}</h2>
          <p>${escapeHtml(ag.subtitle)}</p>
        </div>
        <button class="btn-primary" id="run-sim-btn">▶ Run Simulation</button>
      </div>

      <div class="agent-canvas-wrap">
        <canvas id="agent-canvas" aria-label="Agent orchestration canvas"></canvas>
        <div class="agent-log" id="agent-log"></div>
      </div>

      <h3 class="section-heading">Agent Roster</h3>
      <p class="section-sub">Specialized agents orchestrated to deliver this outcome end-to-end.</p>
      <div class="agent-cards">
        ${ag.roster.map(a => `
          <div class="agent-card" style="border-left-color:${a.color || 'var(--accent)'}">
            <div class="agent-card-head">
              <div class="agent-card-name">${escapeHtml(a.name)}</div>
              <div class="agent-card-phase">${escapeHtml(a.phase)}</div>
            </div>
            <div class="agent-card-role">${escapeHtml(a.role)}</div>
            <div class="agent-card-tools">
              ${(a.tools || []).map(t => `<span class="agent-card-tool">${escapeHtml(t)}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    document.getElementById('run-sim-btn').addEventListener('click', runAgentSimulation);
  }

  function initAgentCanvas() {
    const canvas = document.getElementById('agent-canvas');
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.height = rect.height + 'px';
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    canvas._ctx = ctx;
    canvas._w = rect.width;
    canvas._h = rect.height;
    drawAgentGraph(canvas, null);
  }

  function drawAgentGraph(canvas, activeId) {
    const ctx = canvas._ctx;
    const W = canvas._w, H = canvas._h;
    ctx.clearRect(0, 0, W, H);

    const roster = D.agents.roster;
    // Group by phase and assign coords
    const phases = [...new Set(roster.map(r => r.phase))];
    const colW = W / (phases.length + 0.5);
    const nodes = {};
    phases.forEach((phase, i) => {
      const items = roster.filter(r => r.phase === phase);
      const rowH = H / (items.length + 1);
      items.forEach((agent, j) => {
        nodes[agent.id] = {
          x: colW * (i + 0.75),
          y: rowH * (j + 1),
          agent
        };
      });
      // Phase header
      ctx.fillStyle = '#5a6475';
      ctx.font = '600 11px DM Sans';
      ctx.textAlign = 'center';
      ctx.fillText(phase.toUpperCase(), colW * (i + 0.75), 18);
    });

    // Draw connections
    ctx.strokeStyle = '#d2d8e3';
    ctx.lineWidth = 1.5;
    (D.agents.edges || []).forEach(([from, to]) => {
      const a = nodes[from], b = nodes[to];
      if (!a || !b) return;
      ctx.beginPath();
      ctx.moveTo(a.x + 48, a.y);
      ctx.bezierCurveTo(a.x + 100, a.y, b.x - 100, b.y, b.x - 48, b.y);
      ctx.stroke();
      // Arrowhead
      ctx.fillStyle = '#d2d8e3';
      const ah = 4;
      ctx.beginPath();
      ctx.moveTo(b.x - 48, b.y);
      ctx.lineTo(b.x - 48 - ah, b.y - ah);
      ctx.lineTo(b.x - 48 - ah, b.y + ah);
      ctx.closePath();
      ctx.fill();
    });

    // Draw nodes
    Object.values(nodes).forEach(n => {
      const isActive = n.agent.id === activeId;
      const color = n.agent.color || getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      // Glow if active
      if (isActive) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 16;
      }
      // Rounded rect
      roundRect(ctx, n.x - 48, n.y - 18, 96, 36, 8);
      ctx.fillStyle = isActive ? color : '#fff';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = isActive ? '#fff' : '#1a2340';
      ctx.font = '600 11px DM Sans';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const name = n.agent.name;
      const short = name.length > 15 ? name.slice(0, 14) + '…' : name;
      ctx.fillText(short, n.x, n.y);
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  async function runAgentSimulation() {
    if (agentSimRunning) return;
    agentSimRunning = true;
    const btn = document.getElementById('run-sim-btn');
    btn.classList.add('running');
    btn.textContent = '■ Running...';
    const canvas = document.getElementById('agent-canvas');
    const log = document.getElementById('agent-log');
    log.innerHTML = '';

    const roster = D.agents.roster;
    for (const agent of roster) {
      drawAgentGraph(canvas, agent.id);
      const line = document.createElement('div');
      line.className = 'agent-log-line';
      const ts = new Date().toLocaleTimeString('en-US', { hour12: false });
      line.innerHTML = `<span class="ts">[${ts}]</span> <span class="agent">${escapeHtml(agent.name)}</span> ${escapeHtml(agent.simAction || 'executing task...')}`;
      log.appendChild(line);
      log.scrollTop = log.scrollHeight;
      await sleep(700 + Math.random() * 500);
      line.classList.add('done');
      line.innerHTML += ` <span class="status">✓ complete</span>`;
    }
    // Final
    const finalLine = document.createElement('div');
    finalLine.className = 'agent-log-line done';
    const ts = new Date().toLocaleTimeString('en-US', { hour12: false });
    finalLine.innerHTML = `<span class="ts">[${ts}]</span> <span class="agent">Orchestrator</span> simulation complete <span class="status">✓</span>`;
    log.appendChild(finalLine);

    drawAgentGraph(canvas, null);
    btn.classList.remove('running');
    btn.textContent = '▶ Run Simulation';
    agentSimRunning = false;
  }

  // ===== Utils =====
  function escapeHtml(s) {
    if (s == null) return '';
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function escapeAttr(s) { return escapeHtml(s); }
  function groupBy(arr, key) {
    return arr.reduce((acc, x) => { (acc[x[key]] = acc[x[key]] || []).push(x); return acc; }, {});
  }
  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  // ===== Boot =====
  renderProcessFlow();
  renderAnalysis();
  renderAgentInsight();
  renderAgentsTab();

  // Redraw canvas on resize
  window.addEventListener('resize', () => {
    if (agentCanvasInitialized) {
      const canvas = document.getElementById('agent-canvas');
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.height = rect.height + 'px';
      canvas._ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas._w = rect.width;
      canvas._h = rect.height;
      drawAgentGraph(canvas, null);
    }
  });
})();
