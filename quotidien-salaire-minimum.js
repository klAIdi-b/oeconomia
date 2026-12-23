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
        ? "Sans hausse, rien ne change. Déplacez les curseurs pour voir combien le résultat dépend de la réaction des patrons."
        : tot >= 0
          ? `L’emploi ${emp < 1 ? "baisse de " + Math.round(1000 * (1 - emp)) + " postes" : "ne baisse pas"}, mais on verse plus de salaires au total. Les personnes qui gardent leur emploi gagnent plus. ${emp < 1 ? "Celles qui le perdent, ou que l’on n’embauche pas, y perdent." : ""}`
          : `Tant d’emplois disparaissent que l’on verse moins de salaires au total. La hausse ferait alors plus de mal que de bien. Les études récentes trouvent en général des effets bien plus faibles quand la hausse est modérée.`;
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
        e: "Selon ce raisonnement, un patron embauche si la personne rapporte plus qu’elle ne coûte. Quand le salaire est fixé trop haut, il embauche moins, alors que plus de gens cherchent un emploi. Les personnes peu qualifiées risquent alors de ne rien trouver." },
      { q: "Qu’ont trouvé David Card et Alan Krueger en 1994 en comparant les fast-foods du New Jersey et de Pennsylvanie ?", o: ["Une forte baisse de l’emploi au New Jersey", "Une hausse des prix de 30 % au New Jersey", "Aucune baisse de l’emploi au New Jersey", "La fermeture de la moitié des restaurants du New Jersey"], c: 2,
        e: "En 1992, le New Jersey a relevé son salaire minimum, mais pas la Pennsylvanie voisine. Card et Krueger ont comparé l’emploi dans les fast-foods des deux côtés de la frontière et n’ont pas trouvé la baisse attendue. Cette étude a lancé un long débat. Card a reçu en 2021 le prix de la Banque de Suède en sciences économiques, en partie pour ces travaux." },
      { q: "Qu’est-ce qu’un monopsone sur le marché du travail ?", o: ["Un syndicat unique qui représente tous les salariés", "Un employeur dominant qui peut payer des salaires plus bas", "Un salaire fixé par l’État pour toute une branche", "Un travailleur qui cumule plusieurs emplois"], c: 1,
        e: "Quand il y a un seul grand employeur dans une région, les gens ont peu de choix, et il peut les payer moins que ce que leur travail rapporte. Un salaire minimum peut alors augmenter les salaires sans supprimer d’emplois. Il peut même attirer de nouvelles personnes. Le mot, proposé par le latiniste Bertrand Hallward, a été introduit en économie par Joan Robinson en 1933." },
      { q: "En Suisse, quel niveau de l’État a introduit des salaires minimaux légaux ?", o: ["La Confédération, pour tout le pays", "Les communes, pour leurs employés", "Les partenaires sociaux, pour tout le pays", "Certains cantons, comme Genève"], c: 3,
        e: "En 2014, le peuple suisse a refusé une initiative pour un salaire minimum national de 22 francs de l’heure. Plusieurs cantons ont ensuite adopté leur propre salaire minimum, dont Neuchâtel, le Jura, le Tessin, Genève et Bâle-Ville. Dans beaucoup de branches, des conventions collectives fixent aussi des salaires minimaux." },
      { q: "Pourquoi les effets d’un salaire minimum dépendent-ils beaucoup de son niveau ?", o: ["Parce qu’un salaire minimum bas est illégal en Europe", "Parce qu’un minimum élevé touche plus d’emplois", "Parce que le salaire minimum ne s’applique qu’aux cadres", "Parce que les entreprises ignorent les minimums élevés"], c: 1,
        e: "Si le minimum est très bas, presque tout le monde gagne déjà plus, et il ne change rien. S’il est proche du salaire médian, il concerne beaucoup d’emplois, et le risque d’en perdre augmente." }
    ] },
    html: `
<h3>Combien vaut une heure de votre travail ?</h3>
<p>Imaginez que vous travailliez dans un café à Genève. En 2026, votre patron doit vous payer au moins 24,59 francs de l’heure. Quand la règle est arrivée en 2020, le minimum était de 23 francs. Dans la plupart des cantons suisses, la loi n’en fixe aucun.</p>
<p>Aux États-Unis, le minimum national est de 7,25 dollars, et il n’a pas changé depuis 2009. La plupart des États et beaucoup de villes demandent davantage.</p>
<p>La plupart des pays riches ont un salaire minimum. Mais les économistes se disputent à ce sujet depuis des dizaines d’années. Certains pensent qu’il protège les personnes mal payées. D’autres craignent qu’elles perdent leur emploi.</p>

<h3>Pourquoi pourrait-il supprimer des emplois ?</h3>
<p>Prenons le patron du café. Il hésite à engager une personne de plus pour servir en terrasse. Il pense qu’elle lui rapporterait 22 francs de l’heure. Si elle lui coûte 20 francs, il l’engage. Si la loi l’oblige à payer 24 francs, il y renonce.</p>
<p>C’est le raisonnement le plus simple de l’<a href="#c-offre-demande">offre et de la demande</a>. Quand le salaire est fixé trop haut, les entreprises embauchent moins, alors que plus de gens cherchent un emploi. Le <a href="#c-chomage">chômage</a> augmente, surtout pour les jeunes et les personnes peu qualifiées.</p>
<p>Mais de combien ? Tout dépend de la réaction des patrons, que les économistes appellent l’<a href="#c-elasticite">élasticité</a>. Prenons 1000 emplois payés au minimum, et augmentons le salaire de 10 %. Supposons que chaque hausse de 1 % supprime 0,2 % des emplois. Il y a alors 20 emplois en moins, mais 980 personnes gagnent 10 % de plus. Au total, on verse environ 8 % de salaires en plus.</p>
<p>Est-ce une bonne chose ? Pour les 980 personnes, oui. Pour les 20 autres, non.</p>
<div class="vq-calc" data-calc="salairemin"><p>Le calculateur demande JavaScript. Variation de l’emploi = réaction pour 1 % × hausse. Variation du total des salaires = (1 + hausse) × (1 + variation de l’emploi) − 1.</p></div>

<h3>Que s’est-il passé au New Jersey ?</h3>
<p>En 1992, le New Jersey augmente son salaire minimum. La Pennsylvanie, juste à côté, ne change rien. Deux économistes, David Card et Alan Krueger, y voient une occasion rare. Ils comparent les fast-foods des deux côtés de la frontière.</p>
<p>Selon la théorie, le New Jersey aurait dû perdre des emplois. Ils n’ont pas trouvé cette baisse. Leur étude, publiée en 1994, a lancé un débat qui dure encore. En 2021, Card a reçu le prix Nobel d’économie, en partie pour ce travail.</p>
<p>Depuis, il y a eu des centaines d’études. Beaucoup trouvent peu d’effet sur l’emploi quand la hausse est modérée. D’autres, comme celles de David Neumark et William Wascher, trouvent plus de pertes, surtout chez les jeunes.</p>
<p>Le niveau du minimum compte beaucoup. On le compare souvent au salaire médian. La moitié des salariés gagnent plus que ce montant, et l’autre moitié gagne moins. Si le minimum est très bas, il ne concerne presque personne. S’il est proche du salaire médian, il concerne beaucoup d’emplois, et le risque augmente.</p>

<h3>Pourquoi les patrons ne licencient-ils pas toujours ?</h3>
<p>Imaginez un village avec un seul grand hôtel. Si vous voulez travailler près de chez vous, vous n’avez pas le choix. Le patron le sait, et il peut vous payer moins que ce que votre travail lui rapporte. Si la loi l’oblige à payer un peu plus, il gagne moins d’argent, mais il a encore intérêt à vous garder. Des personnes qui refusaient ce travail peuvent même l’accepter.</p>
<p>En 1933, <a href="#eco-robinson">Joan Robinson</a> a donné un nom à cette situation, le <b>monopsone</b>. Un monopole, c’est un seul vendeur. Un monopsone, c’est un seul acheteur, ici un seul employeur (voir <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a>).</p>
<p>Les patrons ont aussi d’autres solutions. Ils peuvent augmenter un peu le prix du café, accepter de gagner moins ou mieux organiser le travail. Et quand les employés sont mieux payés, ils partent moins souvent. Le patron dépense alors moins pour chercher et former de nouvelles personnes.</p>

<h3>Et en Suisse ?</h3>
<p>Il n’y a pas de salaire minimum pour tout le pays. En 2014, on a demandé aux Suisses s’ils voulaient un minimum de 22 francs de l’heure, et 76 % ont dit non. Certains cantons ont ensuite décidé d’en avoir un, d’abord Neuchâtel en 2017, puis le Jura, le Tessin, Genève et Bâle-Ville. Il se situe entre environ 20 et 24 francs, et il suit le coût de la vie.</p>
<p>Dans beaucoup de métiers, les syndicats et les patrons négocient aussi des salaires minimaux dans une convention collective. Mais que faire si elle prévoit moins que le canton ? En juin 2026, le Parlement a donné la priorité à la convention, quand elle est obligatoire pour toute la branche. Il a prévu des garanties pour Genève et Neuchâtel. Les syndicats ne sont pas d’accord et ont lancé un référendum.</p>
<p>D’autres pays ont choisi un minimum national. Le Royaume-Uni l’a fait en 1999 et l’Allemagne en 2015. Depuis 2022, une directive européenne demande aux États de vérifier que leur minimum est suffisant. Ils peuvent par exemple le comparer à 60 % du salaire médian.</p>

<h3>Sources</h3>
<ul>
<li>David Card et Alan B. Krueger, « Minimum Wages and Employment », <i>American Economic Review</i>, 1994.</li>
<li>David Neumark et William Wascher, <i>Minimum Wages</i>, MIT Press, 2008.</li>
<li>Joan Robinson, <i>The Economics of Imperfect Competition</i>, 1933.</li>
<li>Chancellerie fédérale, votation populaire du 18 mai 2014 ; Office cantonal de l’inspection et des relations du travail (Genève), salaire minimum.</li>
<li>Directive (UE) 2022/2041 relative à des salaires minimaux adéquats.</li>
</ul>

${retenir([
  "Selon la théorie la plus simple, un salaire minimum trop élevé supprime des emplois, surtout pour les personnes peu qualifiées.",
  "Au New Jersey, en 1992, Card et Krueger n’ont pas trouvé cette baisse. Beaucoup d’études trouvent peu d’effet quand la hausse est modérée.",
  "Quand il y a un seul grand employeur, il peut payer trop peu. Un minimum peut alors augmenter les salaires sans supprimer d’emplois.",
  "Plus le minimum est proche du salaire médian, plus il concerne d’emplois, et plus le risque augmente.",
  "La Suisse n’a pas de salaire minimum national, mais plusieurs cantons en ont un."
], `les notions <a href="#c-offre-demande">offre et demande</a>, <a href="#c-concurrence-imparfaite">concurrence imparfaite</a> et <a href="#c-elasticite">élasticité</a>, et les situations <a href="#vq-temps-partiel">sur le temps partiel</a> et <a href="#vq-pourboire">sur le pourboire</a>.`)}
`
  };
})();
