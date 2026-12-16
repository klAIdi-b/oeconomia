/* Œconomia, l’économie du quotidien : le prix de l’essence (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Décomposition du prix en ordre de grandeur ; impôts suisses inscrits dans DONNEES-A-RAFRAICHIR.txt. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const fr2 = (x) => x.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  /* Impôt sur les huiles minérales et surtaxe sur l’essence sans plomb, en francs par litre ; autres montants fictifs, en ordre de grandeur. */
  const IMPOT = 0.7682, AUTRES = 0.05, RAFF = 0.45, TVA = 0.081, BARIL = 159;
  const prix = (brent, fx) => { const brut = brent * fx / BARIL; return { brut, total: (brut + RAFF + IMPOT + AUTRES) * (1 + TVA) }; };

  OEC.calculs = OEC.calculs || {};
  OEC.calculs.essence = (el) => {
    el.innerHTML = `<p class="vq-t">Du baril au litre (ordre de grandeur)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqgB">Prix du baril de pétrole brut<output id="vqgB-o"></output></label><input type="range" id="vqgB" min="30" max="150" step="5" value="70"></div>
        <div class="ctrl"><label for="vqgF">Prix d’un dollar en francs<output id="vqgF-o"></output></label><input type="range" id="vqgF" min="0.6" max="1.2" step="0.05" value="0.8"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Pétrole brut dans un litre</small><b id="vqgR1"></b></div>
        <div><small>Prix estimé à la pompe</small><b id="vqgR2"></b></div>
        <div><small>Part des impôts</small><b id="vqgR3"></b></div>
      </div>
      <p class="vq-msg" id="vqgMsg"></p>`;
    const q = (s) => el.querySelector(s), B = q("#vqgB"), F = q("#vqgF");
    const maj = () => {
      const b = +B.value, f = +F.value, p = prix(b, f), ref = prix(70, 0.8);
      q("#vqgB-o").textContent = b + " dollars"; q("#vqgF-o").textContent = f.toLocaleString("fr-CH", { minimumFractionDigits: 2 }) + " fr.";
      const impots = IMPOT + p.total * TVA / (1 + TVA);
      q("#vqgR1").textContent = fr2(p.brut); q("#vqgR2").textContent = fr2(p.total); q("#vqgR3").textContent = Math.round(impots / p.total * 100) + " %";
      const dB = Math.round((b * f / (70 * 0.8) - 1) * 100), dP = Math.round((p.total / ref.total - 1) * 100);
      q("#vqgMsg").textContent = dB === 0
        ? "Avec ces réglages, le pétrole brut ne représente qu’environ un cinquième du prix à la pompe, alors que les impôts en représentent environ la moitié."
        : `Par rapport à un baril à 70 dollars et à un dollar à 0,80 franc, le coût du pétrole en francs varie de ${dB > 0 ? "+" : ""}${dB} %, mais le prix à la pompe seulement de ${dP > 0 ? "+" : ""}${dP} %. Fixés par litre, les impôts amortissent les variations.`;
    };
    [B, F].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["essence"] = {
    auteurs: ["marshall"],
    notions: ["elasticite", "offre-demande", "externalite", "concurrence-imparfaite"],
    liens: { questions: ["commerce"], situations: ["mon-inflation", "impots"] },
    quiz: { theme: "marche", quiz: [
      { q: "Le prix du pétrole brut augmente de 10 %. Pourquoi le prix de l’essence à la pompe augmente-t-il beaucoup moins en Suisse ?", o: ["Parce que les stations-service réduisent leurs marges", "Parce que l’État fixe un prix maximum de l’essence", "Parce que les impôts, fixés par litre, pèsent lourd", "Parce que la Suisse produit elle-même une partie de son pétrole"], c: 2,
        e: "L’impôt sur les huiles minérales et sa surtaxe représentent environ 77 centimes par litre, quel que soit le prix du pétrole. Le pétrole brut ne pèse qu’une part modeste du prix final, si bien qu’une hausse de 10 % du brut ne fait monter le prix à la pompe que d’environ 2 %." },
      { q: "Pourquoi une forte hausse du prix de l’essence réduit-elle peu la consommation dans les semaines qui suivent ?", o: ["Parce que la demande d’essence est peu élastique à court terme", "Parce que les automobilistes ne remarquent pas les hausses", "Parce que la loi oblige à rouler un nombre minimum de kilomètres", "Parce que l’offre de pétrole augmente aussitôt"], c: 0,
        e: "À court terme, les trajets pour aller au travail ou faire les courses ne changent guère, et la voiture reste la même. La demande réagit donc peu au prix, elle est peu élastique. À long terme, les ménages peuvent changer de véhicule, déménager ou prendre les transports publics, et la réaction devient plus forte." },
      { q: "Que désigne l’expression « fusée et plume » à propos des prix de l’essence ?", o: ["Des prix qui baissent vite et remontent lentement", "Des prix qui montent vite et redescendent lentement", "Des prix identiques dans toutes les stations d’une région", "Des prix qui suivent le pétrole avec plusieurs mois de retard"], c: 1,
        e: "Plusieurs études, mais pas toutes, ont observé que les prix à la pompe suivent plus vite les hausses du pétrole que ses baisses. Ils montent comme une fusée et redescendent comme une plume. Les explications avancées vont du manque de concurrence locale à la façon dont les clients comparent les prix." },
      { q: "Quel rôle joue l’OPEP+ sur le marché du pétrole ?", o: ["Elle fixe le prix de vente de l’essence dans les pays membres", "Elle taxe les importations de pétrole brut en Europe", "Elle garantit un prix stable aux pays importateurs", "Elle coordonne la production pour influencer les prix"], c: 3,
        e: "L’Organisation des pays exportateurs de pétrole et ses alliés, dont la Russie, décident ensemble de quotas de production. En produisant moins, ils peuvent faire monter le prix. Comme tout cartel, ils peinent à faire respecter ces quotas, car chaque membre a intérêt à produire davantage quand le prix est élevé." },
      { q: "Pourquoi de nombreux économistes défendent-ils une taxe sur les carburants qui augmente avec leurs émissions de CO2 ?", o: ["Pour faire payer les dégâts causés à d’autres", "Pour rembourser les dettes des compagnies pétrolières", "Pour garder le prix de l’essence au même niveau qu’à l’étranger", "Pour éviter la faillite des stations-service rurales"], c: 0,
        e: "En brûlant de l’essence, un automobiliste émet du CO2 qui contribue au réchauffement, sans payer pour ce dommage. C’est une externalité négative. Une taxe intègre ce coût dans le prix et pousse chacun à réduire ses émissions là où c’est le moins coûteux. Ses opposants soulignent son effet sur les ménages modestes et les habitants des régions rurales." }
    ] },
    html: `
<h3>Le panneau de la station</h3>
<p>À la station-service, le prix du litre change parfois d’une semaine à l’autre, et les journaux en donnent volontiers la raison, qu’il s’agisse du prix du pétrole, d’une décision de l’OPEP ou d’une guerre au Moyen-Orient. Pourtant, quand le pétrole brut flambe de 20 %, le litre d’essence augmente bien moins. Et quand il baisse, le prix à la pompe semble prendre son temps pour suivre. Que paie-t-on vraiment en faisant le plein ?</p>

<h3>Ce que contient un litre</h3>
<p>Le prix d’un litre d’essence s’empile en plusieurs couches. La première est le <b>pétrole brut</b>, acheté en dollars sur le marché mondial. Un baril contient 159 litres, si bien qu’avec un baril à 70 dollars et un dollar à 0,80 franc, le brut contenu dans un litre coûte environ 35 centimes. S’y ajoutent le raffinage, le transport, le stockage obligatoire et la marge des importateurs et des stations. Le stockage obligatoire correspond aux réserves que la loi impose pour faire face aux crises.</p>
<p>Viennent ensuite les <b>impôts</b>. En Suisse, l’essence sans plomb supporte l’impôt sur les huiles minérales et une surtaxe, soit environ 77 centimes par litre au total. Une partie sert à financer les routes. Les importateurs de carburants doivent aussi compenser une partie des émissions de CO2. Concrètement, ils financent des réductions d’émissions ailleurs, ce qui ajoute quelques centimes au litre, la loi limitant ce supplément à 5 centimes. Enfin, la taxe sur la valeur ajoutée, la TVA, s’applique au taux de 8,1 % sur l’ensemble, impôts compris. Une partie de la TVA frappe donc les autres impôts.</p>
${table(["Composante", "Par litre, ordre de grandeur"], [["Pétrole brut (70 dollars le baril, dollar à 0,80 franc)", "0,35 fr."], ["Raffinage, transport, stockage, marges", "0,45 fr."], ["Impôt sur les huiles minérales et surtaxe", "0,77 fr."], ["Compensation du CO2 et autres frais", "0,05 fr."], ["TVA de 8,1 %", "0,13 fr."], ["Prix à la pompe", "environ 1,75 fr."]])}
<p>Les montants autres que les impôts sont des ordres de grandeur fictifs, qui varient selon les marchés et les stations. Ils suffisent pourtant à montrer l’essentiel. Le pétrole brut ne représente qu’environ un cinquième du prix, alors que les impôts en pèsent environ la moitié.</p>
<p>Comme les impôts sont fixés par litre et non en pourcentage, ils jouent le rôle d’un amortisseur. Une hausse de 10 % du brut ne fait ainsi monter le prix à la pompe que d’environ 2 %. Le cours du dollar compte aussi, puisque le pétrole s’achète en dollars, et un franc fort le rend moins cher pour les Suisses. À l’inverse, dans les pays où les taxes sont plus faibles, comme aux États-Unis, le prix à la pompe suit beaucoup plus le pétrole.</p>
<div class="vq-calc" data-calc="essence"><p>Le calculateur demande JavaScript. Brut par litre = prix du baril × cours du dollar ÷ 159. Prix à la pompe = (brut + 0,45 + 0,77 + 0,05) × 1,081.</p></div>

<h3>Une demande qui réagit peu</h3>
<p>Quand le prix de l’essence augmente, la consommation baisse peu, du moins au début. Les trajets pour aller travailler ou faire les courses restent les mêmes, et on ne change pas de voiture du jour au lendemain. Les économistes disent que la demande d’essence est peu <a href="#c-elasticite">élastique</a> à court terme, autrement dit qu’elle réagit peu au prix, une notion formalisée par <a href="#eco-marshall">Alfred Marshall</a>. À long terme, la réaction est plus forte, car les ménages ont le temps de s’adapter. Ils peuvent choisir une voiture plus économe ou électrique, déménager plus près de leur travail ou prendre le train.</p>
<p>Cette faible élasticité explique aussi pourquoi le prix du pétrole peut faire de tels bonds. Comme les acheteurs réduisent peu leur consommation, il suffit qu’un peu de pétrole vienne à manquer pour que le prix s’envole, selon le jeu de l’<a href="#c-offre-demande">offre et de la demande</a>. Les chocs pétroliers de 1973 et 1979 en sont les exemples les plus connus.</p>

<h3>Les producteurs et les stations</h3>
<p>Le marché du pétrole n’est pas un marché parfaitement concurrentiel. L’<b>OPEP</b>, l’Organisation des pays exportateurs de pétrole, s’est associée à d’autres producteurs, dont la Russie, au sein de l’OPEP+. Ensemble, ils décident de quotas de production pour influencer les prix. L’OPEP+ est souvent décrite comme un cartel, un accord entre producteurs pour limiter la production et soutenir les prix, ce qui en fait une forme de <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>. Comme tout cartel, elle a du mal à faire respecter ses quotas, car chaque membre a intérêt à produire davantage quand le prix est élevé.</p>
<p>Au bout de la chaîne, plusieurs études, mais pas toutes, ont observé que les prix à la pompe suivent plus vite les hausses du pétrole que ses baisses. Les économistes parlent de prix qui montent « comme une fusée » et redescendent « comme une plume ». Les explications avancées vont du manque de concurrence entre stations proches à la façon dont les clients comparent les prix, plus attentivement quand ils montent.</p>
<p>Les différences d’impôts entre pays nourrissent enfin le « tourisme à la pompe ». Selon les taux de change et les taxes du moment, des automobilistes passent la frontière pour faire le plein, dans un sens ou dans l’autre.</p>

<h3>Le coût que personne ne paie</h3>
<p>Brûler de l’essence émet du CO2, qui contribue au réchauffement climatique, ainsi que des polluants locaux. Ces dommages retombent sur d’autres que l’automobiliste, qui ne les paie pas. Les économistes parlent d’<a href="#c-externalite">externalité</a> négative, et beaucoup d’entre eux défendent une taxe qui augmente avec les émissions, pour que le prix reflète ce coût.</p>
<p>En Suisse, la taxe sur le CO2 frappe le mazout et le gaz de chauffage, mais pas les carburants. Pour ces derniers, la loi a choisi l’obligation de compensation décrite plus haut. Les opposants à une taxe plus forte soulignent son poids pour les ménages modestes et les régions mal desservies par les transports publics.</p>

<h3>Sources</h3>
<ul>
<li>Loi sur l’imposition des huiles minérales (Limpmin), RS 641.61, annexe (tarif) ; Office fédéral de la douane et de la sécurité des frontières.</li>
<li>Loi sur le CO2, RS 641.71 (taxe sur les combustibles et compensation pour les carburants).</li>
<li>Robert W. Bacon, « Rockets and Feathers: The Asymmetric Speed of Adjustment of UK Retail Gasoline Prices to Cost Changes », <i>Energy Economics</i>, 13 (3), 1991.</li>
<li>Alfred Marshall, <i>Principles of Economics</i>, 1890 (élasticité de la demande).</li>
</ul>

${retenir([
  "En Suisse, les impôts représentent environ la moitié du prix d’un litre d’essence, le pétrole brut environ un cinquième.",
  "Comme les impôts sont fixés par litre, une hausse du pétrole se répercute moins que proportionnellement sur le prix à la pompe.",
  "La demande d’essence est peu élastique à court terme. C’est pourquoi le prix du pétrole peut varier fortement.",
  "L’OPEP+ coordonne la production de grands pays producteurs, à la manière d’un cartel.",
  "Les émissions de CO2 sont une externalité. Une taxe peut l’intégrer au prix, ce qui fait débat."
], `les notions <a href="#c-elasticite">élasticité</a>, <a href="#c-offre-demande">offre et demande</a>, <a href="#c-concurrence-imparfaite">concurrence imparfaite</a> et <a href="#c-externalite">externalité</a>, et les situations <a href="#vq-mon-inflation">sur l’inflation</a> et <a href="#vq-impots">sur les impôts</a>.`)}
`
  };
})();
