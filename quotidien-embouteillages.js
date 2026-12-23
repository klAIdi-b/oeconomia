/* Œconomia, l’économie du quotidien : les embouteillages (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const dec = (x) => x.toLocaleString("fr-CH", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  OEC.calculs = OEC.calculs || {};
  /* Temps de trajet sur une route de capacité 4000 voitures par heure (fonction de congestion usuelle) et temps perdu par les autres à cause d’une voiture de plus. */
  OEC.calculs.bouchons = (el) => {
    el.innerHTML = `<p class="vq-t">Une voiture de plus sur l’autoroute (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqeN">Voitures par heure (capacité de la route 4000)<output id="vqeN-o"></output></label><input type="range" id="vqeN" min="1000" max="6000" step="250" value="4000"></div>
        <div class="ctrl"><label for="vqeV">Valeur d’une heure perdue<output id="vqeV-o"></output></label><input type="range" id="vqeV" min="10" max="50" step="5" value="25"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Durée du trajet (20 min sans trafic)</small><b id="vqeR1"></b></div>
        <div><small>Minutes perdues par les autres à cause d’une voiture de plus</small><b id="vqeR2"></b></div>
        <div><small>Coût imposé aux autres</small><b id="vqeR3"></b></div>
      </div>
      <p class="vq-msg" id="vqeMsg"></p>`;
    const q = (s) => el.querySelector(s), N = q("#vqeN"), V = q("#vqeV");
    const maj = () => {
      const n = +N.value, v = +V.value, x = Math.pow(n / 4000, 4), t = 20 * (1 + 0.15 * x), ext = 20 * 0.6 * x, cout = ext / 60 * v;
      q("#vqeN-o").textContent = n.toLocaleString("fr-CH"); q("#vqeV-o").textContent = v + " fr.";
      q("#vqeR1").textContent = dec(t) + " min"; q("#vqeR2").textContent = dec(ext) + " min"; q("#vqeR3").textContent = cout.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " fr.";
      q("#vqeMsg").textContent = ext < 1
        ? "Il y a peu de voitures. Une de plus ne ralentit presque personne, et un péage ne servirait à rien."
        : `Si vous prenez la route maintenant, vous mettez ${dec(t)} minutes. Mais vous faites aussi perdre ${dec(ext)} minutes en tout aux autres. Un péage de ${cout.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} fr. à cette heure vous ferait payer ce temps perdu.`;
    };
    [N, V].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["embouteillages"] = {
    auteurs: ["samuelson"],
    notions: ["externalite", "biens-communs", "offre-demande"],
    liens: { questions: ["etat"], situations: ["essence", "leasing"] },
    quiz: { theme: "etat", quiz: [
      { q: "Pourquoi dit-on qu’un automobiliste qui entre dans un bouchon crée une externalité ?", o: ["Parce qu’il paie une taxe sur l’essence", "Parce qu’il roule souvent à l’extérieur de la ville", "Parce qu’il choisit son heure de départ", "Parce qu’il ralentit les autres sans payer"], c: 3,
        e: "Chaque voiture de plus sur une route chargée ralentit un peu toutes les autres. Le conducteur pense à la durée de son trajet, mais pas au temps qu’il fait perdre aux autres. Il leur cause un coût sans le payer. C’est une externalité négative." },
      { q: "Que se passe-t-il, après quelques années, quand on élargit une autoroute encombrée ?", o: ["Les bouchons disparaissent pour au moins vingt ans", "Le trafic augmente à peu près autant que la capacité ajoutée", "Les accidents doublent sur les routes élargies", "Les automobilistes préfèrent les petites routes"], c: 1,
        e: "En étudiant les villes américaines, Gilles Duranton et Matthew Turner ont trouvé en 2011 que le nombre de kilomètres parcourus augmente à peu près dans la même proportion que les routes. Une route plus large attire de nouveaux trajets, si bien que les bouchons reviennent. C’est le trafic induit." },
      { q: "Quel est le but d’un péage urbain comme ceux de Londres, Stockholm ou Singapour ?", o: ["Faire payer la route aux heures chargées", "Interdire les voitures dans le centre-ville", "Financer les transports publics de la région", "Remplacer les impôts sur le revenu des habitants"], c: 0,
        e: "Avec un péage, il coûte plus cher de rouler aux heures de pointe. Certaines personnes partent plus tôt, changent de route ou prennent le train, et celles qui restent roulent plus vite. À Stockholm, le trafic vers le centre a baissé d’environ 20 % après l’introduction du péage en 2007." },
      { q: "Pourquoi une route encombrée n’est-elle plus vraiment un bien public au sens des économistes ?", o: ["Parce qu’elle appartient à une entreprise privée", "Parce qu’on ne peut pas y rouler la nuit sans éclairage", "Parce que chaque voiture de plus gêne les autres", "Parce qu’elle coûte trop cher à construire"], c: 2,
        e: "Un bien public pur, comme l’éclairage d’une rue, est non rival, car l’usage par l’un ne réduit pas celui des autres. Une route vide l’est presque. Mais quand elle est pleine, chaque voiture de plus ralentit les autres. Elle ressemble alors à un pré partagé, que tout le monde utilise trop." },
      { q: "Qu’ont décidé les Suisses lors de la votation du 24 novembre 2024 sur les autoroutes ?", o: ["Ils ont accepté un péage sur les autoroutes", "Ils ont supprimé la vignette autoroutière", "Ils ont limité la vitesse à 100 km/h", "Ils ont refusé d’élargir plusieurs autoroutes"], c: 3,
        e: "Le 24 novembre 2024, 52,7 % des votants ont refusé l’arrêté fédéral sur l’étape d’aménagement 2023 des routes nationales, qui prévoyait d’élargir plusieurs tronçons. Les opposants mettaient en avant le trafic induit et l’environnement, les partisans la lutte contre les bouchons." }
    ] },
    html: `
<h3>Tout le monde au même moment</h3>
<p>Il est 7 h 30, et vous avancez au pas sur l’autoroute, derrière des centaines d’autres voitures. Vous saviez que ce serait bouché, et les autres le savaient aussi. En 2025, il y a eu plus de 68 000 heures de bouchons sur les routes nationales suisses, un record. Mises bout à bout, ces heures feraient presque huit ans. Si tout le monde en souffre, pourquoi est-il si difficile de s’en débarrasser ?</p>

<h3>Une voiture de plus, et tout le monde ralentit</h3>
<p>Le dimanche à 6 heures du matin, une voiture ne gêne personne. Le lundi à 7 h 30, elle oblige celle de derrière à freiner un peu, puis la suivante, et ainsi de suite. Chacun ne perd que quelques secondes, mais avec des milliers de voitures, cela finit par faire beaucoup de temps.</p>
<p>Avant de partir, on pense à la durée de son propre trajet, rarement au temps que l’on va faire perdre aux autres. C’est normal, puisque personne ne nous le demande. Les économistes parlent d’<a href="#c-externalite">externalité</a> négative quand nous causons ainsi un coût à d’autres sans le payer. Et comme chacun fait la même chose, il y a trop de voitures aux heures de pointe.</p>
<p>Tant que la route n’est pas pleine, tout se passe bien. Mais quand elle l’est presque, il suffit de quelques voitures de plus pour que tout se bloque.</p>
<div class="vq-calc" data-calc="bouchons"><p>Le calculateur demande JavaScript. Durée = 20 min × (1 + 0,15 × (voitures ÷ capacité) puissance 4), formule de congestion couramment utilisée par les ingénieurs du trafic.</p></div>

<h3>Le bouchon est une file d’attente</h3>
<p>Si un magasin donnait son pain gratuitement, il y aurait vite une longue file devant la porte. Avec la route, c’est un peu pareil. La vignette et les impôts sont déjà payés, et rouler à 7 h 30 plutôt qu’à 10 heures ne coûte rien de plus. On ne paie donc pas avec de l’argent, mais avec son temps, et le bouchon n’est rien d’autre que la file d’attente (voir <a href="#c-offre-demande">l’offre et la demande</a>).</p>
<p>On dit parfois que la route est un bien public. En 1954, <a href="#eco-samuelson">Paul Samuelson</a> a donné un sens précis à ce mot, en désignant un bien dont l’usage par une personne n’enlève rien aux autres. C’est le cas d’une route vide, mais pas d’une route pleine. Celle-ci ressemble plutôt à un pré où chacun amène ses vaches, jusqu’au moment où il n’y a plus assez d’herbe (voir <a href="#c-biens-communs">les biens communs</a>).</p>

<h3>Pourquoi une route plus large ne suffit pas</h3>
<p>C’est la première idée qui vient, et elle marche pendant quelques années. Ensuite, les habitudes changent. Une personne qui prenait le train reprend sa voiture, une famille s’installe plus loin de la ville puisque le trajet est devenu rapide, et l’on fait soi-même des déplacements que l’on évitait avant. Les bouchons finissent alors par revenir.</p>
<p>En 2011, Gilles Duranton et Matthew Turner ont étudié les villes américaines et constaté que le trafic augmente à peu près autant que les routes. On parle de <b>trafic induit</b>. Ces nouveaux trajets sont souvent utiles à ceux qui les font, mais élargir la route ne suffit pas à faire disparaître les bouchons.</p>
<p>Les Suisses ont voté sur cette question le 24 novembre 2024, et 52,7 % ont refusé d’élargir plusieurs autoroutes. Les opposants parlaient du trafic induit et de l’environnement, les partisans de la sécurité et du temps perdu.</p>

<h3>Et si l’on payait pour rouler aux heures de pointe ?</h3>
<p>Beaucoup d’économistes préfèrent cette solution, à laquelle Arthur Pigou pensait déjà en 1920. Dans les années 1950 et 1960, William Vickrey, qui a reçu plus tard le prix Nobel, a proposé des péages dont le prix change selon l’heure.</p>
<p>Supposons qu’un trajet coûte 5 francs à 7 h 30 et rien à 9 heures. Certains partiraient plus tard, si leur travail le permet, d’autres prendraient le train ou feraient leurs courses un autre jour. Ceux qui restent sur la route paieraient, mais ils rouleraient mieux.</p>
<p>Plusieurs villes ont essayé, comme Singapour dès 1975, Londres en 2003, Stockholm en 2007 et New York en janvier 2025. À Stockholm, les habitants étaient d’abord contre, puis ils ont accepté le péage de justesse, après un essai en 2006. Le trafic vers le centre a baissé d’environ 20 %. À Londres, on a d’abord roulé plus vite, mais l’effet s’est affaibli avec les années.</p>

<h3>Est-ce juste ?</h3>
<p>Pour une personne qui gagne bien sa vie, 5 francs ne changent pas grand-chose. Pour une autre, qui commence à 7 heures dans un hôpital mal desservi et qui ne choisit ni son horaire ni son moyen de transport, la dépense est bien plus lourde. C’est pourquoi l’on propose souvent d’utiliser l’argent du péage pour améliorer les bus et les trains, ou de le rendre aux habitants. La Suisse étudie la question et en discute encore. Et vous, à partir de quel prix changeriez-vous l’heure de votre départ ?</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral des routes (OFROU), rapport annuel sur le trafic et la disponibilité des routes nationales.</li>
<li>Gilles Duranton et Matthew A. Turner, « The Fundamental Law of Road Congestion », <i>American Economic Review</i>, 2011.</li>
<li>Paul A. Samuelson, « The Pure Theory of Public Expenditure », <i>Review of Economics and Statistics</i>, 1954.</li>
<li>William Vickrey, « Pricing in Urban and Suburban Transport », <i>American Economic Review</i>, 1963.</li>
<li>Chancellerie fédérale, résultats de la votation populaire du 24 novembre 2024.</li>
</ul>

${retenir([
  "Sur une route chargée, chaque voiture de plus ralentit les autres. Le conducteur ne paie pas pour ce temps perdu.",
  "Rouler aux heures de pointe ne coûte pas plus cher. Nous payons donc avec notre temps, dans la file d’attente.",
  "Une route plus large attire de nouvelles voitures, et les bouchons reviennent.",
  "Un péage aux heures de pointe a réduit le trafic à Londres, à Stockholm et à Singapour.",
  "Un péage pèse davantage sur les petits revenus. On peut utiliser l’argent pour améliorer les transports publics."
], `les notions <a href="#c-externalite">externalité</a>, <a href="#c-biens-communs">biens communs</a> et <a href="#c-offre-demande">offre et demande</a>, et les situations <a href="#vq-essence">sur le prix de l’essence</a> et <a href="#vq-leasing">sur le leasing</a>.`)}
`
  };
})();
