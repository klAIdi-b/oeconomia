/* Œconomia, l’économie du quotidien : pourquoi le loyer monte (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »).
   Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (taux de référence, logements vacants). */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";

  OEC.calculs = OEC.calculs || {};
  /* Adaptation d’un loyer en cours selon les deux facteurs les plus connus de l’ordonnance sur le bail (OBLF, art. 13 et 16), version simplifiée :
     taux de référence (palier de 0,25 point : +3 % en hausse, −2,91 % en baisse, pour un taux inférieur à 5 %) et 40 % du renchérissement. */
  OEC.calculs.loyer = (el) => {
    el.innerHTML = `<p class="vq-t">Adapter un loyer en cours (modèle simplifié)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqlL">Loyer mensuel<output id="vqlL-o"></output></label><input type="range" id="vqlL" min="800" max="4000" step="50" value="1800"></div>
        <div class="ctrl"><label for="vqlT">Variation du taux de référence<output id="vqlT-o"></output></label><input type="range" id="vqlT" min="-2" max="2" step="1" value="1"></div>
        <div class="ctrl"><label for="vqlI">Inflation depuis la dernière adaptation<output id="vqlI-o"></output></label><input type="range" id="vqlI" min="-2" max="8" step="0.5" value="2"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Effet du taux de référence</small><b id="vqlR1"></b></div>
        <div><small>Effet de l’inflation (40 %)</small><b id="vqlR2"></b></div>
        <div><small>Nouveau loyer</small><b id="vqlR3"></b></div>
      </div>
      <p class="vq-msg" id="vqlMsg"></p>`;
    const q = (id) => el.querySelector("#" + id);
    const maj = () => {
      const L = +q("vqlL").value, k = +q("vqlT").value, inf = +q("vqlI").value;
      const fT = k >= 0 ? Math.pow(1.03, k) : Math.pow(1 - 0.0291, -k), fI = 1 + 0.4 * inf / 100, N = L * fT * fI;
      q("vqlL-o").textContent = chf(L); q("vqlT-o").textContent = (k > 0 ? "+" : "") + (k * 0.25).toFixed(2).replace(".", ",") + " point";
      q("vqlI-o").textContent = inf.toFixed(1).replace(".", ",") + " %";
      q("vqlR1").textContent = ((fT - 1) * 100).toFixed(1).replace(".", ",") + " %"; q("vqlR2").textContent = ((fI - 1) * 100).toFixed(1).replace(".", ",") + " %"; q("vqlR3").textContent = chf(N);
      q("vqlMsg").textContent = `Le loyer passe de ${chf(L)} à ${chf(N)} par mois, soit ${N >= L ? "+" : "−"}${chf(Math.abs(N - L))}. Ce modèle laisse de côté deux autres facteurs que le droit du bail prend en compte, la hausse des frais d’entretien et le rendement du bailleur.`;
    };
    el.querySelectorAll("input").forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["loyer"] = {
    auteurs: ["ricardo", "friedman"],
    notions: ["offre-demande", "elasticite", "rente"],
    liens: { questions: ["logement"], situations: ["mon-inflation", "impots"] },
    quiz: { theme: "marche", quiz: [
      { q: "Pourquoi les loyers montent-ils vite quand la population d’une ville augmente ?", o: ["Parce que les propriétaires s’entendent entre eux sur les prix", "Parce que l’offre de logements ne peut pas suivre rapidement la demande", "Parce que la Banque nationale fixe le niveau des loyers", "Parce que les nouveaux logements coûtent moins cher que les anciens"], c: 1,
        e: "Construire un immeuble prend des années, entre la recherche d’un terrain, le permis et le chantier. À court terme, l’offre est donc presque fixe, on dit qu’elle est peu élastique. Quand la demande augmente, c’est surtout le prix qui s’ajuste." },
      { q: "En Suisse, que se passe-t-il pour un loyer en cours quand le taux hypothécaire de référence baisse d’un quart de point ?", o: ["Le loyer baisse automatiquement le mois suivant", "Le bailleur peut augmenter le loyer de 3 %", "Le locataire peut demander une baisse d’environ 2,9 %", "Rien, le taux ne concerne que les propriétaires"], c: 2,
        e: "Une baisse du taux de référence donne au locataire le droit de demander une baisse de loyer, d’environ 2,9 % par quart de point. Cette baisse n’a rien d’automatique, il faut la demander au bailleur. À l’inverse, une hausse du taux permet au bailleur d’augmenter le loyer de 3 % par quart de point." },
      { q: "Selon David Ricardo, pourquoi un terrain bien situé rapporte-t-il davantage qu’un terrain éloigné ?", o: ["Parce que son propriétaire travaille davantage que les autres", "Parce que son propriétaire y a construit un bâtiment plus solide", "Parce que les matériaux de construction y coûtent moins cher", "Parce que sa situation est rare et que la demande s’y concentre"], c: 3,
        e: "Pour Ricardo, la rente vient de la différence entre les terres, par leur fertilité ou leur situation. Transposée à la ville, l’idée explique les prix du centre, car un terrain central offre un accès aux emplois et aux services que l’on ne peut pas reproduire ailleurs. Quand la demande augmente, cet avantage se paie plus cher, sans que le propriétaire ait rien fait de plus." },
      { q: "Quel effet secondaire les économistes reprochent-ils le plus souvent au contrôle strict des loyers ?", o: ["Il peut réduire l’offre de logements à louer et la mobilité", "Il pousse les locataires à déménager plus souvent", "Il fait baisser les loyers des nouveaux baux", "Il fait monter les loyers des locataires en place"], c: 0,
        e: "Un plafond de loyer protège les locataires en place, mais il peut décourager la construction et l’entretien, pousser des bailleurs à vendre leurs appartements et inciter les locataires à ne plus déménager. À San Francisco, une étude de 2019 a trouvé une baisse de l’offre locative dans les immeubles concernés. Les défenseurs du contrôle mettent en avant la stabilité qu’il offre aux ménages modestes." },
      { q: "Pourquoi un nouveau locataire paie-t-il souvent plus cher que son voisin installé depuis quinze ans, pour un appartement semblable ?", o: ["Parce que le nouveau locataire a un meilleur revenu", "Parce que le loyer d’un bail en cours ne suit pas librement le marché", "Parce que la loi oblige à augmenter le loyer de 10 % à chaque changement", "Parce que les anciens locataires reçoivent une aide de la commune"], c: 1,
        e: "En Suisse, un loyer en cours ne peut être adapté que pour des motifs précis, comme le taux de référence, l’inflation ou des travaux. Au changement de locataire, le bailleur fixe un nouveau loyer plus proche du marché, dans les limites du droit du bail. Quand le marché grimpe, l’écart entre anciens et nouveaux locataires se creuse donc." }
    ] },
    html: `
<h3>Un appartement, deux loyers</h3>
<p>Deux appartements identiques, dans le même immeuble d’une ville suisse. Le premier est loué depuis quinze ans pour 1 400 francs par mois. Le second vient de changer de locataire, et le nouveau venu paie 2 100 francs, soit moitié plus que son voisin. Dans la région, les annonces affichent des prix plus élevés encore, et chaque visite attire des dizaines de candidats. Pourquoi le logement coûte-t-il si cher, et pourquoi deux voisins ne paient-ils pas le même prix ? La réponse mêle trois ingrédients, l’offre et la demande, la rente du sol et les règles du bail.</p>

<h3>Une offre qui ne suit pas</h3>
<p>Comme pour tout bien, le prix d’un logement dépend de l’<a href="#c-offre-demande">offre et de la demande</a>. La demande augmente avec la population, mais pas seulement. Quand la taille des ménages diminue, parce que plus de personnes vivent seules, il faut davantage d’appartements pour loger le même nombre d’habitants. Les revenus, les taux d’intérêt et l’attrait des villes, où se concentrent les emplois, pèsent aussi.</p>
<p>L’offre, elle, réagit lentement. Entre la recherche d’un terrain, le permis, les éventuels recours et le chantier, il s’écoule souvent plusieurs années. À court terme, le nombre de logements est donc presque fixe, et les économistes disent que l’offre est peu <a href="#c-elasticite">élastique</a>. Quand la demande grimpe face à une offre aussi rigide, c’est le prix qui encaisse le choc, et fortement.</p>
<p>Un chiffre résume cette tension, le <b>taux de logements vacants</b>. En Suisse, il est tombé à 0,93 % au 1er juin 2026, selon l’Office fédéral de la statistique, soit moins d’un logement vide sur cent. C’est la sixième baisse annuelle de suite. Les écarts entre régions sont marqués, avec 0,20 % à Zoug et 0,31 % à Genève, contre 3,35 % dans le Jura. Les lois cantonales parlent de pénurie en dessous d’un seuil situé entre 1,5 et 2 % selon les cantons. Sous ce seuil, les locataires ont peu de choix et les loyers proposés montent.</p>

<h3>La rente du sol</h3>
<p>Un appartement, ce sont des murs et un emplacement. Les murs se reconstruisent ailleurs, l’emplacement jamais. Au début du XIXe siècle, <a href="#eco-ricardo">David Ricardo</a> a expliqué que les meilleures terres agricoles, plus fertiles ou mieux situées, rapportent à leur propriétaire une <a href="#c-rente">rente</a>, du seul fait de leur avantage sur les autres. Ses successeurs ont transposé l’idée à la ville, où l’avantage s’appelle la proximité des emplois, des écoles et des transports. Quand une région attire de nouveaux habitants, la valeur de ce sol grimpe sans que le propriétaire ait levé le petit doigt. Une bonne partie de la hausse des prix du logement est ainsi, en réalité, une hausse du prix du terrain.</p>

<h3>Le bail en cours, des hausses encadrées</h3>
<p>En Suisse, le loyer d’un bail en cours ne suit pas librement le marché. Le droit du bail, inscrit dans le Code des obligations, ne permet de l’adapter que pour des motifs précis. Le premier touche au financement. Un bailleur paie souvent son immeuble grâce à un emprunt garanti par le bien, une hypothèque. Quand les taux d’intérêt montent, ses coûts augmentent, et la loi l’autorise à en répercuter une partie sur le loyer.</p>
<p>Le repère est le <b>taux hypothécaire de référence</b>, publié chaque trimestre par l’Office fédéral du logement à partir des taux moyens des hypothèques. Il était de 1,25 % fin 2026. Quand il monte d’un quart de point, le bailleur peut augmenter le loyer de 3 %. Quand il baisse d’autant, c’est au locataire de demander une baisse d’environ 2,9 %, qui n’a rien d’automatique. Le bailleur peut toutefois la compenser avec d’autres facteurs, comme l’inflation ou des hausses de coûts qu’il n’avait pas encore répercutées. Une hausse, elle, doit être notifiée sur une formule officielle et dans les délais.</p>
<p>D’autres motifs comptent. Le bailleur peut répercuter 40 % de l’inflation. Cette part correspond à l’argent qu’il a lui-même investi dans l’immeuble, que la loi protège ainsi de la hausse des prix. Il peut aussi répercuter la hausse des frais d’entretien, ainsi que les travaux qui améliorent le logement. Le calcul suivant montre l’effet des deux premiers facteurs, le taux et l’inflation, dans un modèle simplifié.</p>
<div class="vq-calc" data-calc="loyer"><p>Le calculateur demande JavaScript. Chaque quart de point de hausse du taux de référence permet une hausse de 3 %, chaque quart de point de baisse une baisse d’environ 2,9 %. S’y ajoutent 40 % de l’inflation.</p></div>
<p>Ces règles expliquent l’écart entre les deux voisins du début. Le loyer de l’ancien locataire a suivi le taux de référence et une partie de l’inflation. Au changement de locataire, en revanche, le bailleur peut fixer un nouveau loyer plus proche du marché, dans les limites que le droit du bail pose contre les loyers abusifs. Quand le marché s’emballe, les loyers des nouveaux baux décrochent donc nettement de ceux des baux en cours.</p>

<h3>Faut-il plafonner les loyers ?</h3>
<p>Le contrôle des loyers compte parmi les débats les plus vifs de l’économie. Dès 1946, <a href="#eco-friedman">Milton Friedman</a> et George Stigler critiquaient les plafonds de loyer. Selon eux, un prix maintenu sous celui du marché crée une pénurie. Des études récentes vont dans ce sens. À San Francisco, l’extension du contrôle des loyers en 1994 a réduit l’offre de logements à louer dans les immeubles concernés, selon une étude de Rebecca Diamond, Tim McQuade et Franklin Qian publiée en 2019.</p>
<p>Berlin a fourni un autre exemple. Un gel des loyers adopté en 2020 y a été suivi d’une forte baisse des annonces de location. L’expérience a d’ailleurs tourné court. La Cour constitutionnelle allemande a annulé ce gel en 2021, parce que la loi relevait de l’État fédéral et non de la ville.</p>
<p>Les défenseurs d’un encadrement répondent que le logement n’est pas un bien comme les autres. Un locataire ne peut pas facilement renoncer à se loger, ni quitter sa ville du jour au lendemain. Sans protection, une hausse brutale peut chasser des ménages modestes de leur quartier. La même étude de San Francisco montre d’ailleurs que les locataires protégés ont pu rester plus longtemps dans leur logement.</p>
<p>Sur un point, beaucoup d’économistes se rejoignent. À long terme, seule une offre plus abondante fait baisser durablement les loyers. Cela passe par la construction, par la densification, c’est-à-dire plus de logements sur les terrains déjà bâtis, et par des procédures plus rapides. Les avis divergent en revanche sur la place à donner à l’État, au marché et aux coopératives (voir le dossier <a href="#q-logement">sur le logement</a>).</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral de la statistique, dénombrement des logements vacants au 1er juin 2026, communiqué du 10 septembre 2026 (${src("https://www.bfs.admin.ch/fr/newnsb/kgvqAd91MYZr", "lire")}).</li>
<li>Office fédéral du logement, taux hypothécaire de référence (${src("https://www.bwo.admin.ch/fr/taux-de-reference", "lire")}).</li>
<li>Code des obligations, art. 269 à 270e (loyers abusifs) ; ordonnance sur le bail à loyer et le bail à ferme d’habitations et de locaux commerciaux (OBLF, RS 221.213.11), art. 13 et 16.</li>
<li>David Ricardo, <i>Des principes de l’économie politique et de l’impôt</i>, 1817, chapitre II, « De la rente de la terre ».</li>
<li>Milton Friedman et George J. Stigler, <i>Roofs or Ceilings? The Current Housing Problem</i>, Foundation for Economic Education, 1946.</li>
<li>Rebecca Diamond, Tim McQuade et Franklin Qian, « The Effects of Rent Control Expansion on Tenants, Landlords, and Inequality: Evidence from San Francisco », <i>American Economic Review</i>, 109 (9), 2019.</li>
</ul>

${retenir([
  "Le logement est cher quand la demande augmente plus vite qu’une offre lente à réagir. Le taux de logements vacants mesure cette tension.",
  "Une grande partie de la hausse des prix est celle du terrain, une rente liée à l’emplacement, comme l’expliquait Ricardo.",
  "En Suisse, un loyer en cours ne s’adapte que pour des motifs précis, dont le taux hypothécaire de référence et 40 % de l’inflation.",
  "Les loyers des nouveaux baux suivent davantage le marché, d’où des écarts entre voisins.",
  "Le contrôle des loyers protège les locataires en place, mais peut réduire l’offre. Construire davantage reste la réponse la plus partagée à long terme."
], `les notions <a href="#c-offre-demande">offre et demande</a>, <a href="#c-elasticite">élasticité</a> et <a href="#c-rente">rente</a>, le dossier <a href="#q-logement">sur le logement</a> et le portrait de <a href="#eco-ricardo">David Ricardo</a>.`)}
`
  };
})();
