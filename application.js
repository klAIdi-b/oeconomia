/* Œconomia, application installable.
   1. Enregistre le service worker (sw.js) : installation possible et consultation hors ligne.
   2. Bouton « Installer l’application » dans le menu Affichage et dans le menu mobile, avec la marche à suivre sur iPhone, iPad et Mac.
   3. Enregistrement de tout le site pour le hors-ligne, en arrière-plan, au plus une fois par jour.
   4. Bandeau discret quand la connexion manque, et bouton Retour dans l’application installée (l’iPhone n’en affiche pas).
   Rien de tout cela ne s’active sur claude.ai : la version artefact reste inchangée. */
(function () {
  "use strict";

  const SUR_CLAUDE = window.top !== window || /claude/i.test(location.hostname);
  const SECURISE = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (SUR_CLAUDE || !SECURISE || !("serviceWorker" in navigator)) return;

  const ua = navigator.userAgent;
  const IOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const MAC_SAFARI = !IOS && /Macintosh/.test(ua) && /Version\/(1[7-9]|[2-9]\d)/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg|Firefox/.test(ua);
  const installee = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const memo = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };

  /* ---------- 0. Balises d’en-tête de l’application ----------
     Ajoutées ici si la page ne les porte pas déjà, pour que chaque page de la version hébergée
     (générée à partir de index.html) reste installable sans retoucher le générateur. */
  const tete = (sel, tag, attrs) => {
    if (document.head.querySelector(sel)) return;
    const n = document.createElement(tag);
    Object.keys(attrs).forEach((k) => n.setAttribute(k, attrs[k]));
    document.head.appendChild(n);
  };
  tete('link[rel="manifest"]', "link", { rel: "manifest", href: "manifest.webmanifest" });
  tete('link[rel="apple-touch-icon"]', "link", { rel: "apple-touch-icon", href: "images/icone-180.png" });
  tete('meta[name="theme-color"]', "meta", { name: "theme-color", content: "#F5F2EC" });
  tete('meta[name="apple-mobile-web-app-capable"]', "meta", { name: "apple-mobile-web-app-capable", content: "yes" });
  tete('meta[name="mobile-web-app-capable"]', "meta", { name: "mobile-web-app-capable", content: "yes" });
  tete('meta[name="apple-mobile-web-app-title"]', "meta", { name: "apple-mobile-web-app-title", content: "Œconomia" });

  /* ---------- Styles ---------- */
  const css = document.createElement("style");
  css.textContent = `
.oec-app-row{display:flex; flex-direction:column; gap:6px; margin-top:12px; padding-top:12px; border-top:1px solid var(--line)}
.oec-app-row[hidden], .oec-app-row [hidden]{display:none!important}
.oec-app-etat{font-size:12px; line-height:1.4; color:var(--ink-soft); margin:0}
.oec-app-dlg{max-width:min(420px, calc(100vw - 32px)); border:1px solid var(--line); border-radius:14px; padding:22px 22px 18px; background:var(--card); color:var(--ink); box-shadow:var(--ombre-flottant, 0 12px 40px rgba(0,0,0,.25)); font-family:var(--f-body)}
.oec-app-dlg::backdrop{background:rgba(11,21,17,.45)}
.oec-app-dlg h2{font:400 26px/1.15 var(--f-display); margin:0 0 12px}
.oec-app-dlg ol{margin:0 0 16px; padding-left:20px; line-height:1.55}
.oec-app-dlg li + li{margin-top:6px}
.oec-app-dlg p{margin:0 0 14px; color:var(--ink-soft); font-size:14px; line-height:1.5}
.oec-app-dlg .oec-app-fin{display:flex; justify-content:flex-end}
.oec-hl{position:fixed; left:50%; bottom:calc(16px + env(safe-area-inset-bottom, 0px)); transform:translateX(-50%); z-index:9999; background:var(--ink); color:var(--paper); font:500 13px/1.4 var(--f-body); padding:9px 16px; border-radius:999px; box-shadow:0 6px 24px rgba(0,0,0,.2); max-width:calc(100vw - 32px); text-align:center}
.oec-hl[hidden]{display:none}
.oec-retour{display:none}
html.oec-installee .oec-retour{display:inline-flex; align-items:center; justify-content:center; width:44px; height:44px; margin-right:4px; flex:none; border:1px solid var(--line); border-radius:var(--r-btn, 10px); background:transparent; color:var(--ink); cursor:pointer}
html.oec-installee .oec-retour[hidden]{display:none}
`;
  document.head.appendChild(css);
  if (installee()) document.documentElement.classList.add("oec-installee");

  /* ---------- 1. Service worker ---------- */
  let enregistrement = null;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js", { scope: "./" }).then((r) => { enregistrement = r; planifier(); }).catch(() => {});
  });

  /* ---------- 2. Bouton d’installation ---------- */
  let invite = null;
  const lignes = [];
  function bloc(lieu) {
    const d = document.createElement("div");
    d.className = "oec-app-row"; d.hidden = true;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn small" + (lieu === "mnav" ? " ghost" : "");
    b.textContent = "Installer l’application";
    b.addEventListener("click", installer);
    const p = document.createElement("p");
    p.className = "oec-app-etat";
    d.append(b, p);
    lignes.push({ d, b, p });
    return d;
  }
  const aff = document.getElementById("affMenu");
  if (aff) aff.appendChild(bloc("aff"));
  const tools = document.querySelector(".mnav-tools");
  if (tools) { const x = bloc("mnav"); x.style.borderTop = "0"; x.style.marginTop = "0"; x.style.paddingTop = "0"; x.style.width = "100%"; tools.appendChild(x); }

  function maj() {
    const proposer = !installee();
    const etat = etatHorsLigne();
    lignes.forEach(({ d, b, p }) => {
      b.hidden = !proposer;
      p.textContent = etat;
      d.hidden = !proposer && !etat;
    });
  }

  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); invite = e; maj(); });
  window.addEventListener("appinstalled", () => { invite = null; document.documentElement.classList.add("oec-installee"); maj(); });

  function installer() {
    if (invite) {
      invite.prompt();
      invite.userChoice.finally(() => { invite = null; maj(); });
      return;
    }
    marcheASuivre();
  }

  function marcheASuivre() {
    let dlg = document.getElementById("oecAppDlg");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "oecAppDlg"; dlg.className = "oec-app-dlg";
      dlg.setAttribute("aria-labelledby", "oecAppDlgT");
      document.body.appendChild(dlg);
    }
    const EDGE = /Edg\//.test(ua), FIREFOX = /Firefox|FxiOS/.test(ua), ANDROID = /Android/.test(ua);
    let etapes, lieu = "parmi vos applications";
    if (IOS) {
      etapes = ["Ouvrez Œconomia dans <b>Safari</b>.", "Touchez le bouton <b>Partager</b> (le carré avec une flèche vers le haut).", "Choisissez <b>Sur l’écran d’accueil</b>, puis <b>Ajouter</b>."];
      lieu = "sur votre écran d’accueil";
    } else if (MAC_SAFARI) {
      etapes = ["Dans la barre des menus de Safari, ouvrez le menu <b>Fichier</b>.", "Choisissez <b>Ajouter au Dock</b>.", "Confirmez avec <b>Ajouter</b>."];
      lieu = "dans le Dock";
    } else if (FIREFOX) {
      etapes = ["Firefox ne permet pas encore d’installer un site comme application.", "Ouvrez cette page dans <b>Chrome</b> ou <b>Edge</b>" + (ANDROID ? "" : " (ou Safari sur Mac)") + ".", "Utilisez ensuite le bouton <b>Installer l’application</b> du menu Affichage."];
    } else if (ANDROID) {
      etapes = ["Ouvrez le menu du navigateur (les trois points en haut à droite).", "Choisissez <b>Installer l’application</b> ou <b>Ajouter à l’écran d’accueil</b>.", "Confirmez avec <b>Installer</b>."];
      lieu = "sur votre écran d’accueil";
    } else if (EDGE) {
      etapes = ["Cliquez sur l’icône <b>Installer</b> à droite de la barre d’adresse, si elle apparaît.", "Sinon, ouvrez le menu <b>…</b>, puis <b>Applications</b> et <b>Installer ce site en tant qu’application</b>.", "Confirmez avec <b>Installer</b>."];
    } else {
      etapes = ["Cliquez sur l’icône <b>Installer</b> à droite de la barre d’adresse, si elle apparaît.", "Sinon, ouvrez le menu <b>⋮</b>, puis <b>Caster, enregistrer et partager</b> et <b>Installer la page en tant qu’application</b>.", "Confirmez avec <b>Installer</b>."];
    }
    dlg.innerHTML = `<h2 id="oecAppDlgT">Installer Œconomia</h2><ol>${etapes.map((t) => `<li>${t}</li>`).join("")}</ol>
<p>${FIREFOX ? "Le site reste utilisable normalement dans Firefox." : `L’icône Œconomia apparaît ensuite ${lieu}. L’application s’ouvre dans sa propre fenêtre et reste consultable sans connexion.`}</p>
<div class="oec-app-fin"><button type="button" class="btn small">Compris</button></div>`;
    dlg.querySelector(".oec-app-fin button").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }

  /* ---------- 3. Tout enregistrer pour le hors-ligne ---------- */
  let progression = null;
  function etatHorsLigne() {
    if (progression && !progression.fini) return `Préparation du mode hors ligne, ${Math.round(100 * progression.faits / progression.total)} %`;
    if (memo("oec-hors-ligne")) return "Tout le site est disponible hors ligne sur cet appareil.";
    return "";
  }
  function planifier() {
    const dernier = +memo("oec-hors-ligne") || 0;
    const reseauLent = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ""));
    if (!navigator.onLine || reseauLent || Date.now() - dernier < 864e5) return;
    const lancer = () => navigator.serviceWorker.ready.then((r) => { if (r.active) r.active.postMessage({ type: "oec-tout-enregistrer" }); });
    setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(lancer, { timeout: 8000 }) : lancer()), 4000);
  }
  navigator.serviceWorker.addEventListener("message", (e) => {
    const d = e.data || {};
    if (d.type !== "oec-hors-ligne") return;
    progression = d;
    if (d.fini && d.echecs === 0) memo("oec-hors-ligne", String(Date.now()));
    maj();
  });

  /* ---------- 4a. Bandeau hors ligne ---------- */
  const bandeau = document.createElement("div");
  bandeau.className = "oec-hl"; bandeau.hidden = true; bandeau.setAttribute("role", "status");
  document.body.appendChild(bandeau);
  let minuterie = 0;
  function connexion() {
    clearTimeout(minuterie);
    if (!navigator.onLine) {
      bandeau.textContent = "Hors ligne. Vous consultez la version enregistrée sur cet appareil.";
      bandeau.hidden = false;
      minuterie = setTimeout(() => { bandeau.hidden = true; }, 6000);
    } else if (!bandeau.hidden || bandeau.dataset.vu) {
      bandeau.textContent = "Connexion rétablie.";
      bandeau.hidden = false;
      minuterie = setTimeout(() => { bandeau.hidden = true; }, 2500);
    }
    if (!navigator.onLine) bandeau.dataset.vu = "1";
  }
  window.addEventListener("offline", connexion);
  window.addEventListener("online", connexion);
  if (!navigator.onLine) connexion();

  /* ---------- 4b. Bouton Retour dans l’application installée ---------- */
  const wrap = document.querySelector("header.top .wrap");
  if (wrap) {
    const r = document.createElement("button");
    r.type = "button"; r.className = "oec-retour"; r.setAttribute("aria-label", "Retour"); r.title = "Retour";
    r.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    let profondeur = 0;
    window.addEventListener("hashchange", () => { profondeur++; montrer(); });
    const montrer = () => { const h = location.hash.replace("#", ""); r.hidden = !h || h === "accueil"; };
    r.addEventListener("click", () => { if (profondeur > 0) { profondeur -= 2; history.back(); } else location.hash = "#accueil"; });
    wrap.prepend(r);
    montrer();
  }

  maj();
})();
