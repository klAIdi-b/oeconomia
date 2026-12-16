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
        ? "La route est peu chargée. Une voiture de plus ne ralentit presque personne, et un péage n’aurait guère de raison d’être."
        : `Le conducteur supplémentaire met ${dec(t)} minutes, mais il fait perdre en tout ${dec(ext)} minutes aux autres, sans avoir à en tenir compte. Un péage de ${cout.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} fr. à cette heure lui ferait payer ce coût.`;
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
        e: "Chaque voiture de plus sur une route chargée ralentit un peu toutes les autres. Le conducteur tient compte de son propre temps de trajet, mais pas des minutes qu’il fait perdre aux autres. Ce coût imposé à des tiers sans compensation est une externalité négative." },
      { q: "Que se passe-t-il, après quelques années, quand on élargit une autoroute encombrée ?", o: ["Les bouchons disparaissent pour au moins vingt ans", "Le trafic augmente à peu près autant que la capacité ajoutée", "Les accidents doublent sur les routes élargies", "Les automobilistes préfèrent les petites routes"], c: 1,
        e: "En étudiant les villes américaines, Gilles Duranton et Matthew Turner ont trouvé en 2011 que le nombre de kilomètres parcourus augmente à peu près dans la même proportion que les routes. Une route plus large attire de nouveaux trajets, si bien que les bouchons reviennent. C’est le trafic induit." },
      { q: "Quel est le but d’un péage urbain comme ceux de Londres, Stockholm ou Singapour ?", o: ["Faire payer la route aux heures chargées", "Interdire les voitures dans le centre-ville", "Financer les transports publics de la région", "Remplacer les impôts sur le revenu des habitants"], c: 0,
        e: "Le péage donne un prix à la route aux heures chargées. Certains conducteurs changent d’heure, de trajet ou de moyen de transport, et ceux qui restent roulent plus vite. À Stockholm, le trafic vers le centre a baissé d’environ 20 % après l’introduction du péage en 2007." },
      { q: "Pourquoi une route encombrée n’est-elle plus vraiment un bien public au sens des économistes ?", o: ["Parce qu’elle appartient à une entreprise privée", "Parce qu’on ne peut pas y rouler la nuit sans éclairage", "Parce que chaque voiture de plus gêne les autres", "Parce qu’elle coûte trop cher à construire"], c: 2,
        e: "Un bien public pur, comme l’éclairage d’une rue, est non rival, car l’usage par l’un ne réduit pas celui des autres. Une route vide l’est presque. Mais quand elle est saturée, chaque usager de plus réduit la vitesse de tous. Elle ressemble alors à une ressource commune, que chacun a tendance à surutiliser." },
      { q: "Qu’ont décidé les Suisses lors de la votation du 24 novembre 2024 sur les autoroutes ?", o: ["Ils ont accepté un péage sur les autoroutes", "Ils ont supprimé la vignette autoroutière", "Ils ont limité la vitesse à 100 km/h", "Ils ont refusé d’élargir plusieurs autoroutes"], c: 3,
        e: "Le 24 novembre 2024, 52,7 % des votants ont refusé l’arrêté fédéral sur l’étape d’aménagement 2023 des routes nationales, qui prévoyait d’élargir plusieurs tronçons. Les opposants mettaient en avant le trafic induit et l’environnement, les partisans la lutte contre les bouchons." }
    ] },
    html: `
<h3>Tout le monde au même moment</h3>
<p>Chaque matin, sur les autoroutes autour de Zurich, Genève ou Lausanne, des milliers de conducteurs avancent au pas. En Suisse, les routes nationales ont connu plus de 68 000 heures d’embouteillages en 2025, un record. Mis bout à bout, ces bouchons dureraient près de huit ans sans interruption. La plupart des conducteurs savent qu’ils seront bloqués, et partent pourtant à la même heure. Pourquoi les bouchons sont-ils si difficiles à faire disparaître ?</p>

<h3>Un coût que l’on fait payer aux autres</h3>
<p>Sur une route vide, une voiture de plus ne gêne personne. Sur une route chargée, en revanche, elle ralentit un peu toutes les autres. Or le conducteur tient compte de son propre temps de trajet, mais pas des minutes qu’il fait perdre aux autres. Ce coût imposé à des tiers sans compensation est une <a href="#c-externalite">externalité</a> négative. Et comme personne ne la paie, il y a trop de voitures aux heures de pointe.</p>
<p>Tout se joue près de la capacité de la route. Tant qu’elle n’est pas pleine, le trafic s’écoule. Mais quand elle approche de sa limite, quelques voitures de plus suffisent à faire exploser les temps de trajet.</p>
<div class="vq-calc" data-calc="bouchons"><p>Le calculateur demande JavaScript. Durée = 20 min × (1 + 0,15 × (voitures ÷ capacité) puissance 4), formule de congestion couramment utilisée par les ingénieurs du trafic.</p></div>

<h3>Une route gratuite et saturée</h3>
<p>On présente souvent la route comme un bien public, accessible à tous. Chez les économistes, le terme a pourtant un sens plus précis. <a href="#eco-samuelson">Paul Samuelson</a> a défini en 1954 le bien public comme un bien dont l’usage par l’un ne réduit pas celui des autres. Une route vide s’en approche, une route saturée, non. Personne n’en est exclu, mais chaque voiture de plus ralentit tout le monde. La route ressemble alors à une ressource commune que chacun a tendance à surutiliser, comme un pâturage partagé (voir la notion <a href="#c-biens-communs">biens communs</a>).</p>
<p>Le problème tient aussi au prix. Au moment où l’on roule, l’usage de la route ne coûte rien de plus, puisque la vignette autoroutière, une taxe annuelle forfaitaire, et les impôts sont payés d’avance. Or quand un bien gratuit est très demandé, l’<a href="#c-offre-demande">offre et la demande</a> ne s’ajustent pas par le prix, mais par la file d’attente, comme devant un magasin qui distribuerait gratuitement sa marchandise. Le bouchon n’est rien d’autre que cette file d’attente.</p>

<h3>Construire plus de routes</h3>
<p>La réponse qui vient spontanément consiste à élargir les routes. Elle soulage le trafic pendant quelque temps, puis les bouchons reviennent. Pourquoi ? Parce qu’une route plus fluide change les habitudes. Des trajets jusque-là évités deviennent intéressants, des conducteurs quittent les transports publics, des ménages s’installent plus loin.</p>
<p>En 2011, les économistes Gilles Duranton et Matthew Turner ont montré, sur les villes américaines, que le trafic augmente à peu près autant que la capacité ajoutée. C’est le <b>trafic induit</b>. Ces nouveaux trajets ne sont pas forcément du gaspillage, car ils répondent à des besoins réels. Mais l’élargissement seul ne règle pas les bouchons tant que la route reste gratuite aux heures de pointe.</p>
<p>En Suisse, ce débat s’est invité dans les urnes. Le 24 novembre 2024, 52,7 % des votants ont refusé le crédit pour élargir plusieurs tronçons d’autoroute. Les opposants invoquaient le trafic induit et l’environnement, les partisans la sécurité et le temps perdu dans les bouchons.</p>

<h3>Faire payer la route aux heures de pointe</h3>
<p>Beaucoup d’économistes préfèrent agir sur le prix, en faisant payer la route quand elle est saturée. L’idée remonte à l’économiste Arthur Pigou, en 1920, et William Vickrey, futur prix Nobel, l’a développée dans les années 1950 et 1960 en proposant des péages qui varient selon l’heure. Un tel péage fait payer au conducteur le coût qu’il impose aux autres. Certains partent alors plus tôt, changent de trajet, prennent le train ou renoncent à un déplacement peu utile, et ceux qui restent roulent plus vite.</p>
<p>L’idée a fait son chemin. Singapour a introduit un péage urbain dès 1975, Londres en 2003, Stockholm en 2007, New York en janvier 2025. À Stockholm, le trafic vers le centre a baissé d’environ 20 %, et le péage, d’abord impopulaire, a été approuvé de justesse par les habitants de la ville en votation, après un essai en 2006. À Londres, en revanche, l’effet sur la vitesse s’est atténué avec les années.</p>
<p>Reste la question de l’équité. Les critiques font valoir qu’un péage pèse davantage sur les petits revenus et sur ceux qui n’ont pas d’autre choix que la voiture. Pour en tenir compte, une partie des recettes peut financer les transports publics ou être reversée aux habitants. En Suisse, la tarification de la mobilité fait l’objet de discussions et d’études.</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral des routes (OFROU), rapport annuel sur le trafic et la disponibilité des routes nationales.</li>
<li>Gilles Duranton et Matthew A. Turner, « The Fundamental Law of Road Congestion », <i>American Economic Review</i>, 2011.</li>
<li>Paul A. Samuelson, « The Pure Theory of Public Expenditure », <i>Review of Economics and Statistics</i>, 1954.</li>
<li>William Vickrey, « Pricing in Urban and Suburban Transport », <i>American Economic Review</i>, 1963.</li>
<li>Chancellerie fédérale, résultats de la votation populaire du 24 novembre 2024.</li>
</ul>

${retenir([
  "Sur une route chargée, chaque voiture de plus ralentit les autres sans payer pour ce temps perdu. C’est une externalité négative.",
  "Une route gratuite et saturée se rationne par la file d’attente, c’est-à-dire par le bouchon.",
  "Élargir les routes attire de nouveaux trajets. Le trafic augmente à peu près autant que la capacité ajoutée.",
  "Un péage aux heures de pointe fait payer le coût imposé aux autres. Il a réduit le trafic à Londres, Stockholm et Singapour.",
  "Le péage pose une question d’équité, car il pèse davantage sur les petits revenus."
], `les notions <a href="#c-externalite">externalité</a>, <a href="#c-biens-communs">biens communs</a> et <a href="#c-offre-demande">offre et demande</a>, et les situations <a href="#vq-essence">sur le prix de l’essence</a> et <a href="#vq-leasing">sur le leasing</a>.`)}
`
  };
})();
