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
<h3>Le prix d’une heure</h3>
<p>Une personne qui sert des cafés à Genève gagne au moins 24,59 francs de l’heure en 2026. Elle en gagnait 23 au minimum en 2020, quand la règle est entrée en vigueur. Si elle allait faire le même travail dans un autre canton, il se pourrait bien qu’aucune loi ne fixe de limite, car la plupart des cantons suisses n’en ont pas. Et de l’autre côté de l’Atlantique, elle découvrirait un minimum national de 7,25 dollars, qui n’a pas bougé depuis 2009, même si la plupart des États et beaucoup de villes exigent davantage.</p>
<p>La plupart des pays riches ont donc un salaire minimum, mais personne ne s’accorde sur le bon niveau, ni même sur ses effets. Pour les uns, il permet enfin de vivre de son travail. Pour les autres, il détruit les emplois de ceux qu’il voulait aider. Voyons d’abord pourquoi cette crainte n’a rien d’absurde.</p>

<h3>Le patron du café fait ses comptes</h3>
<p>Mettons-nous à la place du patron. L’été arrive, et il hésite à engager une personne de plus pour servir en terrasse. Il estime qu’elle lui rapporterait 22 francs de l’heure. Si elle lui en coûte 20, l’affaire est entendue et il l’engage. Si la loi l’oblige à en payer 24, il renonce, et les clients attendront un peu plus longtemps leur limonade.</p>
<p>C’est le raisonnement de base de l’<a href="#c-offre-demande">offre et de la demande</a>. Quand un salaire est fixé trop haut, les entreprises embauchent moins, alors que davantage de personnes cherchent justement du travail. Le <a href="#c-chomage">chômage</a> augmente, et il frappe d’abord les jeunes et les personnes peu qualifiées.</p>
<p>Reste à savoir dans quelle proportion, et c’est là que tout se joue. Les économistes parlent d’<a href="#c-elasticite">élasticité</a> pour désigner la force de cette réaction. Prenons 1000 emplois payés au minimum, et augmentons le salaire de 10 %. Si chaque hausse de 1 % supprime 0,2 % des emplois, 20 postes disparaissent, mais les 980 autres personnes gagnent 10 % de plus, et l’on verse au total environ 8 % de salaires supplémentaires. Est-ce une bonne nouvelle ? Tout dépend si l’on pose la question aux 980 ou aux 20.</p>
<div class="vq-calc" data-calc="salairemin"><p>Le calculateur demande JavaScript. Variation de l’emploi = réaction pour 1 % × hausse. Variation du total des salaires = (1 + hausse) × (1 + variation de l’emploi) − 1.</p></div>

<h3>La surprise du New Jersey</h3>
<p>En économie, il est rare de pouvoir faire une expérience. En 1992, la politique américaine en a offert une sur un plateau : le New Jersey a relevé son salaire minimum, alors que la Pennsylvanie voisine n’a rien changé. David Card et Alan Krueger ont sauté sur l’occasion et comparé les fast-foods des deux côtés de la frontière. D’après la théorie, le New Jersey aurait dû perdre des emplois. Ils n’ont pas trouvé la baisse attendue.</p>
<p>Leur étude, publiée en 1994, a fait l’effet d’une petite bombe, et elle a valu à Card une partie de son prix Nobel d’économie en 2021. Elle n’a pas mis fin au débat pour autant, loin de là. Des centaines de travaux ont suivi, dont beaucoup trouvent peu d’effet sur l’emploi quand la hausse est modérée. D’autres, comme ceux de David Neumark et William Wascher, observent des pertes plus nettes, surtout chez les jeunes.</p>
<p>Une chose semble au moins se dégager : le niveau compte énormément. On le compare en général au salaire médian, celui qui partage les salariés en deux moitiés, l’une qui gagne plus et l’autre qui gagne moins. Un minimum très bas ne concerne presque personne et ne change donc pas grand-chose. S’il se rapproche du salaire médian, il touche beaucoup d’emplois, et le risque grandit.</p>

<h3>Le seul hôtel du village</h3>
<p>Comment expliquer que des patrons obligés de payer davantage ne licencient pas toujours ? Imaginons un village de montagne avec un seul grand hôtel. Ceux qui veulent travailler près de chez eux n’ont guère le choix, le directeur le sait, et il peut les payer un peu moins que ce que leur travail lui rapporte. Si la loi l’oblige à augmenter les salaires, son bénéfice diminue, mais il a encore intérêt à garder tout le monde. Il se peut même que des habitants qui refusaient cet emploi l’acceptent désormais.</p>
<p>L’économiste <a href="#eco-robinson">Joan Robinson</a> a popularisé en 1933 un mot pour décrire cette situation, le <b>monopsone</b>. Si le monopole désigne un vendeur unique, le monopsone désigne un acheteur unique, en l’occurrence un seul employeur pour acheter du travail (voir <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a>).</p>
<p>Les entreprises ont d’ailleurs plus d’un tour dans leur sac. Elles peuvent augmenter légèrement leurs prix, accepter une marge plus faible ou mieux organiser le travail. Et comme des employés mieux payés partent moins souvent, elles dépensent aussi moins pour en chercher et en former d’autres.</p>

<h3>La Suisse, canton par canton</h3>
<p>Il n’existe pas de salaire minimum national, et ce n’est pas faute d’avoir demandé. En 2014, les Suisses ont dû se prononcer sur un minimum de 22 francs de l’heure, et 76 % l’ont refusé. Quelques cantons ont ensuite fait leur propre chemin, Neuchâtel en tête, en 2017, puis le Jura, le Tessin, Genève et Bâle-Ville. Les montants se situent entre environ 20 et 24 francs, et ils suivent le coût de la vie.</p>
<p>Dans beaucoup de métiers, les syndicats et les patrons négocient également des salaires minimaux, inscrits dans une convention collective. Mais que faire quand la convention prévoit moins que le canton ? En juin 2026, le Parlement a tranché en faveur de la convention, lorsqu’elle est obligatoire pour toute la branche, avec des garanties pour Genève et Neuchâtel. Les syndicats, qui ne l’entendent pas de cette oreille, ont lancé un référendum.</p>
<p>D’autres pays ont préféré une règle valable partout, comme le Royaume-Uni en 1999 et l’Allemagne en 2015. Une directive européenne demande en outre aux États, depuis 2022, de vérifier que leur minimum est suffisant, par exemple en le comparant à 60 % du salaire médian. Quant à notre patron de café, il continue de faire ses comptes. La théorie dit ce qu’il devrait faire ; ce qu’il fait vraiment, il faut encore aller le voir sur place.</p>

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
