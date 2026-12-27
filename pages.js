/* Œconomia — navigation par pages, accueil, pages « économiste », « grande question » et « concept »,
   recherche globale, sommaires, temps de lecture, suivi de lecture et glossaire */
(function () {
  "use strict";
  const A = window.OECAPP;
  const { $, $$, ECO } = A;
  const VIEWS = ["quotidien", "feuilleton", "accueil", "histoire", "questions", "concepts", "controverses", "pantheon", "labo", "crises", "tutorat", "actualite", "entrainement", "methode", "sources", "progression", "parcours", "enseigner", "apropos", "familles", "revision", "positionnement", "chiffres", "examens", "decouvrir", "comprendre", "debattre", "s-entrainer", "genealogie", "boussole", "tournants", "carte"];
  const LEGACY = { frise: "histoire", ring: "controverses", top: "accueil" };
  /* Entrée de l’en-tête (méga-menu) à laquelle appartient chaque rubrique */
  const ENTREE = { carte: "comprendre", feuilleton: "decouvrir", quotidien: "decouvrir", parcours: "decouvrir", actualite: "decouvrir", histoire: "comprendre", questions: "comprendre", concepts: "comprendre", crises: "comprendre", chiffres: "comprendre", pantheon: "economistes", controverses: "economistes", tutorat: "economistes", labo: "s-entrainer", entrainement: "s-entrainer", methode: "s-entrainer", progression: "s-entrainer", decouvrir: "decouvrir", comprendre: "comprendre", debattre: "economistes", "s-entrainer": "s-entrainer", genealogie: "economistes", boussole: "decouvrir", tournants: "comprendre" };
  const NAV_OF = { tournant: "tournants", question: "questions", eco: "pantheon", concept: "concepts", familles: "pantheon", revision: "entrainement", positionnement: "entrainement", examens: "entrainement" };
  const CONCEPT = {}; (OEC.concepts || []).forEach((c) => (CONCEPT[c.id] = c));
  /* Icône du jeu du site (symboles #i-… dans index.html) */
  const ICONE = (n) => `<svg class="ic" aria-hidden="true" focusable="false"><use href="#i-${n}"/></svg>`;
  let pending = null;
  /* Les grands tournants : la liste (titre, période, chapeau) est dans chargement.js, le texte dans un fichier chargé à l’ouverture */
  const TOURNANTS = () => (OEC.lazy && OEC.lazy.tournants) || [];
  const TOURNANT = (id) => TOURNANTS().find((t) => t.id === id);
  /* Grands dossiers de la rubrique Crises : même catalogue et même mise en page, adresse #dc-… */
  const estDC = (t) => !!t && t.rubrique === "crises";
  /* L’économie du quotidien : situations concrètes, même catalogue et même mise en page, adresse #vq-… */
  const estVQ = (t) => !!t && t.rubrique === "quotidien";
  /* L’actualité décodée : un fait récent expliqué, même mise en page, adresse #ad-… ; auteurs et liens dans la table (pour les renvois) */
  const estAD = (t) => !!t && t.rubrique === "actualite";
  /* Le feuilleton « Le Dérailleur » : dix épisodes, adresse #fe-…, mise en page à part (renderEpisode) */
  const estFE = (t) => !!t && t.rubrique === "feuilleton";
  const EPISODES = () => TOURNANTS().filter(estFE).sort((a, b) => a.debut - b.debut);
  const tHref = (t) => (estFE(t) ? "#fe-" : estDC(t) ? "#dc-" : estVQ(t) ? "#vq-" : estAD(t) ? "#ad-" : "#t-") + t.id;
  const adCard = (x) => `<a class="next-card" href="#ad-${x.id}"><span class="ico">${ICONE("actualite")}</span><span><small>Dans l’actualité · ${x.periode.split(" · ")[0]}</small>${x.court}</span></a>`;
  const adCards = (garde) => TOURNANTS().filter((t) => estAD(t) && garde(t)).sort((a, b) => b.debut - a.debut).map(adCard);

  const life = (e) => e.vie[0] < 0 ? `${-e.vie[0]}–${-e.vie[1]} av. J.-C.` : `${e.vie[0]}–${e.vie[1] ?? ""}`;
  const schoolVar = (e) => `var(${OEC.schools[e.ecole].token})`;
  const debateTitle = (d) => `${ECO[d.a].nom.split(" ").slice(-1)[0]} contre ${ECO[d.b].nom.split(" ").slice(-1)[0]}`;
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/<[^>]+>/g, "");
  const words = (html) => norm(html).split(/\s+/).filter(Boolean).length;
  const minutes = (n) => Math.max(1, Math.round(n / 220));

  /* ---------- Suivi de lecture (propre à chaque visiteur) ---------- */
  let READ = new Set();
  try { READ = new Set(JSON.parse(localStorage.getItem("oec-lu") || "[]")); } catch (e) {}
  const isRead = (k) => READ.has(k);
  function markRead(k) {
    if (READ.has(k)) return;
    READ.add(k);
    try { localStorage.setItem("oec-lu", JSON.stringify([...READ])); } catch (e) {}
    const pill = $(`[data-readpill="${k}"]`); if (pill) pill.hidden = false;
    refreshCounts();
  }
  const readPill = (k) => `<span class="readpill" data-readpill="${k}" ${isRead(k) ? "" : "hidden"}>Lu</span>`;

  /* ---------- Routage ---------- */
  function parse(hash) {
    const h = (hash || "").replace(/^#/, "");
    if (!h) return { v: "accueil" };
    if (h.startsWith("eco-") && ECO[h.slice(4)] && ECO[h.slice(4)].idees) return { v: "eco", id: h.slice(4) };
    if (h.startsWith("q-") && OEC.questions.some((q) => q.id === h.slice(2))) return { v: "question", id: h.slice(2) };
    if (h.startsWith("c-") && CONCEPT[h.slice(2)]) return { v: "concept", id: h.slice(2) };
    if (h.startsWith("t-") && TOURNANT(h.slice(2)) && !TOURNANT(h.slice(2)).rubrique) return { v: "tournant", id: h.slice(2) };
    if (h.startsWith("vq-") && estVQ(TOURNANT(h.slice(3)))) return { v: "tournant", id: h.slice(3), vq: true };
    if (h.startsWith("fe-") && estFE(TOURNANT(h.slice(3)))) return { v: "tournant", id: h.slice(3), fe: true };
    if (h.startsWith("ad-") && estAD(TOURNANT(h.slice(3)))) return { v: "tournant", id: h.slice(3), ad: true };
    if ((h.startsWith("dc-") && estDC(TOURNANT(h.slice(3)))) || (h.startsWith("t-") && estDC(TOURNANT(h.slice(2))))) { const id = h.slice(h.indexOf("-") + 1); return { v: "tournant", id, dc: true }; }
    if (h.startsWith("ep-")) return { v: "histoire", anchor: h };
    /* carte des idées, centrée ou non sur une page (#carte-eco-keynes) */
    if (h === "carte" || h.startsWith("carte-")) return { v: "carte", noeud: h.slice(6) || null };
    /* un duel, une crise ou un simulateur précis : la rubrique, avec l’élément choisi */
    if (h.startsWith("controverse-") && OEC.debates.some((d) => d.id === h.slice(12))) return { v: "controverses", debat: h.slice(12) };
    /* crise qui a sa propre page (champ « page » de OEC.crises) : l’ancienne adresse y mène */
    const fusion = h.startsWith("crise-") && OEC.crises.find((c) => c.id === h.slice(6) && c.page);
    if (fusion) return parse("#" + fusion.page);
    if (h.startsWith("crise-") && OEC.crises.some((c) => c.id === h.slice(6))) return { v: "crises", crise: h.slice(6) };
    if (h.startsWith("simulateur-") && (OEC.labIds || []).includes(h.slice(11))) return { v: "labo", lab: OEC.labIds.indexOf(h.slice(11)) };
    const [base, ...sub] = h.split("/");
    if (sub.length && (base === "entrainement" || base === "methode")) return { v: base, sub: sub.join("/") };
    if (h.startsWith("ex-")) return { v: "entrainement", sub: h.slice(3) };
    if (h.startsWith("methode-")) return { v: "methode", sub: h.slice(8) };
    if (h.startsWith("parcours-")) return { v: "parcours", sub: h.slice(9) };
    if (h.startsWith("chiffres-")) return { v: "chiffres", sub: h.slice(9) };
    if (h.startsWith("examens-")) return { v: "examens", sub: h.slice(8) };
    if (VIEWS.includes(h)) return { v: h };
    if (h === "economistes") return { v: "pantheon" };
    if (LEGACY[h]) return { v: LEGACY[h] };
    return { v: "accueil" };
  }
  let readKey = null;
  let retrying = false;
  /* Navigation au clavier et lecteurs d’écran : on note les clics sur un lien interne pour déplacer le focus sur le titre de la page ouverte */
  let navClick = false;
  /* Retour arrière : chaque entrée de l’historique garde sa position de lecture et ses blocs ouverts (history.state),
     rétablis quand on y revient avec Précédent ou Suivant. */
  let fromPop = null, saveT = 0, routeN = 0;
  const saveState = () => {
    try {
      const blocs = $$(`section[data-view="${document.body.dataset.view}"] details.bloc`).map((d, i) => (d.open ? i : -1)).filter((i) => i >= 0);
      history.replaceState(Object.assign({}, history.state, { oecY: Math.round(window.scrollY), oecBlocs: blocs }), "");
    } catch (e) {}
  };
  window.addEventListener("scroll", () => { clearTimeout(saveT); saveT = setTimeout(saveState, 150); }, { passive: true });
  window.addEventListener("popstate", () => {
    clearTimeout(saveT); fromPop = history.state || {};
    /* Version hébergée : quand l’adresse change aussi de page (notion-….html vers economiste-….html), le navigateur
       n’émet pas toujours hashchange ; on affiche alors la page nous-mêmes. */
    const n = routeN; setTimeout(() => { if (routeN === n) route(); }, 50);
  });
  document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest('a[href^="#"]')) { navClick = true; clearTimeout(saveT); saveState(); } }, true);
  const live = document.createElement("div"); live.className = "sr-only"; live.setAttribute("aria-live", "polite"); document.body.appendChild(live);
  /* Contenu chargé à la demande introuvable : on le dit, avec un bouton pour réessayer */
  function loadError(r) {
    const sec = $$(`section[data-view="${r.v}"]`).find((s) => s.offsetParent !== null), w = sec && (sec.querySelector(".wrap") || sec);
    if (!w || w.querySelector(".oec-load-err")) return;
    const d = document.createElement("div"); d.className = "oec-load-err"; d.setAttribute("role", "alert");
    d.innerHTML = `<span>Le texte complet n’a pas pu être chargé, peut-être à cause de la connexion. Seul le résumé s’affiche.</span><button type="button" class="btn small">Réessayer</button>`;
    d.querySelector("button").onclick = () => { d.remove(); route(); };
    w.prepend(d);
  }
  function route() {
    routeN++;
    const seule = OEC.crises.find((c) => c.page && location.hash === "#crise-" + c.id);
    if (seule) try { history.replaceState(history.state, "", "#" + seule.page); } catch (e) {}
    const r = parse(location.hash);
    /* notice ou portrait complet pas encore chargé : on le charge, puis on affiche */
    const wait = !retrying && OEC.lazy && OEC.lazy.ready(r);
    if (wait) { wait.then(() => route(), () => { retrying = true; route(); retrying = false; loadError(r); }); return; }
    const retour = fromPop && typeof fromPop.oecY === "number" ? fromPop : null; fromPop = null;
    if (A.construire) A.construire(r.v);
    document.body.dataset.view = r.v;
    readKey = null;
    if (r.v === "eco") { renderEco(r.id); readKey = "eco-" + r.id; }
    if (r.v === "question") { renderQuestion(r.id); readKey = "q-" + r.id; }
    if (r.v === "tournant") { renderTournant(r.id); readKey = "t-" + r.id; }
    if (r.v === "tournants") renderTournants();
    if (r.v === "quotidien") renderQuotidien();
    if (r.v === "feuilleton") renderFeuilleton();
    if (r.v === "concept") { renderConcept(r.id); readKey = "c-" + r.id; }
    if (r.v === "carte" && window.OECCARTE) window.OECCARTE.montrer(r.noeud);
    if (r.v === "chiffres" && OEC.chiffres) OEC.chiffres.page($("#chiffresZone"), r.sub);
    const navKey = r.fe ? "feuilleton" : r.dc ? "crises" : r.vq ? "quotidien" : r.ad ? "actualite" : NAV_OF[r.v] || r.v;
    const lienNav = $(`.mm [data-nav="${r.v}"]`) ? r.v : navKey; /* la page elle-même si elle est au menu, sinon sa rubrique */
    $$("[data-nav]").forEach((a) => { const on = a.dataset.nav === lienNav; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    const entree = ENTREE[navKey];
    $$("[data-mm]").forEach((b) => b.classList.toggle("on", b.dataset.mm === entree));
    if (A.navMenu) A.navMenu(false);
    if (navKey === "tutorat") { try { localStorage.setItem("oec-chat-vu", "1"); } catch (e) {} }
    const on = $("#nav a.on") || $("#nav .nav-drop.on"), nav = $("#nav");
    if (on) nav.scrollLeft = on.offsetLeft - nav.clientWidth / 2 + on.clientWidth / 2; else nav.scrollLeft = 0;
    navFade();
    const target = r.anchor && document.getElementById(r.anchor);
    const toTarget = () => window.scrollTo({ top: target ? target.getBoundingClientRect().top + window.scrollY - A.headH() : 0, behavior: "instant" });
    if (retour) {
      const blocs = $$(`section[data-view="${r.v}"] details.bloc`);
      (retour.oecBlocs || []).forEach((i) => { if (blocs[i]) blocs[i].open = true; });
      const back = () => window.scrollTo({ top: retour.oecY, behavior: "instant" });
      back(); setTimeout(back, 150); setTimeout(back, 500);
    } else {
      toTarget();
      if (target) setTimeout(toTarget, 150);
    }
    document.title = titleFor(r);
    filAriane(r); suiteNav(r);
    /* duel, crise ou simulateur donné par l’adresse : choisi une fois la rubrique affichée, puis amené sous l’en-tête */
    const choix = r.debat ? [() => A.selectDebate && A.selectDebate(r.debat), "#arena"] : r.crise ? [() => A.showCrisis && A.showCrisis(r.crise), "#crisisTabs"]
      : r.lab != null ? [() => window.OECLABS && window.OECLABS.show(r.lab), "#labTabs"] : null;
    if (choix && !pending) pending = () => { choix[0](); const el = document.querySelector(choix[1]); if (el && el.offsetParent) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - A.headH(), behavior: "instant" }); };
    live.textContent = document.title.replace(/ · Œconomia$/, "");
    adressePropre();
    /* Version hébergée : le texte statique de la page reste affiché jusqu’ici, puis laisse la place à la page rendue,
       en une seule fois (sans que l’accueil ne s’intercale ni que la mise en page ne saute). */
    const stat = document.getElementById("statique"); if (stat) stat.remove();
    if (navClick) {
      navClick = false;
      const sec = $$(`section[data-view="${r.v}"]`).find((s) => s.offsetParent !== null);
      const h = target ? (target.querySelector("h1, h2") || target) : sec && sec.querySelector("h1");
      if (h && r.v !== "accueil") { if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    }
    updateProgress();
    const fn = pending; pending = null;
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
      if (fn) setTimeout(fn, 60);
    });
  }
  /* Version hébergée : l’adresse affichée et l’adresse canonique suivent la page lue (notion-multiplicateur.html et non
     la page d’entrée economiste-keynes.html), pour qu’une adresse copiée ou partagée ouvre directement la bonne page. */
  function adressePropre() {
    if (!window.OEC_HORS_CLAUDE || !OEC.pageDe) return;
    try {
      const h = location.hash.slice(1); if (!h) return;
      const pg = OEC.pageDe(h).split("#")[0], dir = location.pathname.replace(/[^/]*$/, "");
      const chemin = dir + (pg === "index.html" ? "" : pg);
      if (location.pathname !== chemin) history.replaceState(history.state, "", chemin + location.hash);
      const canon = location.origin + chemin;
      const c = document.querySelector('link[rel="canonical"]'); if (c) c.href = canon;
      const og = document.querySelector('meta[property="og:url"]'); if (og) og.content = canon;
    } catch (e) {}
  }
  /* Clé de la page lue (eco-keynes, c-multiplicateur, q-crises), pour le bouton « Partager » */
  A.pageLue = () => readKey;
  /* Page des familles : les puces d’auteurs viennent du champ « famille » de chaque économiste */
  function familles() {
    const cartes = $$("#familles [data-famille]"), connues = new Set(cartes.map((c) => c.dataset.famille));
    cartes.forEach((c) => {
      const box = c.querySelector(".fam-chips"); if (!box) return;
      box.innerHTML = OEC.economists.filter((e) => e.famille === c.dataset.famille).sort((a, b) => a.vie[0] - b.vie[0]).map((e) => `<a class="chip" href="#eco-${e.id}">${e.nom}</a>`).join("");
    });
    const oublies = OEC.economists.filter((e) => !connues.has(e.famille));
    if (oublies.length) console.warn("Familles de pensée : auteurs sans famille", oublies.map((e) => e.id));
  }
  /* ---------- Fil d’Ariane : entrée › rubrique › contenu (le thème et le niveau des exercices sont des filtres, pas des étages) ---------- */
  const ENTREES = { decouvrir: ["Découvrir", "decouvrir"], comprendre: ["Comprendre", "comprendre"], economistes: ["Économistes", "pantheon"], "s-entrainer": ["S’entraîner", "s-entrainer"] };
  const RUBRIQUE = { carte: "Carte des idées", feuilleton: "Le Dérailleur", quotidien: "L’économie du quotidien", parcours: "Parcours guidés", actualite: "L’actualité décodée", positionnement: "Test de niveau", concepts: "Les mots de l’économie", questions: "Les grandes questions", histoire: "L’histoire des idées", crises: "Les crises", chiffres: "Les chiffres", familles: "Les courants de pensée", controverses: "Les débats", tutorat: "Interroger un économiste", entrainement: "Exercices", labo: "Simulateurs", methode: "Fiches de méthode", examens: "Examens blancs", revision: "Révision du jour", progression: "Ma progression", genealogie: "Généalogie des idées", boussole: "Quel économiste êtes-vous ?", tournants: "Les grands moments" };
  const RUB_DE = { tournant: "tournants", question: "questions", concept: "concepts", eco: "pantheon" };
  function filAriane(r) {
    const bar = $("#filBar"), ol = $("#filOl"); if (!bar || !ol) return;
    const rub = r.fe ? "feuilleton" : r.dc ? "crises" : r.vq ? "quotidien" : r.ad ? "actualite" : RUB_DE[r.v] || r.v, ent = ENTREE[NAV_OF[rub] || rub];
    const items = [];
    if (ENTREES[ent] && ENTREES[ent][1] !== r.v) items.push([ENTREES[ent][0], ENTREES[ent][1]]);
    if (RUBRIQUE[rub]) items.push([RUBRIQUE[rub], rub]);
    const t = document.title.replace(/ · Œconomia$/, "");
    if ((RUB_DE[r.v] || r.debat || r.crise || r.lab != null) && t && t !== "Œconomia" && t !== RUBRIQUE[rub]) items.push([t, null]);
    if (items.length < 2) { bar.hidden = true; ol.innerHTML = ""; return; }
    ol.innerHTML = items.map(([n, v], i) => i === items.length - 1
      ? `<li aria-current="page">${n}</li>`
      : `<li${i === items.length - 2 ? ' class="parent"' : ""}><a href="#${v}">${n}</a></li>`).join("");
    bar.hidden = false;
  }
  /* ---------- Précédent et suivant (notions d’un même thème, économistes), raccourcis P et S ---------- */
  let suite = null;
  const raccOff = () => { try { return localStorage.getItem("oec-raccourcis") === "0"; } catch (e) { return false; } };
  function suiteNav(r) {
    suite = null;
    if (!["concept", "eco", "question", "tournant"].includes(r.v)) return;
    const sec = $$(`section[data-view="${r.v}"]`)[0], pager = sec && sec.querySelector(".pager"); if (!pager) return;
    const liens = [...pager.querySelectorAll("a")], vers = (a) => a && (a.getAttribute("href") || "").slice(1);
    const prec = liens.find((a) => /^←/.test(a.textContent.trim()) && !/Retour/.test(a.textContent)), suiv = liens.find((a) => /→/.test((a.querySelector("small") || a).textContent) && a !== prec && !/Retour|Toutes/.test(a.textContent));
    [[prec, "P"], [suiv, "S"]].forEach(([a, k]) => { const s = a && a.querySelector("small"); if (s && !s.querySelector("kbd")) s.insertAdjacentHTML("beforeend", ` <kbd class="racc">${k}</kbd>`); });
    if (prec) prec.rel = "prev"; if (suiv) suiv.rel = "next";
    suite = { prec: prec && [vers(prec)], suiv: suiv && [vers(suiv)] };
  }
  document.addEventListener("keydown", (e) => {
    if (!suite || e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented || raccOff()) return;
    if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
    if (document.querySelector("dialog[open]") || !$("#mnav").hidden) return;
    const k = (e.key || "").toLowerCase(), x = k === "p" ? suite.prec : k === "s" ? suite.suiv : null;
    if (x) { e.preventDefault(); location.hash = x[0]; }
  });
  (function () {
    const box = $("#raccBox"); if (!box) return;
    const maj = () => { box.checked = !raccOff(); document.documentElement.classList.toggle("sans-racc", raccOff()); };
    box.addEventListener("change", () => { try { localStorage.setItem("oec-raccourcis", box.checked ? "1" : "0"); } catch (e) {} maj(); });
    maj();
  })();
  /* ---------- Retour en haut, après deux écrans de défilement ---------- */
  (function () {
    const b = document.createElement("button"); b.type = "button"; b.className = "haut-btn"; b.setAttribute("aria-label", "Retour en haut de la page"); b.title = "Retour en haut";
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    b.addEventListener("click", () => { window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); const m = $(".top .brand"); if (m) m.focus({ preventScroll: true }); });
    document.body.appendChild(b);
    let t = 0; window.addEventListener("scroll", () => { if (t) return; t = requestAnimationFrame(() => { t = 0; b.classList.toggle("vu", window.scrollY > 2 * window.innerHeight); }); }, { passive: true });
  })();
  /* Sous-adresse choisie dans la page (onglet d’un duel, d’une crise, d’un simulateur) : l’adresse, le titre et le fil suivent, sans recharger */
  A.sousAdresse = (h) => {
    if (location.hash === "#" + h) return;
    try { history.replaceState(history.state, "", "#" + h); } catch (e) { return; }
    const r = parse(location.hash); document.title = titleFor(r); filAriane(r); adressePropre();
  };
  function titleFor(r) {
    if (r.debat) return `${debateTitle(OEC.debates.find((d) => d.id === r.debat))} · Œconomia`;
    if (r.crise) return `${OEC.crises.find((c) => c.id === r.crise).nom} · Œconomia`;
    if (r.lab != null && OEC.labNames) return `${OEC.labNames[r.lab]} · Œconomia`;
    if (r.v === "eco") return `${ECO[r.id].nom} · Œconomia`;
    if (r.v === "question") return `${OEC.questions.find((q) => q.id === r.id).court} · Œconomia`;
    if (r.v === "tournant") return `${TOURNANT(r.id).court} · Œconomia`;
    if (r.v === "tournants") return "Les grands moments · Œconomia";
    if (r.v === "concept") return `${CONCEPT[r.id].nom} · Œconomia`;
    const names = { carte: "Carte des idées", feuilleton: "Le Dérailleur, un feuilleton en dix épisodes", quotidien: "L’économie du quotidien", decouvrir: "Découvrir", comprendre: "Comprendre", debattre: "Débattre", "s-entrainer": "S’entraîner", histoire: "L’histoire des idées", questions: "Les grandes questions", concepts: "Les mots de l’économie", controverses: "Les débats", pantheon: "Économistes", labo: "Simulateurs", crises: "Les crises", boussole: "Quel économiste êtes-vous ?", tutorat: "Interroger un économiste", actualite: "L’actualité décodée", entrainement: "Exercices", methode: "Fiches de méthode", sources: "Sources et méthode", progression: "Ma progression", parcours: "Parcours guidés", enseigner: "Enseigner avec Œconomia", apropos: "À propos", familles: "Les courants de pensée", revision: "Révision du jour", positionnement: "Test de niveau", genealogie: "Généalogie des idées", chiffres: "Les chiffres", examens: "Examens blancs" };
    return names[r.v] ? `${names[r.v]} · Œconomia` : "Œconomia";
  }
  function go(hash, fn) {
    clearTimeout(saveT); saveState();
    pending = fn || null;
    if (location.hash === "#" + hash) route(); else location.hash = hash;
  }
  A.go = go;
  /* Fondu sur les bords de la barre de navigation quand des liens sont hors de vue */
  function navFade() {
    const n = $("#nav"); if (!n) return;
    n.classList.toggle("fade-r", n.scrollLeft + n.clientWidth < n.scrollWidth - 2);
    n.classList.toggle("fade-l", n.scrollLeft > 2);
  }
  if ($("#nav")) { $("#nav").addEventListener("scroll", navFade, { passive: true }); window.addEventListener("resize", navFade); setTimeout(navFade, 0); }
  A.navFade = navFade;
  /* Méga-menu de l’en-tête : un panneau par entrée, ouvert au clic (et au survol à la souris), fermé par Échap,
     au clic dehors ou en quittant le panneau ; motif « disclosure navigation » de l’APG du W3C */
  (function () {
    const drops = $$("[data-mm]");
    if (!drops.length) return;
    const panneau = (b) => document.getElementById(b.getAttribute("aria-controls"));
    let cur = null, timer = null, depuis = 0;
    const show = (b, o, focus) => {
      clearTimeout(timer);
      drops.forEach((d) => { const on = !!o && d === b, pn = panneau(d); if (pn) pn.hidden = !on; d.setAttribute("aria-expanded", on ? "true" : "false"); });
      cur = o ? b : null; if (o) depuis = Date.now();
      if (o && focus) { const f = panneau(b).querySelector("a"); if (f) f.focus(); }
    };
    A.navMenu = (o) => { if (!o && cur) show(cur, false); };
    drops.forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation();
      if (cur === b && Date.now() - depuis < 400) return; /* déjà ouvert par le survol, juste avant le clic */
      show(b, cur !== b, e.detail === 0);
    }));
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const quitte = () => { clearTimeout(timer); timer = setTimeout(() => { if (cur) show(cur, false); }, 250); };
      drops.forEach((b) => {
        b.addEventListener("mouseenter", () => { clearTimeout(timer); timer = setTimeout(() => show(b, true), cur ? 0 : 150); });
        b.addEventListener("mouseleave", quitte);
      });
      $$(".mm").forEach((pn) => { pn.addEventListener("mouseenter", () => clearTimeout(timer)); pn.addEventListener("mouseleave", quitte); });
    }
    document.addEventListener("click", (e) => { if (cur && !panneau(cur).contains(e.target)) show(cur, false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && cur) { const b = cur; show(b, false); b.focus(); } });
    $$(".mm").forEach((pn) => {
      pn.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        const items = [...pn.querySelectorAll("a")], i = items.indexOf(document.activeElement);
        e.preventDefault(); items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus();
      });
      pn.addEventListener("focusout", (e) => { if (cur && !pn.contains(e.relatedTarget) && e.relatedTarget !== cur) show(cur, false); });
    });
    /* Affichage : taille du texte et thème dans un petit menu */
    const aff = $("#affBtn"), affM = $("#affMenu");
    if (aff && affM) {
      const ouvre = (o) => { affM.hidden = !o; aff.setAttribute("aria-expanded", o ? "true" : "false"); };
      aff.addEventListener("click", (e) => { e.stopPropagation(); ouvre(affM.hidden); if (!affM.hidden && e.detail === 0) { const f = affM.querySelector("button"); if (f) f.focus(); } });
      document.addEventListener("click", (e) => { if (!affM.hidden && !affM.contains(e.target)) ouvre(false); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !affM.hidden) { ouvre(false); aff.focus(); } });
    }
    /* Raccourci affiché dans le champ de recherche : ⌘ K sur Mac */
    if (/Mac|iPhone|iPad/.test(navigator.platform || "")) $$(".search-btn kbd").forEach((k) => (k.textContent = "⌘ K"));
  })();
  /* Téléphone : menu plein écran */
  (function () {
    const btn = $("#menuBtn"), panel = $("#mnav"), close = $("#mnavClose");
    if (!btn || !panel) return;
    const open = (o) => {
      panel.hidden = !o; btn.setAttribute("aria-expanded", o ? "true" : "false");
      document.documentElement.classList.toggle("mnav-open", o);
      if (o) { const on = panel.querySelector("a.on") || close; on.focus({ preventScroll: true }); if (on !== close) on.scrollIntoView({ block: "center" }); }
      else btn.focus({ preventScroll: true });
    };
    A.mobileMenu = open;
    btn.addEventListener("click", () => open(true));
    close.addEventListener("click", () => open(false));
    panel.addEventListener("click", (e) => {
      const t = e.target.closest("[data-click]"); if (t) { const b = document.getElementById(t.dataset.click); if (b) b.click(); return; }
      if (e.target.closest("a[href^='#']")) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); document.documentElement.classList.remove("mnav-open"); }
    });
    document.addEventListener("keydown", (e) => {
      if (panel.hidden) return;
      if (e.key === "Escape") open(false);
      if (e.key === "Tab") {
        const f = [...panel.querySelectorAll("a, button")], i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    /* le menu téléphone sert jusqu’à 1023 px de large, comme dans le CSS */
    window.addEventListener("resize", () => { if (!panel.hidden && !matchMedia("(max-width: 1023px)").matches) open(false); });
  })();
  /* ŒconoChat : un point attire l’œil tant que le visiteur ne l’a pas ouvert */
  /* hauteur réelle de l’en-tête collant (plus haute sur téléphone, où la navigation passe sur une seconde ligne) */
  A.headH = () => { const h = document.querySelector(".top"); return (h ? h.offsetHeight : 56) + 20; };

  /* Liens enrichis : data-lab, data-crisis, data-debat, data-map, data-tl, data-tutor */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    const d = a.dataset;
    let fn = null;
    const seule = d.crisis && OEC.crises.find((c) => c.id === d.crisis && c.page);
    if (seule) { e.preventDefault(); if ($("#searchDlg").open) $("#searchDlg").close(); location.hash = seule.page; return; }
    /* Après la sélection, on amène l’élément choisi sous l’en-tête s’il est hors de vue (sur téléphone, il est souvent deux écrans plus bas) */
    const vers = (sel) => { const t = document.querySelector(sel); if (!t || !t.offsetParent) return; const top = t.getBoundingClientRect().top; if (top < A.headH() || top > window.innerHeight * 0.6) window.scrollTo({ top: top + window.scrollY - A.headH() - 8, behavior: "instant" }); };
    if (d.lab != null) fn = () => { if (window.OECLABS) window.OECLABS.show(+d.lab); vers("#labTabs"); };
    else if (d.crisis) fn = () => { A.showCrisis(d.crisis); vers("#crisisTabs"); };
    else if (d.debat) fn = () => { A.selectDebate(d.debat); vers("#arena"); };
    else if (d.map) fn = () => setTimeout(() => { document.getElementById("genealogie").scrollIntoView(); A.mapFocus && A.mapFocus(d.map); }, 220);
    else if (d.tl != null) fn = () => { A.selectTimeline(+d.tl); vers("#tlDetail"); };
    else if (d.tutor) fn = () => window.OECTUTOR && window.OECTUTOR.pick(d.tutor);
    pending = fn;
    const href = a.getAttribute("href");
    if (href === location.hash || (href === "#accueil" && !location.hash)) { e.preventDefault(); route(); }
    if ($("#searchDlg").open) $("#searchDlg").close();
  });
  window.addEventListener("hashchange", route);

  /* ---------- Barre de progression et lecture terminée ---------- */
  function updateProgress() {
    const bar = $("#readbar");
    const art = readKey && $(`body[data-view] main [data-view="${document.body.dataset.view}"] .prose`);
    if (!art) { bar.style.width = "0"; return; }
    const r = art.getBoundingClientRect(), total = r.height - window.innerHeight * 0.6;
    const p = Math.max(0, Math.min(1, -r.top / Math.max(1, total)));
    bar.style.width = (p * 100).toFixed(1) + "%";
    if (p > 0.92) markRead(readKey);
  }
  window.addEventListener("scroll", () => requestAnimationFrame(updateProgress), { passive: true });

  /* ---------- Cartes réutilisables ---------- */
  const faceList = (ids) => ids.length
    ? `<div class="face-list">${ids.map((id) => `<a href="#eco-${id}"><img loading="lazy" src="${A.portrait(id)}" alt="" width="24" height="24">${ECO[id].nom}</a>`).join("")}</div>`
    : `<p class="muted" style="font-size:13px">Aucun auteur de ce panthéon.</p>`;
  const conceptChips = (ids) => ids.filter((id) => CONCEPT[id]).length
    ? `<div class="cchips">${ids.filter((id) => CONCEPT[id]).map((id) => `<a href="#c-${id}">${CONCEPT[id].nom}</a>`).join("")}</div>` : "";
  const debateCard = (d) => `<a class="next-card" href="#controverse-${d.id}" data-debat="${d.id}"><span class="suite-tetes">${OEC.tete(d.a)}${OEC.tete(d.b)}</span><span><small>Controverse · ${d.annee}</small>${debateTitle(d)} : ${d.titre}</span></a>`;
  const labCard = (i) => `<a class="next-card" href="#simulateur-${OEC.labIds[i]}" data-lab="${i}"><span class="ico">${ICONE("simulateurs")}</span><span><small>Simulateur</small>${OEC.labNames[i]}</span></a>`;
  const crisisCard = (c) => `<a class="next-card" ${c.page ? `href="#${c.page}"` : `href="#crise-${c.id}" data-crisis="${c.id}"`}><span class="ico" style="background:color-mix(in srgb, var(--serial) 14%, transparent); color:var(--serial)">${ICONE("crises")}</span><span><small>Crise · ${c.annee}</small>${c.nom}</span></a>`;
  /* Dossiers liés à une série de la page « Les chiffres » */
  const CHIFFRES_Q = { monnaie: ["inflation", "L’inflation"], croissance: ["croissance", "La croissance du PIB"], chomage: ["chomage", "Le chômage"], dette: ["dette", "La dette publique"], "ia-emploi": ["chomage", "Le chômage"] };
  const chiffresCard = (c) => `<a class="next-card" href="#chiffres-${c[0]}"><span class="ico">${ICONE("chiffres")}</span><span><small>Les chiffres</small>${c[1]} dans dix économies, sur longue période</span></a>`;
  /* lien vers la carte des idées, centrée sur la page lue */
  const carteCard = (cle) => `<a class="next-card" href="#carte-${cle}"><span class="ico">${ICONE("histoire")}</span><span><small>Carte des idées</small>Voir ses liens sur la carte</span></a>`;
  const questionCard = (q) => `<a class="next-card" href="#q-${q.id}"><span class="ico">${ICONE("questions")}</span><span><small>Grande question</small>${q.titre}</span></a>`;
  const tlCard = (ev, i) => `<a class="next-card" href="#histoire" data-tl="${i}"><span class="ico">${ev.y < 0 ? "−" + Math.abs(ev.y) : ev.y}</span><span><small>Sur la frise</small>${ev.t}</span></a>`;
  /* « À lire ensuite » : une seule proposition en fin d’article, la première que le visiteur n’a pas encore lue.
     Les autres liens restent dans la colonne « Pour continuer », quatre visibles et le reste replié. */
  const visages = (...ids) => `<span class="suite-tetes">${ids.map((x) => OEC.tete(x) || `<img loading="lazy" src="${A.portrait(x)}" alt="" width="62" height="62">`).join("")}</span>`;
  const SUITE = {
    debat: (d, id) => { const autre = d.a === id ? d.b : d.b === id ? d.a : null;
      return { href: "#controverse-" + d.id, attr: ` data-debat="${d.id}"`, genre: "Controverse", titre: autre ? `Et si ${ECO[autre].nom} avait raison ?` : d.titre,
        txt: autre ? `${d.titre} Les deux points de vue, face à face. À vous de vous faire un avis.` : `${ECO[d.a].nom} et ${ECO[d.b].nom} ne sont pas d’accord. Leurs arguments, face à face.`, img: autre ? visages(autre) : visages(d.a, d.b) }; },
    question: (q) => ({ href: "#q-" + q.id, cle: "q-" + q.id, genre: "Grande question", titre: q.titre, txt: premPhrase(q.chapo) }),
    sujet: (t) => ({ href: tHref(t), cle: "t-" + t.id, genre: `${estFE(t) ? "Le Dérailleur, " + t.periode.toLowerCase() : estDC(t) ? "Dossier de crise" : estVQ(t) ? "Situation du quotidien" : estAD(t) ? "Dans l’actualité" : "Grand moment"} · ${t.min} min`, titre: t.titre, txt: premPhrase(t.chapo) }),
    notion: (c) => ({ href: "#c-" + c.id, cle: "c-" + c.id, genre: "Notion", titre: c.nom, txt: c.court }),
    auteur: (e) => ({ href: "#eco-" + e.id, cle: "eco-" + e.id, genre: "Économiste", titre: e.nom, txt: e.devise, img: visages(e.id) })
  };
  const choisirSuite = (L) => L.find((x) => !x.cle || !isRead(x.cle)) || L[0];
  const suiteHTML = (x) => x ? `<a class="suite" href="${x.href}"${x.attr || ""}>${x.img || ""}<span class="suite-txt"><small>À lire ensuite · ${x.genre}</small><b>${x.titre}</b><span>${x.txt}</span></span><span class="suite-go" aria-hidden="true">→</span></a>` : "";
  const pileCartes = (cartes, suite) => {
    const L = suite ? cartes.filter((c) => !c.includes(`href="${suite.href}"`)) : cartes;
    return `<div class="stack">${L.slice(0, 4).join("")}</div>${L.length > 4 ? `<details class="stack-plus"><summary>${L.length === 5 ? "Voir une autre piste" : `Voir ${L.length - 4} autres pistes`}</summary><div class="stack">${L.slice(4).join("")}</div></details>` : ""}`;
  };
  const qCardBig = (q) => `<a class="qcard" href="#q-${q.id}"><span class="k">${q.court} · ${minutes(words(q.html))} min ${readPill("q-" + q.id)}</span><b>${q.titre}</b><p>${q.chapo}</p><span class="faces">${q.auteurs.slice(0, 7).map((id) => `<img loading="lazy" src="${A.portrait(id)}" alt="" width="30" height="30" title="${ECO[id].nom}">`).join("")}</span></a>`;

  /* Sommaire : numérote les intertitres et produit la liste */
  /* Découpe le texte d’un dossier en blocs repliables, un par chapitre (titre h3).
     Ce qui précède le premier chapitre (encadré « L’essentiel ») reste visible. */
  function dossierBlocs(html) {
    const t = document.createElement("template"); t.innerHTML = html;
    const tete = [], chap = [];
    [...t.content.childNodes].forEach((n) => {
      if (n.nodeType === 1 && n.tagName === "H3") chap.push({ titre: n.innerHTML, nodes: [] });
      else if (chap.length) chap[chap.length - 1].nodes.push(n);
      else tete.push(n);
    });
    if (chap.length < 3) return html;
    const out = (nodes) => nodes.map((n) => (n.nodeType === 1 ? n.outerHTML : n.nodeType === 3 ? n.textContent.replace(/&/g, "&amp;").replace(/</g, "&lt;") : "")).join("");
    return `${out(tete)}${presBlocs()}
      <div class="blocs">${chap.map((c, i) => { const h = out(c.nodes); return `
        <details class="bloc" id="bloc-ch${i + 1}">
          <summary><span class="bnum">${String(i + 1).padStart(2, "0")}</span><span class="btxt"><b>${c.titre}</b><small>${minutes(words(h))} min</small></span><span class="bchev" aria-hidden="true"></span></summary>
          <div class="bbody">${h}</div>
        </details>`; }).join("")}</div>`;
  }
  function toc(container, label, replier) {
    const hs = $$("h3", container);
    hs.forEach((h, i) => (h.id = `${label}-s${i + 1}`));
    return hs.length > 2 ? `<div class="toc-bloc"><h4>Sommaire</h4><ol class="toc">${hs.map((h) => `<li><a href="#${location.hash.slice(1)}" data-scroll="${h.id}">${h.textContent}</a></li>`).join("")}</ol>${replier ? presBtn("blocs", "Replier les chapitres") : ""}</div>` : "";
  }
  /* Présentation : texte continu (par défaut) ou chapitres repliés. Le bouton est sous le sommaire, ou au-dessus des blocs. */
  const presBtn = (val, txt) => `<button type="button" class="pres-btn" data-pres="${val}">${txt}</button>`;
  const presBlocs = () => `<p class="pres-ligne">${presBtn("continu", "Afficher le texte en continu")}<button type="button" class="pres-btn" data-allblocs="1">Tout ouvrir</button><button type="button" class="pres-btn" data-allblocs="0">Tout fermer</button></p>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pres], [data-allblocs]"), z = b && b.closest("#qpageInner, #tpageInner, #cpageInner, #ecopageInner"); if (!z) return;
    if (b.dataset.allblocs) { $$("details.bloc", z).forEach((d) => (d.open = b.dataset.allblocs === "1")); return; }
    setPref("oec-blocs", b.dataset.pres); window.scrollTo(0, 0);
    if (z._rendre) z._rendre();
  });
  /* En texte continu, seul le chapitre « Sources » reste replié : la liste est longue et se lit rarement d’une traite. */
  function sourcesRepliees(html) {
    const k = html.lastIndexOf("<h3>Sources</h3>"); if (k < 0) return html;
    const reste = html.slice(k + 16); if (/<h3[ >]/.test(reste)) return html;
    return `${html.slice(0, k)}<details class="sources-repli"><summary>Sources</summary>${reste}</details>`;
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-scroll]"); if (!a) return;
    e.preventDefault(); e.stopPropagation();
    const t = document.getElementById(a.dataset.scroll);
    if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - A.headH(), behavior: A.reduced ? "auto" : "smooth" });
  }, true);

  /* Colonne « Dans ce thème » des notices et portraits : les pages sœurs, la page ouverte marquée.
     Sur grand écran une colonne fixe à gauche ; entre 1024 et 1279 px un menu sous le fil d’Ariane ; absente en dessous. */
  function themeNav(titre, items, actif) {
    return `<nav class="theme-nav" aria-label="Dans ce thème"><button class="theme-menu-btn" type="button" aria-expanded="false">Dans ce thème <span aria-hidden="true">▾</span></button>
      <div class="theme-list"><h4>Dans ce thème</h4><p class="theme-titre">${titre}</p><ol>${items.map(([h, l]) => `<li><a href="#${h}"${h === actif ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}</ol></div></nav>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".theme-menu-btn"), ouvert = $(".theme-nav.ouvert");
    if (ouvert && (!b || b.parentNode !== ouvert) && !e.target.closest(".theme-nav.ouvert .theme-list")) { ouvert.classList.remove("ouvert"); $(".theme-menu-btn", ouvert).setAttribute("aria-expanded", "false"); }
    else if (ouvert && b && b.parentNode === ouvert) { ouvert.classList.remove("ouvert"); b.setAttribute("aria-expanded", "false"); return; }
    if (b && b.parentNode !== ouvert) { b.parentNode.classList.add("ouvert"); b.setAttribute("aria-expanded", "true"); }
  });
  document.addEventListener("keydown", (e) => { const o = $(".theme-nav.ouvert"); if (e.key === "Escape" && o) { o.classList.remove("ouvert"); const b = $(".theme-menu-btn", o); b.setAttribute("aria-expanded", "false"); b.focus(); } });
  /* Listes, sous 1024 px : le bouton « Filtrer par… » ouvre ou ferme les pastilles */
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".filtre-btn"); if (!b) return;
    const o = b.parentNode.classList.toggle("ouvert"); b.setAttribute("aria-expanded", o ? "true" : "false");
  });
  /* Sur téléphone et tablette, le sommaire se replie sous l’en-tête au lieu d’attendre la fin de la page */
  function tocMobile(inner) {
    const ol = $(".aside .toc", inner), lay = $(".article-layout", inner); if (!ol || !lay) return;
    const d = document.createElement("details"); d.className = "toc-mobile";
    d.innerHTML = `<summary>Sommaire (${ol.children.length})</summary>`; d.appendChild(ol.cloneNode(true)); const pb = $(".aside .toc-bloc .pres-btn", inner); if (pb) d.appendChild(pb.cloneNode(true)); lay.before(d);
  }
  /* Sommaire : la section en cours de lecture est marquée */
  let spyRaf = 0;
  function spy() {
    spyRaf = 0; const liens = $$(".toc a[data-scroll]"); if (!liens.length) return;
    const lim = A.headH() + 40; let cur = null;
    liens.forEach((a) => { const t = document.getElementById(a.dataset.scroll); if (t && t.offsetParent && t.getBoundingClientRect().top <= lim) cur = a.dataset.scroll; });
    liens.forEach((a) => { const on = a.dataset.scroll === cur; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
  }
  window.addEventListener("scroll", () => { if (!spyRaf) spyRaf = requestAnimationFrame(spy); }, { passive: true });

  /* ---------- Accueil ---------- */
  /* La controverse du moment : une par semaine, à tour de rôle */
  function duelDuMoment() {
    const z = $("#homeDuel"); if (!z || !OEC.debates.length) return;
    const d = OEC.debates[Math.floor(Date.now() / 6048e5) % OEC.debates.length];
    z.innerHTML = `<a class="duel-home" href="#controverse-${d.id}"><span class="eyebrow">Controverse du moment</span>${OEC.sceneDuel(d.a, d.b)}<b>${debateTitle(d)}</b><p>${d.titre}${/[?!.]$/.test(d.titre) ? "" : "."} ${String(d.contexte).replace(/<[^>]+>/g, "")}</p><span class="go">Voir le duel →</span></a>`;
  }
  /* Des questions de tous les jours pour commencer ; en dessous, la notion que la page fait découvrir */
  const DEPART = [
    ["Pourquoi mon loyer augmente-t-il ?", "#vq-loyer", "L’offre et la demande"],
    ["Pourquoi tant d’applis sont-elles gratuites ?", "#vq-applis-gratuites", "Les effets de réseau"],
    ["L’intelligence artificielle va-t-elle détruire des emplois ?", "#q-ia-emploi", "La destruction créatrice"],
    ["Pourquoi les crises reviennent-elles ?", "#q-crises", "L’instabilité financière"],
    ["Le bitcoin est-il une monnaie ?", "#vq-bitcoin", "Les fonctions de la monnaie"],
    ["Pourquoi les billets de concert partent-ils si vite ?", "#vq-concert", "Le surplus et les enchères"]
  ];
  function home() {
    duelDuMoment();
    $("#qIndex").innerHTML = OEC.questions.map(qCardBig).join("");
    const hc = $("#homeConcepts");
    if (hc) hc.innerHTML = DEPART.map(([q, href, notion]) => `<a class="depart" href="${href}"><b>${q.replace(/\S+-(?:t-)?(?:il|elle)s?(?=\s)/g, `<span class="insec">$&</span>`)}</b><small>${notion}</small></a>`).join("");
    refreshCounts();
  }
  function refreshCounts() {
    const nq = OEC.questions.filter((q) => isRead("q-" + q.id)).length;
    const nc = OEC.concepts.filter((c) => isRead("c-" + c.id)).length;
    const ne = OEC.economists.filter((e) => isRead("eco-" + e.id)).length;
    const el = $("#readStats");
    if (el) { el.hidden = !(nq + nc + ne); el.innerHTML = `Votre lecture : <b>${nq}</b> / ${OEC.questions.length} questions · <b>${ne}</b> / ${OEC.economists.length} auteurs · <b>${nc}</b> / ${OEC.concepts.length} concepts`; }
    const qi = $("#qReadCount"); if (qi) qi.textContent = nq ? `${nq} sur ${OEC.questions.length} lues` : "";
    const ci = $("#cReadCount"); if (ci) ci.textContent = nc ? `${nc} sur ${OEC.concepts.length} lus` : "";
  }

  /* ---------- Page « grande question » ---------- */
  function renderQuestion(id) {
    const i = OEC.questions.findIndex((q) => q.id === id), q = OEC.questions[i];
    const prev = OEC.questions[i - 1], next = OEC.questions[i + 1];
    const L = q.liens || {};
    const more = [];
    if (L.debat) more.push(debateCard(OEC.debates.find((d) => d.id === L.debat)));
    more.push(...adCards((t) => ((t.liens || {}).questions || []).includes(id)));
    OEC.debates.filter((d) => d.id !== L.debat && q.auteurs.includes(d.a) && q.auteurs.includes(d.b)).forEach((d) => more.push(debateCard(d)));
    if (L.lab != null) more.push(labCard(L.lab));
    if (L.crise) more.push(crisisCard(OEC.crises.find((c) => c.id === L.crise)));
    if (CHIFFRES_Q[id]) more.push(chiffresCard(CHIFFRES_Q[id]));
    const keys = [...new Set((q.html.match(/data-g="([^"]+)"/g) || []).map((m) => m.slice(8, -1)))];
    OEC.concepts.forEach((c) => { if (c.questions.includes(id) && !keys.includes(c.id)) keys.push(c.id); });
    const suite = choisirSuite([...(L.debat ? [SUITE.debat(OEC.debates.find((d) => d.id === L.debat))] : []), ...TOURNANTS().filter((t) => ((t.liens || {}).questions || []).includes(id)).map(SUITE.sujet), ...keys.filter((k) => CONCEPT[k]).map((k) => SUITE.notion(CONCEPT[k])), ...(next ? [SUITE.question(next)] : [])]);
    const inner = $("#qpageInner");
    /* quatre questions pour vérifier sa compréhension, puis les exercices du thème */
    const DQ = (OEC.dossierQuiz || {})[id];
    const quizDossier = DQ ? `<h3>Vérifier sa compréhension</h3><div class="quizbox">${DQ.quiz.map((x, i) => `
        <div class="quizq" data-c="${x.c}"><p class="qq"><b>${i + 1}.</b> ${x.q}</p>
          <div class="qopts">${ordreReponses(x).map((j) => `<button class="qopt" data-j="${j}">${x.o[j]}</button>`).join("")}</div>
          <p class="qexpl" hidden>${x.e}</p></div>`).join("")}
        <p class="qscore" hidden></p></div>
        <p class="dq-train"><a class="btn small" href="#ex-${DQ.theme}-1">S’entraîner sur ce thème →</a></p>` : "";
    /* Texte continu par défaut ; « Replier les chapitres », sous le sommaire, donne la présentation en blocs */
    const blocs = pref("oec-blocs", "continu") === "blocs";
    const corps = blocs ? dossierBlocs(q.html) : sourcesRepliees(q.html);
    inner.innerHTML = `
      <header class="article-head"><p class="eyebrow">Grande question · ${q.court} · ${minutes(words(q.html))} min de lecture ${readPill("q-" + id)}</p><h1>${q.titre}</h1><p class="chapo">${q.chapo}</p></header>
      <div class="article-layout">
        <article class="prose">${corps}${quizDossier}${suiteHTML(suite)}</article>
        <aside class="aside" id="qAside"></aside>
      </div>
      <nav class="pager">
        ${prev ? `<a href="#q-${prev.id}"><small>← Question précédente</small><b>${prev.titre}</b></a>` : `<a href="#questions"><small>← Retour</small><b>Toutes les questions</b></a>`}
        ${next ? `<a href="#q-${next.id}"><small>Question suivante →</small><b>${next.titre}</b></a>` : `<a href="#concepts"><small>Et maintenant →</small><b>Explorer les concepts</b></a>`}
      </nav>`;
    more.push(carteCard("q-" + id));
    inner._rendre = () => renderQuestion(id);
    $("#qAside").innerHTML = `${blocs ? "" : toc($(".prose", inner), "q", true)}
      <div><h4>Les auteurs</h4>${faceList(q.auteurs)}</div>
      ${keys.length ? `<div><h4>Concepts clés</h4>${conceptChips(keys)}</div>` : ""}
      <div><h4>Pour continuer</h4>${pileCartes(more, suite)}</div>`;
    tocMobile(inner); spy();
    $$("dfn", inner).forEach((d) => (d.tabIndex = 0));
    if (DQ) wireQuiz(inner);
  }

  /* ---------- Les grands tournants : liste et page d’un sujet (même mise en page que les dossiers) ---------- */
  /* Chronologie verticale de la page de liste, groupée par époque */
  const T_ERAS = [
    { nom: "De l’étalon-or à la guerre", per: "1871-1944", txt: "La première mondialisation, la Grande Guerre, l’hyperinflation et la Grande Dépression.", col: "var(--gold)", fin: 1944 },
    { nom: "L’ordre d’après-guerre", per: "1944-1973", txt: "Reconstruire, ouvrir les échanges, décoloniser, et vingt-cinq ans de croissance rapide.", col: "var(--plum)", fin: 1973 },
    { nom: "Crises et tournant libéral", per: "1973-1989", txt: "Chocs pétroliers, stagflation, révolution conservatrice, réformes chinoises et crise de la dette.", col: "var(--serial)", fin: 1989 },
    { nom: "La mondialisation et ses crises", per: "Depuis 1989", txt: "Fin du communisme, réformes libérales, euro et crises financières dans les pays émergents.", col: "var(--note)", fin: Infinity }
  ];
  const premPhrase = (s) => { const i = s.indexOf(". "); return i > 0 ? s.slice(0, i + 1) : s; };
  const tItem = (t, col) => `<li class="tc-item"><a href="#t-${t.id}" style="--tc:${col}"><span class="tc-year">${t.debut}</span><b>${t.court}</b><span class="k">${t.periode} · ${OEC.crises.some((c) => c.page === "t-" + t.id) ? "3 ou " : ""}${t.min} min ${readPill("t-" + t.id)}</span><p>${premPhrase(t.chapo)}</p></a></li>`;
  function renderTournants() {
    const z = $("#tIndex"); if (!z) return;
    const L = TOURNANTS().filter((t) => !t.rubrique).sort((a, b) => a.debut - b.debut);
    let debut = -Infinity;
    z.innerHTML = T_ERAS.map((e) => { const items = L.filter((t) => t.debut >= debut && t.debut < e.fin); debut = e.fin; return items.length ? `<section class="tc-era-bloc"><div class="tc-era"><h2>${e.nom}</h2><p>${e.per}. ${e.txt}</p></div><ol class="tc-list">${items.map((t) => tItem(t, e.col)).join("")}</ol></section>` : ""; }).join("");
  }
  /* Courbe type d’une bulle : cinq repères numérotés, puis ce qui s’est passé à chaque étape */
  const REPERES = [[69, 259], [201, 219], [297, 126], [382, 48], [453, 159]];
  const courbeBulle = (c) => `<figure class="schema bulle"><svg viewBox="0 0 600 300" role="img" aria-label="Courbe type d’une bulle : les cours montent lentement, s’envolent, puis s’effondrent.">
      <line x1="30" y1="280" x2="580" y2="280" style="stroke:var(--line); stroke-width:1.5"/>
      <path d="M30,262 C120,258 170,240 230,200 S330,60 380,48 C410,42 430,90 450,150 S520,270 575,262 L575,280 L30,280 Z" style="fill:var(--serial); opacity:.09"/>
      <path d="M30,262 C120,258 170,240 230,200 S330,60 380,48 C410,42 430,90 450,150 S520,270 575,262" style="fill:none; stroke:var(--serial); stroke-width:3; stroke-linecap:round"/>
      ${REPERES.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="17" style="fill:var(--card); stroke:var(--serial); stroke-width:2.5"/><text x="${x}" y="${y + 6.5}" text-anchor="middle" style="fill:var(--serial); font:700 19px Geist, sans-serif">${i + 1}</text>`).join("")}
    </svg><ol class="bulle-temps">${c.temps.map((p, i) => `<li><b>${OEC.phaseNames[i]}.</b> ${p}</li>`).join("")}</ol>
    <figcaption>Forme simplifiée d’une bulle, d’après l’historien Charles Kindleberger. <a href="#crise-tulipes">Comparer avec les autres bulles</a></figcaption></figure>`;
  /* ---------- Le feuilleton : liste des épisodes et page d’un épisode ---------- */
  function renderFeuilleton() {
    const z = $("#feIndex"); if (!z) return;
    const L = EPISODES(), reste = L.find((t) => !isRead("t-" + t.id)), deja = L.some((t) => isRead("t-" + t.id));
    $("#feDebut").innerHTML = `<a class="btn" href="${tHref(reste || L[0])}">${!deja ? "Lire le premier épisode" : reste ? `Reprendre à l’épisode ${reste.debut}` : "Relire depuis le début"} →</a>`;
    z.innerHTML = L.map((t) => `<li><a class="fe-card" href="${tHref(t)}"><img src="images/feuilleton/${t.id}.webp" alt="" width="640" height="380" loading="${t.debut < 4 ? "eager" : "lazy"}"><span class="k">${t.periode} · ${t.min} min ${readPill("t-" + t.id)}</span><b>${t.titre}</b></a></li>`).join("");
  }
  function renderEpisode(id) {
    const L = EPISODES(), i = L.findIndex((t) => t.id === id), t = L[i], prev = L[i - 1], next = L[i + 1], inner = $("#tpageInner");
    const T = (OEC.tournants || {})[id];
    inner._rendre = () => renderEpisode(id);
    inner.innerHTML = `<div class="fe">
      <header class="article-head"><p class="eyebrow">Le Dérailleur · ${t.periode} sur ${L.length} · ${t.min} min ${readPill("t-" + id)}</p><h1>${t.titre}</h1></header>
      ${T ? `<img class="fe-img" src="${T.image}" alt="${T.alt}" width="640" height="380">
      <article class="prose">${T.avant}
        <div class="fe-q" role="group" aria-labelledby="feQ"><p class="fe-qt" id="feQ">${T.question}</p>${T.choix.map((c, k) => `<button type="button" data-k="${k}" aria-pressed="false">${c}</button>`).join("")}<div class="fe-rep" aria-live="polite"></div></div>
        ${T.html}</article>` : `<p>${t.chapo}</p>`}
      <nav class="pager" aria-label="Épisodes">
        ${prev ? `<a href="${tHref(prev)}"><small>← ${prev.periode}</small><b>${prev.titre}</b></a>` : `<a href="#feuilleton"><small>← Retour</small><b>Tous les épisodes</b></a>`}
        ${next ? `<a href="${tHref(next)}"><small>${next.periode} →</small><b>${next.titre}</b></a>` : `<a href="#feuilleton"><small>Et maintenant →</small><b>Tous les épisodes</b></a>`}
      </nav></div>`;
    if (T) $$(".fe-q button", inner).forEach((b) => (b.onclick = () => {
      $$(".fe-q button", inner).forEach((x) => x.setAttribute("aria-pressed", x === b));
      $(".fe-rep", inner).innerHTML = `<p>${T.retours[+b.dataset.k]}</p>`;
    }));
    $$("dfn", inner).forEach((d) => (d.tabIndex = 0));
  }
  const feCard = (x) => `<a class="next-card" href="${tHref(x)}"><span class="ico">${ICONE("feuilleton")}</span><span><small>Le Dérailleur, ${x.periode.toLowerCase()}</small>${x.titre}</span></a>`;
  function renderTournant(id) {
    if (estFE(TOURNANT(id))) return renderEpisode(id);
    const rubT = TOURNANT(id).rubrique || "", dc = rubT === "crises", vq = rubT === "quotidien", ad = rubT === "actualite";
    const list = TOURNANTS().filter((t) => (t.rubrique || "") === rubT).sort((a, b) => a.debut - b.debut), i = list.findIndex((t) => t.id === id), t = list[i];
    const genre = dc ? "Dossier de crise" : vq ? "L’économie du quotidien" : ad ? "L’actualité décodée" : "Grand moment";
    const prev = list[i - 1], next = list[i + 1], T = Object.assign({}, (OEC.tournants || {})[id] || { html: `<p>${t.chapo}</p>`, auteurs: [] });
    if (ad) { T.auteurs = T.auteurs || t.auteurs || []; T.liens = T.liens || t.liens || {}; }
    const L = T.liens || {}, more = [];
    (L.questions || []).forEach((q) => { const x = OEC.questions.find((y) => y.id === q); if (x) more.push(questionCard(x)); });
    (L.debats || []).forEach((d) => { const x = OEC.debates.find((y) => y.id === d); if (x) more.push(debateCard(x)); });
    (L.crises || []).forEach((c) => { const x = OEC.crises.find((y) => y.id === c); if (x && x.page !== tHref(t).slice(1)) more.push(crisisCard(x)); });
    if (L.lab != null) more.push(labCard(L.lab));
    (L.tournants || []).forEach((v) => { const x = TOURNANT(v); if (x) more.push(`<a class="next-card" href="${tHref(x)}"><span class="ico">${ICONE(estDC(x) ? "crises" : estVQ(x) ? "quotidien" : "tournants")}</span><span><small>${estDC(x) ? "Dossier de crise" : estVQ(x) ? "Situation du quotidien" : "Grand moment"}</small>${x.court}</span></a>`); });
    (L.situations || []).forEach((v) => { const x = TOURNANT(v); if (x) more.push(vqCard(x)); });
    if (!ad) more.push(...adCards((x) => [...((x.liens || {}).situations || []), ...((x.liens || {}).tournants || [])].includes(id)));
    if (dc) list.filter((x) => x.id !== id).forEach((x) => more.push(`<a class="next-card" href="${tHref(x)}"><span class="ico">${ICONE("crises")}</span><span><small>Dossier de crise</small>${x.court}</span></a>`));
    const keys = [...new Set([...(T.notions || []), ...(T.html.match(/#c-([a-z0-9-]+)"/g) || []).map((m) => m.slice(3, -1))])].filter((k) => CONCEPT[k]);
    const parId = (src, ids, f) => (ids || []).map((v) => src.find((y) => y.id === v)).filter(Boolean).map((x) => f(x));
    const suite = choisirSuite([...parId(OEC.questions, L.questions, SUITE.question), ...parId(OEC.debates, L.debats, SUITE.debat), ...parId(TOURNANTS(), [...(L.tournants || []), ...(L.situations || [])], SUITE.sujet), ...(next ? [SUITE.sujet(next)] : []), ...parId(OEC.concepts, keys, SUITE.notion)]);
    const inner = $("#tpageInner");
    /* Deux niveaux de lecture quand le sujet a une version courte (champ « decouvrir »), comme pour les notions */
    const V = T.decouvrir, court = !!V && pref("oec-niveau", "decouvrir") === "decouvrir";
    const Q = court && T.quiz ? Object.assign({}, T.quiz, { quiz: V.quiz.map((k) => T.quiz.quiz[k]) }) : T.quiz;
    const quiz = Q ? `<h3>Vérifier sa compréhension</h3><div class="quizbox">${Q.quiz.map((x, k) => `
        <div class="quizq" data-c="${x.c}"><p class="qq"><b>${k + 1}.</b> ${x.q}</p>
          <div class="qopts">${ordreReponses(x).map((j) => `<button class="qopt" data-j="${j}">${x.o[j]}</button>`).join("")}</div>
          <p class="qexpl" hidden>${x.e}</p></div>`).join("")}
        <p class="qscore" hidden></p></div>
        ${Q.theme ? `<p class="dq-train"><a class="btn small" href="#ex-${Q.theme}-1">S’entraîner sur ce thème →</a></p>` : ""}` : "";
    const blocs = !court && pref("oec-blocs", "continu") === "blocs";
    const longueur = minutes(words(T.html.split("<h3>S’exercer")[0].replace(/<figure[\s\S]*?<\/figure>/g, "")));
    const niveaux = V ? levelControls({ decouvrir: V }, court ? "decouvrir" : "approfondir", blocs, minutes(words(V.html)), longueur) : "";
    const corps = court ? `<p class="nfull-link"><button type="button" data-set="oec-niveau" data-val="approfondir">Lire le dossier complet : causes, conséquences, débats, exercices →</button></p>${V.html.replace("<!--courbe-->", () => courbeBulle(OEC.crises.find((c) => c.id === V.crise)))}` : blocs ? dossierBlocs(T.html) : sourcesRepliees(T.html);
    inner.innerHTML = `
      <header class="article-head"><p class="eyebrow">${genre} · ${t.periode}${V ? "" : " · "}${V ? "" : `${longueur} min de lecture, puis ${vq || ad ? "quiz" : "exercices"} `}${readPill("t-" + id)}</p><h1>${t.titre}</h1><p class="chapo">${t.chapo}</p>${ad && t.redige && Date.now() - new Date(t.redige) > 365 * 864e5 ? `<p class="ad-vieille">Cette fiche a plus d’un an. Les faits décrits ont pu évoluer depuis.</p>` : ""}</header>
      ${niveaux}
      <div class="article-layout">
        <article class="prose">${corps}${quiz}${court ? `<div class="nextlevel"><p>Vous voulez suivre la crise pas à pas, avec les chiffres, ${dc ? "la Suisse" : "un exemple calculé"} et le débat des économistes ?</p><button class="btn small" data-set="oec-niveau" data-val="approfondir">Lire le dossier complet →</button></div>` : ""}${suiteHTML(suite)}</article>
        <aside class="aside" id="tAside"></aside>
      </div>
      <nav class="pager">
        ${prev ? `<a href="${tHref(prev)}"><small>← ${dc ? "Dossier précédent" : vq ? "Situation précédente" : ad ? "Fiche précédente" : "Moment précédent"}</small><b>${prev.titre}</b></a>` : ad ? `<a href="#actualite"><small>← Retour</small><b>Toute l’actualité décodée</b></a>` : vq ? `<a href="#quotidien"><small>← Retour</small><b>Toutes les situations</b></a>` : dc ? `<a href="#crises"><small>← Retour</small><b>Toutes les crises</b></a>` : `<a href="#tournants"><small>← Retour</small><b>Tous les grands moments</b></a>`}
        ${next ? `<a href="${tHref(next)}"><small>${dc ? "Dossier suivant" : vq ? "Situation suivante" : ad ? "Fiche suivante" : "Moment suivant"} →</small><b>${next.titre}</b></a>` : ad ? `<a href="#actualite"><small>Et maintenant →</small><b>Toute l’actualité décodée</b></a>` : vq ? `<a href="#quotidien"><small>Et maintenant →</small><b>Toutes les situations</b></a>` : dc ? `<a href="#crises"><small>Et maintenant →</small><b>Toutes les crises</b></a>` : `<a href="#histoire"><small>Et maintenant →</small><b>La frise de l’histoire</b></a>`}
      </nav>`;
    more.push(carteCard(tHref(t).slice(1)));
    /* une crise et son dossier mènent à la même page : une seule carte */
    const vues = new Set(), cartes = more.filter((h) => { const a = (h.match(/href="([^"]+)"/) || [])[1]; if (a && vues.has(a)) return false; vues.add(a); return true; });
    inner._rendre = () => renderTournant(id);
    $("#tAside").innerHTML = `${blocs ? "" : toc($(".prose", inner), "t", !court)}
      ${(T.auteurs || []).length ? `<div><h4>Les économistes</h4>${faceList(T.auteurs)}</div>` : ""}
      ${keys.length ? `<div><h4>Notions clés</h4>${conceptChips(keys)}</div>` : ""}
      ${cartes.length ? `<div><h4>Pour continuer</h4>${pileCartes(cartes, suite)}</div>` : ""}`;
    tocMobile(inner); spy();
    $$("dfn", inner).forEach((d) => (d.tabIndex = 0));
    if (V) wireControls(inner, () => renderTournant(id)); else if (Q) wireQuiz(inner);
    /* petits calculs interactifs : <div class="vq-calc" data-calc="nom"></div>, construits par OEC.calculs[nom] (fichier du sujet) */
    $$("[data-calc]", inner).forEach((el) => { const f = (OEC.calculs || {})[el.dataset.calc]; if (f) try { f(el); } catch (e) { console.warn("Calcul", el.dataset.calc, e); } });
  }
  /* ---------- L’économie du quotidien : liste des situations ---------- */
  const vqCard = (x) => `<a class="next-card" href="#vq-${x.id}"><span class="ico">${ICONE("quotidien")}</span><span><small>Situation du quotidien</small>${x.court}</span></a>`;
  function renderQuotidien() {
    const z = $("#vqIndex"); if (!z) return;
    const L = TOURNANTS().filter(estVQ).sort((a, b) => a.debut - b.debut);
    /* Regroupement par thème, dans cet ordre ; une période inconnue tombe dans « Autres situations » */
    const GR = [["Argent et crédit", ["Argent et crédit"]], ["Logement", ["Logement"]], ["Prix et budget", ["Prix et budget"]], ["Consommation", ["Consommation"]], ["Travail", ["Travail", "Travail et retraite"]], ["Impôts et assurances", ["État et impôts", "Santé et assurance"]], ["Société et loisirs", ["Société", "Loisirs"]]];
    const carte = (t) => `<a class="vq-card" href="#vq-${t.id}"><span class="k">${t.periode} · ${t.min} min ${readPill("t-" + t.id)}</span><b>${t.titre}</b><p>${premPhrase(t.chapo)}</p></a>`;
    const connus = GR.flatMap((g) => g[1]), autres = L.filter((t) => !connus.includes(t.periode));
    z.innerHTML = GR.concat(autres.length ? [["Autres situations", [...new Set(autres.map((t) => t.periode))]]] : []).map(([nom, per]) => { const G = L.filter((t) => per.includes(t.periode)); return G.length ? `<h2 class="vq-h">${nom} <small>${G.length}</small></h2>${G.map(carte).join("")}` : ""; }).join("");
  }

  /* ---------- Page « économiste » ---------- */
  function renderEco(id) {
    const e = ECO[id], D = (OEC.deep || {})[id];
    const list = OEC.economists, i = list.findIndex((x) => x.id === id);
    const prev = list[i - 1], next = list[i + 1];
    const from = OEC.influences.filter((l) => l[1] === id).map((l) => l[0]);
    const to = OEC.influences.filter((l) => l[0] === id).map((l) => l[1]);
    const inSite = [];
    inSite.push(`<a class="next-card" href="#tutorat" data-tutor="${id}"><span class="ico">${ICONE("oeconochat")}</span><span><small>ŒconoChat</small>${["sen", "krugman", "summers", "acemoglu", "piketty", "duflo", "stiglitz", "mazzucato", "waring", "kelton"].includes(id) ? "Interroger un guide sur sa pensée" : "Lui poser une question"}</span></a>`);
    OEC.debates.filter((d) => d.a === id || d.b === id).forEach((d) => inSite.push(debateCard(d)));
    if (OEC.labOf[id] != null) inSite.push(labCard(OEC.labOf[id]));
    OEC.crises.filter((c) => c.theorie === id).forEach((c) => inSite.push(crisisCard(c)));
    OEC.questions.filter((q) => q.auteurs.includes(id)).forEach((q) => inSite.push(questionCard(q)));
    inSite.push(...adCards((t) => (t.auteurs || []).includes(id)));
    OEC.timeline.forEach((ev, k) => { if (ev.who === id) inSite.push(tlCard(ev, k)); });
    inSite.push(`<a class="next-card" href="#genealogie" data-map="${id}"><span class="ico">${ICONE("economistes")}</span><span><small>Généalogie</small>Voir sa lignée</span></a>`);
    inSite.push(carteCard("eco-" + id));
    const concepts = OEC.concepts.filter((c) => c.auteurs.includes(id)).map((c) => c.id);
    const lect = (OEC.lectures[id] || []);
    const suite = choisirSuite([...OEC.debates.filter((d) => d.a === id || d.b === id).map((d) => SUITE.debat(d, id)), ...OEC.questions.filter((q) => q.auteurs.includes(id)).map(SUITE.question), ...concepts.map((c) => SUITE.notion(CONCEPT[c])), ...[...to, ...from].map((x) => ECO[x]).filter((x) => x && x.devise).map(SUITE.auteur)]);
    const inner = $("#ecopageInner");
    inner.style.setProperty("--sc", schoolVar(e));
    const P = (OEC.portraits || {})[id];
    const level = P && P.decouvrir && pref("oec-niveau", "decouvrir") === "decouvrir" ? "decouvrir" : "approfondir";
    const blocs = P && level === "approfondir" && pref("oec-blocs", "continu") === "blocs";
    const pControls = P ? levelControls(P, level, blocs, P.decouvrir ? (P.decouvrir.duree || minutes(words(P.decouvrir.html))) : 0, minutes(words(noticeBody(e, P, "approfondir", false)))) : "";
    const body = P ? noticeBody(e, P, level, blocs) : `
      ${e.citation ? (e.type === "formule" ? `<blockquote class="quote-block">${e.citation}<cite>Formule qui résume sa pensée, d’après ${e.source}. Ce ne sont pas ses mots exacts.</cite></blockquote>` : `<blockquote class="quote-block">« ${e.citation} »<cite>${e.source}</cite></blockquote>`) : ""}
      ${D ? `<h3>Le contexte</h3><p>${D.contexte}</p>` : ""}
      <h3>Parcours</h3><p>${e.bio}</p>
      <h3>Idées clés</h3><ul>${e.idees.map((x) => `<li>${x}</li>`).join("")}</ul>
      ${D ? `<h3>Approfondir : ${D.concept.titre}</h3><p>${D.concept.texte}</p>` : ""}
      ${D ? `<h3>Ce qui est resté, ce qui a été contesté</h3><p>${D.heritage}</p>` : ""}
      <h3>Textes à lire</h3>
      <ul class="lect">${(D ? D.textes : [e.oeuvre[0] + ", " + e.oeuvre[1]]).map((x) => `<li>${x}</li>`).join("")}</ul>
      <h3>Pour aller plus loin</h3>
      <ul class="lect">${lect.map((x) => `<li>${x}</li>`).join("")}${OEC.lecturesGenerales.map((x) => `<li>${x}</li>`).join("")}</ul>`;
    let soeurs = list.filter((x) => x.famille === e.famille);
    if (soeurs.length < 2) soeurs = list.filter((x) => x.ecole === e.ecole);
    const famT = $(`#familles [data-famille="${e.famille}"] h3`), famTitre = soeurs.length > 1 && soeurs.every((x) => x.famille === e.famille) && famT ? famT.textContent : OEC.schools[e.ecole].label;
    inner.innerHTML = `
      ${themeNav(famTitre, soeurs.slice().sort((a, b) => a.vie[0] - b.vie[0]).map((x) => ["eco-" + x.id, x.nom]), "eco-" + id)}
      <header class="eco-hero" style="--fd:${OEC.fondDessin(id)}">
        <img class="eco-perso" src="${A.portrait(id)}" alt="" width="200" height="200">
        <div class="article-head"><p class="eyebrow" style="color:${schoolVar(e)}">${OEC.schools[e.ecole].label} ${P ? "" : "· " + minutes(words(body)) + " min de lecture"} ${readPill("eco-" + id)}</p><h1>${e.nom}</h1>
          <p class="mono muted" style="margin-top:10px; font-size:14px">${life(e)} · ${e.pays} · <i>${e.oeuvre[0]}</i> (${e.oeuvre[1]})</p><p class="chapo">${e.devise}</p></div>
      </header>
      ${pControls}
      <div class="article-layout">
        <article class="prose">${body}${suiteHTML(suite)}</article>
        <aside class="aside" id="ecoAside"></aside>
      </div>
      <nav class="pager">
        ${prev ? `<a href="#eco-${prev.id}"><small>← Auteur précédent</small><b>${prev.nom}</b></a>` : `<span></span>`}
        ${next ? `<a href="#eco-${next.id}"><small>Auteur suivant →</small><b>${next.nom}</b></a>` : `<a href="#pantheon"><small>Retour →</small><b>Tout le panthéon</b></a>`}
      </nav>`;
    inner._rendre = () => renderEco(id);
    $("#ecoAside").innerHTML = `${blocs ? "" : toc($(".prose", inner), "e", level === "approfondir")}
      ${concepts.length ? `<div><h4>Ses concepts</h4>${conceptChips(concepts)}</div>` : ""}
      <div><h4>Dans Œconomia</h4>${pileCartes(inSite, suite)}</div>
      ${A.photo(id) ? `<div class="eco-photo"><h4>En image</h4><img loading="lazy" src="${A.photo(id)}" alt="Portrait de ${e.nom}" width="96" height="96"><p>Auteur et licence sur la page <a href="#sources">Sources</a>.</p></div>` : ""}
      <div><h4>Ses inspirations</h4>${faceList(from)}</div>
      <div><h4>Ses héritiers et contradicteurs</h4>${faceList(to)}</div>`;
    tocMobile(inner); spy();
    if (P) wireControls(inner, () => renderEco(id));
  }

  /* Barre « Niveau / Présentation » commune aux notices et aux portraits */
  function levelControls(N, level, blocs, shortLen, fullLen) {
    if (!N || !N.decouvrir) return "";
    return `
      <div class="ncontrols">
        <div class="seg" role="group" aria-label="Niveau de lecture">
          <span class="seg-l">Niveau</span>
          <button class="${level === "decouvrir" ? "on" : ""}" aria-pressed="${level === "decouvrir"}" data-set="oec-niveau" data-val="decouvrir">Découvrir <small>${shortLen} min</small></button>
          <button class="${level === "approfondir" ? "on" : ""}" aria-pressed="${level === "approfondir"}" data-set="oec-niveau" data-val="approfondir">Approfondir <small>${fullLen} min</small></button>
        </div>
      </div>`;
  }
  function wireControls(inner, rerender) {
    wireQuiz(inner);
    $$("[data-set]", inner).forEach((b) => b.addEventListener("click", () => { setPref(b.dataset.set, b.dataset.val); rerender(); window.scrollTo(0, 0); }));
  }

  /* ---------- Concepts ---------- */
  let cFilter = "all", cText = "";
  function conceptsIndex() {
    const f = $("#cFilters");
    f.innerHTML = `<input class="search" id="cSearch" type="search" placeholder="Chercher une notion…" aria-label="Chercher une notion">` +
      `<button class="filtre-btn" type="button" aria-expanded="false" aria-controls="cChips">Filtrer par thème (${Object.keys(OEC.conceptCats).length})</button><div class="filtre-chips" id="cChips">` +
      `<button class="chip on" data-cat="all">Toutes les notions</button>` +
      Object.entries(OEC.conceptCats).map(([k, v]) => `<button class="chip" data-cat="${k}">${v}</button>`).join("") + `</div>`;
    const g = $("#cGrid");
    const survol = (e) => { const a = e.target.closest(".ccard[href^='#c-']"); if (a && window.matchMedia("(min-width:1024px)").matches) apercuNotion(a.getAttribute("href").slice(3)); };
    g.addEventListener("mouseover", survol); g.addEventListener("focusin", survol);
    f.addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (!b) return; cFilter = b.dataset.cat; $$("[data-cat]", f).forEach((x) => x.classList.toggle("on", x === b)); renderConceptGrid(); });
    $("#cSearch").addEventListener("input", (e) => { cText = norm(e.target.value); renderConceptGrid(); });
    renderConceptGrid();
  }
  /* Grand écran : aperçu de la notion survolée ou choisie */
  function apercuNotion(id) {
    const a = $("#cApercu"), c = CONCEPT[id]; if (!a || !c || a.dataset.id === id) return; a.dataset.id = id;
    const txt = String(c.texte || "").replace(/<[^>]+>/g, ""), court = txt.length > 320 ? txt.slice(0, txt.lastIndexOf(" ", 300)) + " …" : txt;
    a.innerHTML = `<p class="eyebrow">${OEC.conceptCats[c.cat]}</p><h2>${c.nom}</h2><p class="md-devise">${c.court}</p><p class="md-texte">${court}</p>
      ${c.auteurs.length ? `<div class="md-auteurs">${faceList(c.auteurs.slice(0, 4))}</div>` : ""}
      <div class="md-btns"><a class="btn small" href="#c-${id}">${hasN(id) ? "Lire la notice" : "Lire la définition"}</a>${c.lab != null && OEC.labIds ? `<a class="btn small ghost" href="#simulateur-${OEC.labIds[c.lab]}">Simulateur</a>` : ""}</div>`;
  }
  const hasN = (id) => (OEC.notices || {})[id] || (OEC.lazy && OEC.lazy.hasNotice(id));
  function renderConceptGrid() {
    const g = $("#cGrid");
    const cats = cFilter === "all" ? Object.keys(OEC.conceptCats) : [cFilter];
    g.innerHTML = cats.map((cat) => {
      const items = OEC.concepts.filter((c) => c.cat === cat && (!cText || norm(c.nom + " " + c.court + " " + c.texte).includes(cText)))
        .sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
      if (!items.length) return "";
      return `<div class="cgroup"><h3>${OEC.conceptCats[cat]}</h3><div class="cgrid">${items.map((c) =>
        `<a class="ccard" href="#c-${c.id}"><b>${c.nom} ${readPill("c-" + c.id)}</b><p>${c.court}</p><span class="faces">${c.auteurs.slice(0, 4).map((id) => `<img loading="lazy" src="${A.portrait(id)}" alt="" width="22" height="22" title="${ECO[id].nom}">`).join("")}</span></a>`).join("")}</div></div>`;
    }).join("") || `<p class="muted">Aucune notion ne correspond à cette recherche.</p>`;
    const prem = $(".ccard[href^='#c-']", g), ap = $("#cApercu");
    if (ap && prem && !$(`.ccard[href="#c-${ap.dataset.id}"]`, g)) apercuNotion(prem.getAttribute("href").slice(3));
  }
  function renderConcept(id) {
    const c = CONCEPT[id];
    const list = OEC.concepts.filter((x) => x.cat === c.cat).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
    const i = list.findIndex((x) => x.id === id), prev = list[i - 1], next = list[i + 1];
    const more = [];
    c.questions.forEach((qid) => { const q = OEC.questions.find((x) => x.id === qid); if (q) more.push(questionCard(q)); });
    if (c.lab != null) more.push(labCard(c.lab));
    if (c.crise) more.push(crisisCard(OEC.crises.find((x) => x.id === c.crise)));
    TOURNANTS().filter((t) => estVQ(t) && (t.notions || []).includes(id)).forEach((t) => more.push(vqCard(t)));
    EPISODES().filter((t) => (t.notions || []).includes(id)).forEach((t) => more.push(feCard(t)));
    more.push(...adCards((t) => (t.notions || []).includes(id)));
    more.push(carteCard("c-" + id));
    const suite = choisirSuite([...TOURNANTS().filter((t) => estVQ(t) && (t.notions || []).includes(id)).map(SUITE.sujet), ...c.questions.map((v) => OEC.questions.find((q) => q.id === v)).filter(Boolean).map(SUITE.question), ...c.voir.filter((v) => CONCEPT[v]).map((v) => SUITE.notion(CONCEPT[v]))]);
    const inner = $("#cpageInner");
    const N = (OEC.notices || {})[id];
    const level = N && N.decouvrir && pref("oec-niveau", "decouvrir") === "decouvrir" ? "decouvrir" : "approfondir";
    const blocs = N && level === "approfondir" && pref("oec-blocs", "continu") === "blocs";
    const fullLen = N ? minutes(words(noticeBody(c, N, "approfondir", false))) : 0;
    const shortLen = N && N.decouvrir ? (N.decouvrir.duree || minutes(words(N.decouvrir.html))) : 0;
    const body = N ? noticeBody(c, N, level, blocs) : `<p>${c.texte}</p>${c.exemple ? `<div class="example"><span>Exemple</span><p>${c.exemple}</p></div>` : ""}`;
    const tutorId = c.auteurs.find((a) => ECO[a] && ECO[a].idees);
    const controls = N && N.decouvrir ? `
      <div class="ncontrols">
        <div class="seg" role="group" aria-label="Niveau de lecture">
          <span class="seg-l">Niveau</span>
          <button class="${level === "decouvrir" ? "on" : ""}" aria-pressed="${level === "decouvrir"}" data-set="oec-niveau" data-val="decouvrir">Découvrir <small>${shortLen} min</small></button>
          <button class="${level === "approfondir" ? "on" : ""}" aria-pressed="${level === "approfondir"}" data-set="oec-niveau" data-val="approfondir">Approfondir <small>${fullLen} min</small></button>
        </div>
      </div>` : "";
    inner.innerHTML = `
      ${themeNav(OEC.conceptCats[c.cat], list.map((x) => ["c-" + x.id, x.nom]), "c-" + id)}
      <header class="article-head"><p class="eyebrow">${OEC.conceptCats[c.cat]} ${readPill("c-" + id)}</p><h1>${c.nom}</h1><p class="chapo">${c.court}</p></header>
      ${controls}
      <div class="article-layout">
        <article class="prose">${body}${suiteHTML(suite)}</article>
        <aside class="aside">
          <div id="cToc"></div>
          <div><h4>Auteurs</h4>${faceList(c.auteurs)}</div>
          ${c.voir.length ? `<div><h4>Voir aussi</h4>${conceptChips(c.voir)}</div>` : ""}
          ${more.length || tutorId ? `<div><h4>Pour continuer</h4>${pileCartes([...(tutorId ? [`<a class="next-card" href="#tutorat" data-tutor="${tutorId}"><span class="ico">${ICONE("oeconochat")}</span><span><small>ŒconoChat</small>En discuter avec ${["sen", "krugman", "summers", "acemoglu", "piketty", "duflo"].includes(tutorId) ? "un guide sur " : ""}${ECO[tutorId].nom}</span></a>`] : []), ...more], suite)}</div>` : ""}
        </aside>
      </div>
      ${OEC.lazy && OEC.lazy.chiffresDe(id) ? `<section class="chiffres-encart" aria-label="Les chiffres réels"><span class="eyebrow">Les chiffres réels</span><div data-chiffres></div></section>` : ""}
      <nav class="pager">
        ${prev ? `<a href="#c-${prev.id}"><small>← Notion précédente</small><b>${prev.nom}</b></a>` : `<a href="#concepts"><small>← Retour</small><b>Toutes les notions</b></a>`}
        ${next ? `<a href="#c-${next.id}"><small>Notion suivante →</small><b>${next.nom}</b></a>` : `<a href="#concepts"><small>Retour →</small><b>Toutes les notions</b></a>`}
      </nav>`;
    const enc = OEC.lazy && OEC.lazy.chiffresDe(id), zone = enc && $("[data-chiffres]", inner);
    if (zone) OEC.lazy.chiffres().then(() => { if (zone.isConnected) OEC.chiffres.encart(zone, enc); }, () => { zone.innerHTML = `<p class="muted">Le graphique n’a pas pu être chargé. <a href="#chiffres">Ouvrir Les chiffres</a></p>`; });
    if (N) {
      inner._rendre = () => renderConcept(id);
      $("#cToc").innerHTML = blocs ? "" : toc($(".prose", inner), "c", level === "approfondir");
      tocMobile(inner); spy();
      wireQuiz(inner);
      $$("[data-set]", inner).forEach((b) => b.addEventListener("click", () => { setPref(b.dataset.set, b.dataset.val); renderConcept(id); window.scrollTo(0, 0); }));
    }
    else setTimeout(() => { if (location.hash === "#c-" + id) markRead("c-" + id); }, 8000);
  }
  /* Préférences d’affichage : gardées aussi en mémoire pendant la visite, pour que les boutons (Découvrir, Approfondir,
     Blocs repliables…) marchent même quand le navigateur refuse l’enregistrement (application Claude sur téléphone,
     navigation privée). */
  const PREFS = {};
  function pref(k, d) { if (k in PREFS) return PREFS[k]; try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function setPref(k, v) { PREFS[k] = v; try { localStorage.setItem(k, v); } catch (e) {} }

  /* Notice longue : essentiel, sections, cas, objections, écoles, texte source, quiz, lectures.
     level : "decouvrir" ou "approfondir" ; blocs : présentation en blocs repliables */
  /* Ordre des réponses mélangé de façon stable (graine tirée du texte de la question),
     pour que la bonne réponse ne soit pas toujours à la même place (quiz des notices, des portraits et des dossiers). */
  function ordreReponses(q) {
    let h = 2166136261; for (const ch of q.q) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    const idx = q.o.map((_, j) => j);
    for (let k = idx.length - 1; k > 0; k--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const r = h % (k + 1); [idx[k], idx[r]] = [idx[r], idx[k]]; }
    return idx;
  }
  function noticeBody(c, N, level, blocs) {
    const order = ordreReponses;
    const quizHtml = (items) => `<div class="quizbox">${items.map((q, i) => `
        <div class="quizq" data-c="${q.c}"><p class="qq"><b>${i + 1}.</b> ${q.q}</p>
          <div class="qopts">${order(q).map((j) => `<button class="qopt" data-j="${j}">${q.o[j]}</button>`).join("")}</div>
          <p class="qexpl" hidden>${q.e}</p></div>`).join("")}
        <p class="qscore" hidden></p></div>`;
    const essentiel = `<div class="essentiel"><span>L’essentiel</span><ul>${N.essentiel.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;

    if (level === "decouvrir" && N.decouvrir) {
      const mainFig = ((N.sections.find((s) => s.id === "raisonnement") || { html: "" }).html.match(/<figure class="schema">(?:(?!<figure)[\s\S])*?Acemoglu et Robinson[\s\S]*?<\/figure>/) || [""])[0];
      const versComplet = `<p class="nfull-link"><button type="button" data-set="oec-niveau" data-val="approfondir">${N.portrait ? "Lire le portrait complet : sa vie, ses livres, ses combats, ses héritiers" : "Lire la notice complète : preuves, objections, autres écoles, texte source"} →</button></p>`;
      /* Version courte : le récit d’abord, l’encadré « L’essentiel » (plus dense) ensuite. */
      const apres = essentiel.replace('class="essentiel"', 'class="essentiel apres"');
      return `${versComplet}${N.decouvrir.html}${mainFig}${apres}
        <h3>Vérifier sa compréhension</h3>${quizHtml(N.decouvrir.questions || N.decouvrir.quiz.map((k) => N.quiz[k]))}
        <div class="nextlevel"><p>${N.portrait ? "Vous voulez suivre sa vie, ses livres, ses combats et ses héritiers en détail ?" : "Vous voulez comprendre les preuves, les études de cas et les objections ?"}</p><button class="btn small" data-set="oec-niveau" data-val="approfondir">${N.portrait ? "Lire le portrait complet →" : "Lire la notice complète →"}</button></div>`;
    }

    const R = N.resumes || {};
    const LB = Object.assign({ cas: "Études de cas", objections: "Les objections et les débats", ecoles: "Ce qu’en disent les autres écoles" }, N.labels || {});
    const parts = [];
    N.sections.forEach((s) => parts.push([s.id, s.titre, s.html]));
    if (N.cas) parts.push(["cas", LB.cas, N.cas.map((k) => `<div class="case"><h4>${k.titre}</h4>${k.html}</div>`).join("")]);
    if (N.objections) parts.push(["objections", LB.objections, N.objections]);
    if (N.ecoles) parts.push(["ecoles", LB.ecoles, N.ecoles]);
    if (N.source) parts.push(["source", "Texte source commenté", `<blockquote class="quote-block">${N.source.type === "formule" ? N.source.texte : `« ${N.source.texte} »`}<cite>${N.source.titre}</cite></blockquote>${N.source.notes}`]);
    if (N.quiz) parts.push(["quiz", "Vérifier sa compréhension", quizHtml(N.transfert ? N.quiz.concat(N.transfert) : N.quiz) + (N.ouverte ? `<div class="openq"><span>Question de réflexion</span><p>${N.ouverte.q}</p><button class="btn small ghost qreveal">Voir des éléments de réponse</button><p class="qexpl" hidden>${N.ouverte.r}</p></div>` : "")]);
    if (N.lectures) parts.push(["lectures", "Pour aller plus loin", `<ul class="lect lvl">${N.lectures.map(([lv, t]) => `<li><span class="lvltag">${lv}</span> ${t}</li>`).join("")}</ul>`]);

    if (blocs) {
      return `${essentiel}<p class="muted" style="font-size:14px">Ouvrez les blocs dans l’ordre que vous voulez. Chacun indique son contenu et son temps de lecture.</p>
        <div class="blocs">${parts.map(([pid, t, h], i) => `
          <details class="bloc" id="bloc-${pid}">
            <summary><span class="bnum">${String(i + 1).padStart(2, "0")}</span><span class="btxt"><b>${t}</b><small>${R[pid] ? R[pid] + " · " : ""}${minutes(words(h))} min</small></span><span class="bchev" aria-hidden="true"></span></summary>
            <div class="bbody">${h}</div>
          </details>`).join("")}</div>`;
    }
    return essentiel + parts.map(([pid, t, h]) => `<h3>${t}</h3>${h}`).join("");
  }
  function wireQuiz(root) {
    const qs = $$(".quizq", root);
    qs.forEach((q) => q.addEventListener("click", (e) => {
      const b = e.target.closest(".qopt"); if (!b || q.dataset.done) return;
      q.dataset.done = b.dataset.j === q.dataset.c ? "ok" : "ko";
      /* aria-disabled plutôt que disabled : les options restent lisibles au clavier et au lecteur d’écran */
      $$(".qopt", q).forEach((o) => { o.setAttribute("aria-disabled", "true"); if (o.dataset.j === q.dataset.c) o.classList.add("right"); });
      if (q.dataset.done === "ko") b.classList.add("wrong");
      const ex = $(".qexpl", q), verdict = q.dataset.done === "ok" ? "Bonne réponse." : "Ce n’est pas la bonne réponse.";
      if (!ex.querySelector(".qverdict")) ex.insertAdjacentHTML("afterbegin", `<span class="qverdict">${verdict}</span> `);
      ex.hidden = false;
      live.textContent = ex.textContent;
      const done = qs.filter((x) => x.dataset.done);
      if (done.length === qs.length) {
        const ok = done.filter((x) => x.dataset.done === "ok").length, s = $(".qscore", root);
        s.hidden = false; s.textContent = `Score : ${ok} sur ${qs.length}. ${ok === qs.length ? (location.hash.startsWith("#q-") ? "Dossier bien compris." : "Notion maîtrisée.") : "Relisez les sections concernées, puis réessayez en rechargeant la page."}`;
        if (ok >= qs.length - 1) markRead(location.hash.slice(1));
      }
    }));
    $$(".qreveal", root).forEach((b) => b.addEventListener("click", () => { b.nextElementSibling.hidden = false; b.hidden = true; }));
  }

  /* ---------- Récits des époques (page Histoire) ---------- */
  function epochs() {
    const box = $("#recits"); if (!box || !OEC.recits) return;
    const slug = (s) => "ep-" + norm(s).replace(/[^a-z]+/g, "-").replace(/-$/, "");
    box.innerHTML = `
      <div class="sec-head" style="margin-top:72px"><div><p class="eyebrow">Les ${OEC.lettres(OEC.totaux().epoques)} époques</p><h2>Le récit</h2></div>
        <p>Chaque époque a ses problèmes, ses institutions et ses textes. Ces chapitres situent les auteurs dans leur monde, du domaine grec à la crise de 2008 et au retour de l’inflation.</p></div>
      <div class="article-layout">
        <div class="prose epochs">${OEC.recits.map((r) => `
          <section class="epoch" id="${slug(r.era)}">
            <p class="eyebrow">${r.era} · ${r.periode}</p>
            <h3>${r.titre}</h3>
            ${r.texte.map((p) => `<p>${p}</p>`).join("")}
            <div class="example"><span>Textes de l’époque</span><ul>${r.oeuvres.map((o) => `<li>${o}</li>`).join("")}</ul></div>
          </section>`).join("")}
        </div>
        <aside class="aside"><div><h4>Chapitres</h4><ol class="toc">${OEC.recits.map((r) => `<li><a href="#histoire" data-scroll="${slug(r.era)}">${r.era}</a></li>`).join("")}</ol></div></aside>
      </div>`;
    A.eraSlug = slug;
  }

  /* ---------- Recherche globale ---------- */
  let INDEX = [];
  function buildIndex() {
    INDEX = [];
    OEC.economists.forEach((e) => INDEX.push({ t: "Économistes", label: e.nom, sub: e.devise, href: "#eco-" + e.id, txt: norm(e.nom + " " + e.devise + " " + e.idees.join(" ") + " " + e.oeuvre[0]), img: e.id }));
    OEC.concepts.forEach((c) => INDEX.push({ t: "Notions", label: c.nom, sub: c.court, href: "#c-" + c.id, txt: norm(c.nom + " " + c.court + " " + c.texte) }));
    OEC.questions.forEach((q) => INDEX.push({ t: "Grandes questions", label: q.titre, sub: q.chapo, href: "#q-" + q.id, txt: norm(q.titre + " " + q.chapo + " " + q.html) }));
    OEC.debates.forEach((d) => INDEX.push({ t: "Débats", label: `${debateTitle(d)} : ${d.titre}`, sub: d.contexte, href: "#controverse-" + d.id, attr: `data-debat="${d.id}"`, txt: norm(debateTitle(d) + " " + d.titre + " " + d.contexte + " " + d.rounds.map((r) => r[1]).join(" ")) }));
    TOURNANTS().forEach((t) => { const T = (OEC.tournants || {})[t.id]; INDEX.push({ t: estFE(t) ? "Feuilleton" : estDC(t) ? "Crises" : estVQ(t) ? "Économie du quotidien" : estAD(t) ? "Actualité décodée" : "Grands moments", label: t.titre, sub: t.chapo, href: tHref(t), txt: norm(t.titre + " " + t.chapo + " " + (T ? T.html : "")) }); });
    OEC.crises.filter((c) => !c.page).forEach((c) => INDEX.push({ t: "Crises", label: c.nom, sub: `${c.lieu} · ${c.annee}`, href: "#crise-" + c.id, attr: `data-crisis="${c.id}"`, txt: norm(c.nom + " " + c.phases.join(" ") + " " + c.lecon) }));
    OEC.timeline.forEach((ev, i) => INDEX.push({ t: "Frise", label: `${ev.y < 0 ? "−" + Math.abs(ev.y) : ev.y} · ${ev.t}`, sub: ev.d, href: "#histoire", attr: `data-tl="${i}"`, txt: norm(ev.y + " " + ev.t + " " + ev.d) }));
    INDEX.push({ t: "Pages", label: "Les courants de pensée", sub: "Orthodoxes et hétérodoxes : comment se situent les économistes", href: "#familles", txt: norm("courants familles de pensée orthodoxie hétérodoxie hétérodoxe courant dominant post-keynésiens institutionnalistes régulation féministe école autrichienne marxisme néoclassiques") });
    ((OEC.parcours && OEC.parcours.list) || []).forEach((p) => INDEX.push({ t: "Parcours guidés", label: p.titre, sub: p.accroche, href: "#parcours-" + p.id, txt: norm(p.titre + " " + p.accroche + " " + p.intro) }));
    (OEC.recits || []).forEach((r) => INDEX.push({ t: "Époques", label: `${r.era} : ${r.titre}`, sub: r.periode, href: "#" + A.eraSlug(r.era), txt: norm(r.era + " " + r.titre + " " + r.texte.join(" ")) }));
    /* Rubriques et pages d’entrée, d’après le méga-menu (titre, ligne d’explication) */
    /* Anciens noms des rubriques, pour qu’une recherche avec ces mots les trouve encore */
    const AUTRES = { "#feuilleton": "feuilleton histoire épisodes inès zana vélo atelier bd ", "#concepts": "notions dictionnaire", "#histoire": "histoire frise époques", "#tournants": "grands tournants", "#controverses": "controverses débattre", "#methode": "méthode boîte à outils", "#pantheon": "économistes auteurs", "#tutorat": "tutorat" };
    const vues = new Set(["#familles"]); $$(".mm .mm-list a").forEach((a) => { const h = a.getAttribute("href"); if (vues.has(h)) return; vues.add(h); const b = a.querySelector("b"), s = a.querySelector("small"); if (!b) return; INDEX.push({ t: "Pages", label: b.textContent, sub: s ? s.textContent : "", href: h, txt: norm(b.textContent + " " + (s ? s.textContent : "") + " " + (AUTRES[h] || "")) }); });
    [["#decouvrir", "Découvrir", "Économie du quotidien, feuilleton, actualité, parcours guidés"], ["#comprendre", "Comprendre", "Mots de l’économie, grandes questions, histoire, crises, chiffres"], ["#s-entrainer", "S’entraîner", "Exercices, simulateurs, méthode, examens"], ["#enseigner", "Enseigner avec Œconomia", "Séquences, jeux en classe, fiches élèves Word"], ["#apropos", "À propos", "Qui fait ce site"], ["#sources", "Sources et méthode", "Comment ce site est construit"]].forEach(([h, l, s]) => INDEX.push({ t: "Pages", label: l, sub: s, href: h, txt: norm(l + " " + s) }));
    (OEC.labNames || []).forEach((l, i) => INDEX.push({ t: "Simulateurs", label: l, sub: "Simulateur", href: "#simulateur-" + OEC.labIds[i], attr: `data-lab="${i}"`, txt: norm(l + " simulateur") }));
    (OEC.methode || []).forEach((m) => INDEX.push({ t: "Méthode", label: m.titre, sub: m.court || "Fiche de méthode", href: "#methode-" + m.id, txt: norm(m.titre + " " + (m.court || "")) }));
    Object.values(OEC.schools || {}).forEach((s) => INDEX.push({ t: "Courants de pensée", label: s.label, sub: "École de pensée", href: "#familles", txt: norm(s.label) }));
    ((OEC.lazy && OEC.lazy.examens) || []).forEach((x) => x.titre && INDEX.push({ t: "Examens", label: `Épreuve ${x.num || ""} : ${x.titre}`, sub: x.themes || "Examen blanc", href: "#examens-" + x.id, txt: norm(x.titre + " " + (x.themes || "") + " examen blanc") }));
    INDEX.push({ t: "Pages", label: "Carte des idées", sub: "Toutes les pages du site, reliées entre elles", href: "#carte", txt: norm("carte des idées réseau liens graphe") });
    INDEX.push({ t: "Pages", label: "Révision du jour", sub: "Quelques exercices déjà faits, à revoir", href: "#revision", txt: norm("révision du jour réviser exercices") });
    INDEX.push({ t: "Pages", label: "Généalogie des idées", sub: "Qui a influencé qui, d’un auteur à l’autre", href: "#genealogie", txt: norm("généalogie des idées influence carte") });
    INDEX.forEach((it) => { it.l = plat(it.label); it.txt = plat(it.label + " " + it.txt); });
  }
  /* Même forme pour la question et les titres : sans accents, apostrophes ni ponctuation */
  const plat = (s) => norm(s).replace(/&nbsp;/g, " ").replace(/œ/g, "oe").replace(/[^a-z0-9$€%]+/g, " ").trim();
  const VIDES = new Set("a au aux avec c ce ces cela comment d de des du elle en est et il ils je l la le les leur ma mes mon n ne nos notre on ou par pas plus pour pourquoi qu que quel quelle quelles quels qui quoi s sa se ses son sont sur t un une vos votre y".split(" "));
  const SECOND = new Set(["Frise", "Époques", "Examens", "Méthode", "Courants de pensée"]);
  /* vrai si a et b diffèrent d’une lettre au plus (ajout, retrait ou remplacement) */
  function unEcart(a, b) {
    if (a === b) return true; if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  function search(q) {
    const n = plat(q);
    const out = $("#searchOut");
    if (n.length < 2) { out.innerHTML = `<p class="muted" style="padding:14px 4px">Tapez au moins deux lettres : un auteur, une notion, une date, un mot.</p>`; return; }
    /* Les petits mots (« pourquoi les prix montent ») ne comptent pas, sauf s’il n’y a qu’eux. */
    const mots = n.split(/\s+/), utiles = mots.filter((t) => t.length > 1 && !VIDES.has(t)), terms = utiles.length ? utiles : mots;
    /* Ordre : titre exact, tous les mots dans le titre, début de titre, synonymes (synonymes.js, dans l’ordre où ils sont écrits),
       puis le texte. Une lettre d’écart est tolérée pour les mots de cinq lettres et plus. */
    const SYN = {}; Object.entries(OEC.synonymes || {}).forEach(([k, v]) => (SYN[plat(k)] = v.map(plat)));
    const cle = terms.join(" "), direct = SYN[n] || SYN[cle] || [], indirect = direct.length ? [] : [...new Set(terms.flatMap((t) => SYN[t] || []))];
    const proche = (t, l) => t.length >= 5 && l.split(/[^a-z0-9]+/).some((w) => Math.abs(w.length - t.length) <= 1 && unEcart(t, w));
    const scored = INDEX.map((it) => {
      const l = it.l; let s = 0;
      const exact = terms.every((t) => (t.length > 3 ? it.txt.includes(t) : (" " + it.txt + " ").includes(" " + t + " "))), kd = direct.findIndex((x) => l.includes(x)), ki = indirect.findIndex((x) => l.includes(x)), flou = !exact && terms.every((t) => it.txt.includes(t) || proche(t, l));
      if (!exact && kd < 0 && ki < 0 && !flou) return null;
      const dans = terms.filter((t) => (" " + l).includes(" " + t)).length;
      if (l === n || l === cle) s += 100;
      if (dans === terms.length) s += 45; else s += 8 * dans;
      if (l.startsWith(cle)) s += 15;
      if (it.t === "Économistes" && l.endsWith(" " + cle)) s += 40;
      if (kd >= 0) s += 60 - 4 * Math.min(kd, 8); else if (ki >= 0) s += exact ? 30 : 14;
      if (flou) s += 10;
      if (SECOND.has(it.t)) s -= 20;
      return { it, s };
    }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 40);
    if (!scored.length) { out.innerHTML = `<p class="muted" style="padding:14px 4px">Aucun résultat pour « ${q.replace(/[<>&]/g, "")} ».</p>`; return; }
    const lien = (it) => `<a class="sres" href="${it.href}" ${it.attr || ""}>${it.img ? `<img loading="lazy" src="${A.portrait(it.img)}" alt="" width="30" height="30">` : ""}<span><b>${it.label}</b><small>${it.sub.replace(/<[^>]+>/g, "").slice(0, 110)}${it.sub.length > 110 ? "…" : ""}</small></span></a>`;
    /* Les quatre réponses les plus proches d’abord, toutes rubriques confondues */
    const tete = scored.length > 2 ? scored.filter((x) => x.s >= 35).slice(0, 4) : [];
    const groups = {}, meilleur = {};
    scored.filter((x) => !tete.includes(x)).forEach(({ it, s }) => { (groups[it.t] = groups[it.t] || []).push(it); meilleur[it.t] = Math.max(meilleur[it.t] || 0, s); });
    /* Ordre des groupes : d’abord ceux dont un titre contient le mot cherché, puis les autres ; dans chaque cas,
       notions, économistes, dossiers et parcours avant les controverses, la frise et le reste */
    const RANG = ["Pages", "Notions", "Économie du quotidien", "Feuilleton", "Actualité décodée", "Économistes", "Grandes questions", "Grands moments", "Parcours guidés", "Débats", "Crises", "Simulateurs", "Méthode", "Examens", "Courants de pensée"];
    const rang = (t) => (meilleur[t] >= 25 ? 0 : 1) * 100 + (RANG.includes(t) ? RANG.indexOf(t) : RANG.length);
    out.innerHTML = (tete.length ? `<div class="sgroup"><h4>Le plus proche</h4>${tete.map(({ it }) => lien(Object.assign({}, it, { sub: it.t + (it.sub ? " · " + it.sub : "") }))).join("")}</div>` : "")
      + Object.entries(groups).sort((a, b) => rang(a[0]) - rang(b[0])).map(([t, items]) => `<div class="sgroup"><h4>${t}</h4>${items.slice(0, 6).map(lien).join("")}</div>`).join("");
  }
  function searchUI() {
    const dlg = $("#searchDlg"), input = $("#searchInput");
    const open = () => { if (!INDEX.length) buildIndex(); dlg.showModal(); input.select(); search(input.value); };
    $("#searchBtn").addEventListener("click", open);
    document.addEventListener("keydown", (e) => {
      const typing = /input|textarea|select/i.test(e.target.tagName);
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) { e.preventDefault(); open(); }
    });
    input.addEventListener("input", () => search(input.value));
    input.addEventListener("keydown", (e) => {
      const links = $$("#searchOut .sres"); if (!links.length) return;
      if (e.key === "ArrowDown") { e.preventDefault(); links[0].focus(); }
      if (e.key === "Enter") { e.preventDefault(); links[0].click(); }
    });
    $("#searchOut").addEventListener("keydown", (e) => {
      const links = $$("#searchOut .sres"), i = links.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); (i > 0 ? links[i - 1] : input).focus(); }
    });
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    $("#searchClose").addEventListener("click", () => dlg.close());
  }

  /* ---------- Glossaire au survol, notice au clic ---------- */
  function glossary() {
    const tip = $("#gtip");
    const def = (k) => CONCEPT[k] ? [CONCEPT[k].nom, CONCEPT[k].court + " Cliquez pour lire la notice."] : (OEC.glossaire || {})[k];
    const show = (d) => {
      const g = def(d.dataset.g); if (!g) return;
      tip.innerHTML = `<b>${g[0]}</b>${g[1]}`;
      const r = d.getBoundingClientRect(), w = Math.min(320, window.innerWidth - 32);
      tip.style.maxWidth = w + "px";
      tip.style.left = Math.max(16, Math.min(window.innerWidth - w - 16, r.left + r.width / 2 - w / 2)) + "px";
      tip.style.opacity = 1;
      const th = tip.offsetHeight;
      tip.style.top = (r.top > th + 20 ? r.top - th - 10 : r.bottom + 10) + "px";
    };
    const hide = () => (tip.style.opacity = 0);
    document.addEventListener("mouseover", (e) => { const d = e.target.closest("dfn[data-g]"); if (d) show(d); });
    document.addEventListener("mouseout", (e) => { if (e.target.closest("dfn[data-g]")) hide(); });
    document.addEventListener("focusin", (e) => { const d = e.target.closest("dfn[data-g]"); if (d) show(d); });
    document.addEventListener("focusout", (e) => { if (e.target.closest("dfn[data-g]")) hide(); });
    document.addEventListener("click", (e) => {
      const d = e.target.closest("dfn[data-g]");
      if (d && CONCEPT[d.dataset.g]) { hide(); go("c-" + d.dataset.g); return; }
      if (d) show(d); else hide();
    });
    document.addEventListener("keydown", (e) => { const d = e.target.closest && e.target.closest("dfn[data-g]"); if (d && e.key === "Enter" && CONCEPT[d.dataset.g]) go("c-" + d.dataset.g); });
    window.addEventListener("scroll", hide, { passive: true });
  }

  window.OECPAGES = {
    init() {
      try { history.scrollRestoration = "manual"; } catch (e) {}
      epochs(); home(); conceptsIndex(); glossary(); searchUI(); familles();       if (OEC.remplirTotaux) OEC.remplirTotaux();
      document.addEventListener("oec-theme", () => {
        home(); renderConceptGrid(); INDEX = [];
        const r = parse(location.hash);
        if (r.v === "eco") renderEco(r.id); if (r.v === "question") renderQuestion(r.id); if (r.v === "tournant") renderTournant(r.id); if (r.v === "concept") renderConcept(r.id);
      });
      route();
    }
  };
})();
