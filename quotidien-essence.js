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
        ? "Ici, le pétrole brut ne représente qu’environ un cinquième de ce que vous payez, alors que les impôts en représentent environ la moitié."
        : `Par rapport à un baril à 70 dollars et à un dollar à 0,80 franc, le pétrole vous coûte ${Math.abs(dB)} % de ${dB > 0 ? "plus" : "moins"}, mais le litre à la pompe seulement ${Math.abs(dP)} % de ${dB > 0 ? "plus" : "moins"}. Vous payez en effet toujours le même impôt par litre.`;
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
        e: "Vous payez environ 77 centimes d’impôts par litre, que le pétrole soit cher ou non. Seule la partie qui correspond au pétrole augmente. Une hausse de 10 % du brut ne fait donc monter le prix à la pompe que d’environ 2 %." },
      { q: "Pourquoi une forte hausse du prix de l’essence réduit-elle peu la consommation dans les semaines qui suivent ?", o: ["Parce que la demande d’essence est peu élastique à court terme", "Parce que les automobilistes ne remarquent pas les hausses", "Parce que la loi oblige à rouler un nombre minimum de kilomètres", "Parce que l’offre de pétrole augmente aussitôt"], c: 0,
        e: "Il faut quand même aller au travail et faire les courses, et l’on garde la même voiture. La demande réagit peu au prix. On dit qu’elle est peu élastique. Après quelques années, on peut changer de voiture, déménager ou prendre le train, et la réaction devient plus forte." },
      { q: "Que désigne l’expression « fusée et plume » à propos des prix de l’essence ?", o: ["Des prix qui baissent vite et remontent lentement", "Des prix qui montent vite et redescendent lentement", "Des prix identiques dans toutes les stations d’une région", "Des prix qui suivent le pétrole avec plusieurs mois de retard"], c: 1,
        e: "Plusieurs études, mais pas toutes, ont observé que les prix à la pompe suivent plus vite les hausses du pétrole que ses baisses. Ils montent comme une fusée et redescendent comme une plume. Cela peut venir d’un manque de concurrence entre stations voisines, ou du fait que les clients comparent moins les prix quand ils baissent." },
      { q: "Quel rôle joue l’OPEP+ sur le marché du pétrole ?", o: ["Elle fixe le prix de vente de l’essence dans les pays membres", "Elle taxe les importations de pétrole brut en Europe", "Elle garantit un prix stable aux pays importateurs", "Elle coordonne la production pour influencer les prix"], c: 3,
        e: "L’Organisation des pays exportateurs de pétrole et ses alliés, dont la Russie, décident ensemble de quotas de production. En produisant moins, ils peuvent faire monter le prix. Comme tout cartel, ils peinent à faire respecter ces quotas, car chaque membre a intérêt à produire davantage quand le prix est élevé." },
      { q: "Pourquoi de nombreux économistes défendent-ils une taxe sur les carburants qui augmente avec leurs émissions de CO2 ?", o: ["Pour faire payer les dégâts causés à d’autres", "Pour rembourser les dettes des compagnies pétrolières", "Pour garder le prix de l’essence au même niveau qu’à l’étranger", "Pour éviter la faillite des stations-service rurales"], c: 0,
        e: "Une voiture à essence émet du CO2, et le conducteur ne paie pas pour le dommage causé aux autres. C’est une externalité négative. Avec une taxe, polluer coûte plus cher, et chacun cherche à réduire ses émissions. Ses adversaires s’inquiètent pour les ménages modestes et les habitants des régions rurales." }
    ] },
    html: `
<h3>Vous faites le plein. Où va votre argent ?</h3>
<p>Vous arrivez à la station-service, et le litre coûte quelques centimes de plus que la semaine dernière. Dans les journaux, on parle du prix du pétrole, d’une décision des pays producteurs ou d’une guerre au Moyen-Orient. Pourtant, quand le pétrole augmente de 20 %, l’essence augmente beaucoup moins. Et quand il baisse, vous avez parfois l’impression que la station prend son temps pour baisser ses prix.</p>
<p>Pour comprendre, il faut regarder ce que vous payez vraiment.</p>

<h3>Ce que vous payez dans un litre</h3>
<p>Il y a d’abord le <b>pétrole brut</b>. Il s’achète en dollars, par barils de 159 litres. Si un baril coûte 70 dollars et que le dollar vaut 0,80 franc, le pétrole contenu dans un litre revient à environ 35 centimes.</p>
<p>Il faut ensuite transformer ce pétrole en essence, la transporter et la stocker. Les importateurs et les stations gagnent aussi un peu d’argent. La loi suisse oblige en plus à garder des réserves en cas de crise, et cela a un coût.</p>
<p>Viennent enfin les <b>impôts</b>. En Suisse, l’impôt sur les huiles minérales et sa surtaxe représentent environ 77 centimes par litre. Une partie sert à financer les routes. Les importateurs doivent aussi financer des projets qui réduisent les émissions de CO2, ce qui peut ajouter jusqu’à 5 centimes par litre. À la fin, la TVA de 8,1 % s’applique sur le tout. Vous payez donc aussi un impôt sur l’impôt.</p>
${table(["Composante", "Par litre, ordre de grandeur"], [["Pétrole brut (70 dollars le baril, dollar à 0,80 franc)", "0,35 fr."], ["Raffinage, transport, stockage, marges", "0,45 fr."], ["Impôt sur les huiles minérales et surtaxe", "0,77 fr."], ["Compensation du CO2 et autres frais", "0,05 fr."], ["TVA de 8,1 %", "0,13 fr."], ["Prix à la pompe", "environ 1,75 fr."]])}
<p>Les impôts de ce tableau sont réels. Les autres montants sont des estimations, qui changent selon le moment et la station. On voit tout de même que le pétrole ne représente qu’environ un cinquième de ce que vous payez, alors que les impôts en représentent environ la moitié.</p>

<h3>Pourquoi l’essence augmente-t-elle moins que le pétrole ?</h3>
<p>L’impôt sur l’essence est un montant fixe par litre. Que le pétrole soit cher ou bon marché, vous payez toujours les mêmes 77 centimes. Si le pétrole augmente de 10 %, seule la petite partie de 35 centimes augmente. Le prix du litre ne monte alors que d’environ 2 %.</p>
<p>Le dollar compte aussi. Quand le franc est fort, il faut moins de francs pour acheter le même baril. Aux États-Unis, les impôts sur l’essence sont beaucoup plus faibles. Les automobilistes y ressentent donc bien plus chaque hausse du pétrole.</p>
<p>Vous pouvez essayer vous-même en changeant le prix du baril et celui du dollar.</p>
<div class="vq-calc" data-calc="essence"><p>Le calculateur demande JavaScript. Brut par litre = prix du baril × cours du dollar ÷ 159. Prix à la pompe = (brut + 0,45 + 0,77 + 0,05) × 1,081.</p></div>

<h3>Pourquoi roulons-nous presque autant quand l’essence est chère ?</h3>
<p>Imaginez que le litre augmente de 30 centimes demain matin. Vous devrez quand même aller au travail, faire les courses et conduire les enfants à l’école. Vous renoncerez peut-être à une balade le dimanche, mais vous ne changerez pas de voiture dans la semaine.</p>
<p>Les économistes disent que la demande d’essence est peu <a href="#c-elasticite">élastique</a> à court terme. Cela veut dire qu’elle change peu quand le prix change. Nous devons cette idée à <a href="#eco-marshall">Alfred Marshall</a>. Avec le temps, la réaction est plus forte. Le jour où vous remplacerez votre voiture, vous en choisirez peut-être une qui consomme moins. Certains déménagent aussi plus près de leur travail ou prennent l’habitude du train.</p>
<p>Cela explique pourquoi le prix du pétrole peut monter très vite. Quand il en manque un peu, les acheteurs ne réduisent presque pas leur consommation. Ils se disputent ce qui reste, et le prix s’envole (voir <a href="#c-offre-demande">l’offre et la demande</a>). C’est ce qui s’est passé lors des chocs pétroliers de 1973 et de 1979.</p>

<h3>Qui décide du prix ?</h3>
<p>Personne ne le décide seul, mais certains pays ont plus de poids que les autres. L’<b>OPEP</b> réunit des pays exportateurs de pétrole. Avec d’autres producteurs, dont la Russie, elle forme l’OPEP+. Ces pays se mettent d’accord sur la quantité à produire. S’ils produisent moins, le pétrole devient plus rare, et son prix peut monter. On compare souvent cette entente à un cartel (voir <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a>).</p>
<p>Mais l’accord est difficile à respecter. Quand le prix est élevé, chaque pays aimerait en profiter pour vendre un peu plus que prévu.</p>
<p>Et votre station, profite-t-elle des hausses ? Plusieurs études, mais pas toutes, montrent que les prix à la pompe montent vite quand le pétrole augmente, et qu’ils redescendent lentement quand il baisse. Les économistes parlent de « fusée » et de « plume ». Il y a peut-être trop peu de concurrence entre stations voisines. Il se peut aussi que nous comparions davantage les prix quand ils montent que quand ils baissent.</p>
<p>Si vous habitez près d’une frontière, vous connaissez sans doute une autre solution. Selon les impôts et le taux de change, il vaut parfois la peine de faire le plein dans le pays voisin.</p>

<h3>Ce que le prix ne compte pas</h3>
<p>En brûlant, l’essence produit du CO2, qui réchauffe le climat, et des gaz qui polluent l’air des villes. D’autres personnes en subissent les conséquences, mais ce dommage n’apparaît pas entièrement sur votre ticket. Les économistes appellent cela une <a href="#c-externalite">externalité</a> négative.</p>
<p>Beaucoup d’entre eux proposent une taxe plus élevée quand on pollue davantage. En Suisse, il existe une taxe sur le CO2 pour le mazout et le gaz de chauffage, mais pas pour l’essence. Les importateurs ont seulement l’obligation de financer des réductions d’émissions.</p>
<p>Faudrait-il aller plus loin ? Les partisans d’une taxe pensent que chacun chercherait alors à consommer moins. Ses adversaires rappellent qu’elle pèserait surtout sur les ménages modestes et sur les habitants des villages mal desservis par les bus et les trains.</p>

<h3>Sources</h3>
<ul>
<li>Loi sur l’imposition des huiles minérales (Limpmin), RS 641.61, annexe (tarif) ; Office fédéral de la douane et de la sécurité des frontières.</li>
<li>Loi sur le CO2, RS 641.71 (taxe sur les combustibles et compensation pour les carburants).</li>
<li>Robert W. Bacon, « Rockets and Feathers: The Asymmetric Speed of Adjustment of UK Retail Gasoline Prices to Cost Changes », <i>Energy Economics</i>, 13 (3), 1991.</li>
<li>Alfred Marshall, <i>Principles of Economics</i>, 1890 (élasticité de la demande).</li>
</ul>

${retenir([
  "En Suisse, environ la moitié de ce que vous payez à la pompe part en impôts. Le pétrole brut ne représente qu’environ un cinquième.",
  "L’impôt est le même pour chaque litre. C’est pourquoi l’essence augmente beaucoup moins que le pétrole.",
  "Quand l’essence devient plus chère, nous roulons presque autant au début. Les habitudes changent avec les années.",
  "Les pays de l’OPEP+ se mettent d’accord sur leur production pour influencer le prix du pétrole.",
  "L’essence pollue, et ceux qui en souffrent ne sont pas dédommagés. Une taxe pourrait en tenir compte, mais elle fait débat."
], `les notions <a href="#c-elasticite">élasticité</a>, <a href="#c-offre-demande">offre et demande</a>, <a href="#c-concurrence-imparfaite">concurrence imparfaite</a> et <a href="#c-externalite">externalité</a>, et les situations <a href="#vq-mon-inflation">sur l’inflation</a> et <a href="#vq-impots">sur les impôts</a>.`)}
`
  };
})();
