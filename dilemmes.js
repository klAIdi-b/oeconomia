/* Œconomia — « À vous de trancher », le dilemme de la page d’accueil.
   Une question de la vie courante, deux personnages dessinés, un par camp. On choisit son camp, et l’autre répond.
   Les réponses résument, avec nos mots, les arguments sourcés de debates.js (duel indiqué dans « duel »).
   Ajouter une question : compléter QUESTIONS ; « oui » et « non » désignent chacun un personnage de personnages.js. */
(function () {
  "use strict";
  const NOMS = { keynes: "Keynes", hayek: "Hayek", smith: "Smith", marx: "Marx", ostrom: "Ostrom", hardin: "Hardin" };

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
  const camp = (d, c) => `<button type="button" class="dil-camp" data-camp="${c}" aria-pressed="false">${OEC.dessin(d[c])}<span class="dil-choix"><b>${c === "oui" ? "Oui" : "Non"}</b><small>avec ${NOMS[d[c]]}</small></span></button>`;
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
