/*
 * Carte interactive de Côte d'Ivoire — 31 régions + 2 districts autonomes.
 * Données : window.REGIONS (js/data.js) = RGPH 2021, agrégation des départements par région
 * (compilation geo-ref.net, consultée le 29/11/2026 ; total national 29 389 150 hab.).
 * Aucune requête réseau : fonctionne aussi en ouvrant index.html directement.
 */
(() => {
  const D = window.REGIONS;
  const svg = document.getElementById('map');
  const overlay = document.getElementById('overlay');
  const panel = document.getElementById('infoPanel');
  const fmt = n => Number(n).toLocaleString('fr-FR');
  const fmt1 = n => Number(n).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  /* ---------- Panneau d'information ---------- */
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function fill(d) {
    const tag = d.type === 'Région' ? `Région · District ${d.district}` : d.type;
    const P = (window.PRESIDENTS || {})[d.id];
    const role = d.type === 'Région' ? 'Président du conseil régional' : 'Gouverneur du district';
    const who = P && P.nom
      ? esc(P.nom) + (P.statut === 'recoupe' ? ' <span class="muted">(élu en 2023, à confirmer)</span>' : '')
      : '<span class="unverified">Non vérifié</span>';
    panel.innerHTML =
      `<h2>${d.nom}</h2><div class="tag">${tag}</div>` +
      `<p><strong>Population :</strong> ${fmt(d.population)} hab.</p>` +
      `<p><strong>Superficie :</strong> ${fmt(d.superficie)} km²</p>` +
      `<p><strong>Densité :</strong> ${fmt1(d.densite)} hab/km²</p>` +
      `<p><strong>${role} :</strong> ${who}</p>` +
      `<div class="deps"><strong>Départements (${d.departements.length}) :</strong> ${d.departements.join(', ')}</div>` +
      (d.note ? `<div class="note">${d.note}</div>` : '') +
      `<div class="src">Source : RGPH 2021 (agrégation par région)</div>`;
  }
  function place(x, y) {
    const w = panel.offsetWidth, h = panel.offsetHeight, off = 20;
    let left = x + off, top = y + off;
    if (left + w > innerWidth - 8) left = x - w - off;
    if (top + h > innerHeight - 8) top = y - h - off;
    panel.style.left = Math.max(8, left) + 'px';
    panel.style.top = Math.max(8, top) + 'px';
  }

  /* ---------- Surbrillance (calque au-dessus, pour que le contour ne soit pas masqué) ---------- */
  const groupOf = id => svg.querySelector(`.region[data-id="${id}"]`);
  function draw(id, cls) {
    overlay.querySelectorAll('.' + cls).forEach(p => p.remove());
    if (!id) return;
    groupOf(id).querySelectorAll('path').forEach(p => {
      const c = p.cloneNode(); c.setAttribute('class', cls); overlay.appendChild(c);
    });
  }

  /* ---------- Sélection / survol ---------- */
  let selected = null, hovered = null;
  function select(id) {
    selected = id; draw(id, 'sel');
    if (id) { fill(D[id]); panel.classList.add('docked'); panel.classList.remove('hidden'); }
    else { panel.classList.remove('docked'); panel.classList.add('hidden'); }
  }
  svg.addEventListener('mouseover', e => {
    const g = e.target.closest('.region'); if (!g || selected) return;
    hovered = g.dataset.id; draw(hovered, 'hl'); fill(D[hovered]); panel.classList.remove('hidden');
  });
  svg.addEventListener('mousemove', e => { if (hovered && !selected) place(e.clientX, e.clientY); });
  svg.addEventListener('mouseout', e => {
    if (!e.target.closest('.region') || e.relatedTarget?.closest?.('.region') === e.target.closest('.region')) return;
    hovered = null; draw(null, 'hl'); if (!selected) panel.classList.add('hidden');
  });
  svg.addEventListener('keydown', e => {
    const g = e.target.closest('.region');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(g.dataset.id); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { select(null); draw(null, 'hl'); } });

  /* ---------- Zoom / déplacement via viewBox ---------- */
  const base = svg.viewBox.baseVal;
  const B = { x: base.x, y: base.y, w: base.width, h: base.height };
  let vb = { ...B };
  const apply = () => svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  const toSvg = (cx, cy) => { const p = svg.createSVGPoint(); p.x = cx; p.y = cy; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  function clampPan() {
    vb.x = Math.min(Math.max(vb.x, B.x - vb.w * 0.3), B.x + B.w - vb.w * 0.7);
    vb.y = Math.min(Math.max(vb.y, B.y - vb.h * 0.3), B.y + B.h - vb.h * 0.7);
  }
  function zoomAt(cx, cy, f) {
    const p = toSvg(cx, cy);
    const nw = Math.min(B.w, Math.max(B.w / 8, vb.w * f)), k = nw / vb.w;
    vb.x = p.x - (p.x - vb.x) * k; vb.y = p.y - (p.y - vb.y) * k; vb.w = nw; vb.h *= k;
    clampPan(); apply();
  }
  svg.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 0.85 : 1 / 0.85); }, { passive: false });

  let drag = null;
  svg.addEventListener('pointerdown', e => {
    drag = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y, moved: false, target: e.target.closest('.region') };
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 5) { drag.moved = true; svg.classList.add('dragging'); }
    if (drag.moved) {
      const s = svg.getScreenCTM().a;               // unités SVG -> pixels
      vb.x = drag.vx - dx / s; vb.y = drag.vy - dy / s; clampPan(); apply();
    }
  });
  const end = e => {
    if (!drag) return;
    if (!drag.moved) select(drag.target ? drag.target.dataset.id : null);   // clic simple
    drag = null; svg.classList.remove('dragging');
    if (svg.hasPointerCapture(e.pointerId)) svg.releasePointerCapture(e.pointerId);
  };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', () => { drag = null; svg.classList.remove('dragging'); });

  /* ---------- Étape 1 : modes thématiques ---------- */
  const PALETTE = ['#ffffb2', '#fed976', '#feb24c', '#fd8d3c', '#f03b20', '#bd0026'];
  const MODES = {
    densite: { titre: 'Densité (hab/km²)', cle: 'densite', bornes: [25, 50, 100, 150, 500],
               fmtB: v => fmt(v) },
    population: { titre: 'Population (RGPH 2021)', cle: 'population', bornes: [300000, 500000, 800000, 1200000, 2000000],
                  fmtB: v => v >= 1e6 ? (v / 1e6).toLocaleString('fr-FR') + ' M' : fmt(v / 1000) + ' k' },
  };
  const classe = (v, bornes) => bornes.findIndex(b => v < b) === -1 ? bornes.length : bornes.findIndex(b => v < b);
  const legend = document.getElementById('legend');
  function setMode(m) {
    const cfg = MODES[m];
    svg.classList.toggle('choro', !!cfg);
    svg.querySelectorAll('.region').forEach(g => {
      if (cfg) g.style.setProperty('--c', PALETTE[classe(D[g.dataset.id][cfg.cle], cfg.bornes)]);
      else g.style.removeProperty('--c');
    });
    if (!cfg) { legend.classList.add('hidden'); return; }
    const b = cfg.bornes, lab = [`< ${cfg.fmtB(b[0])}`];
    for (let i = 0; i < b.length - 1; i++) lab.push(`${cfg.fmtB(b[i])} – ${cfg.fmtB(b[i + 1])}`);
    lab.push(`≥ ${cfg.fmtB(b[b.length - 1])}`);
    legend.innerHTML = `<h3>${cfg.titre}</h3>` +
      lab.map((t, i) => `<div class="row"><span class="sw" style="background:${PALETTE[i]}"></span>${t}</div>`).join('') +
      `<div class="src">Densité = population ÷ superficie</div>`;
    legend.classList.remove('hidden');
  }
  document.getElementById('mode').onchange = e => setMode(e.target.value);

  /* ---------- Barre d'outils ---------- */
  const mid = () => { const r = svg.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  document.getElementById('zoomIn').onclick = () => zoomAt(...mid(), 0.7);
  document.getElementById('zoomOut').onclick = () => zoomAt(...mid(), 1 / 0.7);
  document.getElementById('zoomReset').onclick = () => { vb = { ...B }; apply(); };
  document.getElementById('toggleLabels').onchange = e => svg.classList.toggle('no-labels', !e.target.checked);
})();
