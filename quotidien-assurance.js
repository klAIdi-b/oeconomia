/* Œconomia, l’économie du quotidien : l’assurance maladie, la franchise et l’aléa moral (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »).
   Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (prime moyenne LAMal, franchises et quote-part). */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";

  OEC.calculs = OEC.calculs || {};
  /* Coût annuel pour un adulte selon la franchise : primes + franchise utilisée + quote-part de 10 % plafonnée à 700 francs.
     Prime fictive de 450 francs par mois avec la franchise de 300 francs ; rabais maximal autorisé de 70 % du risque supplémentaire. */
  OEC.calculs.franchise = (el) => {
    const F = [300, 500, 1000, 1500, 2000, 2500], P0 = 450;
    el.innerHTML = `<p class="vq-t">Comparer les franchises (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqaC">Frais médicaux de l’année<output id="vqaC-o"></output></label><input type="range" id="vqaC" min="0" max="10000" step="100" value="1000"></div>
      </div>
      <div class="tablewrap"><table class="positions"><thead><tr><th>Franchise</th><th>Primes de l’année</th><th>Franchise et quote-part</th><th>Total</th></tr></thead><tbody id="vqaT"></tbody></table></div>
      <p class="vq-msg" id="vqaMsg"></p>`;
    const c = el.querySelector("#vqaC");
    const maj = () => {
      const C = +c.value;
      el.querySelector("#vqaC-o").textContent = chf(C);
      const L = F.map((f) => { const prime = 12 * P0 - 0.7 * (f - 300), part = Math.min(C, f) + Math.min(0.1 * Math.max(0, C - f), 700); return { f, prime, part, tot: prime + part }; });
      const best = L.reduce((a, b) => (b.tot < a.tot ? b : a));
      el.querySelector("#vqaT").innerHTML = L.map((x) => `<tr${x === best ? ' style="font-weight:700"' : ""}><td>${chf(x.f)}</td><td>${chf(x.prime)}</td><td>${chf(x.part)}</td><td>${chf(x.tot)}${x === best ? " ✓" : ""}</td></tr>`).join("");
      el.querySelector("#vqaMsg").textContent = `Avec ${chf(C)} de frais dans l’année, la franchise de ${chf(best.f)} vous coûterait le moins cher dans cet exemple. Mais vous ne connaissez pas vos frais à l’avance. Les vraies primes dépendent aussi de la caisse, du canton et du modèle choisi.`;
    };
    c.addEventListener("input", maj);
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["assurance"] = {
    auteurs: ["stiglitz"],
    notions: ["alea-moral", "asymetrie-information"],
    liens: { situations: ["occasion", "impots"] },
    quiz: { theme: "etat", quiz: [
      { q: "Pourquoi l’assurance maladie de base est-elle obligatoire en Suisse ?", o: ["Pour éviter que seuls les malades s’assurent et que les primes s’envolent", "Pour permettre à l’État de fixer lui-même le salaire des médecins", "Pour que chaque assureur puisse refuser les personnes malades", "Pour supprimer toute participation des assurés à leurs frais"], c: 0,
        e: "Si l’assurance n’était pas obligatoire, beaucoup de personnes en bonne santé n’en prendraient pas. Il resterait surtout des malades, les primes monteraient, et d’autres personnes partiraient. On appelle cela la sélection adverse. Avec l’obligation, tout le monde participe." },
      { q: "Qu’appelle-t-on l’aléa moral dans l’assurance ?", o: ["Le risque qu’un assureur fasse faillite et ne rembourse plus", "Le fait d’être moins prudent ou de consommer plus parce qu’on est couvert", "Le choix d’un assureur selon ses valeurs morales plutôt que son prix", "Le risque de tomber malade sans l’avoir mérité"], c: 1,
        e: "Quand on est assuré, on ne paie qu’une partie des frais. On peut donc aller plus souvent chez le médecin ou faire moins attention. Avec la franchise et la quote-part, l’assuré paie aussi quelque chose, et il a une raison de réfléchir." },
      { q: "Avec une prime fixée à 450 francs par mois pour la franchise de 300 francs, pourquoi la franchise de 2 500 francs coûte-t-elle plus cher à une personne qui a 4 000 francs de frais par an ?", o: ["Parce que la quote-part est supprimée avec la franchise la plus basse", "Parce que les primes sont plus élevées avec la franchise de 2 500 francs", "Parce que le rabais sur la prime est plus petit que la franchise supplémentaire", "Parce que l’assureur ne rembourse rien au-delà de 2 500 francs"], c: 2,
        e: "Avec la franchise de 300 francs, l’année coûte 5 400 francs de primes et 670 francs de participation, soit 6 070 francs. Avec celle de 2 500 francs, elle coûte 3 860 francs de primes et 2 650 francs de participation, soit 6 510 francs. La personne paie donc 440 francs de plus : elle gagne certes 1 540 francs sur ses primes, mais elle prend bien plus de frais à sa charge." },
      { q: "Pourquoi un assureur complémentaire peut-il poser des questions sur la santé avant d’accepter un client ?", o: ["Parce que la loi lui impose d’assurer tout le monde au même prix", "Parce qu’il doit transmettre ces réponses à l’Office fédéral de la santé", "Parce que la prime de base dépend de l’état de santé de chacun", "Parce que l’assurance complémentaire relève du droit privé des contrats"], c: 3,
        e: "L’assurance de base relève de la LAMal, qui oblige chaque assureur à accepter tout le monde avec une prime qui ne dépend pas de l’état de santé. Les assurances complémentaires relèvent de la loi sur le contrat d’assurance. L’assureur peut y refuser un client ou exclure une maladie déjà connue, pour se protéger de l’asymétrie d’information." },
      { q: "Pourquoi les personnes en bonne santé choisissent-elles plus souvent une franchise élevée ?", o: ["Parce qu’elles connaissent mieux que l’assureur leurs frais probables", "Parce que la loi leur interdit la franchise de 300 francs", "Parce que la franchise élevée rembourse mieux les urgences", "Parce que leur prime de base est calculée selon leur dossier médical"], c: 0,
        e: "Nous connaissons notre santé mieux que notre assureur. Si nous pensons avoir peu de frais, une franchise élevée nous coûte moins cher. Si nous en prévoyons beaucoup, nous gardons la plus basse. La loi limite le rabais, pour que les caisses aient encore assez d’argent." }
    ] },
    html: `
<h3>La facture inattendue</h3>
<p>Vous aviez mal au dos depuis des semaines. Après une radiographie et plusieurs séances de physiothérapie, tout va mieux, jusqu’à l’arrivée d’une facture de 1200 francs. Rien de grave, pensez-vous, puisque vous payez votre assurance tous les mois. C’est à ce moment-là que l’on découvre, ou que l’on se rappelle, qu’une assurance maladie ne rembourse pas tout.</p>
<p>Avec une franchise de 300 francs, vous payez d’abord ces 300 francs de votre poche. Sur les 900 francs restants, la caisse vous laisse encore 10 %, soit 90 francs. Au total, votre dos vous aura coûté 390 francs, à condition de ne pas avoir eu d’autres frais dans l’année. (Pour un accident, la plupart des salariés sont mieux protégés, car ils ont par leur employeur une assurance-accidents qui n’a pas de franchise.)</p>
<p>On peut trouver cela mesquin de la part d’une assurance à qui l’on verse des centaines de francs. Il y a pourtant deux raisons à ce système, et elles sont plus intéressantes qu’il n’y paraît.</p>

<h3>Payer pour les autres, puis l’inverse</h3>
<p>Personne ne sait s’il tombera malade cette année. En revanche, sur des millions de personnes, on peut prévoir assez précisément ce que coûteront les soins. Il suffit alors que chacun verse une somme régulière dans un pot commun, dans lequel on puise pour soigner ceux qui en ont besoin. Une année, on paie pour les autres ; une autre, ce sont eux qui paient pour nous.</p>
<p>En Suisse, toute personne qui habite le pays doit avoir une assurance de base, dont les règles sont fixées depuis 1996 par la loi sur l’assurance-maladie, la LAMal. Un adulte paie en moyenne 465,30 francs par mois en 2026, et ce sera 487,60 francs en 2027.</p>

<h3>Le buffet à volonté</h3>
<p>Voici la première raison. Devant un buffet à volonté, rares sont ceux qui s’arrêtent à la première assiette. Avec les soins, la tentation est un peu la même : s’ils ne coûtaient rien, on irait plus facilement chez le médecin pour un simple rhume, ou l’on demanderait un examen supplémentaire, au cas où. Les économistes appellent cela l’<a href="#c-alea-moral">aléa moral</a>, un terme inventé par les assureurs du XIXe siècle et que <a href="#eco-arrow">Kenneth Arrow</a> a appliqué à la santé en 1963.</p>
<p>C’est pour nous faire réfléchir que l’on nous laisse une partie de la note. Il y a d’abord la <b>franchise</b>, c’est-à-dire les premiers francs de l’année, que l’on paie entièrement soi-même, avec un minimum de 300 francs pour un adulte. Vient ensuite la <b>quote-part</b>, 10 % des frais suivants, mais en général jamais plus de 700 francs par an, sauf pour certains médicaments. Avec la franchise la plus basse, on paie donc au maximum 1000 francs par an en plus des primes, auxquels s’ajoutent 15 francs par jour en cas de séjour à l’hôpital. Les enfants n’ont pas de franchise, et leur quote-part est limitée à 350 francs.</p>
<p>Ce minimum de 300 francs n’a pas bougé depuis 2004, et il pourrait bientôt changer. Le 4 décembre 2026, le Conseil fédéral a proposé de le porter à 400 francs, une idée dont le Parlement doit encore débattre. Ses partisans espèrent que nous ferons plus attention et que les primes augmenteront moins vite. Ses adversaires pensent surtout aux malades chroniques et aux personnes qui ont peu d’argent, qui risquent de renoncer à une consultation utile. Or une maladie soignée trop tard coûte parfois bien plus cher.</p>

<h3>Et si les gens en bonne santé s’en allaient ?</h3>
<p>La seconde raison explique pourquoi l’assurance est obligatoire. Imaginons qu’elle ne le soit pas, et que tout le monde paie le même prix. À 25 ans, quand on ne connaît son médecin que de nom, on trouve vite cette dépense inutile, et l’on s’en va. D’autres font le même calcul. Il reste alors surtout des personnes malades, l’assurance doit augmenter ses prix, ce qui en décourage de nouvelles, et ainsi de suite, jusqu’à ce qu’il ne reste presque plus personne pour partager les frais.</p>
<p>Tout vient de ce que nous connaissons notre santé bien mieux que notre assureur, une <a href="#c-asymetrie-information">asymétrie d’information</a> classique. George Akerlof a montré en 1970 qu’elle pouvait faire disparaître un marché entier. En 1976, Michael Rothschild et <a href="#eco-stiglitz">Joseph Stiglitz</a> ont étudié le cas des assurances, et ils ont constaté que même les personnes qui courent peu de risques finissent souvent mal assurées.</p>
<p>La loi suisse a donc fermé toutes les portes de sortie. Chacun doit s’assurer, et aucune caisse ne peut refuser qui que ce soit. La prime ne dépend pas de l’état de santé, mais de la caisse, du lieu de domicile, de l’âge, du modèle et de la franchise choisis ; elle est aussi un peu plus basse quand l’employeur assure déjà les accidents. Enfin, les caisses qui comptent beaucoup d’assurés en bonne santé versent de l’argent à celles qui ont beaucoup de malades. Sans cette <b>compensation des risques</b>, elles passeraient leur temps à courir après les jeunes sportifs. Rien de tout cela ne vaut en revanche pour les assurances complémentaires, une chambre privée par exemple : là, la caisse peut poser des questions sur la santé, et dire non.</p>

<h3>Quelle franchise choisir ?</h3>
<p>C’est la grande question de chaque automne. Un adulte a le choix entre 300, 500, 1000, 1500, 2000 et 2500 francs, et plus la franchise est élevée, plus la prime diminue. La loi limite toutefois le cadeau. En passant de 300 à 2500 francs, on risque de payer 2200 francs de plus, et le rabais ne peut pas dépasser 70 % de cette somme, soit 1540 francs par an. Voici ce que cela donne avec une prime imaginaire de 450 francs par mois et le rabais le plus généreux possible.</p>
<div class="vq-calc" data-calc="franchise"><p>Le calculateur demande JavaScript. Total de l’année = primes + frais jusqu’à la franchise + 10 % des frais au-delà, plafonnés à 700 francs.</p></div>
<p>Dans cet exemple, la franchise de 2500 francs l’emporte tant que les frais restent sous 2000 francs environ ; au-dessus, c’est celle de 300 francs qui coûte le moins cher. Les franchises du milieu, que l’on choisit souvent en pensant faire un compromis raisonnable, sont rarement les plus avantageuses. Et comme les rabais réels sont généralement plus petits, la limite se situe souvent plus bas.</p>
<p>Seulement voilà, personne ne connaît ses frais à l’avance. Avec une franchise élevée, il faut pouvoir sortir 2500 francs, plus la quote-part, le jour où les choses tournent mal. En 2025, 45 % des adultes avaient gardé la franchise la plus basse. Les personnes en bonne santé préfèrent plus souvent la plus haute, et c’est aussi pour cela que le rabais est limité : si elles payaient beaucoup moins, il ne resterait plus assez pour soigner les autres.</p>

<h3>Et chez les voisins ?</h3>
<p>Les Pays-Bas ont un système assez proche du nôtre, avec une assurance obligatoire et une franchise. Au Royaume-Uni, ce sont les impôts qui paient, et l’on ne sort pas son porte-monnaie chez le médecin, mais il faut souvent s’armer de patience avant de le voir. Aux États-Unis, beaucoup de gens sont assurés par leur employeur. Aucun de ces pays n’a trouvé la formule parfaite, et tous butent sur la même difficulté : comment soigner tout le monde sans que la facture devienne insupportable ?</p>

<h3>Sources</h3>
<ul>
<li>Loi fédérale sur l’assurance-maladie (LAMal, RS 832.10) et ordonnance sur l’assurance-maladie (OAMal, RS 832.102), articles sur la participation aux coûts, les franchises à option et la compensation des risques.</li>
<li>Office fédéral de la santé publique, communiqué sur les primes 2026, 23 septembre 2025 (${src("https://www.bag.admin.ch/fr/newnsb/d2okh_kUK_OFhmMDfpyiy", "lire")}), et sur les primes 2027, 29 septembre 2026 (${src("https://www.bag.admin.ch/fr/newnsb/BfuGvedj0OOX", "lire")}).</li>
<li>Office fédéral de la santé publique, communiqué sur l’adaptation de la franchise minimale, 4 décembre 2026 (${src("https://www.bag.admin.ch/fr/newnsb/W1xCVeRHX8ZR", "lire")}).</li>
<li>Kenneth J. Arrow, « Uncertainty and the Welfare Economics of Medical Care », <i>American Economic Review</i>, 53 (5), 1963.</li>
<li>George A. Akerlof, « The Market for “Lemons”: Quality Uncertainty and the Market Mechanism », <i>Quarterly Journal of Economics</i>, 84 (3), 1970.</li>
<li>Michael Rothschild et Joseph E. Stiglitz, « Equilibrium in Competitive Insurance Markets », <i>Quarterly Journal of Economics</i>, 90 (4), 1976.</li>
</ul>

${retenir([
  "Avec une assurance, tout le monde paie un peu pour soigner les personnes malades, en sachant que ce sera peut-être son tour un jour.",
  "Quand quelqu’un d’autre paie, nous faisons moins attention. La franchise et la quote-part répondent à ce problème, que l’on appelle l’aléa moral.",
  "L’assurance est obligatoire pour que les personnes en bonne santé ne partent pas.",
  "En Suisse, un adulte choisit une franchise entre 300 et 2500 francs, puis paie 10 % des frais, en général jusqu’à 700 francs par an.",
  "Une franchise élevée est avantageuse si vous avez peu de frais, à condition de pouvoir la payer en cas de problème."
], `les notions <a href="#c-alea-moral">aléa moral</a> et <a href="#c-asymetrie-information">asymétrie d’information</a>, et le portrait de <a href="#eco-stiglitz">Joseph Stiglitz</a>.`)}
`
  };
})();
