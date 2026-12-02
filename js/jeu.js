/*
 * Jeu « Où est-ce ? » — localiser les 31 régions, 2 districts autonomes et 14 districts de Côte d'Ivoire.
 * Données : window.REGIONS (js/data.js). Aucune requête réseau. Meilleurs scores : localStorage (si disponible).
 */
(() => {
  const D = window.REGIONS;
  const ids = Object.keys(D);
  const distOf = id => (D[id].type === 'Région' ? D[id].district : D[id].nom);
  const regionsOf = dist => ids.filter(i => distOf(i) === dist);
  const districts = [...new Set(ids.map(distOf))];
  const $ = s => document.querySelector(s);
  const svg = $('#map'), overlay = $('#overlay'), screen = $('#screen');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmtT = ms => { const s = Math.floor(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const plural = (n, a, b) => (n > 1 ? b : a);

  const MODES = {
    regions:   { titre: 'Localiser une région', desc: 'On vous donne un nom : cliquez sur la carte (31 régions + 2 districts autonomes).', pool: ids },
    districts: { titre: 'Localiser un district', desc: "Cliquez sur n'importe quelle région du district demandé (14 districts).", pool: districts },
    qcm:       { titre: 'Identifier la zone', desc: 'Une zone est surlignée : choisissez son nom parmi 4 propositions.', pool: ids },
  };

  /* ---------- Meilleurs scores ---------- */
  const bestKey = (mode, n) => `ci-jeu-best-${mode}-${n}`;
  const loadBest = (mode, n) => { try { return JSON.parse(localStorage.getItem(bestKey(mode, n))); } catch (e) { return null; } };
  const saveBest = (mode, n, v) => { try { localStorage.setItem(bestKey(mode, n), JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } };

  /* ---------- Calque de marquage ---------- */
  function mark(list, cls, ms) {
    const added = [];
    list.forEach(id => svg.querySelector(`.region[data-id="${id}"]`).querySelectorAll('path').forEach(p => {
      const c = p.cloneNode(); c.setAttribute('class', cls); overlay.appendChild(c); added.push(c);
    }));
    if (ms) setTimeout(() => added.forEach(c => c.remove()), ms);
  }
  const unmark = () => { overlay.innerHTML = ''; };

  /* ---------- État de partie ---------- */
  let S = null;
  const tick = () => { if (S) $('#timer').textContent = fmtT(Date.now() - S.t0); };

  function start(mode, n, custom) {
    const pool = custom || MODES[mode].pool;
    const queue = shuffle(pool).slice(0, n === 0 ? pool.length : Math.min(n, pool.length));
    if (S && S.timer) clearInterval(S.timer);
    S = { mode, n, queue, i: 0, score: 0, tries: 0, errors: [], t0: Date.now(), lock: false, custom: !!custom };
    screen.hidden = true; tick(); S.timer = setInterval(tick, 500); ask();
  }

  function ask() {
    const t = S.queue[S.i];
    S.tries = 0; S.lock = false; unmark();
    $('#progress').textContent = `${S.i + 1} / ${S.queue.length}`;
    $('#score').textContent = S.score;
    $('#hint').textContent = '';
    const q = $('#qcm'); q.hidden = S.mode !== 'qcm';
    if (S.mode === 'qcm') {
      mark([t], 'q');
      $('#prompt').textContent = 'Quel est le nom de la zone surlignée ?';
      const opts = shuffle([t, ...shuffle(ids.filter(i => i !== t)).slice(0, 3)]);
      q.innerHTML = '';
      opts.forEach(o => { const b = document.createElement('button'); b.textContent = D[o].nom; b.dataset.id = o; b.onclick = () => onOption(b); q.appendChild(b); });
    } else if (S.mode === 'regions') {
      $('#prompt').innerHTML = `Où se trouve : <b>${D[t].nom}</b> <span class="badge">${D[t].type}</span> ?`;
    } else {
      $('#prompt').innerHTML = `Où se trouve le district <b>${t}</b> ? <span class="badge">cliquez sur l’une de ses régions</span>`;
    }
  }

  const hintFor = t => {
    if (S.mode === 'districts') { const n = regionsOf(t).length; return `Indice : ce district compte ${n} ${plural(n, 'entité', 'régions')}.`; }
    return D[t].type === 'Région' ? `Indice : région du district ${D[t].district}.` : 'Indice : c’est un district autonome.';
  };
  const answerText = t => S.mode === 'districts'
    ? `C’était le district ${t} : ${regionsOf(t).map(i => D[i].nom).join(', ')}.`
    : `C’était : ${D[t].nom} (${D[t].type === 'Région' ? 'district ' + D[t].district : 'district autonome'}).`;

  function judge(ok, flashIds, extra) {
    const t = S.queue[S.i];
    if (ok) {
      S.score += S.tries === 0 ? 2 : 1; $('#score').textContent = S.score;
      mark(flashIds, 'ok'); S.lock = true; $('#hint').textContent = S.tries === 0 ? 'Correct !' : 'Correct (au 2ᵉ essai).';
      setTimeout(next, 900); return;
    }
    S.tries++;
    if (S.mode !== 'qcm') mark(flashIds, 'ko', 700);
    if (S.tries >= 2) {
      S.errors.push(t); S.lock = true;
      unmark(); mark(S.mode === 'districts' ? regionsOf(t) : [t], 'reveal');
      $('#hint').textContent = answerText(t);
      document.querySelectorAll('#qcm button').forEach(b => { if (b.dataset.id === t) b.classList.add('right'); });
      setTimeout(next, 2200);
    } else {
      $('#hint').textContent = `${extra ? extra + ' ' : ''}${hintFor(t)}`;
    }
  }

  function onPick(id) {                       // clic sur la carte
    if (!S || S.lock || S.mode === 'qcm') return;
    const t = S.queue[S.i];
    if (S.mode === 'regions') judge(id === t, [id], id === t ? '' : `Non, ce n’est pas ${D[id].nom}.`);
    else { const dd = distOf(id); judge(dd === t, regionsOf(dd), dd === t ? '' : `Non, c’est le district ${dd}.`); }
  }
  function onOption(btn) {                    // QCM
    if (!S || S.lock || btn.disabled) return;
    const t = S.queue[S.i];
    if (btn.dataset.id === t) { btn.classList.add('right'); judge(true, [t]); }
    else { btn.disabled = true; judge(false, [], 'Non.'); }
  }

  function next() {
    S.i++;
    if (S.i >= S.queue.length) return finish();
    ask();
  }

  /* ---------- Écrans ---------- */
  function startScreen() {
    if (S && S.timer) { clearInterval(S.timer); S = null; }
    unmark(); $('#qcm').hidden = true; $('#hint').textContent = ''; $('#prompt').textContent = 'Choisissez un mode pour commencer';
    $('#progress').textContent = '–'; $('#score').textContent = '0'; $('#timer').textContent = '00:00';
    const cur = Number(document.querySelector('input[name="n"]:checked')?.value ?? 10);
    screen.innerHTML = `<div class="card" role="dialog" aria-label="Menu du jeu">
      <h1>Où est-ce ? 🇨🇮</h1>
      <p class="sub">Retrouvez les régions et districts de Côte d’Ivoire sur la carte. 2 points si juste du premier coup, 1 point au second essai.</p>
      <div class="count"><strong>Questions :</strong>
        ${[10, 20, 0].map(v => `<label><input type="radio" name="n" value="${v}" ${v === cur ? 'checked' : ''}> ${v === 0 ? 'Toutes' : v}</label>`).join('')}</div>
      <div class="modes">${Object.entries(MODES).map(([k, m]) => `<button class="mode" data-mode="${k}"><strong>${m.titre}</strong><span>${m.desc}</span><em data-best="${k}"></em></button>`).join('')}</div>
      <div class="actions"><a href="index.html">← Retour à la carte</a></div>
      <p class="note">Données : RGPH 2021 (agrégation par région). Les meilleurs scores sont enregistrés sur cet appareil.</p></div>`;
    const refreshBest = () => {
      const n = Number(document.querySelector('input[name="n"]:checked').value);
      Object.keys(MODES).forEach(k => {
        const size = n === 0 ? MODES[k].pool.length : Math.min(n, MODES[k].pool.length);
        const b = loadBest(k, size), el = screen.querySelector(`[data-best="${k}"]`);
        el.textContent = b ? `Meilleur : ${b.score}/${size * 2} en ${fmtT(b.time)}` : '';
      });
    };
    screen.querySelectorAll('input[name="n"]').forEach(r => r.onchange = refreshBest);
    screen.querySelectorAll('.mode').forEach(b => b.onclick = () => start(b.dataset.mode, Number(document.querySelector('input[name="n"]:checked').value)));
    refreshBest(); screen.hidden = false;
  }

  function finish() {
    clearInterval(S.timer); unmark(); $('#qcm').hidden = true;
    const time = Date.now() - S.t0, max = S.queue.length * 2, errs = [...new Set(S.errors)];
    let recordMsg = '';
    if (!S.custom) {
      const b = loadBest(S.mode, S.queue.length);
      if (!b || S.score > b.score || (S.score === b.score && time < b.time)) { saveBest(S.mode, S.queue.length, { score: S.score, time }); recordMsg = ' 🏆 Nouveau record !'; }
    }
    const line = id => S.mode === 'districts'
      ? `<li><b>${id}</b> : ${regionsOf(id).map(i => D[i].nom).join(', ')}</li>`
      : `<li><b>${D[id].nom}</b> : ${D[id].type === 'Région' ? 'district ' + D[id].district : 'district autonome'}</li>`;
    screen.innerHTML = `<div class="card" role="dialog" aria-label="Résultat">
      <h1>Partie terminée${recordMsg}</h1>
      <div class="big">${S.score} <small style="font-size:16px;color:#6b7780">/ ${max}</small></div>
      <p class="sub">Temps : ${fmtT(time)} · ${S.queue.length - errs.length} / ${S.queue.length} trouvées</p>
      ${errs.length ? `<strong>À retenir :</strong><ul>${errs.map(line).join('')}</ul>` : '<p class="sub">Sans faute ! 👏</p>'}
      <div class="actions">
        <button class="primary" id="again">Rejouer</button>
        ${errs.length ? '<button id="redo">Rejouer mes erreurs</button>' : ''}
        <button id="menu">Menu</button></div></div>`;
    $('#again').onclick = () => start(S.mode, S.n);
    if (errs.length) $('#redo').onclick = () => start(S.mode, 0, errs);
    $('#menu').onclick = startScreen;
    screen.hidden = false;
  }

  $('#quit').onclick = startScreen;

  /* ---------- Sélection (clic ou clavier) + zoom/déplacement ---------- */
  svg.addEventListener('keydown', e => {
    const g = e.target.closest('.region');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onPick(g.dataset.id); }
  });
  const base = svg.viewBox.baseVal, B = { x: base.x, y: base.y, w: base.width, h: base.height };
  let vb = { ...B };
  const apply = () => svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  const toSvg = (cx, cy) => { const p = svg.createSVGPoint(); p.x = cx; p.y = cy; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  const clampPan = () => {
    vb.x = Math.min(Math.max(vb.x, B.x - vb.w * 0.3), B.x + B.w - vb.w * 0.7);
    vb.y = Math.min(Math.max(vb.y, B.y - vb.h * 0.3), B.y + B.h - vb.h * 0.7);
  };
  function zoomAt(cx, cy, f) {
    const p = toSvg(cx, cy), nw = Math.min(B.w, Math.max(B.w / 8, vb.w * f)), k = nw / vb.w;
    vb.x = p.x - (p.x - vb.x) * k; vb.y = p.y - (p.y - vb.y) * k; vb.w = nw; vb.h *= k; clampPan(); apply();
  }
  svg.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 0.85 : 1 / 0.85); }, { passive: false });
  let drag = null;
  svg.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y, moved: false, target: e.target.closest('.region') }; svg.setPointerCapture(e.pointerId); });
  svg.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 5) { drag.moved = true; svg.classList.add('dragging'); }
    if (drag.moved) { const s = svg.getScreenCTM().a; vb.x = drag.vx - dx / s; vb.y = drag.vy - dy / s; clampPan(); apply(); }
  });
  svg.addEventListener('pointerup', e => {
    if (!drag) return;
    const d = drag; drag = null; svg.classList.remove('dragging');
    if (svg.hasPointerCapture(e.pointerId)) svg.releasePointerCapture(e.pointerId);
    if (!d.moved && d.target) onPick(d.target.dataset.id);
  });
  svg.addEventListener('pointercancel', () => { drag = null; svg.classList.remove('dragging'); });
  const mid = () => { const r = svg.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  $('#zIn').onclick = () => zoomAt(...mid(), 0.7);
  $('#zOut').onclick = () => zoomAt(...mid(), 1 / 0.7);
  $('#zReset').onclick = () => { vb = { ...B }; apply(); };

  startScreen();
})();
