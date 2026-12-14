/* Œconomia — laboratoire de simulateurs */
(function () {
  "use strict";
  const fmt = (v, d = 1) => v.toLocaleString("fr-CH", { minimumFractionDigits: d, maximumFractionDigits: d });
  const rnd = (a, b) => a + Math.random() * (b - a);
  let cleanup = null;

  function ctrl(id, label, min, max, step, val, unit = "") {
    return `<div class="ctrl"><label for="${id}">${label}<output id="${id}-o">${val}${unit}</output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;
  }
  function bindRange(root, id, fn, unit = "", dec = null) {
    const i = root.querySelector("#" + id), o = root.querySelector("#" + id + "-o");
    const up = () => { const v = +i.value; o.textContent = (dec == null ? v : fmt(v, dec)) + unit; fn(v); };
    i.addEventListener("input", up);
    return { set: (v) => { i.value = v; up(); }, get: () => +i.value };
  }
  function credit(id, txt) {
    const A = window.OECAPP;
    return `<button class="btn small ghost" data-eco="${id}" style="align-self:flex-start"><img loading="lazy" src="${A.portrait(id)}" alt="" width="22" height="22"> ${txt}</button>`;
  }
  function wireCredits(root) { root.querySelectorAll("[data-eco]").forEach((b) => (b.onclick = () => window.OECAPP.openEco(b.dataset.eco))); }
  function setupCanvas(cv, h) {
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth;
    cv.width = w * dpr; cv.height = h * dpr; cv.style.height = h + "px";
    const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }

  /* ========== 1. Offre et demande ========== */
  function labSD(stage) {
    stage.innerHTML = `<div class="lab">
      <div class="stage"><svg id="sd" viewBox="0 0 560 400" style="touch-action:none"></svg>
        <p class="muted" style="font-size:13px; margin-top:8px">Astuce : attrapez une courbe à la souris ou au doigt pour la déplacer.</p></div>
      <div class="side">
        <div><p class="eyebrow">Marshall, 1890</p><h3 style="margin-top:8px">Les ciseaux de l’offre et de la demande</h3></div>
        <div class="btn-row">
          <button class="chip" data-sc="froid">Gel en Floride (oranges)</button>
          <button class="chip" data-sc="mode">Le quinoa devient à la mode</button>
          <button class="chip" data-sc="taxe">Taxe sur le tabac</button>
          <button class="chip" data-sc="reset">Réinitialiser</button>
        </div>
        ${ctrl("sdA", "Choc de demande", -30, 30, 1, 0)}
        ${ctrl("sdC", "Choc d’offre (coûts)", -10, 40, 1, 0)}
        ${ctrl("sdT", "Taxe par unité", 0, 40, 1, 0)}
        <div class="kpis"><div class="kpi"><small>Prix payé</small><b id="kP">–</b></div><div class="kpi"><small>Quantité</small><b id="kQ">–</b></div>
          <div class="kpi"><small>Surplus total</small><b id="kS">–</b></div><div class="kpi"><small>Perte sèche</small><b id="kD">–</b></div></div>
        <p class="explain" id="sdTxt"></p>
        ${credit("marshall", "Alfred Marshall")}
      </div></div>`;
    const svg = stage.querySelector("#sd");
    const X0 = 56, X1 = 540, Y0 = 360, Y1 = 20, sx = (q) => X0 + (q / 100) * (X1 - X0), sy = (p) => Y0 - (p / 100) * (Y0 - Y1);
    const b = 0.8, d = 0.7;
    let A = 0, C = 0, T = 0;
    const rA = bindRange(stage, "sdA", (v) => { A = v; draw(); });
    const rC = bindRange(stage, "sdC", (v) => { C = v; draw(); });
    const rT = bindRange(stage, "sdT", (v) => { T = v; draw(); });
    function poly(pts, style) { return `<polygon points="${pts.map(([q, p]) => sx(q) + "," + sy(p)).join(" ")}" style="${style}"/>`; }
    function draw() {
      const a = 90 + A, c = 10 + C;
      const Q0 = Math.max(0, (a - c) / (b + d)), P0 = a - b * Q0;
      const Qt = Math.max(0, (a - c - T) / (b + d)), Pd = a - b * Qt, Ps = Pd - T;
      const CS = 0.5 * Qt * (a - Pd), PS = 0.5 * Qt * (Ps - c), TR = T * Qt, DWL = 0.5 * T * (Q0 - Qt);
      let s = "";
      for (let i = 0; i <= 100; i += 20) s += `<line x1="${sx(0)}" y1="${sy(i)}" x2="${sx(100)}" y2="${sy(i)}" style="stroke:var(--line)"/><text x="${X0 - 8}" y="${sy(i) + 4}" text-anchor="end" class="chart-txt">${i}</text><text x="${sx(i)}" y="${Y0 + 18}" text-anchor="middle" class="chart-txt">${i}</text>`;
      s += `<text x="${X1}" y="${Y0 + 36}" text-anchor="end" class="chart-ttl">Quantité</text><text x="${X0 - 40}" y="${Y1 - 4}" class="chart-ttl">Prix</text>`;
      s += poly([[0, a], [Qt, Pd], [0, Pd]], "fill:var(--note); opacity:.22");
      s += poly([[0, c], [Qt, Ps], [0, Ps]], "fill:var(--plum); opacity:.22");
      if (T > 0) { s += poly([[0, Ps], [Qt, Ps], [Qt, Pd], [0, Pd]], "fill:var(--gold); opacity:.28"); s += poly([[Qt, Pd], [Qt, Ps], [Q0, P0]], "fill:var(--serial); opacity:.45"); }
      const qd = Math.min(100, a / b), qs = Math.min(100, (100 - c) / d);
      /* la situation de départ, en pointillé, pour voir le déplacement des droites et de l’équilibre */
      const bouge = A !== 0 || C !== 0, P00 = 90 - b * (80 / (b + d)), Q00 = 80 / (b + d);
      if (bouge) {
        s += `<line x1="${sx(0)}" y1="${sy(90)}" x2="${sx(90 / b)}" y2="${sy(0)}" style="stroke:var(--note); stroke-width:2; stroke-dasharray:6 6; opacity:.55"/>`;
        s += `<line x1="${sx(0)}" y1="${sy(10)}" x2="${sx(100)}" y2="${sy(10 + d * 100)}" style="stroke:var(--plum); stroke-width:2; stroke-dasharray:6 6; opacity:.55"/>`;
      }
      if (bouge || T > 0) s += `<circle cx="${sx(Q00)}" cy="${sy(P00)}" r="6" style="fill:var(--card); stroke:var(--ink-soft); stroke-width:2"/><text x="${sx(Q00) + 10}" y="${sy(P00) + 18}" class="chart-txt">départ</text>`;
      s += `<line x1="${sx(0)}" y1="${sy(a)}" x2="${sx(qd)}" y2="${sy(a - b * qd)}" style="stroke:var(--note); stroke-width:3.5"/>`;
      s += `<line x1="${sx(0)}" y1="${sy(c)}" x2="${sx(qs)}" y2="${sy(c + d * qs)}" style="stroke:var(--plum); stroke-width:3.5"/>`;
      s += `<line data-h="D" x1="${sx(0)}" y1="${sy(a)}" x2="${sx(qd)}" y2="${sy(a - b * qd)}" style="stroke:transparent; stroke-width:26; cursor:grab"/>`;
      s += `<line data-h="S" x1="${sx(0)}" y1="${sy(c)}" x2="${sx(qs)}" y2="${sy(c + d * qs)}" style="stroke:transparent; stroke-width:26; cursor:grab"/>`;
      s += `<text x="${sx(qd) - 4}" y="${sy(a - b * qd) - 10}" text-anchor="end" class="chart-ttl" style="fill:var(--note)">Demande</text>`;
      s += `<text x="${sx(qs) - 6}" y="${sy(c + d * qs) + 4}" text-anchor="end" class="chart-ttl" style="fill:var(--plum)">Offre</text>`;
      s += `<line x1="${sx(Qt)}" y1="${sy(Pd)}" x2="${sx(Qt)}" y2="${Y0}" style="stroke:var(--ink-soft); stroke-dasharray:4 4"/><line x1="${X0}" y1="${sy(Pd)}" x2="${sx(Qt)}" y2="${sy(Pd)}" style="stroke:var(--ink-soft); stroke-dasharray:4 4"/>`;
      s += `<circle cx="${sx(Qt)}" cy="${sy(Pd)}" r="7" style="fill:var(--gold); stroke:var(--card); stroke-width:2.5"/>`;
      if (T > 0) s += `<circle cx="${sx(Qt)}" cy="${sy(Ps)}" r="5" style="fill:var(--ink)"/>`;
      /* valeurs de l’équilibre lues sur les axes */
      s += `<text x="${X0 + 6}" y="${sy(Pd) - 6}" class="chart-ttl" style="fill:var(--gold)">${fmt(Pd)}</text><text x="${sx(Qt) + 6}" y="${Y0 - 6}" class="chart-ttl" style="fill:var(--gold)">${fmt(Qt)}</text>`;
      svg.innerHTML = s;
      stage.querySelector("#kP").textContent = fmt(Pd);
      stage.querySelector("#kQ").textContent = fmt(Qt);
      stage.querySelector("#kS").textContent = fmt((CS + PS + TR) / 10, 0);
      stage.querySelector("#kD").textContent = fmt(DWL / 10, 0);
      let t = `Le prix d’équilibre est de <b>${fmt(Pd)}</b> pour <b>${fmt(Qt)}</b> unités. La zone verte montre le gain des acheteurs qui auraient accepté de payer plus, la zone violette celui des vendeurs.`;
      if (bouge || T > 0) t += ` Au départ (rond blanc${bouge ? ", droites en pointillé" : ""}), le prix était de ${fmt(P00)} pour ${fmt(Q00)} unités.`;
      if (T > 0) t += ` La taxe ouvre un écart entre deux prix. Les acheteurs paient ${fmt(Pd)}, les vendeurs ne touchent que ${fmt(Ps)}, et l’État encaisse la différence, le rectangle doré. Le triangle rouge mesure la <b>perte sèche</b>, ces échanges utiles qui n’ont plus lieu.`;
      stage.querySelector("#sdTxt").innerHTML = t;
    }
    stage.querySelectorAll("[data-sc]").forEach((btn) => btn.addEventListener("click", () => {
      const k = btn.dataset.sc;
      if (k === "froid") { rA.set(0); rC.set(25); rT.set(0); }
      if (k === "mode") { rA.set(25); rC.set(0); rT.set(0); }
      if (k === "taxe") { rA.set(0); rC.set(0); rT.set(25); }
      if (k === "reset") { rA.set(0); rC.set(0); rT.set(0); }
    }));
    let drag = null;
    svg.addEventListener("pointerdown", (e) => { const h = e.target.dataset && e.target.dataset.h; if (!h) return; drag = { h, y: e.clientY, a: A, c: C }; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const r = svg.getBoundingClientRect(), dy = ((drag.y - e.clientY) / r.height) * 400 * (100 / 340);
      if (drag.h === "D") rA.set(Math.round(Math.max(-30, Math.min(30, drag.a + dy))));
      else rC.set(Math.round(Math.max(-10, Math.min(40, drag.c + dy))));
    });
    svg.addEventListener("pointerup", () => (drag = null));
    draw(); wireCredits(stage);
  }

  /* ========== 2. Multiplicateur ========== */
  function labMult(stage) {
    stage.innerHTML = `<div class="lab">
      <div class="stage"><svg id="mu" viewBox="0 0 560 380"></svg></div>
      <div class="side">
        <div><p class="eyebrow">Keynes, 1936</p><h3 style="margin-top:8px">Le multiplicateur</h3></div>
        ${ctrl("muI", "Dépense publique initiale (milliards)", 10, 100, 5, 50)}
        ${ctrl("muC", "Part du revenu consommée", 0.5, 0.95, 0.05, 0.8)}
        ${ctrl("muM", "Part du revenu dépensée en importations", 0, 0.4, 0.05, 0.1)}
        <button class="btn" id="muGo">Injecter la dépense</button>
        <div class="kpis"><div class="kpi"><small>Multiplicateur</small><b id="muK">–</b></div><div class="kpi"><small>Effet total</small><b id="muT">–</b></div></div>
        <p class="explain" id="muTxt"></p>
        ${credit("keynes", "John Maynard Keynes")}
      </div></div>`;
    const svg = stage.querySelector("#mu");
    let I = 50, c = 0.8, m = 0.1, shown = 15, timer = null;
    bindRange(stage, "muI", (v) => { I = v; shown = 15; draw(); });
    bindRange(stage, "muC", (v) => { c = v; shown = 15; draw(); }, "", 2);
    bindRange(stage, "muM", (v) => { m = v; shown = 15; draw(); }, "", 2);
    const N = 15;
    function draw() {
      const ce = c - m, k = 1 / (1 - ce), total = I * k;   /* k = 1 / (1 − c + m), forme des manuels */
      const X0 = 50, X1 = 540, Y0 = 330, Y1 = 30, bw = (X1 - X0) / N;
      const maxCum = total, sy = (v) => Y0 - (v / maxCum) * (Y0 - Y1);
      let s = "", cum = 0, pts = [];
      for (let i = 0; i <= 4; i++) { const v = (maxCum * i) / 4; s += `<line x1="${X0}" x2="${X1}" y1="${sy(v)}" y2="${sy(v)}" style="stroke:var(--line)"/><text x="${X0 - 6}" y="${sy(v) + 4}" text-anchor="end" class="chart-txt">${Math.round(v)}</text>`; }
      for (let i = 0; i < N; i++) {
        const v = I * Math.pow(ce, i);
        const vis = i < shown;
        cum += v;
        const x = X0 + i * bw + 3;
        s += `<rect x="${x}" width="${bw - 6}" y="${sy(cum)}" height="${sy(cum - v) - sy(cum)}" rx="2" style="fill:${i === 0 ? "var(--gold)" : "var(--note)"}; opacity:${vis ? 1 : 0.08}; transition:opacity .3s"/>`;
        s += `<rect x="${x}" width="${bw - 6}" y="${sy(cum - v)}" height="${Y0 - sy(cum - v)}" rx="2" style="fill:var(--note-soft); opacity:${vis ? 1 : 0.1}"/>`;
        if (vis) pts.push([x + (bw - 6) / 2, sy(cum)]);
        s += `<text x="${x + (bw - 6) / 2}" y="${Y0 + 16}" text-anchor="middle" class="chart-txt">${i + 1}</text>`;
      }
      s += `<line x1="${X0}" x2="${X1}" y1="${sy(total)}" y2="${sy(total)}" style="stroke:var(--serial); stroke-dasharray:6 4; stroke-width:1.5"/><text x="${X1}" y="${sy(total) - 6}" text-anchor="end" class="chart-ttl" style="fill:var(--serial)">limite : ${fmt(total, 0)} milliards</text>`;
      if (pts.length > 1) s += `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" style="fill:none; stroke:var(--ink); stroke-width:1.5"/>`;
      s += `<text x="${(X0 + X1) / 2}" y="${Y0 + 36}" text-anchor="middle" class="chart-ttl">Vagues de dépense successives</text>`;
      svg.innerHTML = s;
      stage.querySelector("#muK").textContent = "× " + fmt(k, 2);
      stage.querySelector("#muT").textContent = fmt(total, 0) + " Md";
      stage.querySelector("#muTxt").innerHTML = `Chaque vague vaut <b>${fmt(ce * 100, 0)} %</b> de la précédente. ${fmt(I, 0)} milliards dépensés produisent au total <b>${fmt(total, 0)} milliards</b> de revenus. Plus les ménages épargnent ou importent, plus l’effet s’essouffle vite. Les critiques rappellent toutefois que l’État doit emprunter cet argent, ce qui peut freiner l’investissement privé.`;
    }
    stage.querySelector("#muGo").onclick = () => {
      clearInterval(timer); shown = 0; draw();
      timer = setInterval(() => { shown++; draw(); if (shown >= N) clearInterval(timer); }, window.OECAPP.reduced ? 10 : 220);
    };
    draw(); wireCredits(stage);
    return () => clearInterval(timer);
  }

  /* ========== 3. Avantage comparatif ========== */
  function labRicardo(stage) {
    stage.innerHTML = `<div class="lab">
      <div class="stage">
        <div class="btn-row" style="margin-bottom:12px"><button class="chip on" data-m="0">Chacun produit tout (autarcie)</button><button class="chip" data-m="1">Chacun se spécialise</button></div>
        <svg id="ri" viewBox="0 0 560 330"></svg>
        <p class="muted" style="font-size:13px; margin-top:6px">Chaque case représente 10 heures de travail. Doré : drap. Violet : vin.</p>
      </div>
      <div class="side">
        <div><p class="eyebrow">Ricardo, 1817</p><h3 style="margin-top:8px">Le drap anglais et le vin portugais</h3></div>
        ${ctrl("rEc", "Angleterre · heures pour 1 drap", 40, 160, 10, 100, " h")}
        ${ctrl("rEw", "Angleterre · heures pour 1 vin", 40, 160, 10, 120, " h")}
        ${ctrl("rPc", "Portugal · heures pour 1 drap", 40, 160, 10, 90, " h")}
        ${ctrl("rPw", "Portugal · heures pour 1 vin", 40, 160, 10, 80, " h")}
        <p class="explain" id="riTxt"></p>
        ${credit("ricardo", "David Ricardo")}
      </div></div>`;
    const svg = stage.querySelector("#ri");
    const h = { Ec: 100, Ew: 120, Pc: 90, Pw: 80 };
    let mode = 0;
    ["Ec", "Ew", "Pc", "Pw"].forEach((k) => bindRange(stage, "r" + k, (v) => { h[k] = v; draw(); }, " h"));
    stage.querySelectorAll("[data-m]").forEach((b) => b.onclick = () => { mode = +b.dataset.m; stage.querySelectorAll("[data-m]").forEach((x) => x.classList.toggle("on", x === b)); draw(); });
    function draw() {
      const LE = h.Ec + h.Ew, LP = h.Pc + h.Pw;
      const ocE = h.Ec / h.Ew, ocP = h.Pc / h.Pw; // coût d'un drap en vin
      const clothE = ocE < ocP; // l'Angleterre a l'avantage comparatif dans le drap
      const same = Math.abs(ocE - ocP) < 1e-9;
      // allocation des heures à drap constant (2 unités)
      let alloc;
      if (same) alloc = { E: h.Ec, P: h.Pc };
      else {
        const A = clothE ? "E" : "P", B = clothE ? "P" : "E";
        const LA = A === "E" ? LE : LP, hAc = h[A + "c"], hBc = h[B + "c"];
        const fullA = LA / hAc;
        alloc = {};
        if (fullA >= 2) { alloc[A] = 2 * hAc; alloc[B] = 0; }
        else { alloc[A] = LA; alloc[B] = (2 - fullA) * hBc; }
      }
      const tradeOn = mode === 1;
      const cE = tradeOn ? alloc.E : h.Ec, cP = tradeOn ? alloc.P : h.Pc;
      const wine = (LE - cE) / h.Ew + (LP - cP) / h.Pw;
      let s = "";
      const drawCountry = (name, L, cH, y) => {
        const cells = Math.round(L / 10), cloth = Math.round(cH / 10);
        s += `<text x="0" y="${y - 10}" class="chart-ttl">${name} · ${L} heures</text>`;
        for (let i = 0; i < cells; i++) {
          const col = i % 14, row = Math.floor(i / 14);
          s += `<rect x="${col * 26}" y="${y + row * 26}" width="22" height="22" rx="3" style="fill:${i < cloth ? "var(--gold)" : "var(--plum)"}; transition:fill .4s ${i * 15}ms"/>`;
        }
        return y + Math.ceil(cells / 14) * 26;
      };
      let y = drawCountry("Angleterre", LE, cE, 26);
      y = drawCountry("Portugal", LP, cP, y + 46);
      const bx = 390, by = 40, bh = 220, max = Math.max(3, wine + 0.5, 2.5);
      const bar = (x, v, lbl, col) => { const hh = (v / max) * bh; s += `<rect x="${x}" y="${by + bh - hh}" width="44" height="${hh}" rx="3" style="fill:${col}; transition:all .4s"/><text x="${x + 22}" y="${by + bh - hh - 6}" text-anchor="middle" class="chart-txt" style="fill:var(--ink); font-weight:600">${fmt(v, 2)}</text><text x="${x + 22}" y="${by + bh + 16}" text-anchor="middle" class="chart-txt">${lbl}</text>`; };
      s += `<text x="${bx}" y="${by - 20}" class="chart-ttl">Production mondiale</text>`;
      bar(bx, 2, "drap", "var(--gold)");
      bar(bx + 64, wine, "vin", "var(--plum)");
      s += `<line x1="${bx + 56}" x2="${bx + 116}" y1="${by + bh - (2 / max) * bh}" y2="${by + bh - (2 / max) * bh}" style="stroke:var(--ink-soft); stroke-dasharray:3 3"/>`;
      svg.setAttribute("viewBox", `0 0 560 ${Math.max(300, y + 10)}`);
      svg.innerHTML = s;
      const winner = clothE ? "l’Angleterre" : "le Portugal", other = clothE ? "le Portugal" : "l’Angleterre";
      let t = `Pour l’Angleterre, 1 drap coûte <b>${fmt(ocE, 2)}</b> vin, soit le vin qu’on aurait pu produire avec les mêmes heures. Pour le Portugal, <b>${fmt(ocP, 2)}</b>. `;
      if (same) t += "Les coûts relatifs sont identiques, et l’échange ne rapporte donc rien. C’est le seul cas où Ricardo n’a rien à dire.";
      else t += tradeOn
        ? `Spécialisation : ${winner} fait le drap, ${other} surtout le vin. Avec les mêmes heures et autant de drap, le monde obtient <b>${fmt(wine - 2, 2)} unité${wine - 2 >= 2 ? "s" : ""} de vin en plus</b>. Le gain naît de la différence des coûts relatifs, pas de la productivité absolue.`
        : `Cliquez sur « Chacun se spécialise ». Ici, ${winner} a un avantage <i>relatif</i> dans le drap${!clothE && h.Ec <= h.Pc && h.Ew <= h.Pw ? ", même si l’Angleterre est meilleure dans les deux productions" : clothE && h.Pc <= h.Ec && h.Pw <= h.Ew ? ", même si le Portugal est meilleur dans les deux productions" : ""}.`;
      stage.querySelector("#riTxt").innerHTML = t;
    }
    draw(); wireCredits(stage);
  }

  /* ========== 4. Marché émergent ========== */
  function labMarket(stage) {
    stage.innerHTML = `<div class="lab">
      <div class="stage"><canvas id="mk"></canvas></div>
      <div class="side">
        <div><p class="eyebrow">Vernon Smith, 1962 · Gode et Sunder, 1993</p><h3 style="margin-top:8px">Un marché qui trouve son prix</h3></div>
        <div class="btn-row"><button class="btn small" id="mkGo">Ouvrir le marché</button><button class="btn small ghost" id="mkShock">Choc : +20 acheteurs</button><button class="btn small ghost" id="mkReset">Réinitialiser</button></div>
        <div class="kpis"><div class="kpi"><small>Prix théorique</small><b id="mkE">–</b></div><div class="kpi"><small>Dernier prix</small><b id="mkL">–</b></div>
          <div class="kpi"><small>Séance</small><b id="mkP">–</b></div><div class="kpi"><small>Efficacité</small><b id="mkF">–</b></div></div>
        ${credit("smith", "Adam Smith, penseur du marché")}
      </div></div>`;
    const cv = stage.querySelector("#mk");
    let buyers, sellers, eq, trades, period, active, book, idle, running = false, raf = 0, surplus, maxSurplus;
    function makeAgents(nb = 40) {
      buyers = Array.from({ length: nb }, () => Math.round(rnd(30, 130)));
      sellers = Array.from({ length: 40 }, () => Math.round(rnd(10, 110)));
      const v = [...buyers].sort((a, b) => b - a), c = [...sellers].sort((a, b) => a - b);
      let q = 0; maxSurplus = 0;
      while (q < Math.min(v.length, c.length) && v[q] >= c[q]) { maxSurplus += v[q] - c[q]; q++; }
      const lo = Math.max(c[q - 1] || 0, v[q] || 0), hi = Math.min(v[q - 1] || 200, c[q] || 200);
      eq = { q, p: (lo + hi) / 2 };
    }
    function newPeriod() {
      period++; surplus = 0;
      active = { b: buyers.map((v, i) => i), s: sellers.map((c, i) => i) };
      book = { bid: null, ask: null }; idle = 0;
    }
    function reset(nb = 40) { makeAgents(nb); trades = []; period = 0; newPeriod(); kpi(); paint(); }
    function step() {
      if (!active.b.length || !active.s.length || idle > 600) { if (period >= 8) { stop(); return; } trades.push({ sep: true }); newPeriod(); return; }
      idle++;
      if (Math.random() < 0.5) {
        const bi = active.b[Math.floor(Math.random() * active.b.length)], bid = rnd(1, buyers[bi]);
        if (!book.bid || bid > book.bid.p) book.bid = { i: bi, p: bid };
      } else {
        const si = active.s[Math.floor(Math.random() * active.s.length)], ask = rnd(sellers[si], 200);
        if (!book.ask || ask < book.ask.p) book.ask = { i: si, p: ask };
      }
      if (book.bid && book.ask && book.bid.p >= book.ask.p) {
        const price = book.bid.p === book.ask.p ? book.bid.p : (Math.random() < 0.5 ? book.bid.p : book.ask.p);
        trades.push({ p: price, period });
        surplus += buyers[book.bid.i] - sellers[book.ask.i];
        active.b = active.b.filter((x) => x !== book.bid.i); active.s = active.s.filter((x) => x !== book.ask.i);
        book = { bid: null, ask: null }; idle = 0;
      }
    }
    function kpi() {
      stage.querySelector("#mkE").textContent = fmt(eq.p, 0);
      const last = [...trades].reverse().find((t) => !t.sep);
      stage.querySelector("#mkL").textContent = last ? fmt(last.p, 0) : "–";
      stage.querySelector("#mkP").textContent = period + " / 8";
      stage.querySelector("#mkF").textContent = maxSurplus ? fmt((surplus / maxSurplus) * 100, 0) + " %" : "–";
    }
    function paint() {
      const H = Math.min(380, Math.max(280, cv.clientWidth * 0.62));
      const { g, w, h } = setupCanvas(cv, H);
      const css = window.OECAPP.cssVar;
      const L = 40, R = w - 12, T = 16, B = h - 30, sy = (p) => B - (p / 160) * (B - T);
      g.clearRect(0, 0, w, h);
      g.font = '500 11px "Geist Mono", monospace'; g.fillStyle = css("--ink-soft"); g.strokeStyle = css("--line"); g.lineWidth = 1;
      for (let p = 0; p <= 160; p += 40) { g.beginPath(); g.moveTo(L, sy(p)); g.lineTo(R, sy(p)); g.stroke(); g.textAlign = "right"; g.fillText(p, L - 6, sy(p) + 4); }
      g.fillStyle = css("--note-soft"); g.fillRect(L, sy(eq.p + 6), R - L, sy(eq.p - 6) - sy(eq.p + 6));
      g.strokeStyle = css("--note"); g.setLineDash([6, 4]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(L, sy(eq.p)); g.lineTo(R, sy(eq.p)); g.stroke(); g.setLineDash([]);
      g.fillStyle = css("--note"); g.textAlign = "right"; g.font = '600 12px Geist, sans-serif'; g.fillText("équilibre théorique", R - 4, sy(eq.p) - 8);
      const n = Math.max(60, trades.length), dx = (R - L) / n;
      trades.forEach((t, i) => {
        const x = L + i * dx;
        if (t.sep) { g.strokeStyle = css("--line"); g.beginPath(); g.moveTo(x, T); g.lineTo(x, B); g.stroke(); return; }
        g.beginPath(); g.arc(x, sy(t.p), 3.2, 0, Math.PI * 2); g.fillStyle = css("--plum"); g.fill();
      });
      g.fillStyle = css("--ink-soft"); g.textAlign = "left"; g.font = '500 11px "Geist Mono", monospace';
      g.fillText("transactions successives →  (un trait = nouvelle séance)", L, h - 10);
    }
    function loop() { if (!running) return; for (let i = 0; i < 6; i++) step(); paint(); kpi(); raf = requestAnimationFrame(loop); }
    function stop() { running = false; cancelAnimationFrame(raf); stage.querySelector("#mkGo").textContent = "Relancer"; paint(); kpi(); }
    stage.querySelector("#mkGo").onclick = () => {
      if (running) return stop();
      if (period >= 8) reset();
      running = true; stage.querySelector("#mkGo").textContent = "Pause"; loop();
    };
    stage.querySelector("#mkShock").onclick = () => { const was = running; stop(); reset(60); if (was) stage.querySelector("#mkGo").click(); };
    stage.querySelector("#mkReset").onclick = () => { stop(); reset(); stage.querySelector("#mkGo").textContent = "Ouvrir le marché"; };
    reset();
    // aperçu : deux séances pré-calculées pour que le graphique ne soit pas vide
    for (let i = 0; i < 1500 && period < 3; i++) step();
    paint(); kpi();
    const onTheme = () => paint(); document.addEventListener("oec-theme", onTheme);
    const onResize = () => paint(); window.addEventListener("resize", onResize);
    wireCredits(stage);
    return () => { running = false; cancelAnimationFrame(raf); document.removeEventListener("oec-theme", onTheme); window.removeEventListener("resize", onResize); };
  }

  /* ========== 5. Tragédie des communs ========== */
  function labCommons(stage) {
    stage.innerHTML = `<div class="lab">
      <div class="stage"><canvas id="lake"></canvas>
        <svg id="lakeChart" viewBox="0 0 560 120" style="margin-top:10px"></svg></div>
      <div class="side">
        <div><p class="eyebrow">Hardin, 1968 · Ostrom, 1990</p><h3 style="margin-top:8px">Le lac des quatre flottes</h3></div>
        <label class="explain" style="display:flex; gap:8px; align-items:center; cursor:pointer"><input type="checkbox" id="ostrom"> <span><b>Règles d’Ostrom</b> : quota de 5 bateaux par flotte décidé ensemble, surveillance mutuelle, amendes graduées reversées aux flottes qui respectent le quota.</span></label>
        ${ctrl("boats", "Vos bateaux cette saison", 0, 10, 1, 5)}
        <button class="btn" id="sail">Partir en mer</button>
        <div style="overflow-x:auto"><table class="mono" id="fleets" style="width:100%; font-size:13px; border-collapse:collapse"></table></div>
        <p class="explain" id="lakeTxt"></p>
        ${credit("ostrom", "Elinor Ostrom")}
      </div></div>`;
    const cv = stage.querySelector("#lake");
    const K = 1000, r = 0.45, q = 0.01, COST = 3, SEASONS = 12;
    let S, season, fleets, hist, over, boats = 5, ostrom = false, fish = [], raf = 0, alive = true, brutus = 8;
    const QUOTA = 5, MAXB = 16;
    const names = [["Vous", "--gold"], ["Brutus · cupide", "--serial"], ["Prudence · sobre", "--note"], ["Le Copieur", "--plum"]];
    function reset() {
      S = 800; season = 0; over = false; hist = [S]; brutus = 8;
      fleets = names.map(([n, c]) => ({ n, c, last: 5, profit: 0, catch: 0, fined: false, fine: 0, perBoat: 0 }));
      fish = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), a: Math.random() * 6.28, v: 0.0006 + Math.random() * 0.0008 }));
      render();
    }
    bindRange(stage, "boats", (v) => (boats = v));
    stage.querySelector("#ostrom").onchange = (e) => { ostrom = e.target.checked; reset(); stage.querySelector("#sail").textContent = "Partir en mer"; };
    stage.querySelector("#sail").onclick = () => {
      if (over) { reset(); stage.querySelector("#sail").textContent = "Partir en mer"; return; }
      const others = fleets.map((f) => f.last);
      /* Sans règles, Brutus ajoute 2 bateaux tant qu’un bateau lui rapporte plus qu’il ne coûte (accès libre, Gordon 1954) */
      if (season > 0 && !ostrom) brutus = fleets[1].perBoat > 0 ? Math.min(MAXB, brutus + 2) : Math.max(1, brutus - 2);
      const copie = Math.round((others[0] + others[1] + others[2]) / 3);
      const plan = [
        boats,
        ostrom ? (fleets[1].fined ? QUOTA : 8) : brutus,
        4,
        ostrom ? Math.min(QUOTA, copie) : copie
      ];
      const perBoat = q * S, totalB = plan.reduce((a, b) => a + b, 0);
      let total = totalB * perBoat; const scale = total > S ? S / total : 1; total *= scale;
      let amendes = 0;
      fleets.forEach((f, i) => {
        f.catch = plan[i] * perBoat * scale; f.fine = 0;
        let p = f.catch - plan[i] * COST;
        if (ostrom) { p -= 1; if (plan[i] > QUOTA) { f.fine = (plan[i] - QUOTA) * (f.fined ? 12 : 6); p -= f.fine; amendes += f.fine; f.fined = true; } }
        f.p = p; f.perBoat = plan[i] ? p / plan[i] : 0; f.last = plan[i]; f.planned = plan[i];
      });
      /* les amendes sont reversées aux flottes qui respectent le quota */
      const sages = fleets.filter((f) => !f.fine).length;
      fleets.forEach((f) => { if (!f.fine && sages) f.p += amendes / sages; f.profit += f.p; });
      S = Math.max(0, S - total); S = S + r * S * (1 - S / K);
      season++; hist.push(S);
      if (season >= SEASONS || S < 15) { over = true; stage.querySelector("#sail").textContent = "Nouvelle partie"; }
      render();
    };
    function render() {
      const tb = stage.querySelector("#fleets");
      tb.innerHTML = `<tr style="color:var(--ink-soft); text-align:right"><th style="text-align:left; font-weight:600; padding:4px 0">Flotte</th><th>Bateaux</th><th>Prise</th><th>Gain cumulé</th></tr>` +
        fleets.map((f) => `<tr style="text-align:right; border-top:1px solid var(--line)"><td style="text-align:left; padding:6px 0"><i style="display:inline-block; width:9px; height:9px; border-radius:50%; background:var(${f.c}); margin-right:6px"></i>${f.n}</td><td>${f.planned ?? "–"}</td><td>${season ? fmt(f.catch, 0) : "–"}</td><td style="color:${f.profit < 0 ? "var(--serial)" : "var(--ink)"}; font-weight:600">${fmt(f.profit, 0)}${f.fine ? ` <span class="pill bad">amende ${f.fine}</span>` : ""}</td></tr>`).join("");
      let t;
      if (!season) t = `Saison 1 sur ${SEASONS}. Stock : <b>${fmt(S, 0)}</b> poissons. ${ostrom ? "Les quatre flottes ont adopté un quota de 5 bateaux. Brutus est tenté d’en sortir 8, Prudence en sort 4, et le Copieur imite la moyenne des autres, dans la limite du quota." : "Brutus commence avec 8 bateaux et en ajoute tant que la pêche lui rapporte. Prudence en sort 4, et le Copieur imite la moyenne des autres."}`;
      else if (!over) t = `Saison ${season} terminée. Il reste <b>${fmt(S, 0)}</b> poissons. ${S < 300 ? "Le stock s’effondre, et chaque bateau rapporte de moins en moins." : S > 600 ? "Le lac se porte bien." : "Le stock s’érode."}`;
      else {
        const rank = [...fleets].sort((a, b) => b.profit - a.profit).findIndex((f) => f.n === "Vous") + 1;
        t = S < 15 ? `<b>Le lac est vide</b> après ${season} saisons. C’est la tragédie de Hardin. Chacun avait intérêt à pêcher plus, et tous y ont perdu. Activez les règles d’Ostrom et rejouez.`
          : `<b>Partie terminée.</b> Stock final : ${fmt(S, 0)} poissons. Les quatre flottes ont gagné ensemble <b>${fmt(fleets.reduce((a, f) => a + f.profit, 0), 0)}</b>. Vous finissez ${rank === 1 ? "1<sup>er</sup>" : rank + "<sup>e</sup>"} sur 4. ${ostrom ? "Avec des règles décidées ensemble et des amendes graduées, même Brutus finit par respecter le quota. C’est la leçon d’Ostrom." : S < 350 ? "Le lac n’est pas vide, mais il est surexploité, au point qu’à la fin un bateau rapporte à peine ce qu’il coûte. C’est la tragédie des communs de Hardin, que les économistes décrivent aussi comme une rente dissipée (Gordon, 1954). Rejouez avec les règles d’Ostrom, en gardant le même nombre de bateaux." : "Rejouez avec les règles d’Ostrom, en gardant le même nombre de bateaux, et comparez le gain total."}`;
      }
      stage.querySelector("#lakeTxt").innerHTML = t;
      const ch = stage.querySelector("#lakeChart");
      const X0 = 40, X1 = 550, sy = (v) => 100 - (v / K) * 85, sx = (i) => X0 + (i / SEASONS) * (X1 - X0);
      ch.innerHTML = `<line x1="${X0}" x2="${X1}" y1="${sy(0)}" y2="${sy(0)}" style="stroke:var(--line)"/><line x1="${X0}" x2="${X1}" y1="${sy(500)}" y2="${sy(500)}" style="stroke:var(--line); stroke-dasharray:3 3"/>
        <text x="${X0 - 6}" y="${sy(500) + 4}" text-anchor="end" class="chart-txt">500</text><text x="${X0 - 6}" y="${sy(1000) + 4}" text-anchor="end" class="chart-txt">1000</text>
        <text x="${X1}" y="${sy(500) + 14}" text-anchor="end" class="chart-txt">pêche durable maximale</text>
        <line x1="${X0}" x2="${X1}" y1="${sy(650)}" y2="${sy(650)}" style="stroke:var(--gold); stroke-dasharray:3 3"/><text x="${X1}" y="${sy(650) - 5}" text-anchor="end" class="chart-txt">gain total maximal</text>
        <polyline points="${hist.map((v, i) => sx(i) + "," + sy(v)).join(" ")}" style="fill:none; stroke:var(--note); stroke-width:2.5"/>
        ${hist.map((v, i) => `<circle cx="${sx(i)}" cy="${sy(v)}" r="3" style="fill:var(--note)"/>`).join("")}
        <text x="${X0}" y="116" class="chart-txt">stock de poissons par saison</text>`;
    }
    function anim() {
      if (!alive) return;
      /* page quittée (simulateur masqué) : on attend qu’il soit de nouveau visible */
      if (cv.clientWidth < 20) { requestAnimationFrame(anim); return; }
      const H = Math.min(300, Math.max(220, cv.clientWidth * 0.5));
      const { g, w, h } = setupCanvas(cv, H), css = window.OECAPP.cssVar;
      const grd = g.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, css("--note-soft")); grd.addColorStop(1, css("--paper-2"));
      g.fillStyle = grd; g.beginPath(); g.ellipse(w / 2, h / 2 + 10, w / 2 - 6, h / 2 - 16, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = css("--note"); g.lineWidth = 1.5; g.stroke();
      const visible = Math.round((S / K) * fish.length);
      g.strokeStyle = css("--note");
      fish.forEach((f, i) => {
        f.a += (Math.random() - 0.5) * 0.2; f.x += Math.cos(f.a) * f.v; f.y += Math.sin(f.a) * f.v;
        const dx = (f.x - 0.5) / 0.42, dy = (f.y - 0.5) / 0.32; if (dx * dx + dy * dy > 1) { const n = Math.hypot(dx, dy); f.a += Math.PI; f.x = 0.5 + (dx / n) * 0.41; f.y = 0.5 + (dy / n) * 0.31; }
        if (i >= visible) return;
        const x = f.x * w, y = f.y * h + 10;
        g.save(); g.translate(x, y); g.rotate(f.a); g.globalAlpha = 0.8;
        g.beginPath(); g.ellipse(0, 0, 6, 2.6, 0, 0, Math.PI * 2); g.fillStyle = css("--note"); g.fill();
        g.beginPath(); g.moveTo(-5, 0); g.lineTo(-10, -3.5); g.lineTo(-10, 3.5); g.closePath(); g.fill();
        g.restore();
      });
      g.globalAlpha = 1;
      fleets.forEach((fl, k) => {
        const n = fl.planned ?? (k === 0 ? boats : 0);
        for (let j = 0; j < n; j++) {
          const ang = (k / 4) * Math.PI * 2 + (j - n / 2) * 0.09 + Math.PI / 4;
          const x = w / 2 + Math.cos(ang) * (w / 2 - 22), y = h / 2 + 10 + Math.sin(ang) * (h / 2 - 30);
          g.fillStyle = css(fl.c); g.beginPath(); g.moveTo(x - 7, y); g.lineTo(x + 7, y); g.lineTo(x + 4, y + 5); g.lineTo(x - 4, y + 5); g.closePath(); g.fill();
          g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 9); g.lineTo(x + 5, y - 3); g.closePath(); g.fill();
        }
      });
      g.fillStyle = css("--ink"); g.font = '600 13px "Geist Mono", monospace'; g.textAlign = "left";
      g.fillText(`Saison ${Math.min(season + 1, SEASONS)}/${SEASONS} · ${fmt(S, 0)} poissons`, 12, 20);
      if (!window.OECAPP.reduced) raf = requestAnimationFrame(anim);
    }
    reset(); anim(); wireCredits(stage);
    return () => { alive = false; cancelAnimationFrame(raf); };
  }

  /* ========== 6. Planche à billets ========== */
  function labMoney(stage) {
    stage.innerHTML = `<div class="lab">
      <div class="stage" style="position:relative">
        <canvas id="rain" style="position:absolute; inset:0; height:100%; pointer-events:none; z-index:0"></canvas>
        <div style="position:relative; z-index:1; display:grid; place-items:center; text-align:center; padding:20px 0 10px">
          <p class="eyebrow">Prix d’un café</p>
          <div id="price" style="font:400 clamp(64px,11vw,120px)/1 var(--f-display); color:var(--serial)">4,00</div>
          <p class="mono muted" id="infl" style="margin-top:6px; background:var(--card); padding:2px 8px; border-radius:6px">inflation : 0 %</p>
        </div>
        <div id="eqn" class="mono" style="position:relative; z-index:1; background:var(--card); border-radius:8px; padding:4px 8px; display:flex; justify-content:center; flex-wrap:wrap; gap:10px; align-items:baseline; font-size:18px; margin:18px 0"></div>
        <svg id="mvpq" viewBox="0 0 560 170" style="position:relative; z-index:1"></svg>
      </div>
      <div class="side">
        <div><p class="eyebrow">Théorie quantitative · Friedman, 1970</p><h3 style="margin-top:8px">La planche à billets</h3></div>
        ${ctrl("mM", "Masse monétaire M", 100, 2000, 10, 200)}
        ${ctrl("mV", "Vitesse de circulation V", 1, 10, 0.5, 5)}
        ${ctrl("mQ", "Production réelle Q", 500, 2000, 50, 1000)}
        <div class="btn-row"><button class="btn small" id="print">Imprimer +50 %</button><button class="btn small ghost" id="mReset">Revenir au départ</button></div>
        <label class="explain" style="display:flex; gap:8px; align-items:center; cursor:pointer"><input type="checkbox" id="slack"> <span><b>Économie en sous-emploi</b> (Keynes) : la production tombe à 800, des usines tournent au ralenti, et le café passe à 5 francs. Tant que ces capacités restent inutilisées, la monnaie supplémentaire stimule d’abord la production plutôt que les prix.</span></label>
        <p class="explain" id="mTxt"></p>
        ${credit("friedman", "Milton Friedman")}
      </div></div>`;
    let M = 200, V = 5, Q = 1000, slack = false, ref = 1;
    const M0 = 200, Q0 = 1000, QCAP = 1600, base = 4;
    const rM = bindRange(stage, "mM", (v) => { M = v; update(); });
    const rV = bindRange(stage, "mV", (v) => { V = v; update(); }, "", 1);
    const rQ = bindRange(stage, "mQ", (v) => { Q = v; update(); });
    /* en sous-emploi, la production tombe à 800 : le café passe à 5 francs, qui devient le prix de référence */
    stage.querySelector("#slack").onchange = (e) => { slack = e.target.checked; if (slack) rQ.set(800); ref = slack ? (M * V) / realQ() / ((M0 * 5) / Q0) : 1; update(); };
    function realQ() { return slack ? Math.min(QCAP, Q * Math.pow(M / M0, 0.8)) : Q; }
    function update() {
      const q = realQ(), P = (M * V) / q, P0 = (M0 * 5) / Q0, ratio = P / P0;
      stage.querySelector("#price").textContent = fmt(base * ratio, 2);
      const vr = ratio / ref; stage.querySelector("#infl").textContent = `depuis le départ (${fmt(base * ref, 2)} francs) : ${vr >= 1 ? "+" : ""}${fmt((vr - 1) * 100, 0)} %`;
      stage.querySelector("#eqn").innerHTML = `<span style="color:var(--note)">M ${M}</span> × <span>V ${fmt(V, 1)}</span> = <span style="color:var(--serial)">P ${fmt(P, 2)}</span> × <span style="color:var(--plum)">Q ${fmt(q, 0)}</span>`;
      const svg = stage.querySelector("#mvpq");
      const bars = [["M", M / 2000, "--note"], ["V", V / 10, "--ink-soft"], ["P", Math.min(1, P / 20), "--serial"], ["Q", q / 2000, "--plum"]];
      svg.innerHTML = bars.map(([n, f, c], i) => `<text x="20" y="${22 + i * 38}" class="chart-ttl">${n}</text><rect x="44" y="${8 + i * 38}" width="500" height="20" rx="4" style="fill:var(--paper-2)"/><rect x="44" y="${8 + i * 38}" width="${Math.max(2, f * 500)}" height="20" rx="4" style="fill:var(${c}); transition:width .4s"/>`).join("");
      /* le texte dépend de ce qui a bougé depuis le départ */
      const fM = M / M0, fV = V / 5, fQ = Q / Q0, pareil = (x) => Math.abs(x - 1) < 0.03;
      const hausse = [fM > 1.03 && "plus de monnaie", fV > 1.03 && "une monnaie qui circule plus vite", fQ < 0.97 && "moins de production"].filter(Boolean);
      const baisse = [fM < 0.97 && "moins de monnaie", fV < 0.97 && "une monnaie qui circule moins vite", fQ > 1.03 && "plus de production"].filter(Boolean);
      const liste = (a) => a.length > 1 ? a.slice(0, -1).join(", ") + " et " + a[a.length - 1] : a[0];
      let t;
      if (slack && q < QCAP) t = `Tant qu’il reste des capacités inutilisées, la monnaie supplémentaire fait surtout monter la production. Les prix bougent peu, et c’est l’argument keynésien. Ce modèle suppose que 1 % de monnaie en plus donne environ 0,8 % de production en plus, jusqu’à ${QCAP}.`;
      else if (slack) t = `Les usines tournent à plein (Q = ${QCAP}). Au-delà, chaque billet imprimé ne fait plus monter que les prix.`;
      else if (ratio > 20) t = `Les prix ont été multipliés par ${fmt(ratio, 0)}. Quand la création monétaire s’emballe à ce point, on parle d’hyperinflation. En Allemagne, un pain coûtait environ 250 marks en janvier 1923 et 200 milliards de marks en novembre. Le Zimbabwe a émis en 2009 un billet de 100 000 milliards de dollars.`;
      else if (ratio > 1.05) t = !pareil(fM) && pareil(fV) && pareil(fQ)
        ? `La production n’a pas bougé, mais la monnaie a augmenté, et les prix montent dans la même proportion. C’est le cœur de la théorie quantitative.`
        : `Les prix montent. En cause, ${liste(hausse.length ? hausse : ["une dépense totale plus forte"])}. La dépense totale (M × V) progresse plus vite que la production (Q).`;
      else if (ratio < 0.95) t = !pareil(fM) && pareil(fV) && pareil(fQ)
        ? `Avec moins de monnaie pour la même production, les prix baissent. C’est la déflation, que Friedman reprochait à la Fed d’avoir laissée s’installer après 1929.`
        : `Les prix baissent. En cause, ${liste(baisse.length ? baisse : ["une dépense totale plus faible"])}. La dépense totale (M × V) progresse moins vite que la production (Q).`;
      else if (pareil(fM) && pareil(fV) && pareil(fQ)) t = `Les prix restent stables, puisque la monnaie croît au rythme de la production. Friedman proposait d’augmenter la masse monétaire de 3 à 5 % par an, quoi qu’il arrive.`;
      else t = `Les prix restent presque stables, car les changements se compensent.${fM > 1.03 && fV < 0.97 ? " La monnaie a augmenté, mais elle circule moins vite, si bien que la dépense totale ne bouge presque pas." : " La dépense totale (M × V) évolue au même rythme que la production (Q)."}`;
      stage.querySelector("#mTxt").innerHTML = t;
    }
    // pluie de billets
    const cv = stage.querySelector("#rain"); let notes = [], raf = 0, alive = true;
    function rain() {
      if (!alive) return;
      const { g, w, h } = setupCanvas(cv, cv.parentElement.clientHeight), css = window.OECAPP.cssVar;
      g.clearRect(0, 0, w, h);
      notes = notes.filter((n) => n.y < h + 30);
      notes.forEach((n) => {
        n.y += n.v; n.x += Math.sin(n.y / 30 + n.p) * 0.8; n.r += n.vr;
        g.save(); g.translate(n.x, n.y); g.rotate(n.r); g.globalAlpha = 0.45;
        g.fillStyle = css("--note-soft"); g.strokeStyle = css("--note"); g.lineWidth = 1;
        g.fillRect(-18, -9, 36, 18); g.strokeRect(-18, -9, 36, 18);
        g.beginPath(); g.arc(0, 0, 5, 0, Math.PI * 2); g.stroke(); g.restore();
      });
      if (notes.length) raf = requestAnimationFrame(rain); else raf = 0;
    }
    stage.querySelector("#print").onclick = () => {
      rM.set(Math.min(2000, Math.round(M * 1.5 / 10) * 10));
      if (!window.OECAPP.reduced) {
        const w = cv.clientWidth;
        for (let i = 0; i < 25; i++) notes.push({ x: Math.random() * w, y: -20 - Math.random() * 200, v: 2 + Math.random() * 3, p: Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.1 });
        if (!raf) raf = requestAnimationFrame(rain);
      }
    };
    stage.querySelector("#mReset").onclick = () => { stage.querySelector("#slack").checked = false; slack = false; ref = 1; rM.set(200); rV.set(5); rQ.set(1000); };
    update(); wireCredits(stage);
    return () => { alive = false; cancelAnimationFrame(raf); };
  }

  /* ========== 7. Dilemme du prisonnier répété ==========
     Les règles, les stratégies et les scores viennent du moteur jeux.js (OEC.jeux.dilemme) ; ici, seulement l’affichage et la saisie. */
  /* Tournoi des stratégies, deuxième mode du simulateur du dilemme du prisonnier (moteur : OEC.jeux.tournoi) */
  function tournoiPD(stage, $) {
    const D = OEC.jeux.dilemme, T = OEC.jeux.tournoi, S = D.STRATEGIES;
    if (!T) return;
    const box = $("#pdTourBox"), regle = { debut: "C", siC: "C", siT: "T" };
    const seg = (r, lab) => `<div class="tn-regle"><span id="tnL-${r}">${lab}</span><div class="sg-seg sg-roles" role="group" aria-labelledby="tnL-${r}" style="grid-template-columns:repeat(2,minmax(0,1fr)); margin:0"><button type="button" data-r="${r}" data-v="C">Coopérer</button><button type="button" data-r="${r}" data-v="T">Trahir</button></div></div>`;
    box.innerHTML = `<p class="sg-q" style="margin-top:0">Choisissez les stratégies qui s’affrontent, puis lancez le tournoi.</p>
      <div class="tn-strats" role="group" aria-label="Stratégies inscrites">${Object.keys(S).map((k) => `<button type="button" data-tn="${k}" aria-pressed="true" title="${S[k].court}">${S[k].nom}</button>`).join("")}<button type="button" id="tnTous" class="tn-tous">Inscrire les six</button></div>
      <fieldset class="tn-compo"><legend>Votre stratégie</legend>
        ${seg("debut", "Premier coup")}${seg("siC", "Si l’autre vient de coopérer")}${seg("siT", "Si l’autre vient de trahir")}
        <label class="tn-case"><input type="checkbox" id="tnRanc"> <span>Rancune, après une première trahison de l’autre, trahir jusqu’au bout</span></label>
        <label class="tn-case"><input type="checkbox" id="tnMoi"> <span>Inscrire votre stratégie au tournoi</span></label>
        <p class="tn-desc" id="tnDesc"></p>
      </fieldset>
      <label class="tn-case"><input type="checkbox" id="tnBruit"> <span>Erreurs, 5 % des coups sont inversés par accident</span></label>
      <button type="button" class="sg-go" id="tnGo" style="width:100%">Lancer le tournoi</button>
      <div class="pd-fin" id="tnRes" tabindex="-1" hidden></div>`;
    const inscrites = () => [...box.querySelectorAll("[data-tn]")].filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.dataset.tn);
    const gentille = (id) => ["donnant", "rancunier", "gentil", "genereux"].includes(id) || (id === "moi" && regle.debut === "C" && regle.siC === "C");
    function maj() {
      const rc = $("#tnRanc").checked;
      if (rc) regle.siT = "T";
      box.querySelectorAll('[data-r="siT"]').forEach((b) => (b.disabled = rc));
      box.querySelectorAll("[data-r]").forEach((b) => b.setAttribute("aria-pressed", String(regle[b.dataset.r] === b.dataset.v)));
      const d = T.decrire(Object.assign({ rancune: $("#tnRanc").checked }, regle));
      $("#tnDesc").textContent = `Votre stratégie ${regle.debut === "C" ? "coopère" : "trahit"} au premier tour, puis ${regle.siC === "C" ? "coopère" : "trahit"} quand l’autre vient de coopérer et ${regle.siT === "C" ? "coopère" : "trahit"} quand il vient de trahir${$("#tnRanc").checked ? ", et trahit jusqu’au bout après une première trahison de l’autre" : ""}.${d ? " Elle " + d + "." : ""}`;
      $("#tnRes").hidden = true;
    }
    function lancer() {
      const liste = inscrites().map((k) => ({ id: k, nom: S[k].nom, jouer: S[k].jouer }));
      if ($("#tnMoi").checked) liste.push({ id: "moi", nom: "Votre stratégie", jouer: T.composee(Object.assign({ rancune: $("#tnRanc").checked }, regle)) });
      const live = $("#pdLive"), res = $("#tnRes");
      if (liste.length < 2) { live.textContent = "Inscrivez au moins deux stratégies."; res.hidden = false; res.innerHTML = `<p>Inscrivez au moins deux stratégies.</p>`; res.focus({ preventScroll: true }); return; }
      const bruit = $("#tnBruit").checked, cl = T.tournoi(liste, { bruit: bruit ? T.BRUIT : 0 }), f2 = (x) => x.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const tt = cl.findIndex((x) => x.id === "traitre"), nbG = cl.findIndex((x) => !gentille(x.id));
      const ttGagne = tt >= 0 && cl[tt].contre.every((c) => c.id === "traitre" || c.gain >= cl.find((x) => x.id === c.id).contre.find((z) => z.id === "traitre").gain);
      const moi = cl.findIndex((x) => x.id === "moi");
      res.innerHTML = `<p><b>Classement</b>, en points par tour${bruit ? ", avec 5 % d’erreurs" : ""}</p>
        <ol class="tn-bars">${cl.map((x) => `<li${x.id === "moi" ? ' class="moi"' : ""}><span>${x.nom}</span><i style="width:${Math.max(2, (x.moyenne / 5) * 100)}%"></i><b>${f2(x.moyenne)}</b></li>`).join("")}</ol>
        <p>${gentille(cl[0].id) ? `Le tournoi est gagné par « ${cl[0].nom.toLowerCase()} », une stratégie qui ne trahit jamais la première.` : `Le tournoi est gagné par « ${cl[0].nom.toLowerCase()} », une stratégie qui peut trahir la première.`}${nbG > 1 ? ` Les ${nbG} premières places reviennent à des stratégies qui ne trahissent jamais les premières.` : ""}${ttGagne && !bruit ? ` « Toujours trahir » ne gagne jamais moins que son adversaire dans une rencontre, et finit pourtant ${tt + 1}<sup>e</sup>. Battre l’autre et gagner beaucoup sont deux choses différentes.` : ""}${moi >= 0 ? ` Votre stratégie finit ${moi + 1 === 1 ? "1<sup>re</sup>" : moi + 1 + "<sup>e</sup>"} sur ${cl.length}.` : ""}</p>
        <p>${bruit ? "Avec des erreurs, une trahison accidentelle peut déclencher une suite de représailles entre deux stratégies qui se vengent. Comparez ce classement au précédent. Selon les stratégies en présence, pardonner aide à sortir des représailles ou expose au contraire à se faire exploiter, et le hasard des erreurs peut séparer deux stratégies presque égales." : "Le classement dépend des stratégies inscrites. Retirez-en une ou ajoutez la vôtre, et il peut changer."} Dans les deux tournois organisés par Robert Axelrod (1980), avec 14 puis 62 programmes envoyés par des chercheurs, c’est donnant-donnant qui l’avait emporté.</p>`;
      res.hidden = false;
      live.textContent = `Tournoi terminé. Premier, ${cl[0].nom}, avec ${f2(cl[0].moyenne)} points par tour.`;
      const r = res.getBoundingClientRect(); if (r.top < 60 || r.top > window.innerHeight - 80) res.scrollIntoView({ block: "start", behavior: "instant" });
      res.focus({ preventScroll: true });
    }
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.tn) { b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); $("#tnRes").hidden = true; return; }
      if (b.dataset.r) { regle[b.dataset.r] = b.dataset.v; maj(); return; }
      if (b.id === "tnTous") { box.querySelectorAll("[data-tn]").forEach((x) => x.setAttribute("aria-pressed", "true")); $("#tnRes").hidden = true; return; }
      if (b.id === "tnGo") lancer();
    });
    ["#tnRanc", "#tnMoi", "#tnBruit"].forEach((s) => $(s).addEventListener("change", maj));
    maj();
    /* passage d’un mode à l’autre : la partie en cours est gardée */
    stage.querySelectorAll("[data-pdmode]").forEach((b) => (b.onclick = () => {
      const t = b.dataset.pdmode === "tournoi";
      stage.querySelectorAll("[data-pdmode]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      $("#pdTourBox").hidden = !t; $("#pdJeuBox").hidden = t; $("#pdSideTour").hidden = !t; $("#pdSideJeu").hidden = t;
      $("#pdEye").textContent = t ? "Axelrod, 1980 et 1984" : "Flood et Dresher, 1950 · Axelrod, 1984";
      $("#pdH").textContent = t ? "Le tournoi des stratégies" : "Coopérer ou trahir ?";
      $("#pdLive").textContent = "";
    }));
  }

  function labPD(stage) {
    const D = OEC.jeux && OEC.jeux.dilemme;
    if (!D) { stage.innerHTML = `<p class="explain">Le jeu n’a pas pu se charger.</p>`; return null; }
    const S = D.STRATEGIES;
    stage.innerHTML = `<div class="lab pd">
      <div class="stage">
        <div class="sg-seg sg-roles" role="group" aria-label="Mode" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button type="button" data-pdmode="jeu" aria-pressed="true">Jouer une partie</button><button type="button" data-pdmode="tournoi" aria-pressed="false">Tournoi des stratégies</button></div>
        <p class="sr-only" role="status" id="pdLive"></p>
        <div id="pdTourBox" hidden></div>
        <div id="pdJeuBox">
        <div class="pd-score"><div><small>Vous</small><b id="pdSv">0</b></div><div class="pd-tour" id="pdTour">Tour 1</div><div><small>Adversaire</small><b id="pdSl">0</b></div></div>
        <div class="pd-hist" id="pdHist" role="group" aria-label="Historique des coups"></div>
        <div class="pd-btns" id="pdBtns"><button type="button" class="pd-b pd-c" id="pdC">Coopérer</button><button type="button" class="pd-b pd-t" id="pdT">Trahir</button></div>
        <div class="pd-fin" id="pdFin" tabindex="-1" hidden></div>
        <div class="pd-matw"><table class="pd-mat" aria-label="Rappel des gains, en points"><tr><th></th><th>Il coopère</th><th>Il trahit</th></tr>
          <tr><th>Vous coopérez</th><td>3 et 3</td><td>0 et 5</td></tr><tr><th>Vous trahissez</th><td>5 et 0</td><td>1 et 1</td></tr></table></div>
        </div>
      </div>
      <div class="side">
        <div><p class="eyebrow" id="pdEye">Flood et Dresher, 1950 · Axelrod, 1984</p><h3 style="margin-top:8px" id="pdH">Coopérer ou trahir ?</h3></div>
        <div id="pdSideJeu">
        <p class="explain">Vous jouez plusieurs tours contre un adversaire dont vous ignorez la stratégie. À chaque tour, vous choisissez en même temps que lui, sans connaître son coup. Le premier chiffre de chaque case du tableau est votre gain, le second le sien.</p>
        <div class="ctrl"><label for="pdAdv">Adversaire</label><select id="pdAdv" class="pd-sel"><option value="">Tiré au sort et caché</option>${Object.keys(S).map((k) => `<option value="${k}">${S[k].nom}</option>`).join("")}</select></div>
        <label class="explain" style="display:flex; gap:8px; align-items:center; cursor:pointer"><input type="checkbox" id="pdAnnonce"> <span>Annoncer le nombre de tours (10). Sinon, le nombre de tours reste caché jusqu’à la fin.</span></label>
        <button class="btn" id="pdNew">Nouvelle partie</button>
        <div class="explain" id="pdTxt"></div>
        </div>
        <div id="pdSideTour" hidden><p class="explain">Chaque stratégie rencontre toutes les autres, et une copie d’elle-même, sur 200 tours. Chaque rencontre est jouée cinq fois. Le score est le gain moyen par tour, de 0 à 5 points. Inscrivez aussi votre propre stratégie, en quatre règles.</p></div>
      </div></div>`;
    const $ = (s) => stage.querySelector(s);
    tournoiPD(stage, $);
    let etat;
    const mot = (c) => (c === "C" ? "coopère" : "trahit");
    const tuile = (c, vous) => `<span class="pd-x ${c === "C" ? "c" : "t"}" title="${vous ? "Vous" : "Adversaire"} : ${mot(c)}" aria-hidden="true">${c === "C" ? "C" : "T"}</span>`;
    function nouvelle() {
      etat = D.nouvellePartie({ adversaire: $("#pdAdv").value || null, annonce: $("#pdAnnonce").checked, tours: $("#pdAnnonce").checked ? 10 : null });
      render();
    }
    function render(apresCoup) {
      const n = etat.moi.length, total = etat.annonce || etat.fini ? " sur " + etat.tours : "";
      $("#pdSv").textContent = etat.scoreMoi; $("#pdSl").textContent = etat.scoreLui;
      $("#pdTour").textContent = etat.fini ? "Partie terminée" : `Tour ${n + 1}${total}`;
      $("#pdHist").innerHTML = n ? `<div><small>Vous</small>${etat.moi.map((c) => tuile(c, true)).join("")}<span class="sr-only">${etat.moi.map((c, i) => `tour ${i + 1}, vous ${mot(c) === "coopère" ? "coopérez" : "trahissez"}`).join(", ")}</span></div>
        <div><small>Lui</small>${etat.lui.map((c) => tuile(c, false)).join("")}<span class="sr-only">${etat.lui.map((c, i) => `tour ${i + 1}, il ${mot(c)}`).join(", ")}</span></div>`
        : `<p class="muted" style="margin:0; font-size:14px">Vos coups et les siens s’afficheront ici, tour après tour.</p>`;
      $("#pdBtns").hidden = etat.fini;
      const choisi = $("#pdAdv").value;
      if (!n) { $("#pdFin").hidden = true; $("#pdLive").textContent = ""; $("#pdTxt").innerHTML = choisi ? `Votre adversaire joue « ${S[choisi].nom.toLowerCase()} ». Il ${S[choisi].court}.` : "Votre adversaire suit l’une de six stratégies simples. À vous de la deviner en jouant."; return; }
      const d = etat.lui[n - 1], m = etat.moi[n - 1];
      const dernier = `Au dernier tour, vous avez ${m === "C" ? "coopéré" : "trahi"} et votre adversaire a ${d === "C" ? "coopéré" : "trahi"}.`;
      if (!etat.fini) {
        $("#pdTxt").innerHTML = dernier;
        $("#pdLive").textContent = `${dernier} Vous avez ${etat.scoreMoi} points, lui ${etat.scoreLui}.`;
        return;
      }
      const s = S[etat.adversaire], alt = D.sinon(etat), max = etat.tours * 3, pt = (x) => x + (x > 1 ? " points" : " point");
      $("#pdTxt").innerHTML = dernier;
      $("#pdLive").textContent = "";
      $("#pdFin").innerHTML = `<p><b>Partie terminée.</b> Votre adversaire jouait « <b>${s.nom.toLowerCase()}</b> ». Il ${s.court}. Vous avez gagné <b>${pt(etat.scoreMoi)}</b>, lui <b>${etat.scoreLui}</b>. Si vous aviez coopéré tous les deux à chaque tour, chacun aurait eu ${max}.</p>
        <p>Face au même adversaire, avec le même hasard :</p>
        <ul class="pd-alt">${alt.map((a) => `<li>${a.label}, vous ${pt(a.vous)}, lui ${a.lui}</li>`).join("")}</ul>
        <p>Comparez votre total à ces trois conduites, pas à celui de votre adversaire. Ce qui compte, c’est ce que vous avez gagné, pas de l’avoir battu.</p>
        <button type="button" class="btn pd-rejouer" id="pdAgain">Rejouer</button>`;
      $("#pdFin").hidden = false;
      $("#pdAgain").onclick = () => { nouvelle(); const b = $("#pdC"); if (b) b.focus({ preventScroll: true }); const st = $(".stage"); if (st && st.getBoundingClientRect().top < 0) st.scrollIntoView({ block: "start", behavior: "instant" }); };
      if (apresCoup) {
        const fin = $("#pdFin"), r = fin.getBoundingClientRect();
        if (r.top < 60 || r.top > window.innerHeight - 80) fin.scrollIntoView({ block: "start", behavior: "instant" });
        fin.focus({ preventScroll: true });
      }
    }
    $("#pdC").onclick = () => { etat = D.jouer(etat, "C"); render(true); };
    $("#pdT").onclick = () => { etat = D.jouer(etat, "T"); render(true); };
    $("#pdNew").onclick = nouvelle;
    $("#pdAdv").addEventListener("change", nouvelle); $("#pdAdv").addEventListener("input", nouvelle);   /* « input » sert aux expériences guidées */
    $("#pdAnnonce").onchange = nouvelle;
    nouvelle();
    return null;
  }

  /* ========== 8. Jeux de stratégie : concours de beauté, ultimatum, coordination, bien public, poule mouillée, enchère du dollar ==========
     Les règles et les calculs viennent de jeux.js (OEC.jeux.beaute, .ultimatum, .coordination, .bienPublic, .poule, .enchere).
     Les joueurs simulés sont fixes (sans hasard), pour que chaque expérience donne toujours le même résultat. */
  function labStrat(stage) {
    const J = OEC.jeux || {};
    if (!J.beaute || !J.ultimatum || !J.coordination || !J.bienPublic || !J.poule || !J.enchere) { stage.innerHTML = `<p class="explain">Les jeux n’ont pas pu se charger.</p>`; return null; }
    const NOMS = { beaute: "Concours de beauté", ultimatum: "Ultimatum", coordination: "Coordination", bienpublic: "Bien public", poule: "Poule mouillée", enchere: "Enchère du dollar" };
    const EYEBROW = { beaute: "Keynes, 1936 · Nagel, 1995", ultimatum: "Güth, Schmittberger et Schwarze, 1982", coordination: "Schelling, 1960", bienpublic: "Ledyard, 1995 · Fehr et Gächter, 2000", poule: "Russell, 1959 · Schelling, 1960", enchere: "Shubik, 1971" };
    const TITRE = { beaute: "Deviner ce que les autres devinent", ultimatum: "Partager ou tout perdre", coordination: "Se retrouver sans se parler", bienpublic: "Le pot commun", poule: "Céder ou foncer ?", enchere: "Payer plus cher que le billet" };
    const EXPL = {
      beaute: "Écrivez un nombre entre 0 et 100. Le gagnant est celui qui s’approche le plus des deux tiers de la moyenne de tous les nombres, le vôtre compris. Vous jouez contre 24 joueurs simulés, en trois manches.",
      ultimatum: "Un joueur propose de partager 10 points. L’autre accepte, et chacun garde sa part, ou refuse, et personne ne gagne rien. Choisissez votre rôle. Comme proposeur, vous voyez ce que feraient 10 répondants simulés.",
      coordination: "Cinq questions, sans se concerter. Vous gagnez si vous répondez comme votre partenaire. Pour chaque réponse, vous voyez combien de 30 partenaires simulés ont fait le même choix que vous.",
      bienpublic: "Vous jouez en groupe de quatre, avec trois joueurs simulés. À chaque manche, chacun reçoit 10 points et en verse une partie dans un pot commun. Le pot est doublé, puis partagé à parts égales. À partir de la manche 6, chacun peut sanctionner les autres après avoir vu les versements.",
      poule: "Deux conducteurs foncent l’un vers l’autre. Chacun choisit en même temps de céder ou de foncer. Celui qui cède perd la face, mais si personne ne cède, les deux perdent gros. Avec l’engagement, on peut annoncer « je fonce » avant l’autre, sans retour possible.",
      enchere: "On met aux enchères un billet de 10 points, par pas de 1 point. Le gagnant paie sa mise et reçoit le billet. Le deuxième paie aussi sa mise, mais ne reçoit rien. Votre adversaire s’est fixé une limite secrète, révélée à la fin." };
    stage.innerHTML = `<div class="lab pd sg">
      <div class="stage">
        <div class="sg-seg" role="group" aria-label="Choisir un jeu">${Object.keys(NOMS).map((k) => `<button type="button" data-sg="${k}" aria-pressed="false">${NOMS[k]}</button>`).join("")}</div>
        <div id="sgBoard"></div>
        <p class="sr-only" role="status" id="sgLive"></p>
        <div class="pd-fin" id="sgFin" tabindex="-1" hidden></div>
      </div>
      <div class="side">
        <div><p class="eyebrow" id="sgEye"></p><h3 style="margin-top:8px" id="sgTitre"></h3></div>
        <p class="explain" id="sgExpl"></p>
        <button class="btn" id="sgNew">Nouvelle partie</button>
        <div class="explain" id="sgTxt"></div>
      </div></div>`;
    const $ = (s) => stage.querySelector(s);
    const fmt1 = (x) => x.toLocaleString("fr-CH", { maximumFractionDigits: 1 });
    const pt = (x) => fmt1(x) + (Math.abs(x) >= 2 ? " points" : " point");
    let jeu = "beaute", etat = null, role = "proposeur", bpSanc = [0, 0, 0];
    const pouleOpt = { adv: "", eng: false }, enOpt = { adv: "" };
    const live = (t) => ($("#sgLive").textContent = t);
    function finir(html, apresCoup) {
      const fin = $("#sgFin");
      fin.innerHTML = html + `<button type="button" class="btn pd-rejouer" id="sgAgain">Rejouer</button>`;
      fin.hidden = false; live("");
      $("#sgAgain").onclick = () => { nouvelle(); const st = $(".stage"); if (st && st.getBoundingClientRect().top < 0) st.scrollIntoView({ block: "start", behavior: "instant" }); const f = $("#sgBoard button, #sgBoard input"); if (f) f.focus({ preventScroll: true }); };
      if (apresCoup) { const r = fin.getBoundingClientRect(); if (r.top < 60 || r.top > window.innerHeight - 80) fin.scrollIntoView({ block: "start", behavior: "instant" }); fin.focus({ preventScroll: true }); }
    }
    function choisir(k) {
      jeu = k;
      stage.querySelectorAll("[data-sg]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.sg === k)));
      $("#sgEye").textContent = EYEBROW[k]; $("#sgTitre").textContent = TITRE[k]; $("#sgExpl").textContent = EXPL[k];
      nouvelle();
    }
    function nouvelle() {
      $("#sgFin").hidden = true; $("#sgFin").innerHTML = ""; live("");
      if (jeu === "beaute") etat = J.beaute.nouvellePartie();
      if (jeu === "ultimatum") etat = J.ultimatum.nouvellePartie({ role });
      if (jeu === "coordination") etat = J.coordination.nouvellePartie();
      if (jeu === "bienpublic") { etat = J.bienPublic.nouvellePartie(); bpSanc = [0, 0, 0]; }
      if (jeu === "poule") etat = J.poule.nouvellePartie({ adversaire: pouleOpt.adv || null, engagement: pouleOpt.eng });
      if (jeu === "enchere") etat = J.enchere.nouvellePartie({ adversaire: enOpt.adv || null });
      render(false);
    }

    /* ----- Concours de beauté ----- */
    function points(t) {
      /* largeur du dessin = largeur réelle à l’écran, pour que le texte reste à 15 px sur téléphone */
      const B = $("#sgBoard"), W = Math.max(260, Math.min(700, Math.round((B && B.clientWidth) || 600))), H = 70, x = (v) => 16 + (v / 100) * (W - 32);
      const pts = t.autres.map((v) => `<circle cx="${x(v)}" cy="34" r="6" style="fill:var(--ink-soft); opacity:.55"/>`).join("");
      return `<svg class="sg-dots" viewBox="0 0 ${W} ${H}" role="img" aria-label="Les nombres des joueurs simulés, le vôtre et la cible, sur une règle de 0 à 100">
        <line x1="16" x2="${W - 16}" y1="34" y2="34" style="stroke:var(--line)"/>${pts}
        <line x1="${x(t.cible)}" x2="${x(t.cible)}" y1="14" y2="54" style="stroke:var(--gold); stroke-width:3"/>
        <circle cx="${x(t.moi)}" cy="34" r="9" style="fill:var(--note)"/>
        <text x="16" y="66" style="font-size:15px">0</text><text x="${W - 16}" y="66" text-anchor="end" style="font-size:15px">100</text>
        <text x="${Math.min(W - 60, Math.max(60, x(t.cible)))}" y="12" text-anchor="middle" style="font-size:15px; fill:var(--gold)">cible ${fmt1(t.cible)}</text></svg>`;
    }
    function renderBeaute(apresCoup) {
      const n = etat.tours.length, B = $("#sgBoard");
      B.innerHTML = `<div class="pd-score"><div><small>Manche</small><b>${Math.min(n + 1, etat.manches)}</b></div><div class="pd-tour">${etat.fini ? "Partie terminée" : "sur " + etat.manches}</div><div><small>Manches gagnées</small><b>${etat.tours.filter((t) => t.gagne).length}</b></div></div>
        ${etat.fini ? "" : `<div class="sg-saisie" style="margin-top:12px"><label for="sgNum">Votre nombre, de 0 à 100<input class="sg-num" id="sgNum" type="number" inputmode="numeric" min="0" max="100" step="1" placeholder="0 à 100" aria-describedby="sgErr"></label><button type="button" class="sg-go" id="sgGo" disabled>Jouer</button></div><p class="sg-err" id="sgErr" aria-live="off"></p>`}
        ${n ? `<div class="sg-hist">${etat.tours.map((t, i) => `<p>Manche ${i + 1}. Vous ${t.moi}, moyenne ${fmt1(t.moyenne)}, cible ${fmt1(t.cible)}${t.gagne ? ", <b>vous gagnez</b>" : `, nombre gagnant ${t.meilleur}`}.</p>`).join("")}</div>${points(etat.tours[n - 1])}` : ""}`;
      const go = $("#sgGo");
      if (go) {
        const inp = $("#sgNum");
        const valide = () => { const s = inp.value.trim(), v = Number(s.replace(",", ".")); return s !== "" && isFinite(v) && v >= 0 && v <= 100; };
        const maj = () => { const ok = valide(); go.disabled = !ok; $("#sgErr").textContent = inp.value.trim() && !ok ? "Écrivez un nombre entre 0 et 100." : ""; };
        const jouerX = () => { if (!valide()) { maj(); live("Écrivez un nombre entre 0 et 100."); return; } etat = J.beaute.jouer(etat, inp.value.replace(",", ".")); render(true); };
        inp.addEventListener("input", maj); go.onclick = jouerX; inp.addEventListener("keydown", (e) => { if (e.key === "Enter") jouerX(); });
      }
      if (!n) { $("#sgTxt").innerHTML = "Pensez aux autres joueurs. Que vont-ils écrire, et que pensent-ils que vous allez écrire ?"; return; }
      const t = etat.tours[n - 1];
      const dernier = `Manche ${n}. La moyenne est de ${fmt1(t.moyenne)}, donc la cible est de ${fmt1(t.cible)}. ${t.gagne ? "Vous êtes le plus proche." : `Vous étiez à ${fmt1(t.ecart)} de la cible.`}`;
      $("#sgTxt").innerHTML = dernier;
      if (!etat.fini) { live(dernier); if (apresCoup) { const i = $("#sgNum"); if (i) i.focus({ preventScroll: true }); } return; }
      finir(`<p><b>Partie terminée.</b> De manche en manche, la cible baisse, ${etat.tours.map((x) => fmt1(x.cible)).join(", puis ")}. Les joueurs simulés anticipent de zéro à trois étapes, à la manière des niveaux de raisonnement décrits par les chercheurs. Niveau 0, environ 50. Niveau 1, les deux tiers de 50, environ 33. Niveau 2, environ 22. Ces joueurs sont une illustration, pas une mesure.</p>
        <p>Si chacun pousse le raisonnement jusqu’au bout, tout le monde écrit 0, le seul équilibre du jeu. En pratique, la première manche est loin de 0, et c’est en rejouant que les nombres descendent. Gagner, ce n’est pas trouver la réponse « juste », c’est deviner jusqu’où les autres raisonnent.</p>`, apresCoup);
    }

    /* ----- Ultimatum ----- */
    function renderUltimatum(apresCoup) {
      const n = etat.tours.length, B = $("#sgBoard"), U = J.ultimatum;
      const roleBtns = `<div class="sg-seg sg-roles" role="group" aria-label="Votre rôle" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button type="button" data-role="proposeur" aria-pressed="${role === "proposeur"}">Vous proposez</button><button type="button" data-role="repondant" aria-pressed="${role === "repondant"}">Vous répondez</button></div>`;
      const total = etat.tours.reduce((s, t) => s + (role === "proposeur" ? t.gainMoyen : t.gain), 0);
      let corps = "";
      if (!etat.fini && role === "proposeur") corps = `<p class="sg-q">Manche ${n + 1} sur ${etat.manches}. Sur 10 points, combien offrez-vous à l’autre ?</p><div class="sg-offres">${Array.from({ length: 11 }, (_, o) => `<button type="button" data-offre="${o}" aria-label="Offrir ${o} point${o > 1 ? "s" : ""} sur 10">${o}</button>`).join("")}</div>`;
      if (!etat.fini && role === "repondant") { const o = U.offreSuivante(etat); corps = `<p class="sg-q">Manche ${n + 1} sur ${etat.manches}. On vous offre <b>${o} point${o > 1 ? "s" : ""}</b> sur 10, l’autre garde ${10 - o}.</p><div class="pd-btns"><button type="button" class="pd-b pd-c" id="sgOui">Accepter</button><button type="button" class="pd-b pd-t" id="sgNon">Refuser</button></div>`; }
      const hist = n ? `<div class="sg-hist">${etat.tours.map((t, i) => role === "proposeur"
        ? `<p>Manche ${i + 1}. Vous offrez ${t.offre}. ${t.oui} répondants sur 10 acceptent. Gain moyen ${pt(t.gainMoyen)}.</p>`
        : `<p>Manche ${i + 1}. Offre de ${t.offre}, vous ${t.accepte ? "acceptez" : "refusez"}, vous gagnez ${pt(t.gain)}.</p>`).join("")}</div>` : "";
      B.innerHTML = `${roleBtns}<div class="pd-score"><div><small>Vos points</small><b>${fmt1(total)}</b></div><div class="pd-tour">${etat.fini ? "Partie terminée" : "Manche " + (n + 1)}</div><div><small>Manches</small><b>${n}</b></div></div>${corps}${hist}`;
      B.querySelectorAll("[data-role]").forEach((b) => (b.onclick = () => { role = b.dataset.role; nouvelle(); }));
      B.querySelectorAll("[data-offre]").forEach((b) => (b.onclick = () => { etat = U.jouer(etat, +b.dataset.offre); render(true); }));
      if ($("#sgOui")) { $("#sgOui").onclick = () => { etat = U.jouer(etat, true); render(true); }; $("#sgNon").onclick = () => { etat = U.jouer(etat, false); render(true); }; }
      if (!n) { $("#sgTxt").innerHTML = role === "proposeur" ? "Un répondant qui ne pense qu’à son gain accepterait même 1 point, puisque c’est mieux que rien. Et vous, à sa place, que feriez-vous ?" : "Refuser vous coûte des points, mais en fait aussi perdre à l’autre. Que faites-vous face à une offre que vous trouvez injuste ?"; return; }
      const t = etat.tours[n - 1];
      const dernier = role === "proposeur" ? `Vous avez offert ${t.offre}. ${t.oui} répondants simulés sur 10 acceptent, votre gain moyen est de ${pt(t.gainMoyen)}.` : `Vous avez ${t.accepte ? "accepté" : "refusé"} une offre de ${t.offre}.`;
      $("#sgTxt").innerHTML = dernier;
      if (!etat.fini) { live(dernier); if (apresCoup) { const b = $("#sgBoard [data-offre], #sgOui"); if (b) b.focus({ preventScroll: true }); } return; }
      if (role === "proposeur") {
        const meilleur = Array.from({ length: 11 }, (_, o) => ({ o, g: (10 - o) * U.repondants(o, 10) / 10 })).reduce((m, x) => (x.g > m.g ? x : m));
        finir(`<p><b>Partie terminée.</b> Sur ${etat.manches} manches, vos gains moyens cumulés font ${pt(total)}.</p>
          <p>Avec ces répondants simulés, l’offre la plus rentable en moyenne est de ${meilleur.o} points, pour un gain moyen de ${pt(meilleur.g)}. Une offre trop basse est souvent refusée, une offre généreuse coûte cher. Ces répondants sont une illustration, pas une mesure.</p>
          <p>La théorie qui ne retient que le gain prévoit une offre minimale, acceptée faute de mieux. En laboratoire, les offres les plus fréquentes se situent entre 40 et 50 % de la somme, et les offres basses sont souvent refusées. Si les vrais proposeurs offrent souvent un peu plus que l’offre la plus rentable, c’est par prudence face au refus, et souvent par souci d’équité.</p>`, apresCoup);
      } else {
        const refus = etat.tours.filter((t) => !t.accepte), perdu = refus.reduce((s, t) => s + t.offre, 0);
        finir(`<p><b>Partie terminée.</b> Vous avez gagné ${pt(total)}. ${refus.length ? `En refusant ${refus.length} offre${refus.length > 1 ? "s" : ""}, vous avez renoncé à ${pt(perdu)}, et privé l’autre de sa part.` : "Vous avez tout accepté, comme le prévoit la théorie qui ne retient que le gain."}</p>
          <p>Refuser une offre basse coûte au répondant, mais punit le proposeur. Beaucoup de gens le font quand même, ce qui suggère que l’équité compte à côté du gain, du moins quand la somme en jeu reste modeste. C’est aussi pour cela que les proposeurs offrent rarement très peu.</p>`, apresCoup);
      }
    }

    /* ----- Coordination ----- */
    function renderCoordination(apresCoup) {
      const n = etat.tours.length, B = $("#sgBoard"), C = J.coordination, Q = C.QUESTIONS;
      const score = etat.tours.reduce((s, t) => s + t.part, 0);
      const q = !etat.fini ? Q[n] : null;
      B.innerHTML = `<div class="pd-score"><div><small>Question</small><b>${Math.min(n + 1, Q.length)}</b></div><div class="pd-tour">${etat.fini ? "Partie terminée" : "sur " + Q.length}</div><div><small>Accord moyen</small><b>${n ? Math.round((score / n) * 100) + "%" : "–"}</b></div></div>
        ${q ? `<p class="sg-q">${q.q}</p><div class="sg-opts">${q.o.map((o, i) => `<button type="button" data-opt="${i}">${o}</button>`).join("")}</div>` : ""}
        ${n ? `<div class="sg-hist">${etat.tours.map((t, i) => { const qq = Q[i]; return qq.compatible ? `<p>${i + 1}. Vous demandez ${qq.o[t.choix]}. ${t.pareil} partenaires sur ${t.sur} ont fait une demande compatible avec la vôtre.</p>` : `<p>${i + 1}. Vous, « ${qq.o[t.choix]} ». ${t.pareil} partenaires sur ${t.sur} ont fait le même choix.</p>`; }).join("")}</div>` : ""}`;
      B.querySelectorAll("[data-opt]").forEach((b) => (b.onclick = () => { etat = C.jouer(etat, +b.dataset.opt); render(true); }));
      if (!n) { $("#sgTxt").innerHTML = "Il n’y a pas de bonne réponse en soi. La bonne réponse est celle que l’autre choisira aussi."; return; }
      const t = etat.tours[n - 1], qq = Q[n - 1];
      const dernier = qq.compatible
        ? `${t.pareil} partenaires simulés sur ${t.sur} ont fait une demande qui, ajoutée à vos ${qq.o[t.choix]}, ne dépasse pas 100. Leur demande la plus fréquente était ${qq.o[t.plusFrequent]}.`
        : `${t.pareil} partenaires simulés sur ${t.sur} ont aussi choisi « ${qq.o[t.choix]} ». Leur choix le plus fréquent était « ${qq.o[t.plusFrequent]} ».`;
      $("#sgTxt").innerHTML = dernier;
      if (!etat.fini) { live(dernier); if (apresCoup) { const b = $("#sgBoard [data-opt]"); if (b) b.focus({ preventScroll: true }); } return; }
      finir(`<p><b>Partie terminée.</b> En moyenne, ${Math.round((score / n) * 100)} % des partenaires simulés vous auraient fait gagner, en répondant comme vous ou, pour le partage, par une demande compatible. Si chacun avait répondu au hasard, la chance de tomber d’accord serait d’une sur deux pour pile ou face, et d’une sur dix pour le nombre.</p>
        <p>À la question du partage, il suffit que les deux demandes ne dépassent pas 100. Demander 30 ou 40 est plus sûr, mais rapporte moins. Le partage égal attire parce que chacun pense que l’autre y pensera aussi.</p>
        <p>Thomas Schelling a montré en 1960 que les gens tombent d’accord bien plus souvent que par hasard, en choisissant une réponse qui paraît évidente à tous, un « point focal ». Dans ses petites enquêtes, menées en anglais, la plupart choisissaient « face » (heads, qui vient en premier dans « heads or tails »), presque tous midi, et une majorité le guichet d’information de la gare Grand Central à New York. Les partenaires simulés imitent ce comportement. Leurs réponses sont une illustration, pas une mesure.</p>`, apresCoup);
    }

    /* ----- Bien public ----- */
    const NOMS_BP = ["Vous", "Joueur A", "Joueur B", "Joueur C"];
    const sommeL = (l) => l.reduce((a, b) => a + b, 0);
    function barresBP() {
      /* versement moyen des trois autres, manche par manche ; largeur du dessin = largeur réelle, texte à 15 px */
      const B = $("#sgBoard"), W = Math.max(260, Math.min(700, Math.round((B && B.clientWidth) || 600))), H = 160, n = etat.manches, X0 = 8, w = (W - 16) / n, f = 15;
      const yb = H - 26, h = 92, y = (v) => yb - (v / 10) * h, ecrit = (v) => (w < 40 ? String(Math.round(v)) : fmt1(v));
      const sep = X0 + etat.sans * w;
      let s = `<line x1="8" x2="${W - 8}" y1="${yb}" y2="${yb}" style="stroke:var(--line)"/>
        <line x1="${sep}" x2="${sep}" y1="4" y2="${yb}" style="stroke:var(--ink-soft); stroke-dasharray:4 4"/>
        <text x="${sep - 6}" y="15" text-anchor="end" style="font-size:${f}px">sans</text><text x="${sep + 6}" y="15" style="font-size:${f}px">avec sanctions</text>`;
      etat.tours.forEach((t, i) => {
        const m = (t.c[1] + t.c[2] + t.c[3]) / 3, x = X0 + i * w + w * 0.16, bw = w * 0.68;
        s += `<rect x="${x}" y="${y(m)}" width="${bw}" height="${Math.max(1, (m / 10) * h)}" rx="3" style="fill:var(--note)"/><text x="${x + bw / 2}" y="${y(m) - 5}" text-anchor="middle" style="font-size:${f}px">${ecrit(m)}</text>`;
      });
      for (let i = 0; i < n; i++) s += `<text x="${X0 + i * w + w / 2}" y="${H - 7}" text-anchor="middle" style="font-size:${f}px">${i + 1}</text>`;
      return `<p class="bp-leg">Versement moyen des trois autres joueurs, sur 10 points, manche par manche</p><svg class="sg-dots" viewBox="0 0 ${W} ${H}" role="img" aria-label="Versement moyen des trois autres joueurs, manche par manche : ${etat.tours.map((t, i) => `manche ${i + 1}, ${fmt1((t.c[1] + t.c[2] + t.c[3]) / 3)}`).join(", ")}">${s}</svg>`;
    }
    function detailBP(t, i) {
      const pot = sommeL(t.c) * 2, part = pot / 4;
      const donne = t.s ? sommeL(t.s[0]) : 0, recu = t.s ? t.s.reduce((a, l) => a + l[0], 0) : 0;
      return `Manche ${i + 1}. Vous ${t.c[0]}, A ${t.c[1]}, B ${t.c[2]}, C ${t.c[3]}. Le pot doublé fait ${fmt1(pot)}, chacun en reçoit ${fmt1(part)}.${donne ? ` Vos sanctions vous coûtent ${pt(donne)}.` : ""}${recu ? ` Vous recevez ${recu} point${recu > 1 ? "s" : ""} de sanction, soit ${pt(3 * recu)} en moins.` : ""} ${t.s ? ` Points de sanction reçus, vous ${recu}${recu ? " (" + [1, 2, 3].filter((k) => t.s[k][0]).map((k) => `de ${"ABC"[k - 1]} ${t.s[k][0]}`).join(", ") + ")" : ""}, ${[1, 2, 3].map((k) => `${"ABC"[k - 1]} ${t.s.reduce((a, l) => a + l[k], 0)}`).join(", ")}.` : ""} Votre gain, ${pt(t.g[0])}.`;
    }
    function renderBienPublic(apresCoup) {
      const n = etat.tours.length, B = $("#sgBoard"), P = J.bienPublic, att = etat.attente;
      const total = etat.tours.reduce((s, t) => s + t.g[0], 0), sanc = !etat.fini && P.avecSanctions(etat, n);
      let corps = "";
      if (!etat.fini && !att) corps = `<p class="sg-q">Manche ${n + 1} sur ${etat.manches}, ${sanc ? "<b>avec sanctions</b>" : "sans sanctions"}. Sur vos 10 points, combien versez-vous au pot ?</p><div class="sg-offres">${Array.from({ length: 11 }, (_, v) => `<button type="button" data-bp="${v}" aria-label="Verser ${v} point${v > 1 ? "s" : ""}">${v}</button>`).join("")}</div>`;
      if (att) corps = `<p class="sg-q">Manche ${n + 1}, voici les versements. Vous avez versé <b>${att.c[0]}</b>. Chaque point de sanction vous coûte 1 point et en retire 3 au joueur sanctionné.</p>
        <div class="bp-sanc">${[1, 2, 3].map((k) => `<div class="bp-l"><span id="bpN${k}">${NOMS_BP[k]} a versé <b>${att.c[k]}</b>. Points de sanction :</span><div class="sg-seg sg-roles" role="group" aria-labelledby="bpN${k}" style="grid-template-columns:repeat(3,minmax(0,1fr)); margin:0">${[0, 1, 2].map((p) => `<button type="button" data-sk="${k - 1}" data-sp="${p}" aria-pressed="${bpSanc[k - 1] === p}">${p}</button>`).join("")}</div></div>`).join("")}</div>
        <button type="button" class="sg-go" id="bpValider" style="width:100%; margin-top:10px">Valider</button>`;
      const der = etat.tours[n - 1];
      B.innerHTML = `<div class="pd-score"><div><small>Vos points</small><b>${fmt1(total)}</b></div><div class="pd-tour">${etat.fini ? "Partie terminée" : "Manche " + (n + 1) + " sur " + etat.manches}</div><div><small>Pot doublé</small><b>${der ? fmt1(sommeL(der.c) * 2) : "–"}</b></div></div>${corps}
        ${der ? `<div class="sg-hist"><p>${detailBP(der, n - 1)}</p></div>${barresBP()}` : ""}`;
      B.querySelectorAll("[data-bp]").forEach((b) => (b.onclick = () => { etat = P.contribuer(etat, +b.dataset.bp); bpSanc = [0, 0, 0]; render(true); }));
      B.querySelectorAll("[data-sp]").forEach((b) => (b.onclick = () => {
        const k = +b.dataset.sk; bpSanc[k] = +b.dataset.sp;
        B.querySelectorAll(`[data-sk="${k}"]`).forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.sp === bpSanc[k])));
      }));
      if ($("#bpValider")) $("#bpValider").onclick = () => { etat = P.sanctionner(etat, bpSanc); bpSanc = [0, 0, 0]; render(true); };
      if (att) { $("#sgTxt").innerHTML = "Choisissez vos sanctions, de 0 à 2 points par joueur, puis validez. Vous pouvez aussi ne sanctionner personne."; live(`Versements de la manche ${n + 1}. Vous ${att.c[0]}, A ${att.c[1]}, B ${att.c[2]}, C ${att.c[3]}. Choisissez vos sanctions.`); if (apresCoup) { const b = $("#sgBoard [data-sp]"); if (b) b.focus({ preventScroll: true }); } return; }
      if (!n) { $("#sgTxt").innerHTML = "Si chacun verse ses 10 points, chacun repart avec 20. Mais chaque point que vous versez ne vous rend que 0,5 point. Que faites-vous ?"; return; }
      const dernier = detailBP(der, n - 1);
      $("#sgTxt").innerHTML = dernier;
      if (!etat.fini) { live(dernier); if (apresCoup) { const b = $("#sgBoard [data-bp]"); if (b) b.focus({ preventScroll: true }); } return; }
      const moy = (t) => (t.c[1] + t.c[2] + t.c[3]) / 3, T = etat.tours, alt = P.sinon(etat);
      finir(`<p><b>Partie terminée.</b> Vous avez gagné ${pt(total)}. Les joueurs simulés étaient A, « ${P.PROFILS[0].nom.toLowerCase()} », qui ${P.PROFILS[0].court} ; B, « ${P.PROFILS[1].nom.toLowerCase()} », qui ${P.PROFILS[1].court} ; C, « ${P.PROFILS[2].nom.toLowerCase()} », qui ${P.PROFILS[2].court}.</p>
        <p>Sans sanctions, le versement moyen des trois autres est passé de ${fmt1(moy(T[0]))} à la manche 1 à ${fmt1(moy(T[etat.sans - 1]))} à la manche ${etat.sans}. Avec les sanctions, il atteint ${fmt1(moy(T[T.length - 1]))} à la dernière manche.</p>
        <p>Face aux mêmes joueurs, sans jamais sanctionner :</p>
        <ul class="pd-alt">${alt.map((a) => `<li>${a.label}, vous ${pt(a.vous)}, le groupe ${pt(a.groupe)}</li>`).join("")}</ul>
        <p>Sur une manche, garder ses points rapporte toujours plus que les verser, quoi que fassent les autres. C’est la tentation du passager clandestin. Pourtant, si tous versent tout, chacun repart avec 20 points au lieu de 10. Ces joueurs simulés sont une illustration, pas une mesure. En laboratoire, les versements commencent souvent autour de 40 à 60 % de la dotation, puis s’érodent de manche en manche (Ledyard, 1995). Quand on peut sanctionner, même à ses frais, ils remontent nettement (Fehr et Gächter, 2000).</p>`, apresCoup);
    }

    /* ----- Poule mouillée ----- */
    function renderPoule(apresCoup) {
      const P = J.poule, n = etat.moi.length, B = $("#sgBoard"), lui1 = P.annonceLui(etat);
      const verbe = (c) => (c === "C" ? "cédé" : "foncé");
      const tuile = (c, e) => `<span class="pd-x ${c === "C" ? "c" : "t"}${e ? " eng" : ""}" aria-hidden="true">${c}</span>`;
      B.innerHTML = `<div class="pg-opts"><div class="ctrl"><label for="pgAdv">Adversaire</label><select id="pgAdv" class="pd-sel"><option value="">Tiré au sort et caché</option>${Object.keys(P.PROFILS).map((k) => `<option value="${k}"${pouleOpt.adv === k ? " selected" : ""}>${P.PROFILS[k].nom}</option>`).join("")}</select></div>
          <label class="tn-case"><input type="checkbox" id="pgEng"${pouleOpt.eng ? " checked" : ""}> <span>Permettre l’engagement</span></label></div>
        <div class="pd-score"><div><small>Vous</small><b>${fmt1(etat.scoreMoi)}</b></div><div class="pd-tour">${etat.fini ? "Partie terminée" : `Manche ${n + 1} sur ${etat.tours}`}</div><div><small>Adversaire</small><b>${fmt1(etat.scoreLui)}</b></div></div>
        ${n ? `<div class="pd-hist" role="group" aria-label="Historique des coups"><div><small>Vous</small>${etat.moi.map((c, i) => tuile(c, etat.engage[i] === "moi")).join("")}<span class="sr-only">${etat.moi.map((c, i) => `manche ${i + 1}, vous ${c === "C" ? "cédez" : etat.engage[i] === "moi" ? "vous engagez et foncez" : "foncez"}`).join(", ")}</span></div>
          <div><small>Lui</small>${etat.lui.map((c, i) => tuile(c, etat.engage[i] === "lui")).join("")}<span class="sr-only">${etat.lui.map((c, i) => `manche ${i + 1}, il ${c === "C" ? "cède" : etat.engage[i] === "lui" ? "s’engage et fonce" : "fonce"}`).join(", ")}</span></div></div>` : ""}
        ${!etat.fini && lui1 ? `<p class="pg-annonce">Votre adversaire annonce qu’il fonce. Il a jeté son volant par la fenêtre et ne peut plus revenir en arrière.</p>` : ""}
        ${etat.fini ? "" : `<div class="pd-btns" style="margin-top:12px"><button type="button" class="pd-b pd-c" id="pgC">Céder</button><button type="button" class="pd-b pd-t" id="pgF">Foncer</button>${etat.engagement && !lui1 ? `<button type="button" class="pd-b pg-e" id="pgE">M’engager à foncer</button>` : ""}</div>`}
        <div class="pd-matw"><table class="pd-mat" aria-label="Rappel des gains, en points. Le premier chiffre est votre gain."><tr><th></th><th>Il cède</th><th>Il fonce</th></tr><tr><th>Vous cédez</th><td>3 et 3</td><td>1 et 5</td></tr><tr><th>Vous foncez</th><td>5 et 1</td><td>−4 et −4</td></tr></table></div>`;
      const adv = $("#pgAdv"), eng = $("#pgEng");
      const changer = () => { pouleOpt.adv = adv.value; pouleOpt.eng = eng.checked; nouvelle(); };
      adv.addEventListener("change", changer); adv.addEventListener("input", changer); eng.addEventListener("change", changer);
      [["#pgC", "C"], ["#pgF", "F"], ["#pgE", "E"]].forEach(([s, c]) => { const b = $(s); if (b) b.onclick = () => { etat = P.jouer(etat, c); render(true); }; });
      if (!n) {
        const ch = pouleOpt.adv;
        $("#sgTxt").innerHTML = (ch ? `Votre adversaire joue « ${P.PROFILS[ch].nom.toLowerCase()} ». Il ${P.PROFILS[ch].court}.` : "Votre adversaire suit l’une de quatre stratégies simples, révélée à la fin.") + (etat.engagement ? " Vous pouvez vous engager à foncer avant de jouer. Votre adversaire le voit." : "");
        return;
      }
      const m = etat.moi[n - 1], l = etat.lui[n - 1], e = etat.engage[n - 1];
      const dernier = `Manche ${n}. ${e === "moi" ? "Vous avez annoncé que vous fonciez" : `Vous avez ${verbe(m)}`}, votre adversaire a ${e === "lui" ? "foncé, comme il l’avait annoncé" : verbe(l)}.${m === "F" && l === "F" ? " Collision, chacun perd 4 points." : ""}`;
      $("#sgTxt").innerHTML = dernier;
      if (!etat.fini) { live(`${dernier} Vous avez ${fmt1(etat.scoreMoi)} points, lui ${fmt1(etat.scoreLui)}.`); if (apresCoup) { const b = $("#pgC"); if (b) b.focus({ preventScroll: true }); } return; }
      const s = P.PROFILS[etat.adversaire], alt = P.sinon(etat), col = etat.moi.filter((c, i) => c === "F" && etat.lui[i] === "F").length;
      finir(`<p><b>Partie terminée.</b> Votre adversaire jouait « <b>${s.nom.toLowerCase()}</b> ». Il ${s.court}. Vous avez ${pt(etat.scoreMoi)}, lui ${pt(etat.scoreLui)}. ${col ? `Il y a eu ${col} collision${col > 1 ? "s" : ""}.` : "Il n’y a eu aucune collision."}</p>
        <p>Face au même adversaire, avec le même hasard :</p>
        <ul class="pd-alt">${alt.map((a) => `<li>${a.label}, vous ${pt(a.vous)}, lui ${pt(a.lui)}</li>`).join("")}</ul>
        <p>Ce jeu a deux équilibres où chacun joue toujours le même coup. Dans chacun d’eux, un joueur cède et l’autre fonce. Chacun voudrait être celui qui fonce, et si les deux s’obstinent, c’est la collision. Celui qui s’engage le premier, de façon visible et irrévocable, pousse l’autre à céder. Thomas Schelling (1960) a montré que se lier les mains peut donner un avantage. Mais deux engagements qui se croisent mènent droit à la collision.</p>`, apresCoup);
    }

    /* ----- Enchère du dollar ----- */
    function renderEnchere(apresCoup) {
      const E = J.enchere, B = $("#sgBoard"), haut = Math.max(etat.miseMoi, etat.miseLui);
      B.innerHTML = `<div class="ctrl" style="margin-bottom:12px"><label for="enAdv">Adversaire</label><select id="enAdv" class="pd-sel"><option value="">Tiré au sort et caché</option>${Object.keys(E.PROFILS).map((k) => `<option value="${k}"${enOpt.adv === k ? " selected" : ""}>${E.PROFILS[k].nom}</option>`).join("")}</select></div>
        <div class="pd-score"><div><small>Votre mise</small><b>${etat.miseMoi}</b></div><div class="pd-tour">Billet de ${E.VALEUR} points</div><div><small>Sa mise</small><b>${etat.miseLui}</b></div></div>
        ${etat.fini ? "" : `<p class="sg-q">${!etat.meneur ? "Personne n’a encore misé. La première mise est de 1 point." : `Il mène avec ${etat.miseLui} points. Si vous abandonnez, vous payez quand même votre mise de ${pt(etat.miseMoi)}.`}</p>
          <div class="pd-btns"><button type="button" class="pd-b pd-c" id="enPlus">Miser ${haut + 1}</button><button type="button" class="pd-b pd-t" id="enStop">${etat.meneur ? "Abandonner" : "Ne pas miser"}</button></div>`}
        ${etat.mises.length ? `<div class="sg-hist"><p>Mises, dans l’ordre : ${etat.mises.map((m) => (m.qui === "moi" ? "vous " : "lui ") + m.m).join(", ")}.</p></div>` : ""}`;
      const adv = $("#enAdv"), changer = () => { enOpt.adv = adv.value; nouvelle(); };
      adv.addEventListener("change", changer); adv.addEventListener("input", changer);
      if ($("#enPlus")) { $("#enPlus").onclick = () => { etat = E.jouer(etat, "encherir"); render(true); }; $("#enStop").onclick = () => { etat = E.jouer(etat, "abandonner"); render(true); }; }
      if (!etat.mises.length) { $("#sgTxt").innerHTML = enOpt.adv ? `Votre adversaire est « ${E.PROFILS[enOpt.adv].nom.toLowerCase()} ». Il ${E.PROFILS[enOpt.adv].court}.` : "Le billet vaut 10 points. Jusqu’où monteriez-vous ?"; return; }
      if (!etat.fini) {
        const dernier = `Vous avez misé ${etat.miseMoi}, il relance à ${etat.miseLui}.${etat.miseLui >= E.VALEUR ? " Les mises dépassent maintenant la valeur du billet." : ""}`;
        $("#sgTxt").innerHTML = dernier; live(dernier);
        if (apresCoup) { const b = $("#enPlus"); if (b) b.focus({ preventScroll: true }); }
        return;
      }
      const s = E.PROFILS[etat.adversaire], moi = etat.gagnant === "moi";
      $("#sgTxt").innerHTML = moi ? `Vous emportez le billet pour ${etat.miseMoi} points.` : `Votre adversaire emporte le billet pour ${etat.miseLui} points.`;
      finir(`<p><b>Enchère terminée.</b> ${moi ? `Vous emportez le billet de 10 points pour ${pt(etat.miseMoi)}, soit un gain de ${pt(etat.gainMoi)}. Votre adversaire paie sa mise de ${pt(etat.miseLui)} sans rien recevoir.` : `Votre adversaire emporte le billet pour ${pt(etat.miseLui)}. ${etat.miseMoi ? `Vous payez votre mise de ${pt(etat.miseMoi)} sans rien recevoir.` : "Vous ne payez rien."}`} Le vendeur encaisse ${pt(etat.encaisse)} pour un billet qui en vaut 10.</p>
        <p>Votre adversaire était « <b>${s.nom.toLowerCase()}</b> ». Il ${s.court}.</p>
        <p>À chaque relance, le calcul semble raisonnable. Celui qui est deuxième perd sa mise s’il abandonne, alors qu’une mise de plus pourrait lui faire gagner le billet. Mais l’autre fait le même calcul, et les mises peuvent monter au-delà de la valeur du billet. Ce qui est déjà payé ne revient pas, quoi qu’on fasse ensuite. C’est un coût irrécupérable, et il ne devrait pas guider la décision suivante. Martin Shubik, qui a décrit ce jeu en 1971, notait que les enchères dépassent souvent la valeur du billet. Les guerres d’usure et les projets qu’on n’ose plus arrêter suivent la même pente.</p>`, apresCoup);
    }

    function render(apresCoup) {
      if (jeu === "beaute") renderBeaute(apresCoup);
      if (jeu === "ultimatum") renderUltimatum(apresCoup);
      if (jeu === "coordination") renderCoordination(apresCoup);
      if (jeu === "bienpublic") renderBienPublic(apresCoup);
      if (jeu === "poule") renderPoule(apresCoup);
      if (jeu === "enchere") renderEnchere(apresCoup);
    }
    stage.querySelectorAll("[data-sg]").forEach((b) => (b.onclick = () => choisir(b.dataset.sg)));
    $("#sgNew").onclick = nouvelle;
    choisir("beaute");
    return null;
  }

  const LABS = [
    { t: "Offre et demande", s: "Pourquoi les prix bougent", f: labSD },
    { t: "Multiplicateur", s: "L’effet d’une dépense publique", f: labMult },
    { t: "Avantage comparatif", s: "Pourquoi commercer", f: labRicardo },
    { t: "Marché émergent", s: "Un marché sans chef d’orchestre", f: labMarket },
    { t: "Tragédie des communs", s: "Le lac partagé", f: labCommons },
    { t: "Planche à billets", s: "Monnaie et inflation", f: labMoney },
    { t: "Dilemme du prisonnier", s: "Une partie, ou un tournoi", f: labPD },
    { t: "Jeux de stratégie", s: "Six jeux de quelques minutes", f: labStrat }
  ];
  let courant = 0;
  function show(i) {
    courant = i;
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    document.querySelectorAll("#labTabs .tab").forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
    const tabs = document.getElementById("labTabs"), on = tabs && tabs.children[i];
    if (on && (on.offsetLeft < tabs.scrollLeft || on.offsetLeft + on.offsetWidth > tabs.scrollLeft + tabs.clientWidth)) tabs.scrollLeft = on.offsetLeft - 8;
    const stage = document.getElementById("labStage"), G = OEC.labGuide && OEC.labGuide.list[i];
    /* mode d’emploi : la question et la lecture au-dessus, les expériences à côté du graphique, l’essentiel en dessous */
    stage.innerHTML = (G ? OEC.labGuide.top(G) : "") + `<div class="lab-body"></div>` + (G ? OEC.labGuide.end(G) : "");
    const body = stage.querySelector(".lab-body");
    cleanup = LABS[i].f(body) || null;
    if (G) OEC.labGuide.mount(body, G);
  }
  window.OECLABS = {
    show,
    again: () => show(courant),
    init() {
      if (this.pret) return;
      this.pret = true;
      const tabs = document.getElementById("labTabs");
      LABS.forEach((l, i) => {
        /* un lien par simulateur (#simulateur-…) : il s’ouvre aussi dans un nouvel onglet */
        const b = document.createElement("a");
        b.className = "tab"; b.setAttribute("role", "tab"); if (OEC.labIds) b.href = "#simulateur-" + OEC.labIds[i];
        b.innerHTML = `<b>${l.t}</b><small>${l.s}</small>`;
        b.onclick = (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); e.stopPropagation(); show(i); if (window.OECAPP && window.OECAPP.sousAdresse && OEC.labIds) window.OECAPP.sousAdresse("simulateur-" + OEC.labIds[i]); };
        tabs.appendChild(b);
      });
      show(0);
    }
  };
})();
