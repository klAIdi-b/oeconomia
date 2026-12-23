/* Œconomia, l’économie du quotidien : acheter son logement ou rester locataire (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif ; règles bancaires suisses usuelles et valeur locative inscrites dans DONNEES-A-RAFRAICHIR.txt. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  OEC.calculs = OEC.calculs || {};
  /* Coût annuel d’un propriétaire : intérêts, entretien (1 % du prix) et rendement perdu sur les fonds propres. L’amortissement est une épargne, pas un coût.
     Capacité financière selon la pratique bancaire suisse : intérêt théorique de 5 %, entretien 1 %, amortissement jusqu’aux deux tiers en 15 ans, au plus un tiers du revenu brut. */
  OEC.calculs.acheterlouer = (el) => {
    el.innerHTML = `<p class="vq-t">Propriétaire ou locataire ? (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqhP">Prix du logement<output id="vqhP-o"></output></label><input type="range" id="vqhP" min="400000" max="2000000" step="50000" value="1000000"></div>
        <div class="ctrl"><label for="vqhF">Fonds propres<output id="vqhF-o"></output></label><input type="range" id="vqhF" min="20" max="60" step="5" value="20"></div>
        <div class="ctrl"><label for="vqhT">Taux hypothécaire<output id="vqhT-o"></output></label><input type="range" id="vqhT" min="0.5" max="5" step="0.25" value="1.75"></div>
        <div class="ctrl"><label for="vqhR">Rendement perdu sur les fonds propres<output id="vqhR-o"></output></label><input type="range" id="vqhR" min="0" max="5" step="0.5" value="2"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Coût mensuel du propriétaire</small><b id="vqhR1"></b></div>
        <div><small>En plus, épargne forcée (amortissement)</small><b id="vqhR2"></b></div>
        <div><small>Revenu brut exigé par la banque</small><b id="vqhR3"></b></div>
      </div>
      <p class="vq-msg" id="vqhMsg"></p>`;
    const q = (s) => el.querySelector(s), P = q("#vqhP"), F = q("#vqhF"), T = q("#vqhT"), R = q("#vqhR");
    const pc = (x) => x.toLocaleString("fr-CH", { maximumFractionDigits: 2 }) + " %";
    const maj = () => {
      const p = +P.value, f = +F.value / 100, t = +T.value / 100, r = +R.value / 100, h = p * (1 - f);
      q("#vqhP-o").textContent = chf(p); q("#vqhF-o").textContent = Math.round(f * 100) + " %"; q("#vqhT-o").textContent = pc(+T.value); q("#vqhR-o").textContent = pc(+R.value);
      const amort = Math.max(0, h - p * 2 / 3) / 15, cout = h * t + p * 0.01 + p * f * r, revenu = (h * 0.05 + p * 0.01 + amort) * 3;
      q("#vqhR1").textContent = chf(cout / 12); q("#vqhR2").textContent = chf(amort / 12); q("#vqhR3").textContent = chf(revenu);
      q("#vqhMsg").textContent = t >= 0.05
        ? `Ici, vous payez vraiment le taux que la banque utilise dans ses calculs. Le logement vous coûte environ ${chf(cout / 12)} par mois, et la banque vous demande de gagner au moins ${chf(revenu)} par an.`
        : `Le logement vous coûte environ ${chf(cout / 12)} par mois. Comparez avec le loyer d’un logement semblable. Mais la banque calcule comme si le taux était de 5 %, et elle vous demande de gagner au moins ${chf(revenu)} par an.`;
    };
    [P, F, T, R].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["acheter-louer"] = {
    auteurs: ["ricardo"],
    notions: ["taux-interet", "cout-opportunite", "rente", "politique-monetaire"],
    liens: { questions: ["logement"], situations: ["loyer", "epargner", "impots"] },
    quiz: { theme: "finance", quiz: [
      { q: "Pourquoi les banques suisses calculent-elles la capacité financière avec un taux théorique de 5 % alors que les taux réels sont plus bas ?", o: ["Pour s’assurer que l’acheteur pourra payer si les taux remontent", "Parce que la loi fixe le taux hypothécaire à 5 %", "Pour augmenter le montant que l’acheteur peut emprunter", "Parce que les taux du marché ont été de 5 % en moyenne depuis 2000"], c: 0,
        e: "Une hypothèque dure souvent des dizaines d’années, et les taux peuvent remonter, comme au début des années 1990 ou en 2022. La banque veut être sûre que l’acheteur pourra encore payer. Elle se protège aussi elle-même, et tout le système financier avec elle." },
      { q: "Pourquoi l’amortissement d’une hypothèque n’est-il pas vraiment un coût pour le propriétaire ?", o: ["Parce que la banque le rembourse à la fin du prêt", "Parce qu’il est entièrement déductible des impôts", "Parce qu’il réduit la dette, ce qui revient à épargner", "Parce qu’il remplace les frais d’entretien"], c: 2,
        e: "Amortir, c’est rembourser une partie de la dette. Le propriétaire paie, mais il doit moins d’argent ensuite, et une plus grande partie du logement lui appartient. C’est une façon d’épargner. Les vrais coûts sont les intérêts, l’entretien et ce que ses fonds propres auraient rapporté ailleurs." },
      { q: "Que représente le « coût d’opportunité » des fonds propres investis dans un logement ?", o: ["Les frais de notaire et du registre foncier", "Ce que cet argent aurait rapporté ailleurs", "La perte de valeur du logement avec le temps", "Les impôts payés sur la fortune immobilière"], c: 1,
        e: "Les 200 000 francs mis dans le logement ne rapportent plus rien ailleurs. On ne reçoit pas de facture pour cela, mais c’est bien de l’argent en moins. Un locataire peut laisser son épargne sur un placement, mais il paie un loyer." },
      { q: "Qu’est-ce que la valeur locative en Suisse ?", o: ["Le loyer maximal qu’un bailleur peut demander", "La valeur du logement retenue par la banque pour le prêt", "Le prix moyen des loyers dans la commune du logement", "Un revenu fictif imposé au propriétaire occupant"], c: 3,
        e: "Le propriétaire qui habite son logement ne paie pas de loyer. Le fisc considère qu’il en tire un avantage, et l’impose sur un loyer fictif, la valeur locative. En contrepartie, il peut déduire ses intérêts et ses frais d’entretien. Sa suppression a été acceptée en votation le 28 septembre 2025, avec la fin de la plupart de ces déductions, et entrera en vigueur en 2029." },
      { q: "Pourquoi une baisse des taux d’intérêt fait-elle souvent monter les prix des logements ?", o: ["Parce que les constructeurs paient moins de salaires sur les chantiers", "Parce que les acheteurs peuvent emprunter davantage", "Parce que la baisse des taux réduit le nombre de logements", "Parce que les loyers baissent en même temps que les taux"], c: 1,
        e: "Quand les taux baissent, on peut emprunter davantage avec la même mensualité. Les acheteurs proposent donc des prix plus élevés. Comme on ne construit pas de nouveaux logements en quelques semaines, les prix montent." }
    ] },
    html: `
<h3>« Payer un loyer, c’est jeter son argent »</h3>
<p>Vous payez 2800 francs par mois pour un appartement de quatre pièces, et un logement semblable est à vendre dans le quartier pour un million de francs. Avec les taux d’intérêt actuels, une hypothèque ne coûterait pas beaucoup plus. L’idée de « payer pour rien » devient alors difficile à supporter. Avant de se décider, il faut pourtant séparer ce qui coûte vraiment, ce qui est une épargne et ce qui est un risque.</p>
<p>En Suisse, la plupart des gens restent locataires. En 2024, les propriétaires habitaient environ 36 % des logements, l’un des chiffres les plus bas d’Europe, alors qu’il dépasse 70 % en Espagne ou en Italie. Les terrains y sont chers, les banques exigeantes, et les locataires assez bien protégés.</p>

<h3>Ce que coûte vraiment un logement à soi</h3>
<p>Reprenons l’appartement à un million, dans un exemple imaginaire. L’acheteur apporte 200 000 francs, que l’on appelle les <b>fonds propres</b>, et la banque lui prête les 800 000 francs restants à 1,75 %.</p>
${table(["Poste", "Par an", "Coût ou épargne ?"], [["Intérêts de l’hypothèque (1,75 % de 800 000 fr.)", "14 000 fr.", "coût"], ["Entretien et réparations (environ 1 % du prix)", "10 000 fr.", "coût"], ["Rendement perdu sur les 200 000 fr. de fonds propres (2 %)", "4 000 fr.", "coût"], ["Amortissement (remboursement d’une partie de la dette jusqu’aux deux tiers du prix en 15 ans)", "8 889 fr.", "épargne"]])}
<p>Les trois premières lignes sont de vrais coûts. Elles représentent environ 28 000 francs par an, soit 2330 francs par mois, près de 500 francs de moins que le loyer. La troisième surprend souvent, parce que personne n’envoie de facture pour elle. Mais les 200 000 francs auraient rapporté quelque chose s’ils étaient restés sur un placement, et en achetant, on y renonce (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>).</p>
<p>La dernière ligne est différente, car l’<b>amortissement</b> rembourse la dette. L’argent quitte le compte, mais une plus grande partie du logement vous appartient ensuite, si bien qu’il s’agit d’une façon d’épargner. Il faut encore ajouter les frais d’achat, payés une seule fois, et les impôts liés au logement.</p>
<div class="vq-calc" data-calc="acheterlouer"><p>Le calculateur demande JavaScript. Coût annuel = hypothèque × taux + 1 % du prix + fonds propres × rendement perdu. Revenu exigé = 3 × (hypothèque × 5 % + 1 % du prix + amortissement).</p></div>

<h3>Pourquoi la banque peut-elle dire non ?</h3>
<p>Elle pose deux conditions. La première concerne l’épargne, puisqu’il faut en général apporter au moins 20 % du prix. La moitié de cette somme peut venir du 2e pilier, c’est-à-dire de l’argent que la caisse de pension met de côté pour la retraite. Le reste, au moins 10 % du prix, doit venir d’ailleurs.</p>
<p>La seconde concerne le revenu, et c’est souvent là que tout s’arrête. La banque ne calcule pas avec le vrai taux de 1,75 %, mais comme s’il fallait payer 5 %. Elle ajoute l’entretien et l’amortissement, et le total ne doit pas dépasser un tiers du revenu brut. Pour notre appartement, elle arrive à près de 59 000 francs par an, ce qui suppose de gagner environ 177 000 francs.</p>
<p>Cela paraît injuste quand on paie déjà un loyer plus élevé sans problème. Mais une hypothèque dure des dizaines d’années, et les taux peuvent remonter, comme en 2022 ou au début des années 1990, quand la Suisse a connu une crise immobilière. La banque veut être sûre que l’on pourra encore payer à ce moment-là, et elle se protège aussi elle-même.</p>

<h3>Pourquoi les prix ont-ils tant monté ?</h3>
<p>Quand les taux baissent, la même mensualité permet d’emprunter davantage. Comme tous les acheteurs sont dans le même cas, chacun propose un prix plus élevé, alors que le nombre de logements ne change presque pas. Les prix montent donc, et c’est ce qui s’est passé entre 2015 et 2022, quand les taux étaient très bas. Les décisions de la Banque nationale ont ainsi un effet jusque dans la recherche d’un appartement (voir <a href="#c-politique-monetaire">la politique monétaire</a> et <a href="#c-taux-interet">le taux d’intérêt</a>).</p>
<p>On paie aussi l’emplacement, car il reste peu de terrains libres là où tout le monde veut habiter. <a href="#eco-ricardo">David Ricardo</a> appelait <a href="#c-rente">rente</a> ce que rapporte un terrain rare, sans effort de son propriétaire (voir <a href="#vq-loyer">le loyer</a>).</p>

<h3>La valeur locative, une particularité suisse</h3>
<p>Une personne qui habite son propre logement ne paie pas de loyer, ce que le fisc considère comme un avantage. Il ajoute donc à son revenu un loyer qu’elle n’a jamais reçu, la <b>valeur locative</b>. En échange, elle peut déduire ses intérêts et ses frais d’entretien. Ce système a eu un effet étrange, puisque plus on avait de dettes, plus on pouvait déduire d’intérêts. Beaucoup de propriétaires avaient donc peu de raisons de rembourser.</p>
<p>Il va disparaître. Le 28 septembre 2025, 57,7 % des votants ont accepté de le supprimer, avec la plupart des déductions, et le changement est prévu pour le 1er janvier 2029. Les personnes qui achètent leur premier logement pourront encore déduire une partie de leurs intérêts pendant quelques années (voir <a href="#vq-impots">payer ses impôts</a>).</p>

<h3>Alors, acheter ou louer ?</h3>
<p>Le prix par mois ne suffit pas pour décider. Quand on est propriétaire, personne ne peut vous donner votre congé, et l’on peut abattre un mur ou changer la cuisine. Mais les prix peuvent baisser, les taux peuvent monter, et une revente demande du temps et de l’argent. Un locataire part plus facilement et garde son épargne disponible, sans avoir à payer la nouvelle chaudière quand l’ancienne lâche. En revanche, il dépend des décisions de son propriétaire.</p>
<p>Une famille qui veut rester vingt ans au même endroit et une personne qui changera peut-être de ville dans deux ans ne feront donc pas le même choix. Cette page aide à comprendre les chiffres et ne remplace pas un calcul personnel.</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral de la statistique, statistique des bâtiments et des logements, propriétaires et locataires.</li>
<li>Association suisse des banquiers, directives relatives aux exigences minimales pour les financements hypothécaires.</li>
<li>Chancellerie fédérale, votation populaire du 28 septembre 2025 sur l’imposition de la propriété du logement.</li>
<li>Banque nationale suisse, rapports sur la stabilité financière.</li>
<li>David Ricardo, <i>Des principes de l’économie politique et de l’impôt</i>, 1817, chap. II.</li>
</ul>

${retenir([
  "Un logement à soi coûte des intérêts, de l’entretien et ce que votre épargne aurait rapporté ailleurs. Rembourser sa dette est une épargne.",
  "En Suisse, il faut en général apporter 20 % du prix. La banque calcule ensuite comme si le taux était de 5 %.",
  "Cette règle évite des problèmes quand les taux montent. Mais elle empêche d’acheter beaucoup de gens qui pourraient payer aujourd’hui.",
  "Quand les taux baissent, chacun peut emprunter davantage, et les prix des logements montent.",
  "La valeur locative doit disparaître en 2029, avec la plupart des déductions."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-rente">rente</a> et <a href="#c-politique-monetaire">politique monétaire</a>, et les situations <a href="#vq-loyer">sur le loyer</a>, <a href="#vq-epargner">sur l’épargne</a> et <a href="#vq-impots">sur les impôts</a>.`)}
`
  };
})();
