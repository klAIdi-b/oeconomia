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
        ? `Le taux du marché atteint ici le taux théorique de la banque. Le coût réel est d’environ ${chf(cout / 12)} par mois, et la banque demande un revenu d’au moins ${chf(revenu)} par an.`
        : `Le coût réel est d’environ ${chf(cout / 12)} par mois, à comparer au loyer d’un logement semblable. Mais la banque fait ses calculs comme si le taux était de 5 %, et elle demande un revenu d’au moins ${chf(revenu)} par an.`;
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
        e: "Une hypothèque court souvent sur des décennies, et les taux peuvent remonter entre-temps, comme au début des années 1990 ou en 2022. Le taux théorique sert donc de marge de sécurité. Il réduit le risque que des propriétaires ne puissent plus payer, ce qui protège aussi les banques et la stabilité financière." },
      { q: "Pourquoi l’amortissement d’une hypothèque n’est-il pas vraiment un coût pour le propriétaire ?", o: ["Parce que la banque le rembourse à la fin du prêt", "Parce qu’il est entièrement déductible des impôts", "Parce qu’il réduit la dette, ce qui revient à épargner", "Parce qu’il remplace les frais d’entretien"], c: 2,
        e: "Amortir, c’est rembourser une partie de la dette. Le propriétaire paie, mais sa dette baisse d’autant et la part du logement qui lui appartient augmente. C’est une épargne forcée. Les vrais coûts sont les intérêts, l’entretien et le rendement que les fonds propres auraient pu rapporter ailleurs." },
      { q: "Que représente le « coût d’opportunité » des fonds propres investis dans un logement ?", o: ["Les frais de notaire et du registre foncier", "Ce que cet argent aurait rapporté ailleurs", "La perte de valeur du logement avec le temps", "Les impôts payés sur la fortune immobilière"], c: 1,
        e: "Les 200 000 francs versés comme fonds propres ne rapportent plus d’intérêts ailleurs. Ce rendement perdu est un coût bien réel, même s’il n’apparaît sur aucune facture. Le locataire qui garde son épargne placée échappe à ce coût, mais il paie un loyer." },
      { q: "Qu’est-ce que la valeur locative en Suisse ?", o: ["Le loyer maximal qu’un bailleur peut demander", "La valeur du logement retenue par la banque pour le prêt", "Le prix moyen des loyers dans la commune du logement", "Un revenu fictif imposé au propriétaire occupant"], c: 3,
        e: "Le propriétaire qui habite son logement ne paie pas de loyer. Le fisc considère qu’il en tire un avantage, et l’impose sur un loyer fictif, la valeur locative. En contrepartie, il peut déduire ses intérêts et ses frais d’entretien. Sa suppression a été acceptée en votation le 28 septembre 2025, avec la fin de la plupart de ces déductions, et entrera en vigueur en 2029." },
      { q: "Pourquoi une baisse des taux d’intérêt fait-elle souvent monter les prix des logements ?", o: ["Parce que les constructeurs paient moins de salaires sur les chantiers", "Parce que les acheteurs peuvent emprunter davantage", "Parce que la baisse des taux réduit le nombre de logements", "Parce que les loyers baissent en même temps que les taux"], c: 1,
        e: "Avec des taux bas, la même mensualité permet d’emprunter davantage. Les acheteurs peuvent donc offrir plus, et comme l’offre de logements augmente lentement, les prix montent. C’est l’un des canaux par lesquels la politique monétaire touche l’économie réelle." }
    ] },
    html: `
<h3>Le rêve de la propriété</h3>
<p>Un couple paie 2 800 francs par mois pour un appartement de quatre pièces, et un appartement semblable est à vendre pour un million de francs. Avec les taux d’intérêt actuels, les mensualités d’une hypothèque, le prêt garanti par le logement, paraîtraient à peine différentes du loyer. Alors pourquoi continuer à « payer pour rien » ? La question revient dans beaucoup de ménages, et y répondre oblige à faire le tri entre ce qui coûte vraiment, ce qui est une épargne et ce qui relève du risque.</p>
<p>La Suisse reste un pays de locataires. Selon l’Office fédéral de la statistique, environ 36 % des logements sont occupés par leur propriétaire (2024), une des parts les plus faibles d’Europe. En Espagne ou en Italie, selon Eurostat, la proportion dépasse 70 %, près du double. Les prix élevés du sol, les règles bancaires et un droit du bail protecteur expliquent en partie cet écart.</p>

<h3>Ce que coûte vraiment un logement à soi</h3>
<p>Le propriétaire ne paie pas de loyer, mais il supporte d’autres coûts, dont certains n’apparaissent sur aucune facture. Reprenons l’appartement à un million, dans un exemple fictif. L’acheteur apporte 20 % de fonds propres, c’est-à-dire de l’argent à lui, et emprunte les 800 000 francs restants à 1,75 %. Ses coûts annuels se décomposent ainsi.</p>
${table(["Poste", "Par an", "Coût ou épargne ?"], [["Intérêts de l’hypothèque (1,75 % de 800 000 fr.)", "14 000 fr.", "coût"], ["Entretien et réparations (environ 1 % du prix)", "10 000 fr.", "coût"], ["Rendement perdu sur les 200 000 fr. de fonds propres (2 %)", "4 000 fr.", "coût"], ["Amortissement (remboursement d’une partie de la dette jusqu’aux deux tiers du prix en 15 ans)", "8 889 fr.", "épargne"]])}
<p>Le coût réel atteint environ 28 000 francs par an, soit quelque 2 330 francs par mois, près de 500 francs de moins que le loyer. L’amortissement ne figure pas dans ce total, car ce n’est pas un coût. Il rembourse la dette et augmente la part du logement qui appartient au propriétaire, un peu comme un versement sur un compte d’épargne. Le rendement perdu sur les fonds propres, à l’inverse, est un coût invisible, un <a href="#c-cout-opportunite">coût d’opportunité</a>, puisque l’argent placé dans les murs ne rapporte plus d’intérêts ailleurs. À cela s’ajoutent encore les frais d’achat, payés une seule fois, et chaque année les impôts liés au logement.</p>
<div class="vq-calc" data-calc="acheterlouer"><p>Le calculateur demande JavaScript. Coût annuel = hypothèque × taux + 1 % du prix + fonds propres × rendement perdu. Revenu exigé = 3 × (hypothèque × 5 % + 1 % du prix + amortissement).</p></div>

<h3>Les règles des banques suisses</h3>
<p>Avant de prêter, la banque pose deux conditions. La première porte sur les <b>fonds propres</b>, en général au moins 20 % du prix, dont au moins 10 % qui ne viennent pas de la caisse de pension. Le reste peut provenir de l’avoir de prévoyance professionnelle, le 2e pilier, c’est-à-dire l’épargne retraite accumulée dans la caisse de pension de l’employeur, que l’acheteur retire ou met en gage. Pour un appartement à un million, il faut donc réunir 200 000 francs.</p>
<p>La seconde condition porte sur la <b>capacité financière</b>. La banque calcule les charges comme si le taux d’intérêt était de 5 %, quel que soit le taux effectivement payé, puis y ajoute l’entretien et l’amortissement. Ces charges théoriques ne doivent pas dépasser un tiers du revenu brut. Dans l’exemple, elles atteignent près de 59 000 francs par an, ce qui exige un revenu d’environ 177 000 francs. Beaucoup de ménages capables d’assumer le coût réel n’obtiennent donc pas le prêt.</p>
<p>Ce taux théorique sert de marge de sécurité. Une hypothèque dure des décennies, et les taux peuvent remonter fortement, comme au début des années 1990, quand une crise immobilière a frappé la Suisse, ou en 2022. La règle protège ainsi les ménages, les banques et, au-delà, la stabilité de l’ensemble du système financier.</p>

<h3>Le rôle des taux d’intérêt</h3>
<p>Le prix des logements suit de près les taux d’intérêt. Quand les taux baissent, la même mensualité permet d’emprunter davantage. Les acheteurs peuvent donc offrir plus, et comme on ne construit pas de nouveaux logements du jour au lendemain, les prix montent. C’est l’un des canaux par lesquels la <a href="#c-politique-monetaire">politique monétaire</a> de la Banque nationale suisse touche la vie quotidienne. Les longues années de taux très bas, de 2015 à 2022, ont ainsi accompagné une forte hausse des prix de la propriété.</p>
<p>Comme pour les loyers, une grande partie de la valeur tient au terrain. Un appartement bien situé vaut cher parce que le sol est rare là où tout le monde veut habiter. Cette part de la valeur, due à la seule rareté du sol, est ce que les économistes appellent une <a href="#c-rente">rente</a>, au sens de <a href="#eco-ricardo">David Ricardo</a> (voir la situation <a href="#vq-loyer">sur le loyer</a>).</p>

<h3>La valeur locative, une particularité suisse</h3>
<p>Le propriétaire qui habite son logement ne paie pas de loyer, mais le fisc suisse considère qu’il en tire un avantage. Il l’impose donc sur un loyer fictif, la <b>valeur locative</b>, en général inférieur au loyer du marché. En contrepartie, il peut déduire ses intérêts hypothécaires et ses frais d’entretien. Comme chaque franc d’intérêt payé réduit le revenu imposable, ce système a longtemps poussé à garder une dette élevée plutôt qu’à la rembourser.</p>
<p>Le 28 septembre 2025, le peuple et les cantons ont tourné la page. Par 57,7 % de oui, ils ont accepté la suppression de la valeur locative pour les résidences principales et secondaires, avec la fin de la plupart des déductions. Les personnes qui achètent un premier logement pourront encore déduire une partie de leurs intérêts pendant quelques années. Le Conseil fédéral a fixé l’entrée en vigueur au 1er janvier 2029, pour laisser aux cantons le temps de s’organiser (voir la situation <a href="#vq-impots">sur les impôts</a>).</p>

<h3>Au-delà des chiffres</h3>
<p>La comparaison ne se résume pas au coût mensuel. Le propriétaire gagne de la sécurité, puisqu’il ne peut pas recevoir de congé, et la liberté d’aménager son logement. En échange, il prend un risque, celui d’une baisse des prix ou d’une hausse des taux, et il perd en mobilité, car vendre prend du temps et coûte cher. Le locataire garde son épargne disponible et diversifiée, mais il dépend de son bailleur. Ce qui est une bonne affaire pour l’un ne l’est pas forcément pour l’autre. Cette fiche décrit des mécanismes et ne remplace pas un calcul personnel.</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral de la statistique, statistique des bâtiments et des logements, propriétaires et locataires.</li>
<li>Association suisse des banquiers, directives relatives aux exigences minimales pour les financements hypothécaires.</li>
<li>Chancellerie fédérale, votation populaire du 28 septembre 2025 sur l’imposition de la propriété du logement.</li>
<li>Banque nationale suisse, rapports sur la stabilité financière.</li>
<li>David Ricardo, <i>Des principes de l’économie politique et de l’impôt</i>, 1817, chap. II.</li>
</ul>

${retenir([
  "Le coût réel d’un logement à soi comprend les intérêts, l’entretien et le rendement perdu sur les fonds propres. L’amortissement est une épargne.",
  "En Suisse, il faut en général 20 % de fonds propres, et la banque calcule les charges avec un taux théorique de 5 %.",
  "Ces règles protègent contre une remontée des taux, mais excluent de la propriété beaucoup de ménages capables de payer le coût réel.",
  "Les taux bas font monter les prix des logements, car ils augmentent ce que les acheteurs peuvent emprunter.",
  "La suppression de la valeur locative a été acceptée en 2025, avec la fin de la plupart des déductions."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-rente">rente</a> et <a href="#c-politique-monetaire">politique monétaire</a>, et les situations <a href="#vq-loyer">sur le loyer</a>, <a href="#vq-epargner">sur l’épargne</a> et <a href="#vq-impots">sur les impôts</a>.`)}
`
  };
})();
