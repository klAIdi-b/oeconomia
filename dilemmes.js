/* Œconomia — « À vous de trancher », le dilemme de la page d’accueil.
   Une question de la vie courante, deux personnages dessinés, un par camp. On choisit son camp, et l’autre répond.
   Les réponses résument, avec nos mots, les arguments sourcés de debates.js (duel indiqué dans « duel »).
   Ajouter une question : compléter QUESTIONS ; « oui » et « non » désignent chacun un personnage de DESSINS. */
(function () {
  "use strict";
  const NOMS = { keynes: "Keynes", hayek: "Hayek", smith: "Smith", marx: "Marx", ostrom: "Ostrom", hardin: "Hardin" };

  /* Dessins au même format : fond de couleur, buste, visage, regard. Aplats seulement. */
  const yeux = (x1, x2, y) => `<circle cx="${x1}" cy="${y}" r="3.6" fill="#111014"/><circle cx="${x2}" cy="${y}" r="3.6" fill="#111014"/>`;
  const trait = (d, w) => `<path d="${d}" fill="none" stroke="#111014" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const DESSINS = {
    keynes: `<rect width="160" height="160" fill="#CDB9DA"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#2B3350"/><path d="M62 114h36l-18 38z" fill="#fff"/><path d="M75 122h10l4 30-9 8-9-8z" fill="#A3322A"/>
      <path d="M66 98h28v20q-14 12-28 0z" fill="#DFA27C"/><circle cx="46" cy="76" r="8" fill="#EDB793"/><circle cx="114" cy="76" r="8" fill="#EDB793"/>
      <path d="M47 62c0-24 14-34 33-34s33 10 33 34v18c0 20-15 34-33 34S47 100 47 80z" fill="#F2C2A0"/>
      <path d="M45 68c-5-32 12-48 38-48 24 0 37 16 32 48-4-6-5-14-7-21-18 2-38-1-47-9-6 8-12 18-16 30z" fill="#33251E"/>
      ${trait("M59 64q7-4 13 0M88 64q7-4 13 0", 3.2)}${yeux(66, 94, 73)}${trait("M80 75v11h-5", 2.6)}
      <path d="M59 98c5-9 15-10 21-6 6-4 16-3 21 6-8 3-15 2-21-1-6 3-13 4-21 1z" fill="#33251E"/>`,
    hayek: `<rect width="160" height="160" fill="#A9D3D8"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#6B5846"/><path d="M62 114h36l-18 38z" fill="#fff"/><path d="M75 122h10l4 30-9 8-9-8z" fill="#1E5A43"/>
      <path d="M66 98h28v20q-14 12-28 0z" fill="#D99E7B"/><circle cx="45" cy="78" r="8" fill="#E8B08C"/><circle cx="115" cy="78" r="8" fill="#E8B08C"/>
      <path d="M46 62c0-26 14-38 34-38s34 12 34 38v20c0 20-16 35-34 35S46 102 46 82z" fill="#EFBD9A"/>
      <path d="M44 76c-6-24 0-42 16-50-6 12-8 26-11 34zM116 76c6-24 0-42-16-50 6 12 8 26 11 34z" fill="#E9E6E0"/><path d="M56 30c10-14 38-14 48 0-14-5-34-5-48 0z" fill="#E9E6E0"/>
      <g fill="#fff" fill-opacity=".55" stroke="#111014" stroke-width="3"><rect x="54" y="66" width="21" height="17" rx="7"/><rect x="85" y="66" width="21" height="17" rx="7"/><path d="M75 73h10"/></g>
      ${yeux(65, 95, 75)}${trait("M57 59l14-2M103 59l-14-2", 3)}${trait("M80 80v10h5", 2.6)}
      <path d="M67 98q13-7 26 0-13 3-26 0z" fill="#CFCBC3"/>${trait("M72 104q8 3 16 0", 2.6)}`,
    smith: `<rect width="160" height="160" fill="#FFD84D"/>
      <path d="M44 92c-10 18-8 34-2 44h76c6-10 8-26-2-44z" fill="#DEDAD2"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#1E5A43"/><path d="M64 112h32l4 22-20 22-20-22z" fill="#fff"/>${trait("M72 126q8 5 16 0M73 137q7 4 14 0", 2)}
      <path d="M66 96h28v20q-14 11-28 0z" fill="#DFA27C"/>
      <path d="M48 64c0-22 14-32 32-32s32 10 32 32v16c0 20-14 33-32 33S48 100 48 80z" fill="#F2C2A0"/>
      <path d="M42 72c-8-36 12-54 38-54s46 18 38 54c-5-8-7-16-10-24-16-7-40-7-56 0-3 8-5 16-10 24z" fill="#fff"/>
      <g fill="#fff" stroke="#CFCAC0" stroke-width="2.5"><rect x="32" y="66" width="19" height="13" rx="6.5"/><rect x="30" y="80" width="21" height="13" rx="6.5"/><rect x="109" y="66" width="19" height="13" rx="6.5"/><rect x="109" y="80" width="21" height="13" rx="6.5"/></g>
      ${trait("M59 63q7-4 12-1M89 62q6-3 12 1", 3)}${yeux(66, 94, 72)}<path d="M80 70c1 8 9 14 6 18-3 3-9 3-12 0" fill="#E5AB87"/>${trait("M81 72c1 7 8 12 5 16-3 2-8 2-11 0", 2.4)}${trait("M69 99q11 7 22 0", 3)}`,
    marx: `<rect width="160" height="160" fill="#E8907F"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#1D1B22"/>
      <path d="M80 12c-34 0-54 22-52 52 1 16 8 26 14 34h76c6-8 13-18 14-34 2-30-18-52-52-52z" fill="#D9D5CD"/>
      <path d="M50 62c0-20 13-28 30-28s30 8 30 28v20c0 18-14 30-30 30S50 100 50 82z" fill="#E6AE8B"/>
      <path d="M47 66c0-22 12-36 33-36s33 14 33 36c-4-12-12-20-20-22-8-3-18-3-26 0-8 2-16 10-20 22z" fill="#D9D5CD"/>
      <path d="M38 78c0 44 14 70 42 70s42-26 42-70c-6 10-14 14-22 13-8-6-32-6-40 0-8 1-16-3-22-13z" fill="#F4F1EB"/>
      <path d="M56 97c6-11 17-12 24-6 7-6 18-5 24 6-9 4-17 3-24-1-7 4-15 5-24 1z" fill="#4A433E"/>${trait("M74 105q6 3 12 0", 2.6)}
      ${trait("M57 62q8-5 15-1M88 61q7-4 15 1", 4)}${yeux(66, 94, 72)}${trait("M80 74v11h-5", 2.6)}`,
    ostrom: `<rect width="160" height="160" fill="#A8D8BD"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#B0436F"/><path d="M58 117q22 26 44 0l-6-5H64z" fill="#F0B896"/>
      <path d="M80 14c-32 0-46 22-44 50 1 18 4 30 10 38h68c6-8 9-20 10-38 2-28-12-50-44-50z" fill="#C9C4BB"/>
      <path d="M66 98h28v20q-14 11-28 0z" fill="#E2A783"/>
      <path d="M49 64c0-22 13-30 31-30s31 8 31 30v16c0 19-14 32-31 32S49 99 49 80z" fill="#F5C8A8"/>
      <path d="M45 70c-2-28 12-46 36-46 22 0 36 16 34 46-6-8-8-14-10-20-10 0-22-4-30-12-6 14-18 20-30 32z" fill="#DAD6CE"/>
      <g fill="#fff" fill-opacity=".55" stroke="#111014" stroke-width="3"><circle cx="65" cy="74" r="11"/><circle cx="95" cy="74" r="11"/><path d="M76 72q4-3 8 0"/></g>
      ${yeux(65, 95, 74)}${trait("M80 80v7h-4", 2.6)}${trait("M65 95q15 14 30 0z", 3)}<path d="M67 96q13 11 26 0z" fill="#fff"/>`,
    hardin: `<rect width="160" height="160" fill="#E6C48E"/>
      <path d="M12 160c2-30 26-42 68-42s66 12 68 42z" fill="#46617E"/><path d="M60 114l20 18 20-18 8 8-20 24-8-10-8 10-20-24z" fill="#fff"/>
      <path d="M66 98h28v22l-14 12-14-12z" fill="#D99E7B"/><circle cx="45" cy="78" r="8" fill="#E8B08C"/><circle cx="115" cy="78" r="8" fill="#E8B08C"/>
      <path d="M46 58c0-24 14-36 34-36s34 12 34 36v24c0 20-16 34-34 34S46 102 46 82z" fill="#EFBD9A"/>
      <path d="M43 74c-4-14-2-28 8-34 0 12-2 24-4 34zM117 74c4-14 2-28-8-34 0 12 2 24 4 34z" fill="#8D7B6B"/>${trait("M68 36q12-4 24 0", 2)}
      ${trait("M56 62q8-5 15-2M89 60q7-3 15 2", 4)}${yeux(66, 94, 73)}${trait("M80 74v13h6", 2.6)}${trait("M69 99q11 4 22 0", 3)}`
  };

  const QUESTIONS = [
    { q: "C’est la crise et plus personne n’achète. L’État doit-il dépenser à la place des gens ?", oui: "keynes", non: "hayek", duel: "keynes-hayek",
      rOui: "Quand chacun se retient d’acheter par peur, les usines s’arrêtent faute de clients. Si l’État n’achète pas, qui le fera ?",
      rNon: "La crise corrige des investissements qui n’auraient jamais dû voir le jour. En dépensant, l’État les maintient en vie et prépare une crise plus grave encore." },
    { q: "La banque prête presque gratuitement. Est-ce une bonne façon de relancer l’économie ?", oui: "keynes", non: "hayek", duel: "keynes-hayek",
      rOui: "Un crédit bon marché aide les entreprises à investir. Mais si elles n’ont plus confiance, il ne suffira pas, et l’État devra dépenser lui aussi.",
      rNon: "Un crédit trop bon marché finance des projets que personne n’a les moyens de terminer. C’est le mal qui a provoqué la crise, et vous le proposez comme remède !" },
    { q: "Votre boulanger cherche d’abord à gagner sa vie. Est-ce une bonne chose pour vous aussi ?", oui: "smith", non: "marx", duel: "smith-marx",
      rOui: "Pour gagner sa vie, il doit vous vendre un pain qui vous plaît. Son intérêt vous sert mieux que sa gentillesse, tant qu’il a des concurrents.",
      rNon: "Regardez plutôt dans l’arrière-boutique. L’employé qui pétrit la pâte produit plus que ce que son salaire lui rend, et la différence va au patron." },
    { q: "À l’usine, chacun répète toute la journée le même geste. Est-ce une bonne idée ?", oui: "smith", non: "marx", duel: "smith-marx",
      rOui: "Dix ouvriers qui se partagent les tâches fabriquent des milliers d’épingles par jour ; seul, chacun en ferait à peine une. C’est ainsi qu’un pays s’enrichit.",
      rNon: "À force de répéter un seul geste, l’ouvrier perd tous ses autres talents. Et cette richesse qu’il produit, à qui profite-t-elle ?" },
    { q: "Un frigo commun où chacun se sert librement. Est-ce que cela peut marcher ?", oui: "ostrom", non: "hardin", duel: "ostrom-hardin",
      rOui: "Les gens se parlent. Ils fixent des règles, vérifient que chacun les respecte et rappellent à l’ordre ceux qui exagèrent. C’est ainsi qu’un bien commun peut durer.",
      rNon: "Celui qui se sert profite seul de ce qu’il prend, alors que le frigo vide, lui, est pour tout le monde. Chacun a donc intérêt à prendre un peu plus." },
    { q: "Un lac se vide de ses poissons. Les pêcheurs peuvent-ils s’entendre entre eux ?", oui: "ostrom", non: "hardin", duel: "ostrom-hardin",
      rOui: "Des villages gèrent ensemble leur eau ou leurs alpages depuis des siècles. Avec des règles claires et des contrôles, des pêcheurs peuvent y arriver aussi.",
      rNon: "Le pêcheur raisonnable laissera ses poissons aux autres, qui les prendront. Il faut une règle imposée à tous, ou un propriétaire." }
  ];

  const zone = document.getElementById("dilemme"); if (!zone) return;
  let i = Math.floor(Math.random() * QUESTIONS.length);
  const camp = (d, c) => `<button type="button" class="dil-camp" data-camp="${c}" aria-pressed="false"><svg viewBox="0 8 160 152" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${DESSINS[d[c]]}</svg><span class="dil-choix"><b>${c === "oui" ? "Oui" : "Non"}</b><small>avec ${NOMS[d[c]]}</small></span></button>`;
  function poser(focus) {
    const d = QUESTIONS[i];
    zone.innerHTML = `<p class="etiquette">À vous de trancher</p><h2 id="dilQ" tabindex="-1">${d.q}</h2>
      <div class="dil-camps" role="group" aria-labelledby="dilQ">${camp(d, "oui")}${camp(d, "non")}</div>
      <div class="dil-rep" aria-live="polite"><p class="dil-aide">Choisissez votre camp, et l’autre vous répondra.</p></div>
      <div class="dil-bas"><a href="#controverse-${d.duel}">Voir leur duel →</a><button type="button" data-autre>Autre question</button></div>`;
    if (focus) document.getElementById("dilQ").focus({ preventScroll: true });
  }
  function repondre(c) {
    const d = QUESTIONS[i], autre = c === "oui" ? "non" : "oui";
    zone.querySelectorAll("[data-camp]").forEach((b) => { b.setAttribute("aria-pressed", String(b.dataset.camp === c)); });
    const r = zone.querySelector(".dil-rep"); r.dataset.vers = autre;
    r.innerHTML = `<div class="dil-bulle"><b>${NOMS[d[autre]]} n’est pas d’accord avec vous.</b><p>${autre === "oui" ? d.rOui : d.rNon}</p><small>Idée résumée avec nos mots</small></div>`;
  }
  zone.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.camp) repondre(b.dataset.camp);
    else { i = (i + 1) % QUESTIONS.length; poser(true); }
  });
  poser(false);
})();
