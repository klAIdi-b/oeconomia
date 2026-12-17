/* Œconomia — carte des idées : réseau des notions, économistes, dossiers, controverses, grands tournants et situations.
   Chargé à la demande (chargement.js) avec carte-donnees.js, généré par outils/generer-carte.js.
   La logique (voisins, couronne, recherche) est séparée de l’affichage (SVG et panneau) : OEC.carteLogique. */
(function () {
  "use strict";
  const D = OEC.carte;
  const TYPES = [["Notions", "Notion"], ["Économistes", "Économiste"], ["Questions et controverses", "Question ou controverse"], ["Histoire", "Grand tournant ou crise"], ["Quotidien", "Situation du quotidien"], ["Actualité", "Fiche d’actualité décodée"]];
  const FIL_MAX = 5, PAR_GROUPE = 6;

  /* ---------- Logique, sans document ---------- */
  const N = D.n.map((x, i) => ({ i, t: x[0], nom: x[1], cle: x[2], x: D.p[i][0], y: D.p[i][1], v: [], vf: [] }));
  D.l.forEach(([a, b, f]) => { N[a][f ? "vf" : "v"].push(b); N[b][f ? "vf" : "v"].push(a); });
  const PAR_CLE = {}; N.forEach((n) => (PAR_CLE[n.cle] = n));
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, " ");
  const L = {
    noeuds: N,
    parCle: (cle) => PAR_CLE[cle] || null,
    voisins: (n, filiations) => (filiations ? n.v.concat(n.vf) : n.v.slice()),
    degre: (n) => n.v.length,
    /* les plus reliés, comme points de départ */
    centraux: (k) => N.slice().sort((a, b) => b.v.length - a.v.length || a.nom.localeCompare(b.nom, "fr")).slice(0, k),
    /* couronne : le nœud au centre, ses voisins visibles sur un cercle, triés par type puis par nom ; les autres repoussés au loin */
    couronne(n, visibles, filiations) {
      const vs = L.voisins(n, filiations).filter((i) => visibles(N[i])).sort((a, b) => N[a].t - N[b].t || N[a].nom.localeCompare(N[b].nom, "fr"));
      const R = Math.max(150, vs.length * 7), E = 1.55, pos = {};   /* ellipse plus large que haute : les étiquettes sont horizontales */
      vs.forEach((i, k) => { const a = -Math.PI / 2 + (2 * Math.PI * k) / vs.length, r = vs.length > 24 && k % 2 ? R * 0.84 : R; pos[i] = [n.x + E * r * Math.cos(a), n.y + r * Math.sin(a)]; });
      N.forEach((m) => { if (m === n || pos[m.i]) return; const dx = m.x - n.x, dy = m.y - n.y, d = Math.hypot(dx, dy) || 1, f = (E * R + 160 + d * 0.6) / d; pos[m.i] = [n.x + dx * f, n.y + dy * f]; });
      pos[n.i] = [n.x, n.y];
      return { vs, R, E, pos };
    },
    /* recherche tolérante aux accents : début du nom d’abord, puis début d’un mot, puis n’importe où */
    chercher(q, max) {
      const v = norm(q).trim(); if (v.length < 2) return [];
      const score = (n) => { const s = norm(n.nom); return s.startsWith(v) ? 0 : (" " + s).includes(" " + v) ? 1 : s.includes(v) ? 2 : 9; };
      return N.map((n) => [score(n), n]).filter((x) => x[0] < 9).sort((a, b) => a[0] - b[0] || b[1].v.length - a[1].v.length).slice(0, max || 8).map((x) => x[1]);
    }
  };
  OEC.carteLogique = L;

  /* ---------- Affichage ---------- */
  const A = window.OECAPP || {};
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const FORME = (t, r) => t === 2 ? `<rect class="fo" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" rx="1.5"/>`
    : t === 3 ? `<path class="fo" d="M0 ${-r * 1.2}L${r * 1.1} ${r * 0.8}L${-r * 1.1} ${r * 0.8}Z"/>`
    : t === 4 ? `<rect class="fo" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" rx="${r * 0.5}"/>`
    : t === 5 ? `<path class="fo" d="M0 ${-r * 1.25}L${r * 1.25} 0L0 ${r * 1.25}L${-r * 1.25} 0Z"/>` : `<circle class="fo" r="${r}"/>`;
  const PICTO = (t) => `<svg class="ct-picto k${t}" viewBox="-7 -7 14 14" width="12" height="12" aria-hidden="true">${FORME(t, 4.5)}</svg>`;
  const actifs = new Set([0, 1, 2, 3, 4, 5]);
  let filiations = false, sel = null, fil = [], ouverts = new Set(), T = { k: 1, x: 0, y: 0 }, el = {}, pret = false;
  const visible = (n) => actifs.has(n.t);
  const rayon = (n) => 4 + Math.sqrt(n.v.length) * 1.4;
  const TOP = new Set(L.centraux(12).map((n) => n.i));

  function init() {
    if (pret) return;
    const sec = document.getElementById("carte"); if (!sec) return;
    el = { sec, svg: $("#ctSvg", sec), vue: $("#ctVue", sec), liens: $("#ctLiens", sec), noeuds: $("#ctNoeuds", sec), pan: $("#ctPanneau", sec), filtres: $("#ctFiltres", sec), q: $("#ctQ", sec), res: $("#ctRes", sec) };
    $("#ctCompte", sec).textContent = `${N.length} pages, ${D.l.filter((x) => !x[2]).length} liens.`;
    el.liens.innerHTML = D.l.map(([a, b, f], k) => `<line class="ct-l${f ? " f" : ""}" data-k="${k}"/>`).join("");
    el.noeuds.innerHTML = N.map((n) => `<g class="ct-n k${n.t}" data-i="${n.i}"><title>${esc(n.nom)}</title><circle class="ct-hit" r="${rayon(n)}"/>${FORME(n.t, rayon(n))}<text>${esc(n.nom)}</text></g>`).join("");
    el.lignes = [...el.liens.children]; el.groupes = [...el.noeuds.children];
    el.filtres.innerHTML = TYPES.map((t, k) => `<button type="button" class="chip ct-chip" aria-pressed="true" data-k="${k}">${PICTO(k)}${t[0]} <span class="ct-nb">${N.filter((n) => n.t === k).length}</span></button>`).join("")
      + `<button type="button" class="chip ct-chip" aria-pressed="false" id="ctFil">Qui a influencé qui</button>`;
    el.filtres.addEventListener("click", filtrer);
    el.noeuds.addEventListener("click", (e) => { const g = e.target.closest(".ct-n"); if (g) choisir(N[+g.dataset.i], true); });
    el.pan.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]"); if (b) { choisir(N[+b.dataset.i], true); haut(); return; }
      const t = e.target.closest("button[data-tous]"); if (t) { ouverts.add(+t.dataset.tous); panneau(); }
    });
    el.q.addEventListener("input", suggerer);
    el.q.addEventListener("keydown", (e) => { if (e.key === "Enter") { const r = L.chercher(el.q.value, 1)[0]; if (r) { e.preventDefault(); choisir(r, true); fermerRes(); el.q.value = ""; haut(); } } if (e.key === "Escape") fermerRes(); });
    el.res.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) { choisir(N[+b.dataset.i], true); fermerRes(); el.q.value = ""; haut(); } });
    $("#ctZp", sec).onclick = () => zoom(1.3); $("#ctZm", sec).onclick = () => zoom(1 / 1.3); $("#ctZ0", sec).onclick = () => ensemble(true);
    el.svg.addEventListener("wheel", (e) => { e.preventDefault(); const r = el.svg.getBoundingClientRect(); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    /* glisser d’un doigt (ou à la souris), pincer à deux doigts pour zoomer */
    let drag = null; const doigts = new Map(); let pince = null;
    const ecart = () => { const [a, b] = [...doigts.values()]; return [Math.hypot(a[0] - b[0], a[1] - b[1]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
    el.svg.addEventListener("pointerdown", (e) => {
      doigts.set(e.pointerId, [e.clientX, e.clientY]);
      if (doigts.size === 2) { drag = null; pince = ecart(); return; }
      if (e.target.closest(".ct-n")) return; drag = [e.clientX - T.x, e.clientY - T.y]; el.svg.classList.add("glisse");
    });
    window.addEventListener("pointermove", (e) => {
      if (doigts.has(e.pointerId)) doigts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pince && doigts.size === 2) { const p = ecart(), r = el.svg.getBoundingClientRect(); zoom(p[0] / pince[0], p[1] - r.left, p[2] - r.top); T.x += p[1] - pince[1]; T.y += p[2] - pince[2]; appliquer(); pince = p; return; }
      if (drag) { T.x = e.clientX - drag[0]; T.y = e.clientY - drag[1]; appliquer(); }
    });
    const lacher = (e) => { doigts.delete(e.pointerId); if (doigts.size < 2) pince = null; drag = null; if (el.svg) el.svg.classList.remove("glisse"); };
    window.addEventListener("pointerup", lacher); window.addEventListener("pointercancel", lacher);
    el.svg.addEventListener("keydown", (e) => {
      const pas = 60, m = { ArrowLeft: [pas, 0], ArrowRight: [-pas, 0], ArrowUp: [0, pas], ArrowDown: [0, -pas] }[e.key];
      if (m) { T.x += m[0]; T.y += m[1]; appliquer(); e.preventDefault(); }
      else if (e.key === "+" || e.key === "=") zoom(1.3); else if (e.key === "-") zoom(1 / 1.3); else if (e.key === "0") ensemble(true);
    });
    window.addEventListener("resize", () => { if (document.body.dataset.view === "carte" && el.svg.getBoundingClientRect().width) { if (sel) cadrer(sel, false); else ensemble(false); } });
    placer(N.map((n) => [n.x, n.y]));
    pret = true;
  }

  function placer(pos) {
    el.groupes.forEach((g, i) => { g.setAttribute("transform", `translate(${pos[i][0].toFixed(1)},${pos[i][1].toFixed(1)})`); });
    el.lignes.forEach((l) => { const [a, b] = D.l[l.dataset.k]; l.setAttribute("x1", pos[a][0].toFixed(1)); l.setAttribute("y1", pos[a][1].toFixed(1)); l.setAttribute("x2", pos[b][0].toFixed(1)); l.setAttribute("y2", pos[b][1].toFixed(1)); });
    el.pos = pos;
  }
  const appliquer = () => { el.vue.setAttribute("transform", `translate(${T.x.toFixed(1)},${T.y.toFixed(1)}) scale(${T.k.toFixed(4)})`); el.vue.style.setProperty("--k", T.k); etiquettes(); };
  const animer = () => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; el.svg.classList.add("anim"); clearTimeout(animer.t); animer.t = setTimeout(() => el.svg.classList.remove("anim"), 450); };
  function zoom(f, cx, cy) { const r = el.svg.getBoundingClientRect(); cx = cx == null ? r.width / 2 : cx; cy = cy == null ? r.height / 2 : cy; const k = Math.min(6, Math.max(0.2, T.k * f)); f = k / T.k; T.x = cx - (cx - T.x) * f; T.y = cy - (cy - T.y) * f; T.k = k; appliquer(); }
  function ensemble(reinit) {
    if (reinit && sel) { sel = null; animer(); placer(N.map((n) => [n.x, n.y])); marquer(); panneau(); if (A.sousAdresse) A.sousAdresse("carte"); }
    const r = el.svg.getBoundingClientRect(); if (!r.width) return;
    const vis = N.filter(visible), xs = vis.map((n) => el.pos[n.i][0]), ys = vis.map((n) => el.pos[n.i][1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    T.k = Math.min((r.width - 80) / (x1 - x0 || 1), (r.height - 80) / (y1 - y0 || 1)); T.x = r.width / 2 - (T.k * (x0 + x1)) / 2; T.y = r.height / 2 - (T.k * (y0 + y1)) / 2; appliquer();
  }
  function cadrer(n, anim) {
    const r = el.svg.getBoundingClientRect(); if (!r.width) return;
    const R = el.couronne.R, E = el.couronne.E, bord = Math.min(185, r.width * 0.2);
    T.k = Math.min(2.2, Math.max(0.2, Math.min((r.width / 2 - bord) / (E * R), (r.height / 2 - 34) / R))); T.x = r.width / 2 - n.x * T.k; T.y = r.height / 2 - n.y * T.k;
    if (anim) animer(); appliquer();
  }
  /* étiquettes : taille fixe à l’écran ; dans la vue d’ensemble, les plus reliés ; en couronne, le nœud et ses voisins */
  function etiquettes() {
    const seuil = Math.max(6, 22 / T.k), vs = sel ? new Set(el.couronne.vs) : null;
    /* vue d’ensemble : les plus reliés d’abord, une étiquette qui en chevaucherait une autre est omise */
    const libre = new Set();
    if (!sel) {
      const boites = [];
      N.filter((n) => visible(n) && (TOP.has(n.i) || n.v.length >= seuil)).sort((a, b) => b.v.length - a.v.length).forEach((n) => {
        const x = el.pos[n.i][0] * T.k + rayon(n) * T.k + 3, y = el.pos[n.i][1] * T.k - 8, w = n.nom.length * 6.6, b = [x, y, x + w, y + 16];
        if (!boites.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) { boites.push(b); libre.add(n.i); }
      });
    }
    el.groupes.forEach((g, i) => {
      const n = N[i], t = g.lastChild, montre = sel ? i === sel.i || vs.has(i) : libre.has(i);
      t.style.display = montre ? "" : "none"; if (!montre) return;
      if (sel && i === sel.i) { t.setAttribute("x", 0); t.setAttribute("y", rayon(n) + 22 / T.k); t.setAttribute("text-anchor", "middle"); }
      else if (sel) { const gauche = el.pos[i][0] < sel.x - 1; t.setAttribute("x", gauche ? -(rayon(n) + 4) : rayon(n) + 4); t.setAttribute("y", 4 / T.k); t.setAttribute("text-anchor", gauche ? "end" : "start"); }
      else { t.setAttribute("x", rayon(n) + 3); t.setAttribute("y", 4 / T.k); t.setAttribute("text-anchor", "start"); }
    });
  }
  function marquer() {
    const vs = sel ? new Set([sel.i, ...el.couronne.vs]) : null;
    el.svg.classList.toggle("choix", !!sel);
    el.groupes.forEach((g, i) => { const n = N[i]; g.style.display = visible(n) ? "" : "none"; g.classList.toggle("dim", !!vs && !vs.has(i)); g.classList.toggle("sel", !!sel && i === sel.i); });
    el.lignes.forEach((l) => { const [a, b, f] = D.l[l.dataset.k]; l.style.display = visible(N[a]) && visible(N[b]) && (!f || filiations) ? "" : "none"; l.classList.toggle("on", !!sel && (a === sel.i || b === sel.i)); });
  }
  function choisir(n, adresse) {
    if (!n) return;
    if (!visible(n)) { actifs.add(n.t); majFiltres(); }
    sel = n; ouverts = new Set();
    fil = [n.i, ...fil.filter((i) => i !== n.i)].slice(0, FIL_MAX);
    el.couronne = L.couronne(n, visible, filiations);
    animer(); placer(N.map((m) => el.couronne.pos[m.i])); marquer(); cadrer(n, false); panneau();
    if (adresse && A.sousAdresse) A.sousAdresse("carte-" + n.cle);
  }
  const groupe = (k, ids, ferme) => {
    const l = ids.filter((i) => N[i].t === k); if (!l.length) return "";
    const plein = !ferme || ouverts.has(k) || l.length <= PAR_GROUPE + 1, vus = plein ? l : l.slice(0, PAR_GROUPE);
    return `<div class="ct-g"><h3>${PICTO(k)}${TYPES[k][0]} <span class="ct-nb">${l.length}</span></h3><ul>${vus.map((i) => `<li><button type="button" data-i="${i}">${esc(N[i].nom)}</button></li>`).join("")}</ul>${plein ? "" : `<button type="button" class="ct-tous" data-tous="${k}">Voir les ${l.length}</button>`}</div>`;
  };
  function panneau() {
    const filHtml = fil.length > 1 ? `<nav class="ct-filvu" aria-label="Déjà vus sur la carte"><span>Déjà vus</span>${fil.slice(1).map((i) => `<button type="button" data-i="${i}">${esc(N[i].nom)}</button>`).join("")}</nav>` : "";
    if (!sel) {
      el.pan.innerHTML = `<p class="eyebrow">Mode d’emploi</p><h2>Choisir un point de départ</h2><p class="ct-aide">Chaque point est une page du site, chaque trait un lien entre deux pages. Choisir un point affiche ses voisins. On avance ensuite de proche en proche, puis on ouvre la page voulue.</p>`
        + `<div class="ct-g"><h3>Les plus reliés</h3><ul>${L.centraux(12).map((n) => `<li><button type="button" data-i="${n.i}">${PICTO(n.t)}${esc(n.nom)}</button></li>`).join("")}</ul></div>`;
      return;
    }
    const vs = el.couronne.vs;
    el.pan.innerHTML = `<p class="eyebrow">${TYPES[sel.t][1]} · ${vs.length} lien${vs.length > 1 ? "s" : ""}</p><h2 tabindex="-1">${esc(sel.nom)}</h2>`
      + `<a class="btn ct-ouvrir" href="#${sel.cle}">Ouvrir la page</a>${filHtml}`
      + TYPES.map((t, k) => groupe(k, vs, true)).join("")
      + `<p class="ct-retour"><button type="button" class="ct-tous" id="ctEns">Revenir à la vue d’ensemble</button></p>`;
    const b = $("#ctEns", el.pan); if (b) b.onclick = () => ensemble(true);
  }
  function majFiltres() { el.filtres.querySelectorAll("[data-k]").forEach((b) => b.setAttribute("aria-pressed", actifs.has(+b.dataset.k))); }
  function filtrer(e) {
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === "ctFil") { filiations = !filiations; b.setAttribute("aria-pressed", filiations); }
    else { const k = +b.dataset.k; if (actifs.has(k) && actifs.size === 1) return; actifs.has(k) ? actifs.delete(k) : actifs.add(k); majFiltres(); }
    if (sel && !visible(sel)) sel = null;
    if (sel) { el.couronne = L.couronne(sel, visible, filiations); placer(N.map((m) => el.couronne.pos[m.i])); marquer(); cadrer(sel, false); }
    else { marquer(); ensemble(false); }
    panneau();
  }
  function suggerer() {
    const r = L.chercher(el.q.value, 8);
    if (!el.q.value.trim()) { fermerRes(); return; }
    el.res.hidden = false;
    el.res.innerHTML = r.length ? r.map((n) => `<li><button type="button" data-i="${n.i}">${PICTO(n.t)}${esc(n.nom)}<small>${TYPES[n.t][1]}</small></button></li>`).join("") : `<li class="ct-vide">Aucune page de ce nom sur la carte</li>`;
  }
  /* après un choix dans la liste : le titre du panneau reçoit le focus ; sur téléphone (sans graphe), on remonte en haut du panneau */
  function haut() {
    const h = el.pan.querySelector("h2"); if (h) h.focus({ preventScroll: true });
    if (!el.svg.getBoundingClientRect().width) { const y = el.pan.getBoundingClientRect().top + window.scrollY - (A.headH ? A.headH() : 0) - 8; if (window.scrollY > y) window.scrollTo({ top: y, behavior: "instant" }); }
  }
  const fermerRes = () => { el.res.hidden = true; el.res.innerHTML = ""; };

  /* appelé par pages.js à chaque ouverture de #carte ou #carte-<adresse> */
  function montrer(cle) {
    init(); if (!pret) return;
    const n = cle && L.parCle(cle);
    requestAnimationFrame(() => {
      if (n) { if (sel !== n) choisir(n, false); else { cadrer(n, false); panneau(); } }
      else { if (sel) { sel = null; placer(N.map((m) => [m.x, m.y])); } marquer(); ensemble(false); panneau(); }
    });
  }
  window.OECCARTE = { init, montrer, get pret() { return pret; } };
})();
