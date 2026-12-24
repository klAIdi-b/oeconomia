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
        e: "Il faut quand même aller au travail et faire les courses, et l’on garde la même voiture. La demande réagit donc peu au prix, et l’on dit qu’elle est peu élastique. Après quelques années, on peut changer de voiture, déménager ou prendre le train, et la réaction devient plus forte." },
      { q: "Que désigne l’expression « fusée et plume » à propos des prix de l’essence ?", o: ["Des prix qui baissent vite et remontent lentement", "Des prix qui montent vite et redescendent lentement", "Des prix identiques dans toutes les stations d’une région", "Des prix qui suivent le pétrole avec plusieurs mois de retard"], c: 1,
        e: "Plusieurs études, mais pas toutes, ont observé que les prix à la pompe suivent plus vite les hausses du pétrole que ses baisses. Ils montent comme une fusée et redescendent comme une plume. Cela peut venir d’un manque de concurrence entre stations voisines, ou du fait que les clients comparent moins les prix quand ils baissent." },
      { q: "Quel rôle joue l’OPEP+ sur le marché du pétrole ?", o: ["Elle fixe le prix de vente de l’essence dans les pays membres", "Elle taxe les importations de pétrole brut en Europe", "Elle garantit un prix stable aux pays importateurs", "Elle coordonne la production pour influencer les prix"], c: 3,
        e: "L’Organisation des pays exportateurs de pétrole et ses alliés, dont la Russie, décident ensemble de quotas de production. En produisant moins, ils peuvent faire monter le prix. Comme tout cartel, ils peinent à faire respecter ces quotas, car chaque membre a intérêt à produire davantage quand le prix est élevé." },
      { q: "Pourquoi de nombreux économistes défendent-ils une taxe sur les carburants qui augmente avec leurs émissions de CO2 ?", o: ["Pour faire payer les dégâts causés à d’autres", "Pour rembourser les dettes des compagnies pétrolières", "Pour garder le prix de l’essence au même niveau qu’à l’étranger", "Pour éviter la faillite des stations-service rurales"], c: 0,
        e: "Une voiture à essence émet du CO2, et le conducteur ne paie pas pour le dommage causé aux autres. C’est une externalité négative. Avec une taxe, polluer coûte plus cher, et chacun cherche à réduire ses émissions. Ses adversaires s’inquiètent pour les ménages modestes et les habitants des régions rurales." }
    ] },
    html: `
<h3>Quelques centimes de plus</h3>
<p>Il suffit de passer devant une station-service pour savoir comment va le monde. Une guerre au Moyen-Orient, une décision des pays producteurs, et le prix affiché en grand au bord de la route change dans la semaine. Les journaux annoncent alors que le pétrole « flambe », et l’on s’attend au pire en sortant sa carte.</p>
<p>Pourtant, quand le pétrole augmente de 20 %, le litre d’essence augmente beaucoup moins. Et quand il baisse, on a parfois l’impression que la station prend tout son temps pour suivre. Où va donc l’argent d’un plein ?</p>

<h3>Ce qu’il y a dans un litre</h3>
<p>Il y a d’abord le <b>pétrole brut</b>, qui s’achète en dollars et par barils de 159 litres. Avec un baril à 70 dollars et un dollar à 0,80 franc, le pétrole contenu dans un litre d’essence revient à environ 35 centimes, ce qui est finalement assez peu. Il faut ensuite le raffiner, le transporter, le stocker, sans oublier que les importateurs et les stations doivent aussi gagner leur vie. La loi suisse oblige en plus à garder des réserves en cas de crise, et cela a un coût.</p>
<p>Puis viennent les <b>impôts</b>, et c’est là que la facture s’alourdit. L’impôt sur les huiles minérales et sa surtaxe représentent à eux seuls environ 77 centimes par litre, dont une partie sert à financer les routes. Les importateurs doivent également payer des projets qui réduisent les émissions de CO2, ce qui peut ajouter jusqu’à 5 centimes. Enfin, la TVA de 8,1 % s’applique sur l’ensemble, impôts compris : on paie donc un impôt sur l’impôt.</p>
${table(["Composante", "Par litre, ordre de grandeur"], [["Pétrole brut (70 dollars le baril, dollar à 0,80 franc)", "0,35 fr."], ["Raffinage, transport, stockage, marges", "0,45 fr."], ["Impôt sur les huiles minérales et surtaxe", "0,77 fr."], ["Compensation du CO2 et autres frais", "0,05 fr."], ["TVA de 8,1 %", "0,13 fr."], ["Prix à la pompe", "environ 1,75 fr."]])}
<p>Seuls les impôts de ce tableau sont des montants exacts ; les autres sont des estimations, qui varient selon le moment et la station. Elles suffisent cependant à montrer une chose que l’on imagine rarement en faisant le plein. Le pétrole ne représente qu’environ un cinquième de ce que l’on paie, alors que les impôts en représentent environ la moitié.</p>

<h3>Des impôts qui amortissent les chocs</h3>
<p>Voilà qui explique notre petite énigme du début. L’impôt sur l’essence est un montant fixe par litre : que le pétrole soit cher ou bon marché, on paie toujours les mêmes 77 centimes. Quand le brut augmente de 10 %, seule la petite partie de 35 centimes augmente, et le prix à la pompe ne monte que d’environ 2 %. Aux États-Unis, où les taxes sur l’essence sont bien plus faibles, les automobilistes ressentent au contraire chaque soubresaut du pétrole.</p>
<p>Il faut également compter avec le dollar. Comme le pétrole se paie dans cette monnaie, un franc fort nous protège en partie, puisqu’il faut alors moins de francs pour acheter le même baril. Le calculateur ci-dessous permet de faire varier les deux.</p>
<div class="vq-calc" data-calc="essence"><p>Le calculateur demande JavaScript. Brut par litre = prix du baril × cours du dollar ÷ 159. Prix à la pompe = (brut + 0,45 + 0,77 + 0,05) × 1,081.</p></div>

<h3>On râle, mais on roule</h3>
<p>Imaginons que le litre prenne 30 centimes demain matin. On en parlera au bureau, on pestera un peu, et l’on fera quand même le plein, car il faut bien aller travailler, faire les courses et conduire les enfants à leur entraînement. On renoncera peut-être à une balade le dimanche, mais personne ne change de voiture en une semaine. Les économistes disent que la demande d’essence est peu <a href="#c-elasticite">élastique</a> à court terme, une notion que l’on doit à <a href="#eco-marshall">Alfred Marshall</a> et qui signifie simplement que nous réagissons peu au prix.</p>
<p>Avec le temps, les choses changent. Le jour où il faudra remplacer la voiture, on regardera de plus près ce qu’elle consomme ; d’autres déménageront plus près de leur travail ou prendront l’habitude du train. La réaction est donc bien réelle, mais elle demande des années.</p>
<p>C’est aussi ce qui rend le prix du pétrole si nerveux. Puisque les acheteurs ne réduisent presque pas leur consommation, il suffit qu’il en manque un peu pour qu’ils se disputent ce qui reste, et le prix s’envole (voir <a href="#c-offre-demande">l’offre et la demande</a>). Le monde entier en a fait l’expérience lors des chocs pétroliers de 1973 et de 1979.</p>

<h3>Qui tient le robinet ?</h3>
<p>Personne ne fixe seul le prix du pétrole, mais certains pays pèsent nettement plus que d’autres. L’<b>OPEP</b>, qui réunit de grands exportateurs, s’est associée à d’autres producteurs, dont la Russie, pour former l’OPEP+. Ensemble, ils décident de la quantité à produire, sachant que moins il y a de pétrole sur le marché, plus il se vend cher. On compare souvent cette entente à un cartel (voir <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a>). Son point faible est connu : quand le prix est élevé, chaque pays est tenté de produire discrètement un peu plus que promis.</p>
<p>Et la station du coin, profite-t-elle de la situation ? Plusieurs études, mais pas toutes, ont observé que les prix à la pompe montent vite quand le pétrole augmente et qu’ils redescendent lentement quand il baisse. Les économistes parlent joliment d’une « fusée » et d’une « plume ». Peut-être y a-t-il trop peu de concurrence entre stations voisines ; peut-être aussi comparons-nous moins les prix quand ils baissent, ce qui ne pousse personne à se presser. Quant à ceux qui habitent près d’une frontière, ils connaissent la parade, puisqu’il vaut parfois la peine de faire le plein dans le pays voisin.</p>

<h3>Ce que le prix ne dit pas</h3>
<p>Reste un coût que l’on ne voit pas sur le ticket. En brûlant, l’essence rejette du CO2, qui réchauffe le climat, et des gaz qui polluent l’air des villes. Or ce sont d’autres personnes qui en subissent les conséquences, sans avoir rien demandé. Les économistes appellent cela une <a href="#c-externalite">externalité</a> négative, et beaucoup d’entre eux proposent une taxe qui augmente avec la pollution, afin que chacun en tienne compte au moment de prendre le volant.</p>
<p>La Suisse n’est allée qu’à mi-chemin. Elle prélève bien une taxe sur le CO2, mais seulement sur le mazout et le gaz de chauffage ; pour l’essence, elle s’est contentée d’obliger les importateurs à financer des réductions d’émissions. Faut-il aller plus loin ? Ses partisans y voient le moyen le plus efficace de nous faire changer d’habitudes. Leurs adversaires rappellent qu’une telle taxe pèserait d’abord sur les ménages modestes et sur ceux qui vivent loin d’une gare, et pour qui la voiture n’est pas vraiment un choix.</p>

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
