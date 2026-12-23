/* Œconomia, l’économie du quotidien : le salaire minimum (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const pc = (x) => (x > 0 ? "+" : "") + x.toLocaleString("fr-CH", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " %";

  OEC.calculs = OEC.calculs || {};
  /* Effet d’une hausse du salaire minimum selon la réaction de l’emploi (élasticité de la demande de travail), pour 1000 emplois payés au minimum. */
  OEC.calculs.salairemin = (el) => {
    el.innerHTML = `<p class="vq-t">Une hausse du salaire minimum (exemple fictif, 1000 emplois au minimum)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqsH">Hausse du salaire minimum<output id="vqsH-o"></output></label><input type="range" id="vqsH" min="0" max="40" step="5" value="10"></div>
        <div class="ctrl"><label for="vqsE">Réaction de l’emploi pour 1 % de hausse<output id="vqsE-o"></output></label><input type="range" id="vqsE" min="0" max="10" step="1" value="2"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Emplois</small><b id="vqsR1"></b></div>
        <div><small>Variation de l’emploi</small><b id="vqsR2"></b></div>
        <div><small>Variation du total des salaires versés</small><b id="vqsR3"></b></div>
      </div>
      <p class="vq-msg" id="vqsMsg"></p>`;
    const q = (s) => el.querySelector(s), H = q("#vqsH"), E = q("#vqsE");
    const maj = () => {
      const h = +H.value / 100, e = -E.value / 10, emp = Math.max(0, 1 + e * h), tot = (1 + h) * emp - 1;
      q("#vqsH-o").textContent = Math.round(h * 100) + " %"; q("#vqsE-o").textContent = (e === 0 ? "0" : "−" + (-e).toLocaleString("fr-CH")) + " %";
      q("#vqsR1").textContent = Math.round(1000 * emp).toLocaleString("fr-CH"); q("#vqsR2").textContent = pc((emp - 1) * 100); q("#vqsR3").textContent = pc(tot * 100);
      q("#vqsMsg").textContent = h === 0
        ? "Sans hausse, rien ne change. En déplaçant les curseurs, on voit comment le résultat dépend de la réaction de l’emploi, que les économistes mesurent et discutent."
        : tot >= 0
          ? `L’emploi ${emp < 1 ? "baisse de " + Math.round(1000 * (1 - emp)) + " postes" : "ne baisse pas"}, mais le total des salaires versés augmente. Les salariés restés en poste gagnent plus. ${emp < 1 ? "Ceux qui perdent leur emploi, ou ne sont pas embauchés, y perdent." : ""}`
          : `L’emploi baisse au point que le total des salaires versés diminue. Avec une réaction aussi forte, la hausse nuirait à l’ensemble des travailleurs peu payés. Les études récentes trouvent le plus souvent des réactions bien plus faibles pour des hausses modérées.`;
    };
    [H, E].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["salaire-minimum"] = {
    auteurs: ["robinson"],
    notions: ["chomage", "offre-demande", "concurrence-imparfaite", "elasticite"],
    liens: { questions: ["chomage", "inegalites"], situations: ["temps-partiel", "pourboire"] },
    quiz: { theme: "emploi", quiz: [
      { q: "Selon le modèle de base de l’offre et de la demande, quel est le risque d’un salaire minimum élevé ?", o: ["Moins d’embauches de travailleurs peu qualifiés", "Une baisse des salaires des cadres", "Une baisse des prix des logements", "Une hausse des exportations des entreprises"], c: 0,
        e: "Dans le modèle de base, le salaire est le prix du travail. S’il est fixé au-dessus du niveau du marché, les employeurs demandent moins de travail et davantage de personnes en cherchent. Une partie des travailleurs peu qualifiés risque alors de ne pas trouver d’emploi." },
      { q: "Qu’ont trouvé David Card et Alan Krueger en 1994 en comparant les fast-foods du New Jersey et de Pennsylvanie ?", o: ["Une forte baisse de l’emploi au New Jersey", "Une hausse des prix de 30 % au New Jersey", "Aucune baisse de l’emploi au New Jersey", "La fermeture de la moitié des restaurants du New Jersey"], c: 2,
        e: "En 1992, le New Jersey a relevé son salaire minimum, mais pas la Pennsylvanie voisine. Card et Krueger ont comparé l’emploi dans les fast-foods des deux côtés de la frontière et n’ont pas trouvé la baisse attendue. Cette étude a lancé un long débat. Card a reçu en 2021 le prix de la Banque de Suède en sciences économiques, en partie pour ces travaux." },
      { q: "Qu’est-ce qu’un monopsone sur le marché du travail ?", o: ["Un syndicat unique qui représente tous les salariés", "Un employeur dominant qui peut payer des salaires plus bas", "Un salaire fixé par l’État pour toute une branche", "Un travailleur qui cumule plusieurs emplois"], c: 1,
        e: "Quand un employeur domine le marché du travail d’une région, les travailleurs ont peu d’autres choix, et il peut payer moins que ce que vaut leur travail. Un salaire minimum peut alors augmenter les salaires sans réduire l’emploi, et parfois même l’accroître. Le mot, proposé par le latiniste Bertrand Hallward, a été introduit en économie par Joan Robinson en 1933." },
      { q: "En Suisse, quel niveau de l’État a introduit des salaires minimaux légaux ?", o: ["La Confédération, pour tout le pays", "Les communes, pour leurs employés", "Les partenaires sociaux, pour tout le pays", "Certains cantons, comme Genève"], c: 3,
        e: "En 2014, le peuple suisse a refusé une initiative pour un salaire minimum national de 22 francs de l’heure. Plusieurs cantons ont ensuite adopté leur propre salaire minimum, dont Neuchâtel, le Jura, le Tessin, Genève et Bâle-Ville. Dans beaucoup de branches, des conventions collectives fixent aussi des salaires minimaux." },
      { q: "Pourquoi les effets d’un salaire minimum dépendent-ils beaucoup de son niveau ?", o: ["Parce qu’un salaire minimum bas est illégal en Europe", "Parce qu’un minimum élevé touche plus d’emplois", "Parce que le salaire minimum ne s’applique qu’aux cadres", "Parce que les entreprises ignorent les minimums élevés"], c: 1,
        e: "Un minimum fixé bien au-dessous des salaires courants change peu de choses. Plus il se rapproche du salaire médian, plus il concerne d’emplois et plus le risque de pertes d’emplois augmente. Les économistes comparent souvent le minimum au salaire médian du pays pour juger de son ambition." }
    ] },
    html: `
<h3>Vivre de son travail</h3>
<p>À Genève, le salaire minimum cantonal, introduit en 2020 à 23 francs de l’heure, atteint 24,59 francs en 2026. Aux États-Unis, à l’inverse, le salaire minimum fédéral n’a plus bougé depuis 2009 et reste bloqué à 7,25 dollars de l’heure, même si la plupart des États et de nombreuses villes imposent un minimum plus élevé. La plupart des pays riches ont un salaire minimum légal, mais à des niveaux très différents. Protège-t-il les travailleurs peu payés, ou leur coûte-t-il des emplois ? La question divise les économistes depuis des décennies.</p>

<h3>Le modèle de base</h3>
<p>Le point de départ est le modèle le plus simple, celui de l’<a href="#c-offre-demande">offre et de la demande</a>. Le salaire y est le prix du travail, et les entreprises embauchent tant qu’un travailleur rapporte plus qu’il ne coûte. Si la loi fixe un salaire au-dessus du niveau du marché, certaines embauches cessent d’être rentables. Les employeurs demandent alors moins de travail, au moment même où davantage de personnes en cherchent. Selon ce modèle, un salaire minimum trop élevé crée donc du chômage, surtout chez les jeunes et les travailleurs peu qualifiés.</p>
<p>Tout dépend alors de la force de cette réaction, que les économistes appellent l’<a href="#c-elasticite">élasticité</a>. Si l’emploi baisse peu, la hausse augmente le revenu de la plupart des travailleurs concernés. Si l’emploi baisse beaucoup, elle peut nuire à ceux qu’elle veut protéger. Prenons 1000 emplois payés au minimum et une hausse de 10 %. Si chaque hausse de 1 % fait disparaître 0,2 % des emplois, 20 postes sont perdus, mais le total des salaires versés progresse encore d’environ 8 %.</p>
<div class="vq-calc" data-calc="salairemin"><p>Le calculateur demande JavaScript. Variation de l’emploi = réaction pour 1 % × hausse. Variation du total des salaires = (1 + hausse) × (1 + variation de l’emploi) − 1.</p></div>

<h3>L’expérience du New Jersey</h3>
<p>En 1992, le New Jersey a relevé son salaire minimum, mais pas la Pennsylvanie voisine, ce qui offrait aux chercheurs une sorte d’expérience grandeur nature. Les économistes David Card et Alan Krueger ont comparé l’emploi dans les fast-foods des deux côtés de la frontière, et n’ont pas trouvé la baisse prévue par le modèle de base. Leur étude, publiée en 1994, a déclenché un long débat et une vague de recherches. Card a reçu en 2021 le prix de la Banque de Suède en sciences économiques, en partie pour ces travaux.</p>
<p>Depuis, des centaines d’études ont suivi, sans clore le débat. Beaucoup trouvent des effets faibles sur l’emploi pour des hausses modérées. D’autres, comme celles de David Neumark et William Wascher, concluent à des pertes d’emplois plus nettes, notamment chez les jeunes.</p>
<p>Le résultat semble surtout dépendre du niveau du minimum. Le repère utile est le salaire médian du pays, celui qui partage les salariés en deux moitiés égales. Un minimum qui s’en approche touche beaucoup plus d’emplois qu’un minimum modeste.</p>

<h3>Quand l’employeur fixe le salaire</h3>
<p>Comment expliquer des effets si faibles ? Une piste vient de l’économiste <a href="#eco-robinson">Joan Robinson</a>. En 1933, elle a fait entrer en économie le mot <b>monopsone</b>, proposé par un latiniste de Cambridge, pour désigner la situation où un employeur domine le marché du travail. Le monopole désigne un vendeur unique, le monopsone un acheteur unique, ici l’acheteur de travail.</p>
<p>Quand les travailleurs ont peu d’autres choix, parce qu’ils ne peuvent pas déménager ou que l’employeur est le seul de la région, celui-ci peut les payer moins que ce que vaut leur travail. C’est une forme de <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>. Dans ce cas, un salaire minimum peut augmenter les salaires sans réduire l’emploi, et parfois même attirer de nouveaux travailleurs.</p>
<p>Les entreprises peuvent aussi s’adapter autrement qu’en licenciant. Elles relèvent un peu leurs prix, rognent sur leurs marges ou organisent mieux le travail. Elles voient aussi moins de salariés partir, ce qui réduit les coûts d’embauche et de formation.</p>

<h3>La situation en Suisse</h3>
<p>La Suisse n’a pas de salaire minimum national. En 2014, 76 % des votants, soit plus de trois sur quatre, ont refusé une initiative qui demandait 22 francs de l’heure. Plusieurs cantons ont ensuite pris le relais, Neuchâtel en 2017, puis le Jura, le Tessin, Genève et Bâle-Ville. Leurs montants, compris entre environ 20 et 24 francs de l’heure, sont adaptés au coût de la vie et indexés.</p>
<p>À ces minimums cantonaux s’ajoute un second étage. Dans beaucoup de branches, des conventions collectives de travail fixent aussi des salaires minimaux, négociés entre syndicats et employeurs. Reste à savoir lequel l’emporte quand les deux diffèrent. En juin 2026, le Parlement fédéral a décidé que les salaires minimaux des conventions collectives étendues, c’est-à-dire rendues obligatoires pour toute une branche, primeraient sur les minimums cantonaux, avec des garanties pour Genève et Neuchâtel. Les syndicats ont lancé un référendum contre cette loi.</p>
<p>Ailleurs, les pays ont fait des choix très différents. L’Allemagne a introduit un salaire minimum national en 2015, le Royaume-Uni en 1999. Dans l’Union européenne, une directive de 2022 invite les États à juger si leur minimum est adéquat, notamment en le comparant à 60 % du salaire médian brut.</p>

<h3>Sources</h3>
<ul>
<li>David Card et Alan B. Krueger, « Minimum Wages and Employment », <i>American Economic Review</i>, 1994.</li>
<li>David Neumark et William Wascher, <i>Minimum Wages</i>, MIT Press, 2008.</li>
<li>Joan Robinson, <i>The Economics of Imperfect Competition</i>, 1933.</li>
<li>Chancellerie fédérale, votation populaire du 18 mai 2014 ; Office cantonal de l’inspection et des relations du travail (Genève), salaire minimum.</li>
<li>Directive (UE) 2022/2041 relative à des salaires minimaux adéquats.</li>
</ul>

${retenir([
  "Selon le modèle de base, un salaire minimum au-dessus du niveau du marché réduit l’emploi des travailleurs peu qualifiés.",
  "Card et Krueger n’ont pas trouvé de baisse de l’emploi au New Jersey en 1992. De nombreuses études trouvent des effets faibles pour des hausses modérées.",
  "Quand un employeur domine le marché du travail, un monopsone, un salaire minimum peut augmenter les salaires sans réduire l’emploi.",
  "L’effet dépend beaucoup du niveau du minimum par rapport au salaire médian.",
  "La Suisse n’a pas de salaire minimum national, mais plusieurs cantons en ont introduit un, et des conventions collectives fixent des minimums par branche."
], `les notions <a href="#c-offre-demande">offre et demande</a>, <a href="#c-concurrence-imparfaite">concurrence imparfaite</a> et <a href="#c-elasticite">élasticité</a>, et les situations <a href="#vq-temps-partiel">sur le temps partiel</a> et <a href="#vq-pourboire">sur le pourboire</a>.`)}
`
  };
})();
