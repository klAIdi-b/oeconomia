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
      q("vqlMsg").textContent = `Le loyer passe de ${chf(L)} à ${chf(N)} par mois, soit ${N >= L ? "+" : "−"}${Math.abs(Math.round(N) - Math.round(L)).toLocaleString("fr-CH")} francs. Ce calcul est simplifié. La loi tient aussi compte des frais d’entretien et de ce que l’immeuble rapporte au propriétaire.`;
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
        e: "Il faut des années pour trouver un terrain, obtenir un permis et construire. En attendant, le nombre de logements ne change presque pas. On dit que l’offre est peu élastique. Quand plus de gens cherchent un appartement, ce sont donc surtout les loyers qui montent." },
      { q: "En Suisse, que se passe-t-il pour un loyer en cours quand le taux hypothécaire de référence baisse d’un quart de point ?", o: ["Le loyer baisse automatiquement le mois suivant", "Le bailleur peut augmenter le loyer de 3 %", "Le locataire peut demander une baisse d’environ 2,9 %", "Rien, le taux ne concerne que les propriétaires"], c: 2,
        e: "Une baisse du taux de référence donne au locataire le droit de demander une baisse de loyer, d’environ 2,9 % par quart de point. Cette baisse n’a rien d’automatique, il faut la demander au bailleur. À l’inverse, une hausse du taux permet au bailleur d’augmenter le loyer de 3 % par quart de point." },
      { q: "Selon David Ricardo, pourquoi un terrain bien situé rapporte-t-il davantage qu’un terrain éloigné ?", o: ["Parce que son propriétaire travaille davantage que les autres", "Parce que son propriétaire y a construit un bâtiment plus solide", "Parce que les matériaux de construction y coûtent moins cher", "Parce que sa situation est rare et que la demande s’y concentre"], c: 3,
        e: "Pour Ricardo, la rente vient de la différence entre les terres, par leur fertilité ou leur situation. En ville, c’est pareil. Un terrain au centre est proche des emplois et des magasins, et l’on ne peut pas en fabriquer un autre au même endroit. Quand plus de gens veulent y vivre, il devient plus cher, même si le propriétaire n’a rien fait." },
      { q: "Quel effet secondaire les économistes reprochent-ils le plus souvent au contrôle strict des loyers ?", o: ["Il peut réduire l’offre de logements à louer et la mobilité", "Il pousse les locataires à déménager plus souvent", "Il fait baisser les loyers des nouveaux baux", "Il fait monter les loyers des locataires en place"], c: 0,
        e: "Un plafond de loyer protège les locataires en place, mais il peut décourager la construction et l’entretien, pousser des bailleurs à vendre leurs appartements et inciter les locataires à ne plus déménager. À San Francisco, une étude de 2019 a trouvé une baisse de l’offre locative dans les immeubles concernés. Les défenseurs du contrôle mettent en avant la stabilité qu’il offre aux ménages modestes." },
      { q: "Pourquoi un nouveau locataire paie-t-il souvent plus cher que son voisin installé depuis quinze ans, pour un appartement semblable ?", o: ["Parce que le nouveau locataire a un meilleur revenu", "Parce que le loyer d’un bail en cours ne suit pas librement le marché", "Parce que la loi oblige à augmenter le loyer de 10 % à chaque changement", "Parce que les anciens locataires reçoivent une aide de la commune"], c: 1,
        e: "En Suisse, un loyer en cours ne peut être adapté que pour des motifs précis, comme le taux de référence, l’inflation ou des travaux. Au changement de locataire, le bailleur fixe un nouveau loyer plus proche du marché, dans les limites du droit du bail. Quand les loyers du marché montent vite, l’écart entre anciens et nouveaux locataires grandit donc." }
    ] },
    html: `
<h3>Un appartement, deux loyers</h3>
<p>Vous venez d’emménager dans un immeuble d’une ville suisse. Vous payez 2100 francs par mois. Un soir, dans l’escalier, vous apprenez que votre voisin du dessus ne paie que 1400 francs, pour un appartement identique. Il habite là depuis quinze ans.</p>
<p>Vous n’avez pourtant pas eu beaucoup de choix. Ailleurs dans la région, les annonces étaient encore plus chères, et des dizaines de personnes venaient à chaque visite. Pourquoi est-ce si cher ? Et pourquoi payez-vous 700 francs de plus que votre voisin ?</p>

<h3>Pourquoi manque-t-il des logements ?</h3>
<p>Quand la population augmente, plus de gens cherchent un appartement. Mais ce n’est pas la seule raison. De plus en plus de personnes vivent seules. Pour loger le même nombre d’habitants, il faut donc davantage d’appartements. Les villes attirent aussi parce qu’elles offrent beaucoup d’emplois.</p>
<p>On ne peut pas répondre tout de suite à cette demande. Il faut trouver un terrain, obtenir un permis, régler les éventuels recours, puis construire. Cela prend souvent plusieurs années. En attendant, le nombre de logements ne change presque pas. Les économistes disent que l’offre est peu <a href="#c-elasticite">élastique</a>. Comme il y a plus de candidats que d’appartements, les loyers montent (voir <a href="#c-offre-demande">l’offre et la demande</a>).</p>
<p>On peut le voir dans un chiffre, le <b>taux de logements vacants</b>. Au 1er juin 2026, il était de 0,93 % en Suisse. Moins d’un logement sur cent était donc libre, et ce chiffre baissait pour la sixième année de suite. Il était de 0,20 % à Zoug, de 0,31 % à Genève et de 3,35 % dans le Jura. Selon les cantons, la loi parle de pénurie quand on descend en dessous de 1,5 à 2 %.</p>

<h3>Payez-vous les murs ou l’adresse ?</h3>
<p>Le même appartement coûterait bien moins cher dans un village éloigné. Les murs sont identiques, mais l’adresse change tout. Au centre, vous avez des emplois, des écoles et des trains à côté de chez vous.</p>
<p>Au début du XIXe siècle, <a href="#eco-ricardo">David Ricardo</a> a remarqué que les meilleures terres agricoles rapportaient plus à leur propriétaire, simplement parce qu’elles étaient plus fertiles ou mieux situées. Il a appelé ce gain la <a href="#c-rente">rente</a>. On retrouve la même chose en ville. Quand une région attire de nouveaux habitants, le terrain prend de la valeur, même si le propriétaire n’a rien fait. Une grande partie de la hausse des prix du logement vient donc du terrain.</p>

<h3>Quand votre loyer peut-il augmenter ?</h3>
<p>En Suisse, le propriétaire ne peut pas augmenter librement le loyer d’un contrat en cours. Il lui faut une raison prévue par la loi.</p>
<p>La première est le <b>taux hypothécaire de référence</b>. Beaucoup de propriétaires ont emprunté pour acheter leur immeuble. Quand les taux d’intérêt montent, ils paient plus, et ils peuvent vous demander une partie de cette hausse. L’Office fédéral du logement publie ce taux tous les trois mois. Il était de 1,25 % à la fin de 2026.</p>
<ul>
<li>S’il monte d’un quart de point, votre loyer peut augmenter de 3 %. Le propriétaire doit vous l’annoncer sur un formulaire officiel et à temps.</li>
<li>S’il baisse d’un quart de point, vous pouvez demander une baisse d’environ 2,9 %. Elle n’est pas automatique. Si vous ne demandez rien, rien ne change.</li>
</ul>
<p>Attention, le propriétaire peut répondre que l’inflation ou ses autres frais ont augmenté entre-temps, et refuser une partie de la baisse. La loi lui permet en effet d’ajouter 40 % de l’inflation au loyer. Il peut aussi compter la hausse des frais d’entretien et les travaux qui améliorent le logement.</p>
<p>Voici un calcul simplifié, avec seulement le taux de référence et l’inflation.</p>
<div class="vq-calc" data-calc="loyer"><p>Le calculateur demande JavaScript. Chaque quart de point de hausse du taux de référence permet une hausse de 3 %, chaque quart de point de baisse une baisse d’environ 2,9 %. S’y ajoutent 40 % de l’inflation.</p></div>

<h3>Pourquoi payez-vous plus que votre voisin ?</h3>
<p>Le loyer de votre voisin a suivi ces règles pendant quinze ans. Il a donc changé lentement. Quand l’ancien locataire de votre appartement est parti, le propriétaire a pu fixer un nouveau loyer, plus proche de ceux du marché. La loi interdit les loyers abusifs, mais elle lui laisse une certaine liberté.</p>
<p>Plus les loyers du marché montent vite, plus l’écart grandit entre les anciens et les nouveaux locataires. Une personne installée depuis longtemps a donc peu de raisons de partir, même si son appartement est devenu trop grand. En déménageant, elle pourrait payer plus cher pour moins de place.</p>

<h3>Faut-il interdire les loyers trop élevés ?</h3>
<p>L’idée paraît simple. Si les loyers sont trop chers, il suffit de fixer une limite. En 1946, <a href="#eco-friedman">Milton Friedman</a> et George Stigler s’y opposaient déjà. Selon eux, un loyer trop bas décourage les propriétaires, et il y a encore moins de logements à louer.</p>
<p>San Francisco a étendu le contrôle des loyers en 1994. Une étude publiée en 2019 par Rebecca Diamond, Tim McQuade et Franklin Qian montre deux effets opposés. Les locataires protégés sont restés plus longtemps chez eux. Mais dans les immeubles concernés, il y a eu moins de logements à louer.</p>
<p>À Berlin, la ville a bloqué les loyers en 2020. Le nombre d’annonces a fortement baissé. La Cour constitutionnelle allemande a annulé cette règle en 2021, parce que la ville n’avait pas le droit de la décider à la place de l’État fédéral.</p>
<p>Les défenseurs du contrôle rappellent que l’on ne peut pas se passer d’un logement. Si votre loyer augmente d’un coup, vous risquez de devoir quitter votre quartier, l’école de vos enfants et vos amis.</p>
<p>Beaucoup d’économistes sont tout de même d’accord sur un point. À long terme, il faut plus de logements pour que les loyers baissent. On peut construire, ajouter des étages ou accélérer les permis. Ils discutent encore du rôle que doivent jouer l’État, les entreprises privées et les coopératives (voir le dossier <a href="#q-logement">sur le logement</a>).</p>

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
  "Les loyers montent quand plus de gens cherchent un logement et que l’on ne construit pas assez vite.",
  "Dans un loyer, on paie aussi l’adresse. Un terrain bien situé rapporte plus à son propriétaire, comme l’expliquait Ricardo.",
  "En Suisse, un loyer en cours ne peut augmenter que pour des raisons prévues par la loi, comme le taux de référence ou une partie de l’inflation.",
  "Quand le taux de référence baisse, c’est à vous de demander une baisse de loyer.",
  "Limiter les loyers protège les locataires en place, mais peut réduire le nombre de logements à louer."
], `les notions <a href="#c-offre-demande">offre et demande</a>, <a href="#c-elasticite">élasticité</a> et <a href="#c-rente">rente</a>, le dossier <a href="#q-logement">sur le logement</a> et le portrait de <a href="#eco-ricardo">David Ricardo</a>.`)}
`
  };
})();
