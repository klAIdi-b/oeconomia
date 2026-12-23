/* Œconomia : graphiques de données réelles (page « Les chiffres » et encadrés des notices).
   Les données viennent de series.js (instantané daté, outils/rafraichir-series.js). Chargé à la demande.
   OEC.chiffres.page(el, serie)           page complète
   OEC.chiffres.encart(el, options)       encadré d’une notice : { s: [séries], p: [pays], debut } */
(function () {
  "use strict";
  const D = OEC.series, S = D.series;
  const NOM = {}; D.pays.forEach((p) => (NOM[p.id] = p.nom));
  const COULEUR = { CH: "--serial", EA: "--c-neoclass", FR: "--c-keynes", DE: "--c-chicago", US: "--c-classique", GB: "--c-autrich",
    JP: "--c-contemp", CN: "--c-merc", IN: "--c-postk", BR: "--c-hetero" };
  const TRAIT = { CH: "", EA: "", FR: "6 3", DE: "", US: "", GB: "6 3", JP: "2 3", CN: "", IN: "6 3", BR: "2 3" };
  const MAX_PAYS = 5;
  const ORDRE = ["inflation", "croissance", "chomage", "pibhab", "dette", "taux"];
  const COURT = { inflation: "Inflation", croissance: "Croissance", chomage: "Chômage", pibhab: "PIB par habitant", dette: "Dette publique", taux: "Taux directeurs" };
  /* Notions du site liées à chaque série (liens seulement, sans commentaire) */
  const NOTIONS = { inflation: ["inflation", "theorie-quantitative", "stagflation", "politique-monetaire"], croissance: ["pib", "cycles", "modele-solow"],
    chomage: ["chomage", "courbe-phillips", "hysterese", "taux-naturel"], pibhab: ["pib", "modele-solow", "capabilites"], dette: ["dette-publique", "equivalence-ricardienne", "stagnation-seculaire"],
    taux: ["taux-interet", "politique-monetaire", "trappe-liquidite", "preference-liquidite"] };
  /* Repères chronologiques, affichés seulement sur demande */
  const REPERES = [[1914, 1918, "Première Guerre mondiale"], [1929, 1933, "Grande Dépression"], [1939, 1945, "Seconde Guerre mondiale"],
    [1973, 1974, "Premier choc pétrolier"], [1979, 1980, "Second choc pétrolier"], [1999, 1999, "Naissance de l’euro"],
    [2008, 2009, "Crise financière"], [2020, 2020, "Pandémie de Covid-19"]];

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const nombre = (v, dec) => {
    if (v == null) return "–";
    const s = Math.abs(v).toFixed(dec).split("."), ent = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (v < 0 ? "−" : "") + ent + (s[1] ? "," + s[1] : "");
  };
  const unite = (s) => (s.unite.startsWith("%") ? " %" : "");
  const val = (s, p, an) => { const x = S[s].donnees[p]; if (!x) return null; const v = x.v[an - x.d]; return v == null ? null : v; };
  const bornes = (s, pays) => {
    let a = 9999, b = 0;
    pays.forEach((p) => { const x = S[s].donnees[p]; if (x) { a = Math.min(a, x.d); b = Math.max(b, x.d + x.v.length - 1); } });
    return [a, b];
  };
  const dateFr = (iso) => { if (!iso) return ""; const [y, m, d] = iso.split("-"); return `${+d}.${m}.${y}`; };
  const pas = (etendue, cible) => {
    const brut = etendue / cible, p10 = 10 ** Math.floor(Math.log10(brut)), r = brut / p10;
    return (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * p10;
  };

  /* ---------- Styles (injectés une fois) ---------- */
  if (!document.getElementById("chiffres-css")) {
    const st = document.createElement("style"); st.id = "chiffres-css";
    st.textContent = `
.chf{border:1px solid var(--line); border-radius:var(--r); background:var(--card); padding:20px; margin:0 0 28px}
.chf-head{display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 16px; align-items:baseline}
.chf-head h2,.chf-head h3{margin:0; font:400 clamp(22px,2.4vw,30px)/1.15 var(--f-display)}
.chf-unite{color:var(--ink-soft); font-size:14px}
.chf-ctrl{display:flex; flex-direction:column; gap:10px; margin:14px 0 6px}
.chf-pays{display:flex; flex-wrap:wrap; gap:6px}
.chf-pays button{display:inline-flex; align-items:center; gap:7px; border:1px solid var(--line); background:var(--paper); border-radius:99px; padding:7px 12px; min-height:36px; font-size:14px; font-weight:600; cursor:pointer; color:var(--ink-soft)}
.chf-pays button i{width:14px; height:3px; border-radius:2px; background:var(--ink-soft); opacity:.35}
.chf-pays button[aria-pressed="true"]{color:var(--ink); border-color:var(--ink)}
.chf-pays button[aria-pressed="true"] i{opacity:1}
.chf-pays button[disabled]{opacity:.45; cursor:not-allowed}
.chf-zone{position:relative; margin-top:8px}
.chf-zone svg{display:block; width:100%; height:auto; touch-action:pan-y; overflow:visible}
.chf-zone svg:focus{outline:none}
.chf-zone svg:focus-visible{outline:2px solid var(--note); outline-offset:4px; border-radius:4px}
.chf-axe{font:500 11.5px var(--f-mono); fill:var(--ink-soft)}
.chf-grille{stroke:var(--line); stroke-width:1}
.chf-zero{stroke:var(--ink-soft); stroke-width:1; opacity:.6}
.chf-ligne{fill:none; stroke-width:2.2; stroke-linejoin:round; stroke-linecap:round}
.chf-etiq{font:700 12px var(--f-body)}
.chf-repere rect{fill:var(--ink); opacity:.06}
.chf-repere text{font:500 10.5px var(--f-body); fill:var(--ink-soft)}
.chf-curseur{stroke:var(--ink); stroke-width:1; opacity:.35}
.chf-bulle{position:absolute; top:0; pointer-events:none; background:var(--paper); border:1px solid var(--line); border-radius:8px; padding:8px 10px; font-size:13px; line-height:1.45; box-shadow:0 6px 18px rgba(0,0,0,.12); min-width:150px; z-index:2}
.chf-bulle b{display:block; font:700 13px var(--f-mono); margin-bottom:2px}
.chf-bulle span{display:flex; justify-content:space-between; gap:12px}
.chf-bulle span i{display:inline-block; width:10px; height:3px; border-radius:2px; margin-right:6px; vertical-align:middle}
.chf-bulle em{font-style:normal; font-family:var(--f-mono)}
.chf-aide{font-size:13px; color:var(--ink-soft); margin:6px 0 0}
.chf-coupe{font-size:13px; color:var(--ink-soft); margin:4px 0 0}
.chf-src{font-size:14px; color:var(--ink-soft); margin-top:14px; border-top:1px solid var(--line); padding-top:12px}
.chf-src p{margin:0 0 6px}
.chf-src ul{margin:6px 0 0; padding-left:20px}
.chf-src li{margin:0 0 4px}
.chf details{margin-top:12px}
.chf summary{cursor:pointer; font-weight:600; font-size:15px; padding:6px 0}
.chf-table{max-width:100%; overflow-x:auto; max-height:420px; overflow-y:auto; border:1px solid var(--line); border-radius:8px; margin-top:8px}
.chf-table table{border-collapse:collapse; font-size:14px; width:100%}
.chf-table th,.chf-table td{padding:5px 10px; text-align:right; white-space:nowrap; border-bottom:1px solid var(--line)}
.chf-table thead th{position:sticky; top:0; background:var(--paper-2)}
.chf-table th:first-child,.chf-table td:first-child{text-align:left}
.chf-table td{font-family:var(--f-mono)}
.chf-outils{display:flex; flex-wrap:wrap; gap:8px; margin-top:10px; align-items:center}
.chf-outils .seg button{min-height:36px}
.chf-csv{width:100%; min-height:120px; margin-top:8px; font:12px var(--f-mono)}
.chf-lien{display:inline-block; margin-top:10px; font-weight:600}
.chf-notions{margin-top:10px; font-size:14px}
.chiffres-encart{margin:40px 0 8px}
.chiffres-encart > .eyebrow{display:block; margin-bottom:10px}
@media (max-width:640px){ .chf{padding:14px; margin-left:-4px; margin-right:-4px} .chf-bulle{font-size:13px; min-width:130px} }`;
    document.head.appendChild(st);
  }

  /* ---------- Graphique ---------- */
  function widget(el, o) {
    const etat = { s: o.s[0], pays: (o.p || ["CH", "EA", "US"]).slice(0, MAX_PAYS), debut: o.debut || 0, reperes: false, an: null };
    const compact = !!o.compact, uid = "chf" + Math.random().toString(36).slice(2, 8);
    const seriesDispo = o.s;
    el.innerHTML = `<div class="chf">
      <div class="chf-head">${compact ? `<h3 id="${uid}-t"></h3>` : `<h2 id="${uid}-t"></h2>`}<span class="chf-unite"></span></div>
      ${seriesDispo.length > 1 ? `<div class="chf-ctrl"><div class="seg" role="group" aria-label="Série"><span class="seg-l">Série</span>${seriesDispo.map((s) => `<button type="button" data-s="${s}">${COURT[s]}</button>`).join("")}</div></div>` : ""}
      <div class="chf-zone"><svg role="img" tabindex="0" aria-labelledby="${uid}-t ${uid}-d"></svg><div class="chf-bulle" hidden></div></div>
      <p class="chf-coupe" hidden></p>
      <div class="chf-ctrl">
                <div class="chf-pays" role="group" aria-label="Pays affichés (${MAX_PAYS} au plus)">${D.pays.map((p) => `<button type="button" data-p="${p.id}"><i style="background:var(${COULEUR[p.id]})"></i>${esc(p.nom)}</button>`).join("")}</div>
        <div class="seg" role="group" aria-label="Période"><span class="seg-l">Période</span><button type="button" data-d="0">Toute la série</button><button type="button" data-d="1990">Depuis 1990</button><button type="button" data-d="2005">Depuis 2005</button><button type="button" data-rep aria-pressed="false">Repères historiques</button></div>
      </div>
      <p class="sr-only" id="${uid}-d"></p>
      <p class="chf-aide">Survolez ou faites glisser le doigt sur le graphique pour lire les valeurs ; au clavier, flèches gauche et droite. ${MAX_PAYS} pays au plus à la fois.</p>
      <div class="chf-src"></div>
      <details><summary>Tableau des données</summary><div class="chf-outils"><button type="button" class="btn small" data-csv>Copier en CSV</button><span class="chf-csv-ok" aria-live="polite"></span></div><div class="chf-table" tabindex="0" role="region" aria-label="Tableau des données"></div></details>
      ${compact ? `<a class="chf-lien" href="#chiffres-${etat.s}">Ouvrir dans Les chiffres →</a>` : `<p class="chf-notions"></p>`}
    </div>`;
    const $ = (q) => el.querySelector(q), svg = $("svg"), bulle = $(".chf-bulle");
    let geo = null;

    function dessiner() {
      const s = S[etat.s], pays = etat.pays.filter((p) => s.donnees[p]);
      const [a0, a1] = bornes(etat.s, pays.length ? pays : D.pays.map((p) => p.id));
      const deb = Math.max(a0, etat.debut || a0), fin = a1;
      const larg = Math.max(300, Math.round(svg.parentNode.clientWidth || 640)), petit = larg < 520;
      const H = petit ? 260 : 340, m = { g: petit ? 40 : 52, d: petit ? 46 : 96, h: 16, b: 28 };
      let mn = Infinity, mx = -Infinity;
      pays.forEach((p) => { for (let an = deb; an <= fin; an++) { const v = val(etat.s, p, an); if (v != null) { mn = Math.min(mn, v); mx = Math.max(mx, v); } } });
      if (!isFinite(mn)) { mn = 0; mx = 1; }
      const coupe = s.plafond != null && mx > s.plafond;
      if (coupe) mx = s.plafond;
      if (etat.s !== "pibhab") { mn = Math.min(mn, 0); mx = Math.max(mx, 0); } else mn = 0;
      const st = pas(mx - mn || 1, petit ? 4 : 6); mn = Math.floor(mn / st) * st; mx = Math.ceil(mx / st) * st;
      const X = (an) => m.g + (an - deb) / Math.max(1, fin - deb) * (larg - m.g - m.d);
      const Y = (v) => m.h + (mx - Math.min(v, mx)) / (mx - mn) * (H - m.h - m.b);
      geo = { X, Y, deb, fin, larg, H, m, pays, coupe };
      let g = "";
      if (etat.reperes) REPERES.filter((r) => r[1] >= deb && r[0] <= fin).forEach((r, i) => {
        const x0 = X(Math.max(r[0], deb)) - 3, x1 = X(Math.min(r[1], fin)) + 3;
        g += `<g class="chf-repere"><rect x="${x0}" y="${m.h}" width="${x1 - x0}" height="${H - m.h - m.b}"/><text x="${x0 + 3}" y="${m.h + 11 + (i % 3) * 13}">${esc(r[2])}</text></g>`;
      });
      for (let v = mn; v <= mx + st / 2; v += st) {
        const y = Y(v).toFixed(1), z = Math.abs(v) < st / 1000;
        g += `<line class="${z ? "chf-zero" : "chf-grille"}" x1="${m.g}" x2="${larg - m.d}" y1="${y}" y2="${y}"/><text class="chf-axe" x="${m.g - 6}" y="${+y + 4}" text-anchor="end">${nombre(v, st < 1 ? 1 : 0)}</text>`;
      }
      const pasX = (fin - deb) > 80 ? 20 : (fin - deb) > 30 ? (petit ? 20 : 10) : (petit ? 10 : 5);
      for (let an = Math.ceil(deb / pasX) * pasX; an <= fin; an += pasX)
        g += `<text class="chf-axe" x="${X(an)}" y="${H - 8}" text-anchor="middle">${an}</text>`;
      const etiq = [];
      pays.forEach((p) => {
        let d = "", lev = true, dernier = null;
        for (let an = deb; an <= fin; an++) {
          const v = val(etat.s, p, an);
          if (v == null) { lev = true; continue; }
          d += `${lev ? "M" : "L"}${X(an).toFixed(1)},${Y(v).toFixed(1)}`; lev = false; dernier = [an, v];
        }
        g += `<path class="chf-ligne" d="${d}" style="stroke:var(${COULEUR[p]})" ${TRAIT[p] ? `stroke-dasharray="${TRAIT[p]}"` : ""}/>`;
        if (coupe) for (let an = deb; an <= fin; an++) { const v = val(etat.s, p, an); if (v != null && v > mx) g += `<path d="M${X(an) - 4},${m.h + 6}L${X(an)},${m.h}L${X(an) + 4},${m.h + 6}z" style="fill:var(${COULEUR[p]})"/>`; }
        if (dernier) etiq.push({ p, y: Y(dernier[1]), x: X(dernier[0]) });
      });
      /* étiquettes en bout de courbe, écartées pour ne pas se chevaucher */
      etiq.sort((a, b) => a.y - b.y);
      for (let i = 1; i < etiq.length; i++) if (etiq[i].y - etiq[i - 1].y < 14) etiq[i].y = etiq[i - 1].y + 14;
      etiq.forEach((e) => { g += `<text class="chf-etiq" x="${e.x + 6}" y="${e.y + 4}" style="fill:var(${COULEUR[e.p]})">${esc(petit ? e.p : NOM[e.p])}</text>`; });
      g += `<line class="chf-curseur" x1="0" x2="0" y1="${m.h}" y2="${H - m.b}" visibility="hidden"/><g class="chf-points"></g>`;
      svg.setAttribute("viewBox", `0 0 ${larg} ${H}`);
      svg.innerHTML = g;
      el.querySelector(".chf-coupe").hidden = !coupe;
      if (coupe) el.querySelector(".chf-coupe").textContent = `Axe coupé à ${nombre(s.plafond, 0)} %. Les valeurs plus hautes sont signalées par un triangle en haut du graphique ; elles figurent dans le tableau et dans la bulle.`;
      if (etat.an != null) montrer(etat.an);
    }

    function montrer(an) {
      if (!geo || an == null) return;
      an = Math.min(geo.fin, Math.max(geo.deb, an)); etat.an = an;
      const s = S[etat.s], x = geo.X(an), cur = svg.querySelector(".chf-curseur");
      cur.setAttribute("x1", x); cur.setAttribute("x2", x); cur.setAttribute("visibility", "visible");
      const lignes = geo.pays.map((p) => ({ p, v: val(etat.s, p, an) })).sort((a, b) => (b.v ?? -Infinity) - (a.v ?? -Infinity));
      svg.querySelector(".chf-points").innerHTML = lignes.filter((l) => l.v != null).map((l) => `<circle cx="${x}" cy="${geo.Y(l.v)}" r="4" style="fill:var(${COULEUR[l.p]}); stroke:var(--card); stroke-width:1.5"/>`).join("");
      const partiel = s.partiel && an === s.partiel.annee ? ` (fin ${s.partiel.mois})` : "";
      bulle.innerHTML = `<b>${an}${partiel}</b>` + lignes.map((l) => `<span><span><i style="background:var(${COULEUR[l.p]})"></i>${esc(NOM[l.p])}</span><em>${l.v == null ? "–" : nombre(l.v, s.dec) + unite(s)}</em></span>`).join("");
      bulle.hidden = false;
      const zone = svg.parentNode.clientWidth, px = x / geo.larg * zone, bw = bulle.offsetWidth;
      bulle.style.left = (px + 14 + bw > zone ? Math.max(0, px - 14 - bw) : px + 14) + "px";
    }
    function cacher() { etat.an = null; bulle.hidden = true; if (svg.querySelector(".chf-curseur")) { svg.querySelector(".chf-curseur").setAttribute("visibility", "hidden"); svg.querySelector(".chf-points").innerHTML = ""; } }
    const anDe = (e) => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * geo.larg;
      return Math.round(geo.deb + (x - geo.m.g) / (geo.larg - geo.m.g - geo.m.d) * (geo.fin - geo.deb));
    };
    svg.addEventListener("pointermove", (e) => montrer(anDe(e)));
    svg.addEventListener("pointerdown", (e) => montrer(anDe(e)));
    svg.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") cacher(); });
    svg.addEventListener("blur", cacher);
    svg.addEventListener("keydown", (e) => {
      if (!geo) return;
      const k = { ArrowLeft: -1, ArrowRight: 1, Home: -999, End: 999 }[e.key]; if (!k) { if (e.key === "Escape") cacher(); return; }
      e.preventDefault(); montrer(etat.an == null ? (k > 0 ? geo.deb : geo.fin) : etat.an + k);
    });

    function sources() {
      const s = S[etat.s];
      const src = s.sources.filter((x) => !x.pour || x.pour.some((p) => etat.pays.includes(p)));
      $(".chf-src").innerHTML = `<p><b>Source${src.length > 1 ? "s" : ""}</b> : ${src.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.nom)}</a>, ${esc(x.serie)}${x.pour ? ` (${x.pour.map((p) => NOM[p]).join(", ")})` : ""}${x.maj ? `, mise à jour du ${dateFr(x.maj)}` : x.edition ? `, ${esc(x.edition)}` : ""}`).join(" ; ")}. Données extraites le ${dateFr(D.extrait)}.</p>
        <p><b>À savoir avant de comparer</b></p><ul>${s.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>`;
    }
    function tableau() {
      const s = S[etat.s], pays = etat.pays.filter((p) => s.donnees[p]);
      const [a0, a1] = bornes(etat.s, pays); const deb = Math.max(a0, etat.debut || a0);
      let h = `<table><caption class="sr-only">${esc(s.titre)} (${esc(s.unite)})</caption><thead><tr><th scope="col">Année</th>${pays.map((p) => `<th scope="col">${esc(NOM[p])}</th>`).join("")}</tr></thead><tbody>`;
      for (let an = a1; an >= deb; an--) h += `<tr><th scope="row">${an}${s.partiel && an === s.partiel.annee ? "*" : ""}</th>${pays.map((p) => `<td>${nombre(val(etat.s, p, an), s.dec)}</td>`).join("")}</tr>`;
      h += "</tbody></table>";
      $(".chf-table").innerHTML = h + (s.partiel ? `<p class="chf-aide" style="padding:0 10px 8px">* Valeur de fin ${esc(s.partiel.mois)} ${s.partiel.annee}.</p>` : "");
    }
    function csv() {
      const s = S[etat.s], pays = etat.pays.filter((p) => s.donnees[p]); const [a0, a1] = bornes(etat.s, pays);
      const l = [`# ${s.titre} (${s.unite}). Sources : ${s.sources.map((x) => x.nom).join(" ; ")}. Extrait le ${D.extrait}. Œconomia, CC BY-SA 4.0.`, ["Année"].concat(pays.map((p) => NOM[p])).join(";")];
      for (let an = Math.max(a0, etat.debut || a0); an <= a1; an++) l.push([an].concat(pays.map((p) => { const v = val(etat.s, p, an); return v == null ? "" : String(v).replace(".", ","); })).join(";"));
      return l.join("\n");
    }
    function maj() {
      const s = S[etat.s];
      el.querySelector(`#${uid}-t`).textContent = s.titre;
      $(".chf-unite").textContent = s.unite;
      el.querySelectorAll("[data-s]").forEach((b) => { const on = b.dataset.s === etat.s; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      el.querySelectorAll("[data-p]").forEach((b) => {
        const on = etat.pays.includes(b.dataset.p), dispo = !!s.donnees[b.dataset.p];
        b.setAttribute("aria-pressed", on); b.disabled = !on && (etat.pays.length >= MAX_PAYS || !dispo);
        b.title = !dispo ? "Pas de données pour cette série" : !on && etat.pays.length >= MAX_PAYS ? `${MAX_PAYS} pays au plus. Retirez-en un d’abord.` : "";
      });
      el.querySelectorAll("[data-d]").forEach((b) => { const on = +b.dataset.d === (etat.debut || 0); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      const rep = $("[data-rep]"); rep.classList.toggle("on", etat.reperes); rep.setAttribute("aria-pressed", etat.reperes);
      const lien = el.querySelector(".chf-lien"); if (lien) lien.href = "#chiffres-" + etat.s;
      const pays = etat.pays.filter((p) => s.donnees[p]), [a0, a1] = bornes(etat.s, pays);
      el.querySelector(`#${uid}-d`).textContent = `Courbes de ${pays.map((p) => NOM[p]).join(", ")}, de ${Math.max(a0, etat.debut || a0)} à ${a1}, en ${s.unite}. Valeurs détaillées dans le tableau des données.`;
      const no = el.querySelector(".chf-notions");
      if (no) { const c = (NOTIONS[etat.s] || []).map((id) => (OEC.concepts || []).find((x) => x.id === id)).filter(Boolean);
        no.innerHTML = c.length ? `Notions liées : ${c.map((x) => `<a href="#c-${x.id}">${esc(x.nom)}</a>`).join(", ")}` : ""; }
      sources(); tableau(); dessiner();
    }
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || !el.contains(b)) return;
      if (b.dataset.s) { etat.s = b.dataset.s; cacher(); maj(); if (o.onSerie) o.onSerie(etat.s); }
      else if (b.dataset.p) { const p = b.dataset.p, i = etat.pays.indexOf(p); if (i >= 0) { if (etat.pays.length > 1) etat.pays.splice(i, 1); } else if (etat.pays.length < MAX_PAYS) etat.pays.push(p); maj(); }
      else if (b.dataset.d != null) { etat.debut = +b.dataset.d; cacher(); maj(); }
      else if (b.hasAttribute("data-rep")) { etat.reperes = !etat.reperes; maj(); }
      else if (b.hasAttribute("data-csv")) {
        const t = csv(), ok = el.querySelector(".chf-csv-ok");
        const manuel = () => { let a = el.querySelector(".chf-csv"); if (!a) { a = document.createElement("textarea"); a.className = "chf-csv"; a.readOnly = true; a.setAttribute("aria-label", "Données au format CSV"); el.querySelector(".chf-outils").after(a); } a.value = t; a.focus(); a.select(); };
        try { navigator.clipboard.writeText(t).then(() => { ok.textContent = "Copié ✓"; setTimeout(() => (ok.textContent = ""), 1800); }, manuel); } catch (err) { manuel(); }
      }
    });
    let rt = 0, lw = 0;
    const ro = new ResizeObserver(() => { const w = svg.parentNode.clientWidth; if (!w || w === lw) return; lw = w; clearTimeout(rt); rt = setTimeout(dessiner, 60); });
    ro.observe(svg.parentNode);
    maj();
    return { serie: (s) => { if (S[s]) { etat.s = s; cacher(); maj(); } } };
  }

  /* ---------- Page « Les chiffres » ---------- */
  let pageW = null;
  OEC.chiffres = {
    ordre: ORDRE,
    page(el, serie) {
      const s = S[serie] ? serie : "inflation";
      if (pageW && el.querySelector(".chf")) { pageW.serie(s); return; }
      pageW = widget(el, { s: ORDRE, p: ["CH", "EA", "US"], onSerie: (x) => { if (location.hash !== "#chiffres-" + x) history.replaceState(history.state, "", "#chiffres-" + x); } });
      pageW.serie(s);
    },
    encart(el, o) { widget(el, { s: o.s, p: o.p, debut: o.debut, compact: true }); }
  };
})();
