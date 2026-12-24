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
<h3>Sept heures et demie, au pas</h3>
<p>Il est 7 h 30, la radio annonce un ralentissement que vous aviez déjà remarqué, et vous avancez de trois mètres. Devant, des centaines de feux rouges. Le plus étrange, c’est que personne n’est surpris : vous saviez que ce serait bouché, et tous les autres aussi. Vous êtes pourtant là, au même endroit et à la même heure.</p>
<p>En 2025, les routes nationales suisses ont connu plus de 68 000 heures de bouchons, un record. Mises bout à bout, elles dureraient presque huit ans. Voilà un problème que tout le monde déteste, que l’on étudie depuis des décennies, et dont on ne se débarrasse pas. Pourquoi ?</p>

<h3>« Je ne gêne personne »</h3>
<p>Le dimanche à 6 heures du matin, c’est parfaitement vrai. Le lundi à 7 h 30, ça l’est beaucoup moins. En s’insérant dans la file, une voiture oblige celle de derrière à freiner un peu, puis la suivante, et ainsi de suite. Chacune ne perd que quelques secondes, mais avec des milliers de voitures, ces secondes finissent par faire des heures.</p>
<p>Avant de partir, nous pensons tous à la durée de notre propre trajet. Bien peu d’entre nous songent au temps que nous allons faire perdre aux autres, et pour cause, puisque personne ne nous le demande. Quand nous causons ainsi un coût à d’autres sans le payer, les économistes parlent d’<a href="#c-externalite">externalité</a> négative. Et comme chacun fait le même raisonnement, il y a trop de voitures au même moment. Tant que la route garde un peu de marge, on ne remarque rien ; mais lorsqu’elle est presque pleine, il suffit de quelques voitures de plus pour que tout se fige.</p>
<div class="vq-calc" data-calc="bouchons"><p>Le calculateur demande JavaScript. Durée = 20 min × (1 + 0,15 × (voitures ÷ capacité) puissance 4), formule de congestion couramment utilisée par les ingénieurs du trafic.</p></div>

<h3>Le bouchon est une file d’attente</h3>
<p>Imaginons un boulanger qui déciderait un matin de donner son pain. Une heure plus tard, la queue ferait le tour du pâté de maisons. Avec la route, c’est un peu la même chose. La vignette et les impôts sont déjà payés, et rouler à 7 h 30 ne coûte rien de plus que de rouler à 10 heures. Faute de payer avec de l’argent, on paie avec son temps, et le bouchon n’est rien d’autre que cette file d’attente, moteur allumé (voir <a href="#c-offre-demande">l’offre et la demande</a>).</p>
<p>On présente parfois la route comme un bien public. <a href="#eco-samuelson">Paul Samuelson</a> a donné en 1954 un sens précis à cette expression : quand une personne profite d’un bien public, il en reste autant pour les autres. C’est à peu près vrai d’une route déserte, mais certainement pas d’une route saturée. Celle-ci ressemble plutôt à un pré où chaque paysan amènerait une vache de plus, jusqu’au jour où il n’y a plus d’herbe pour aucune (voir <a href="#c-biens-communs">les biens communs</a>).</p>

<h3>Une voie de plus, et tout recommence</h3>
<p>La solution paraît évidente : puisque la route est trop étroite, élargissons-la. Les premières années, tout le monde est ravi. Puis les habitudes changent, tout doucement. Quelqu’un qui prenait le train reprend sa voiture, une famille s’installe un peu plus loin parce que le trajet est devenu rapide, et l’on fait soi-même des déplacements que l’on évitait auparavant. Quelques années plus tard, on est de nouveau à l’arrêt, avec une voie de plus.</p>
<p>Gilles Duranton et Matthew Turner ont mesuré ce phénomène dans les villes américaines. Leur étude, publiée en 2011, montre que le trafic augmente à peu près autant que les routes que l’on ajoute. C’est le <b>trafic induit</b>. Ces nouveaux trajets ne sont pas inutiles pour autant, puisqu’ils rendent service à ceux qui les font, mais il ne faut pas compter sur l’élargissement seul pour faire disparaître les bouchons.</p>
<p>La question a été posée aux Suisses le 24 novembre 2024, lorsqu’ils ont dû se prononcer sur l’élargissement de plusieurs autoroutes. Ils ont refusé à 52,7 %. Les opposants avaient insisté sur le trafic induit et l’environnement, les partisans sur la sécurité et le temps perdu dans les embouteillages.</p>

<h3>Et si l’heure de pointe avait un prix ?</h3>
<p>C’est la solution que préfèrent beaucoup d’économistes, et c’est aussi la moins populaire. Arthur Pigou y songeait en 1920 déjà, et William Vickrey, futur prix Nobel, a proposé dans les années 1950 et 1960 des péages dont le montant change selon l’heure. Supposons que votre trajet coûte 5 francs à 7 h 30 et rien du tout à 9 heures. Vous partiriez peut-être plus tard, si votre travail le permet. Quelqu’un d’autre prendrait le train, un troisième ferait ses courses un autre jour, et ceux qui restent paieraient, certes, mais ils rouleraient.</p>
<p>Plusieurs villes ont tenté l’expérience : Singapour dès 1975, Londres en 2003, Stockholm en 2007 et New York en janvier 2025. L’exemple suédois est sans doute le plus parlant. Les habitants de Stockholm étaient d’abord contre ; après un essai en 2006, ils ont fini par accepter le péage, de justesse, et le trafic vers le centre a baissé d’environ 20 %. À Londres, le bilan est plus mitigé, car les voitures ont d’abord circulé plus vite, puis l’effet s’est affaibli avec les années.</p>

<h3>Oui, mais qui va payer ?</h3>
<p>Reste l’objection la plus sérieuse. Pour une personne qui gagne bien sa vie, 5 francs ne changent pas grand-chose. Pour une autre, qui prend son service à 7 heures dans un hôpital où aucun bus ne va si tôt, c’est une tout autre affaire : elle ne choisit ni son horaire, ni son moyen de transport. On peut répondre à cela en utilisant l’argent du péage pour améliorer les bus et les trains, ou en le rendant aux habitants, mais le problème ne se règle pas d’un trait de plume.</p>
<p>En Suisse, l’idée est à l’étude et continue de faire débat. En attendant, le prochain ralentissement laissera à chacun le temps d’y réfléchir, et de se demander à partir de quel prix il aurait changé l’heure de son départ.</p>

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
  "Comme rouler aux heures de pointe ne coûte pas plus cher, nous payons avec notre temps, dans la file d’attente.",
  "Une route plus large attire de nouvelles voitures, et les bouchons reviennent.",
  "Un péage aux heures de pointe a réduit le trafic à Londres, à Stockholm et à Singapour.",
  "Un péage pèse davantage sur les petits revenus, mais on peut utiliser l’argent pour améliorer les transports publics."
], `les notions <a href="#c-externalite">externalité</a>, <a href="#c-biens-communs">biens communs</a> et <a href="#c-offre-demande">offre et demande</a>, et les situations <a href="#vq-essence">sur le prix de l’essence</a> et <a href="#vq-leasing">sur le leasing</a>.`)}
`
  };
})();
