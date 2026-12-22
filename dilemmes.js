/* Œconomia — « À vous de trancher », la question du jour de la page d’accueil.
   Une question de la vie courante, deux personnages dessinés, un par camp. On choisit son camp, et l’autre répond.
   La question change chaque jour, à la même date pour tout le monde : elle dépend du calendrier de l’appareil, sans serveur.
   Le choix du jour reste sur l’appareil (« oec-jour »). On peut en faire une image à partager (dessinée ici, rien n’est envoyé).
   Les réponses résument, avec nos mots, les arguments sourcés de debates.js (duel indiqué dans « duel »).
   Ajouter une question : compléter QUESTIONS avec un « id » nouveau, qui sert dans les liens partagés (?trancher=id) et ne
   doit donc plus changer ; « oui » et « non » désignent chacun un personnage de personnages.js. L’ordre de la liste est celui
   du calendrier : deux jours de suite ne doivent pas reprendre le même duel. */
(function () {
  "use strict";
  const NOMS = { keynes: "Keynes", hayek: "Hayek", smith: "Smith", marx: "Marx", ostrom: "Ostrom", hardin: "Hardin", ricardo: "Ricardo", malthus: "Malthus", friedman: "Friedman", samuelson: "Samuelson", summers: "Summers", krugman: "Krugman", acemoglu: "Acemoglu", schumpeter: "Schumpeter", mazzucato: "Mazzucato", polanyi: "Polanyi", kelton: "Kelton", robinson: "Robinson", lange: "Lange" };
  const ELLES = ["ostrom", "mazzucato", "kelton", "robinson"];

  const QUESTIONS = [
    { id: "frigo", q: "Un frigo commun où chacun se sert librement. Est-ce que cela peut marcher ?", oui: "ostrom", non: "hardin", duel: "ostrom-hardin",
      rOui: "Les gens se parlent. Ils fixent des règles, vérifient que chacun les respecte et rappellent à l’ordre ceux qui exagèrent. C’est ainsi qu’un bien commun peut durer.",
      rNon: "Celui qui se sert profite seul de ce qu’il prend, alors que le frigo vide, lui, est pour tout le monde. Chacun a donc intérêt à prendre un peu plus." },
    { id: "crise", q: "C’est la crise et plus personne n’achète. L’État doit-il dépenser à la place des gens ?", oui: "keynes", non: "hayek", duel: "keynes-hayek",
      rOui: "Quand chacun se retient d’acheter par peur, les usines s’arrêtent faute de clients. Si l’État n’achète pas, qui le fera ?",
      rNon: "La crise corrige des investissements qui n’auraient jamais dû voir le jour. En dépensant, l’État les maintient en vie et prépare une crise plus grave encore." },
    { id: "boulanger", q: "Votre boulanger cherche d’abord à gagner sa vie. Est-ce une bonne chose pour vous aussi ?", oui: "smith", non: "marx", duel: "smith-marx",
      rOui: "Pour gagner sa vie, il doit vous vendre un pain qui vous plaît. Son intérêt vous sert mieux que sa gentillesse, tant qu’il a des concurrents.",
      rNon: "Regardez plutôt dans l’arrière-boutique. L’employé qui pétrit la pâte produit plus que ce que son salaire lui rend, et la différence va au patron." },
    { id: "caisses", q: "Les caisses automatiques remplacent les caissiers. Est-ce une bonne nouvelle ?", oui: "schumpeter", non: "acemoglu", duel: "acemoglu-schumpeter",
      rOui: "L’économie avance ainsi, le nouveau prend la place de l’ancien. L’électricité aussi a mis des décennies à transformer les usines, et qui voudrait revenir en arrière ?",
      rNon: "Ces machines sont à peine meilleures que nous. Elles suppriment des emplois sans faire gagner grand-chose, alors qu’une bonne technologie rend les gens plus utiles." },
    { id: "ordinateur", q: "Un ordinateur assez puissant pourrait-il fixer tous les prix à la place du marché ?", oui: "lange", non: "hayek", duel: "lange-hayek",
      rOui: "Il suffit d’augmenter le prix de ce qui manque et de baisser celui de ce qui s’accumule. Avec un ordinateur, le calcul prendrait moins d’une seconde.",
      rNon: "Il ne calcule qu’avec ce qu’on lui donne. Il ignore ce que le boulanger sait de ses clients, et ce qu’un entrepreneur devine d’un besoin qui n’existe pas encore." },
    { id: "ble", q: "Un bateau arrive avec du blé étranger moins cher que le nôtre. Faut-il le laisser entrer ?", oui: "ricardo", non: "malthus", duel: "ricardo-malthus",
      rOui: "Quand le pain est cher, il faut augmenter les salaires, et les entreprises n’ont plus de quoi investir. Le blé cher profite surtout à ceux qui possèdent les terres.",
      rNon: "Un pays qui dépend des autres pour son pain est à la merci d’une guerre ou d’un embargo. Et nos paysans sont aussi les clients de nos usines." },
    { id: "telephone", q: "L’État a financé Internet et le GPS. Mérite-t-il une part des bénéfices de votre téléphone ?", oui: "mazzucato", non: "hayek", duel: "hayek-mazzucato",
      rOui: "Pendant des années, c’est le public qui a pris les risques. S’il paie les échecs, il est normal qu’il touche aussi une part des succès.",
      rNon: "Un État actionnaire voudra protéger ses entreprises contre leurs concurrents. Elles apprendront à plaire aux fonctionnaires plutôt qu’aux clients." },
    { id: "inflation", q: "Peut-on faire baisser le chômage en acceptant un peu plus d’inflation ?", oui: "samuelson", non: "friedman", duel: "friedman-samuelson",
      rOui: "Les chiffres montrent que l’un baisse souvent quand l’autre monte. C’est une sorte de menu, et c’est aux élus de choisir ce qu’ils préfèrent.",
      rNon: "Cela marche tant que les gens se laissent surprendre. Ensuite ils s’attendent à voir les prix monter, et il faut toujours plus d’inflation pour le même résultat." },
    { id: "climat", q: "Le climat concerne huit milliards de personnes. Peut-on agir sans attendre un grand traité ?", oui: "ostrom", non: "hardin", duel: "ostrom-hardin",
      rOui: "Les villes, les régions, les entreprises et les États peuvent commencer, chacun à son niveau. Rien n’oblige à attendre une solution unique qui réglerait tout.",
      rNon: "Des voisins peuvent se surveiller, pas des milliards d’inconnus. Celui qui fait un effort tout seul se fait exploiter par les autres, il faut donc une contrainte pour tous." },
    { id: "marche", q: "Peut-on laisser le marché fixer tous les prix, même celui du travail ?", oui: "hayek", non: "polanyi", duel: "polanyi-hayek",
      rOui: "Un prix rassemble ce que savent des millions de gens, et aucun bureau n’en est capable. L’État peut garantir un minimum à chacun sans toucher aux prix.",
      rNon: "Derrière le travail, il y a la vie des gens. Une société qui laisserait tout au marché se détruirait, et c’est pour cela qu’elle finit toujours par se protéger." },
    { id: "concurrence", q: "Les entreprises se font concurrence. Est-ce que cela peut durer ?", oui: "smith", non: "marx", duel: "smith-marx",
      rOui: "Oui, à condition d’y veiller ! Les marchands adorent s’entendre pour faire monter les prix. L’État doit donc défendre la concurrence, et non les marchands.",
      rNon: "Les gros finissent toujours par avaler les petits. Chacun doit s’agrandir pour survivre, et la concurrence fabrique ainsi elle-même les monopoles." },
    { id: "aide", q: "Une crise prive des familles de revenu. L’État doit-il donner beaucoup, quitte à en faire trop ?", oui: "krugman", non: "summers", duel: "summers-krugman",
      rOui: "On ne compte pas quand on aide des sinistrés. Après 2009, le plan américain était trop petit, et la reprise a pris des années. Faire trop peu est plus grave.",
      rNon: "Tout est question de proportions. Si l’on verse trois fois ce qui manque à l’économie, la production ne suit plus et les prix risquent de s’envoler." },
    { id: "epargne", q: "Inquiet pour l’avenir, tout le monde se met à épargner. Est-ce dangereux ?", oui: "keynes", non: "hayek", duel: "keynes-hayek",
      rOui: "Ce que vous n’achetez pas, c’est un revenu en moins pour quelqu’un d’autre. Si tout le monde épargne en même temps, l’épargne de tous finit par baisser !",
      rNon: "L’épargne permet de construire du solide. Le danger vient plutôt du crédit trop facile, qui finance des projets que personne n’a les moyens de terminer." },
    { id: "salaire", q: "Votre salaire dépend-il surtout du rapport de force avec votre employeur ?", oui: "robinson", non: "samuelson", duel: "robinson-samuelson",
      rOui: "On ne sait pas mesurer ce que rapporte le capital sans tourner en rond. Le partage entre salaires et profits se joue donc ailleurs, à commencer par la négociation.",
      rNon: "Ce que chacun produit compte aussi. Les modèles qui le montrent sont simplifiés, c’est vrai, mais une approximation utile vaut mieux que pas de modèle du tout." },
    { id: "machine", q: "Une machine fait le travail de dix personnes. Est-ce un progrès pour tout le monde ?", oui: "schumpeter", non: "acemoglu", duel: "acemoglu-schumpeter",
      rOui: "Laissez-lui le temps. Les bas de soie étaient réservés aux reines, et les ouvrières ont fini par en porter. C’est à cela que l’on reconnaît le progrès.",
      rNon: "Rien n’est automatique. Au début de la révolution industrielle anglaise, la production montait et les salaires stagnaient. Il a fallu des syndicats et des lois." },
    { id: "dette", q: "Un pays fabrique sa propre monnaie. Doit-il quand même s’inquiéter de sa dette ?", oui: "summers", non: "kelton", duel: "kelton-summers",
      rOui: "S’il fait tourner la planche à billets pour payer ses dépenses, sa monnaie finit par perdre sa valeur. Et quand les taux remontent, la dette pèse de nouveau.",
      rNon: "Il ne peut pas tomber à court d’un argent qu’il crée lui-même. La vraie question, c’est de savoir s’il a assez de bras, de machines et de matériaux." },
    { id: "lac", q: "Un lac se vide de ses poissons. Les pêcheurs peuvent-ils s’entendre entre eux ?", oui: "ostrom", non: "hardin", duel: "ostrom-hardin",
      rOui: "Des villages gèrent ensemble leur eau ou leurs alpages depuis des siècles. Avec des règles claires et des contrôles, des pêcheurs peuvent y arriver aussi.",
      rNon: "Le pêcheur raisonnable laissera ses poissons aux autres, qui les prendront. Il faut une règle imposée à tous, ou un propriétaire." },
    { id: "usine", q: "L’usine appartient à l’État. Son directeur peut-il la diriger aussi bien qu’un patron ?", oui: "lange", non: "hayek", duel: "lange-hayek",
      rOui: "Donnez-lui deux règles simples, produire au moindre coût et suivre les prix. L’usine tournera aussi bien, et l’on évitera les monopoles et le chômage de masse.",
      rNon: "Il n’a rien à perdre et rien à gagner, alors pourquoi prendrait-il le risque d’innover ? C’est pourtant en se trompant que l’on découvre du nouveau." },
    { id: "regle", q: "Une banque centrale doit-elle suivre la même règle, quoi qu’il arrive ?", oui: "friedman", non: "samuelson", duel: "friedman-samuelson",
      rOui: "Ses décisions mettent du temps à agir, et la situation a souvent changé entre-temps. Un pilote qui ne voit pas la route ferait mieux de tenir le volant droit.",
      rNon: "Ce serait interdire au pilote de toucher aux commandes en pleine tempête. Il faut des gens compétents, qui observent les données et corrigent le cap." },
    { id: "geste", q: "À l’usine, chacun répète toute la journée le même geste. Est-ce une bonne idée ?", oui: "smith", non: "marx", duel: "smith-marx",
      rOui: "Dix ouvriers qui se partagent les tâches fabriquent des milliers d’épingles par jour ; seul, chacun en ferait à peine une. C’est ainsi qu’un pays s’enrichit.",
      rNon: "À force de répéter un seul geste, l’ouvrier perd tous ses autres talents. Et cette richesse qu’il produit, à qui profite-t-elle ?" },
    { id: "lune", q: "L’État a envoyé des hommes sur la Lune. Doit-il se fixer un but pareil pour le climat ?", oui: "mazzucato", non: "hayek", duel: "hayek-mazzucato",
      rOui: "Il donne le cap, pas la manière d’y arriver. Des centaines d’entreprises se font alors concurrence pour trouver les solutions, comme du temps de la Lune.",
      rNon: "La Lune était un problème d’ingénieur, avec un seul but et un seul payeur. Changer l’énergie d’un pays, c’est décider à la place de millions de gens." },
    { id: "magasins", q: "Les usines tournent à plein régime. Peut-on finir par produire trop de tout ?", oui: "malthus", non: "ricardo", duel: "ricardo-malthus",
      rOui: "Il ne suffit pas de produire. Si tout le monde épargne, qui achètera ? Il faut encore des clients qui en ont à la fois l’envie et les moyens.",
      rNon: "Trop de chapeaux, oui, mais jamais trop de tout à la fois ! Celui qui produit veut acheter autre chose en échange. Les entrepôts pleins ne le resteront pas." },
    { id: "remede", q: "Les prix s’envolent. Faut-il accepter plus de chômage pour les calmer ?", oui: "summers", non: "krugman", duel: "summers-krugman",
      rOui: "Quand tout le monde s’attend à voir les prix monter, revenir en arrière coûte très cher. Dans les années 1980, le chômage américain a frôlé les 11 %.",
      rNon: "Pas forcément. En 2023, aux États-Unis, l’inflation a fortement reculé alors que le chômage restait sous les 4 %. Les livraisons avaient repris leur cours." },
    { id: "orage", q: "En pleine crise, vaut-il mieux attendre que l’orage passe ?", oui: "hayek", non: "keynes", duel: "keynes-hayek",
      rOui: "Le remède est douloureux, mais il guérit. Il faut du temps pour que l’on recommence à produire ce que les gens veulent vraiment ; relancer ne fait que retarder.",
      rNon: "Annoncer en pleine tempête que la mer finira par se calmer, la belle affaire ! Pendant ce temps, les usines sont à l’arrêt et les ouvriers attendent sur le trottoir." },
    { id: "jardin", q: "Votre quartier ouvre un jardin partagé. Faut-il un chef pour qu’il reste en état ?", oui: "hardin", non: "ostrom", duel: "ostrom-hardin",
      rOui: "Un chef, ou un propriétaire. Celui qui récolte sans rien entretenir y gagne toujours, et n’espérez pas l’arrêter en faisant appel à sa conscience.",
      rNon: "Pas besoin. Que les jardiniers fixent eux-mêmes leurs règles, surveillent les parcelles et règlent vite leurs disputes, et le jardin tiendra très bien." },
    { id: "carte", q: "Une théorie qui simplifie beaucoup la réalité peut-elle quand même être utile ?", oui: "samuelson", non: "robinson", duel: "robinson-samuelson",
      rOui: "Toutes les théories simplifient. Une histoire toute simple peut transmettre une leçon juste, à condition de savoir ce qu’elle laisse de côté.",
      rNon: "Tout dépend de ce qu’elle oublie. Si elle oublie le temps qui passe, les erreurs et les machines déjà construites, que reste-t-il de l’économie réelle ?" },
    { id: "engrenage", q: "L’État vient au secours d’un secteur. Devra-t-il forcément aider tous les autres ?", oui: "hayek", non: "polanyi", duel: "polanyi-hayek",
      rOui: "Chaque intervention en appelle une autre, et les mieux organisés se servent les premiers. Pas à pas, l’État finit par diriger ce qu’il voulait corriger.",
      rNon: "Il n’y a pas d’engrenage. Les lois sociales sont nées une à une, face à des problèmes bien concrets, et ce sont souvent des libéraux qui les ont votées." },
    { id: "ia", q: "Faut-il laisser les entreprises décider seules de ce que fera l’IA ?", oui: "schumpeter", non: "acemoglu", duel: "acemoglu-schumpeter",
      rOui: "L’entrepreneur voit ce que les autres ne voient pas, et il ose. Les grandes entreprises ont les laboratoires et les moyens. Trop de règles étoufferait cet élan.",
      rNon: "Une poignée d’entreprises choisirait alors pour nous tous, et souvent pour remplacer les gens au lieu de les aider. La direction du progrès est un choix de société." },
    { id: "impot", q: "Quand les prix s’envolent, augmenter les impôts est-il un bon frein ?", oui: "kelton", non: "summers", duel: "kelton-summers",
      rOui: "L’impôt retire de la monnaie quand l’économie chauffe. Pour un État, la vraie limite est là, dans la hausse des prix, et non dans le montant de sa dette.",
      rNon: "Sur le papier, peut-être. Mais augmenter les impôts au bon moment est ce qu’il y a de plus difficile en politique, et l’on s’y décide presque toujours trop tard." },
    { id: "credit", q: "La banque prête presque gratuitement. Est-ce une bonne façon de relancer l’économie ?", oui: "keynes", non: "hayek", duel: "keynes-hayek",
      rOui: "Un crédit bon marché aide les entreprises à investir. Mais si elles n’ont plus confiance, il ne suffira pas, et l’État devra dépenser lui aussi.",
      rNon: "Un crédit trop bon marché finance des projets que personne n’a les moyens de terminer. C’est le mal qui a provoqué la crise, et vous le proposez comme remède !" },
    { id: "chomage", q: "Le chômage monte. L’État a-t-il les moyens de le faire baisser ?", oui: "samuelson", non: "friedman", duel: "friedman-samuelson",
      rOui: "Il a deux outils, le budget et les taux d’intérêt, et il aurait tort de s’en priver. Derrière quelques points de chômage, il y a des millions de familles.",
      rNon: "Le temps qu’une décision produise son effet, la situation a changé, et l’on aggrave ce que l’on voulait corriger. Les bonnes intentions n’y font rien." },
    { id: "ecole", q: "Un travail répétitif abîme l’esprit. L’école peut-elle y remédier ?", oui: "smith", non: "marx", duel: "smith-marx",
      rOui: "Que chaque enfant apprenne à lire, à écrire et à compter, à un prix qu’un simple ouvrier peut payer. On corrige ainsi les défauts de ce travail en gardant ses bienfaits.",
      rNon: "L’école ne changera rien à l’essentiel. Une fois à l’usine, les uns possèdent toujours les machines, et les autres n’ont que leur force de travail à vendre." }
  ];

  const SITE = "https://klaidi-b.github.io/oeconomia/";

  /* ---------- Images à partager : outils communs à la question du jour et au test (app.js), 1080 × 1350 ---------- */
  const TITRE = '"Geist Serif", Georgia, serif', CORPS = 'Geist, Arial, sans-serif';
  const charger = (id) => new Promise((ok, non) => {
    const im = new Image(); im.onload = () => ok(im); im.onerror = non;
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(OEC.dessin(id).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="608"'));
  });
  function lignes(x, texte, large) {
    const l = []; let c = "";
    texte.replace(/ ([?!:;])/g, "\u00a0$1").split(" ").forEach((m) => { const t = c ? c + " " + m : m; if (c && x.measureText(t).width > large) { l.push(c); c = m; } else c = t; });
    return l.concat(c);
  }
  /* Toile, polices, nom du site et étiquette ; rend le contexte de dessin */
  async function toile(cv, etiquette) {
    cv.width = 1080; cv.height = 1350;
    if (document.fonts) await Promise.all([document.fonts.load("400 74px " + TITRE), document.fonts.load("600 40px " + CORPS)].map((p) => p.catch(() => 0)));
    const x = cv.getContext("2d");
    x.fillStyle = "#F5F2EC"; x.fillRect(0, 0, 1080, 1350); x.textBaseline = "alphabetic";
    x.fillStyle = "#1E5A43"; x.font = "400 58px " + TITRE; x.fillText("Œconomia", 70, 122);
    x.font = "700 27px " + CORPS; const le = x.measureText(etiquette).width + 44;
    x.fillStyle = "#FFD84D"; x.beginPath(); if (x.roundRect) x.roundRect(1010 - le, 78, le, 54, 10); else x.rect(1010 - le, 78, le, 54); x.fill();
    x.fillStyle = "#111014"; x.fillText(etiquette, 1010 - le + 22, 115);
    return x;
  }
  /* Bandeau noir du bas : une phrase, puis l’invitation et l’adresse du site */
  function bandeau(x, phrase, taille) {
    x.fillStyle = "#111014"; x.fillRect(0, 1080, 1080, 270);
    let t = taille; do { x.font = `400 ${t}px ${TITRE}`; t -= 2; } while (x.measureText(phrase).width > 940 && t > 30);
    x.fillStyle = "#FFFFFF"; x.fillText(phrase, 70, 1185);
    x.font = "600 38px " + CORPS; x.fillStyle = "#FFD84D"; x.fillText("Et vous ?", 70, 1275);
    const p = x.measureText("Et vous ?").width; x.font = "500 34px " + CORPS; x.fillStyle = "#E4DED3"; x.fillText("klaidi-b.github.io/oeconomia", 70 + p + 26, 1275);
  }
  /* toDataURL plutôt que toBlob, qui attend un moment de repos du navigateur et peut prendre plusieurs secondes */
  function enPng(cv) {
    const o = atob(cv.toDataURL("image/png").split(",")[1]), t8 = new Uint8Array(o.length);
    for (let k = 0; k < o.length; k++) t8[k] = o.charCodeAt(k);
    return new Blob([t8], { type: "image/png" });
  }
  /* Boîte de partage : l’image, puis « Partager », « Télécharger » et « Copier le lien » */
  let boite = null;
  async function ouvrirBoite({ titre, url, texte, nom, alt, dessiner }) {
    if (!boite) { boite = document.createElement("dialog"); boite.className = "dil-boite"; document.body.appendChild(boite); boite.addEventListener("click", (e) => { if (e.target === boite) boite.close(); }); }
    boite.setAttribute("aria-label", titre);
    boite.innerHTML = `<canvas role="img" aria-label="Image à partager : ${alt}"></canvas>
      <div class="dil-actions"><button type="button" class="btn small" data-a="partager" hidden>Partager</button><button type="button" class="btn small ghost" data-a="image" disabled>Télécharger l’image</button><button type="button" class="btn small ghost" data-a="lien">Copier le lien</button><button type="button" class="btn small ghost" data-a="fermer">Fermer</button></div>
      <p class="dil-etat" role="status"></p><input class="dil-lien" readonly hidden aria-label="Lien à copier">`;
    const $b = (s) => boite.querySelector(s), dire = (t) => { const p = $b(".dil-etat"); if (p) p.textContent = t; };
    boite.showModal();
    const aMain = () => { const f = $b(".dil-lien"); f.hidden = false; f.value = url; f.focus(); f.select(); dire("Copiez ce lien pour l’envoyer."); };
    let image = null, fichier = null;
    boite.querySelector(".dil-actions").addEventListener("click", async (e) => {
      const q = e.target.closest("[data-a]"); if (!q) return;
      if (q.dataset.a === "fermer") return boite.close();
      if (q.dataset.a === "lien") { try { await navigator.clipboard.writeText(url); dire("Lien copié ✓"); } catch (err) { aMain(); } return; }
      if (q.dataset.a === "partager") {
        try { await navigator.share(fichier ? { files: [fichier], text: texte + " " + url } : { text: texte, url }); }
        catch (err) { if (!err || err.name !== "AbortError") dire("Le partage n’est pas possible ici. Vous pouvez télécharger l’image ou copier le lien."); }
        return;
      }
      let dl = null; try { dl = window.claude && claude.use ? await claude.use("downloads") : null; } catch (err) {}
      if (dl) { try { await dl.save({ filename: nom, data: image }); dire("Image téléchargée ✓"); return; } catch (err) { if (err && err.code === "declined") return; } }
      const a = document.createElement("a"); a.href = URL.createObjectURL(image); a.download = nom; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000); dire("Image téléchargée ✓");
    });
    try {
      await dessiner($b("canvas")); image = enPng($b("canvas")); $b('[data-a="image"]').disabled = false;
      try { const f = new File([image], nom, { type: "image/png" }); if (navigator.canShare && navigator.canShare({ files: [f] })) fichier = f; } catch (e) {}
    } catch (e) { $b("canvas").remove(); $b('[data-a="image"]').remove(); dire("L’image n’a pas pu être dessinée ici, mais vous pouvez envoyer le lien."); }
    if (navigator.share) $b('[data-a="partager"]').hidden = false;
  }
  OEC.imagePartage = { SITE, TITRE, CORPS, charger, lignes, toile, bandeau, ouvrir: ouvrirBoite };

  const zone = document.getElementById("dilemme"); if (!zone) return;
  const jourDe = (d) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const PREMIER = Math.round(Date.UTC(2026, 11, 22) / 864e5);          /* jour où la liste a commencé */
  const duJour = (j) => (((j - PREMIER) % QUESTIONS.length) + QUESTIONS.length) % QUESTIONS.length;
  const lire = () => { try { return JSON.parse(localStorage.getItem("oec-jour") || "null") || {}; } catch (e) { return {}; } };
  const garder = (v) => { try { localStorage.setItem("oec-jour", JSON.stringify(v)); } catch (e) {} };
  const pron = (id) => (ELLES.includes(id) ? "elle" : "lui");

  let jour = jourDe(new Date()), i = duJour(jour), choix = null;
  let recue = -1;                                                       /* question reçue par un lien partagé */
  try { const id = new URLSearchParams(location.search).get("trancher"); recue = QUESTIONS.findIndex((d) => d.id === id); } catch (e) {}
  if (recue >= 0) i = recue;

  const camp = (d, c) => `<button type="button" class="dil-camp" data-camp="${c}" aria-pressed="false">${OEC.dessin(d[c])}<span class="dil-choix"><b>${c === "oui" ? "Oui" : "Non"}</b><small>avec ${NOMS[d[c]]}</small></span></button>`;
  const quand = () => i === duJour(jour) ? `Question du <time>${new Date().toLocaleDateString("fr-CH", { day: "numeric", month: "long" }).replace(/^1 /, "1er ")}</time>` : i === recue ? "Une question partagée avec vous" : "Une autre question";
  function poser(focus) {
    const d = QUESTIONS[i]; choix = null;
    zone.innerHTML = `<div class="dil-tete"><p class="etiquette">À vous de trancher</p><p class="dil-quand">${quand()}</p></div><h2 id="dilQ" tabindex="-1">${d.q}</h2>
      <div class="dil-camps" role="group" aria-labelledby="dilQ">${camp(d, "oui")}${camp(d, "non")}</div>
      <div class="dil-rep" aria-live="polite"><p class="dil-aide">Choisissez votre camp, et l’autre vous répondra.</p></div>
      <div class="dil-bas"><a href="#controverse-${d.duel}">Voir leur duel →</a><button type="button" data-autre>Autre question</button></div>`;
    const v = lire(); if (i === duJour(jour) && v.j === jour && v.q === d.id && (v.c === "oui" || v.c === "non")) repondre(v.c, true);
    if (focus) document.getElementById("dilQ").focus({ preventScroll: true });
  }
  function repondre(c, deja) {
    const d = QUESTIONS[i], autre = c === "oui" ? "non" : "oui", jourMeme = i === duJour(jour);
    choix = c;
    if (jourMeme && !deja) garder({ j: jour, q: d.id, c });
    zone.querySelectorAll("[data-camp]").forEach((b) => { b.setAttribute("aria-pressed", String(b.dataset.camp === c)); });
    const r = zone.querySelector(".dil-rep"); r.dataset.vers = autre;
    r.innerHTML = `<div class="dil-bulle"><b>Vous pensez comme ${NOMS[d[c]]}. ${NOMS[d[autre]]}, ${pron(d[autre])}, n’est pas d’accord :</b><p>${autre === "oui" ? d.rOui : d.rNon}</p><small>Idée résumée avec nos mots</small></div>
      <p class="dil-suite"><button type="button" class="btn small" data-partage>Partager ma réponse</button>${jourMeme ? "<span>Prochaine question demain</span>" : ""}</p>`;
  }

  /* ---------- Image de la question, dessinée sur l’appareil du visiteur ---------- */
  const lien = () => (window.OEC_HORS_CLAUDE ? location.origin + location.pathname.replace(/[^/]*$/, "") : SITE) + "?trancher=" + QUESTIONS[i].id;
  async function dessiner(cv, d, c) {
    const x = await toile(cv, "À VOUS DE TRANCHER"), [a, b] = await Promise.all([charger(d.oui), charger(d.non)]);
    /* la question, aussi grande que possible en quatre lignes au plus */
    let t = 78, l; do { x.font = `400 ${t}px ${TITRE}`; l = lignes(x, d.q, 940); t -= 4; } while (l.length > 4 && t > 44);
    t += 4; const h = t * 1.16; let y = 190 + (380 - l.length * h) / 2 + t * .82;
    l.forEach((m) => { x.fillText(m, 70, y); y += h; });
    /* les deux personnages : le camp choisi en couleurs, l’autre en retrait */
    [[a, d.oui, 0, "oui"], [b, d.non, 540, "non"]].forEach(([im, id, gx, k]) => {
      x.save(); x.beginPath(); x.rect(gx, 600, 540, 480); x.clip();
      x.fillStyle = OEC.fondDessin(id); x.fillRect(gx, 600, 540, 480); x.drawImage(im, gx + 17, 600, 506, 480);
      if (k !== c) { x.globalAlpha = .66; x.fillStyle = "#F5F2EC"; x.fillRect(gx, 600, 540, 480); }
      x.restore();
    });
    bandeau(x, `${c === "oui" ? "Oui" : "Non"}, comme ${NOMS[d[c]]}.`, 66);
    x.fillStyle = "#FFD84D"; x.fillRect(c === "oui" ? 0 : 540, 1068, 540, 12);
  }
  function partager() {
    const d = QUESTIONS[i], c = choix; if (!c) return;
    ouvrirBoite({ titre: "Partager ma réponse", url: lien(), texte: `${d.q} Ma réponse : ${c}, comme ${NOMS[d[c]]}. Et vous ?`, nom: `oeconomia-${d.id}.png`,
      alt: `${d.q} ${c === "oui" ? "Oui" : "Non"}, comme ${NOMS[d[c]]}.`, dessiner: (cv) => dessiner(cv, d, c) });
  }

  zone.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.camp) repondre(b.dataset.camp);
    else if ("partage" in b.dataset) partager();
    else { i = (i + 1) % QUESTIONS.length; poser(true); }
  });
  /* Page restée ouverte jusqu’au lendemain : la nouvelle question s’affiche au retour */
  document.addEventListener("visibilitychange", () => { const j = jourDe(new Date()); if (document.hidden || j === jour) return; jour = j; i = duJour(j); poser(false); });
  poser(false);
  /* Lien partagé : on descend jusqu’à la question, une fois la page affichée */
  if (recue >= 0 && !location.hash) {
    const aller = () => setTimeout(() => { if (window.scrollY < 10 && !location.hash) window.scrollTo({ top: Math.max(0, zone.getBoundingClientRect().top + window.scrollY - 84), behavior: "instant" }); }, 250);
    if (document.readyState === "complete") aller(); else window.addEventListener("load", aller, { once: true });
  }
})();
