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
  function fill(d) {
    const tag = d.type === 'Région' ? `Région · District ${d.district}` : d.type;
    panel.innerHTML =
      `<h2>${d.nom}</h2><div class="tag">${tag}</div>` +
      `<p><strong>Population :</strong> ${fmt(d.population)} hab.</p>` +
      `<p><strong>Superficie :</strong> ${fmt(d.superficie)} km²</p>` +
      `<p><strong>Densité :</strong> ${fmt1(d.densite)} hab/km²</p>` +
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

  /* ---------- Barre d'outils ---------- */
  const mid = () => { const r = svg.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  document.getElementById('zoomIn').onclick = () => zoomAt(...mid(), 0.7);
  document.getElementById('zoomOut').onclick = () => zoomAt(...mid(), 1 / 0.7);
  document.getElementById('zoomReset').onclick = () => { vb = { ...B }; apply(); };
  document.getElementById('toggleLabels').onchange = e => svg.classList.toggle('no-labels', !e.target.checked);
})();
