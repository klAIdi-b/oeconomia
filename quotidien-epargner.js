/* Œconomia, l’économie du quotidien : épargner, les intérêts composés et le temps (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemples chiffrés fictifs ; plafond du pilier 3a inscrit dans DONNEES-A-RAFRAICHIR.txt. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  OEC.calculs = OEC.calculs || {};
  /* Versements mensuels, intérêts composés chaque mois, valeur finale exprimée aussi en francs d’aujourd’hui. */
  OEC.calculs.epargne = (el) => {
    el.innerHTML = `<p class="vq-t">Ce que deviennent des versements réguliers (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqeM">Versement chaque mois<output id="vqeM-o"></output></label><input type="range" id="vqeM" min="50" max="1000" step="50" value="200"></div>
        <div class="ctrl"><label for="vqeT">Rendement annuel<output id="vqeT-o"></output></label><input type="range" id="vqeT" min="0" max="7" step="0.5" value="3"></div>
        <div class="ctrl"><label for="vqeA">Durée<output id="vqeA-o"></output></label><input type="range" id="vqeA" min="5" max="45" step="5" value="40"></div>
        <div class="ctrl"><label for="vqeI">Inflation annuelle<output id="vqeI-o"></output></label><input type="range" id="vqeI" min="0" max="4" step="0.5" value="1"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Total versé</small><b id="vqeR1"></b></div>
        <div><small>Capital à la fin</small><b id="vqeR2"></b></div>
        <div><small>Dont intérêts</small><b id="vqeR3"></b></div>
        <div><small>En francs d’aujourd’hui</small><b id="vqeR4"></b></div>
      </div>
      <p class="vq-msg" id="vqeMsg"></p>`;
    const q = (s) => el.querySelector(s), M = q("#vqeM"), T = q("#vqeT"), A = q("#vqeA"), I = q("#vqeI");
    const pc = (x) => x.toLocaleString("fr-CH", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " %";
    const maj = () => {
      const m = +M.value, t = +T.value / 100, a = +A.value, inf = +I.value / 100, n = a * 12, r = t / 12;
      q("#vqeM-o").textContent = chf(m); q("#vqeT-o").textContent = pc(+T.value); q("#vqeA-o").textContent = a + " ans"; q("#vqeI-o").textContent = pc(+I.value);
      const verse = m * n, cap = r === 0 ? verse : m * (Math.pow(1 + r, n) - 1) / r, reel = cap / Math.pow(1 + inf, a);
      q("#vqeR1").textContent = chf(verse); q("#vqeR2").textContent = chf(cap); q("#vqeR3").textContent = chf(cap - verse); q("#vqeR4").textContent = chf(reel);
      q("#vqeMsg").textContent = t <= inf
        ? "Quand le rendement ne dépasse pas l’inflation, l’épargne ne gagne rien en pouvoir d’achat, et elle peut même en perdre."
        : `Les intérêts représentent ${Math.round((cap - verse) / cap * 100)} % du capital final. Plus la durée est longue, plus leur part grandit, car les intérêts produisent eux-mêmes des intérêts. En francs d’aujourd’hui, ce capital vaut moins, car les prix auront monté entre-temps.`;
    };
    [M, T, A, I].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["epargner"] = {
    auteurs: ["keynes", "friedman"],
    notions: ["taux-interet", "cout-opportunite", "paradoxe-epargne", "aversion-pertes"],
    liens: { questions: ["finance"], situations: ["credit", "mon-inflation", "impots"] },
    quiz: { theme: "monnaie", quiz: [
      { q: "Léa épargne 200 francs par mois pendant 40 ans, Marc 300 francs par mois pendant 30 ans, au même rendement de 3 %. Pourquoi Léa finit-elle avec davantage ?", o: ["Parce qu’elle a versé plus d’argent que Marc au total", "Parce que ses intérêts ont eu plus longtemps pour rapporter", "Parce que les petits versements reçoivent un taux d’intérêt plus élevé", "Parce que l’inflation touche moins l’épargne commencée tôt"], c: 1,
        e: "Léa a versé 96 000 francs, Marc 108 000 francs. Elle a donc versé moins, mais plus tôt. Avec les intérêts composés, les intérêts d’une année rapportent à leur tour des intérêts les années suivantes. Ces dix années de plus suffisent à compenser des versements plus faibles." },
      { q: "Un compte rapporte 0,5 % par an et l’inflation atteint 1,5 %. Que devient le pouvoir d’achat de l’argent placé ?", o: ["Il augmente de 0,5 % par an", "Il reste stable, car le capital ne baisse pas", "Il augmente de 2 % par an", "Il baisse d’environ 1 % par an"], c: 3,
        e: "Le rendement réel est à peu près égal au rendement nominal moins l’inflation, ici 0,5 − 1,5 = −1 %. Le nombre de francs sur le compte augmente, mais on peut acheter un peu moins de choses avec eux chaque année." },
      { q: "Selon la théorie du revenu permanent de Milton Friedman, comment un ménage réagit-il à une prime exceptionnelle versée une seule fois ?", o: ["Il en épargne une grande partie", "Il la dépense en entier dans le mois", "Il réduit son temps de travail l’année suivante", "Il emprunte davantage pour consommer encore plus"], c: 0,
        e: "Pour Friedman, la consommation dépend du revenu attendu sur une longue période, pas du revenu d’un mois. Une prime unique change peu ce revenu permanent. Le ménage en épargne donc une grande partie et la dépense peu à peu." },
      { q: "Pourquoi l’inscription automatique à un plan d’épargne, avec possibilité d’en sortir, augmente-t-elle fortement le nombre d’épargnants ?", o: ["Parce que la loi interdit d’en sortir la première année", "Parce que l’épargne y rapporte un taux garanti plus élevé", "Parce que beaucoup de gens gardent l’option choisie par défaut", "Parce que les salariés ne savent pas que le plan existe"], c: 2,
        e: "Les gens ont tendance à garder l’option par défaut, par inertie ou parce qu’ils la prennent pour une recommandation. Une étude de Brigitte Madrian et Dennis Shea, publiée en 2001, l’a mesuré sur un plan d’épargne d’entreprise. Avec l’inscription automatique, la participation des nouveaux salariés est passée d’un peu plus d’un tiers à plus de 85 %." },
      { q: "Que décrit le paradoxe de l’épargne de Keynes ?", o: ["Épargner rapporte moins quand les taux d’intérêt montent fortement", "Si tous épargnent plus en même temps, l’épargne totale peut ne pas augmenter", "Les ménages pauvres épargnent une plus grande part de leur revenu que les riches", "L’épargne d’un ménage diminue quand son revenu augmente avec l’âge"], c: 1,
        e: "Ce qui est sage pour un ménage ne l’est pas forcément pour toute l’économie. Si tous réduisent leurs dépenses en même temps, les entreprises vendent moins, produisent moins et versent moins de revenus. Les revenus baissent, et l’épargne totale peut finir par ne pas augmenter." }
    ] },
    html: `
<h3>Dix ans d’avance</h3>
<p>À 25 ans, Léa commence à mettre 200 francs de côté chaque mois. Marc, lui, attend ses 35 ans, mais verse 300 francs par mois. Tous deux s’arrêtent à 65 ans, et leur argent rapporte le même 3 % par an. Au total, Marc a versé davantage, 108 000 francs contre 96 000. Pourtant, à l’arrivée, Léa dispose d’environ 185 000 francs, et Marc d’environ 175 000. Ce n’est pas le montant qui fait la différence, c’est le temps.</p>
${table(["", "Versement mensuel", "Durée", "Total versé", "Capital à 65 ans"], [["Léa", "200 fr.", "40 ans", "96 000 fr.", "environ 185 000 fr."], ["Marc", "300 fr.", "30 ans", "108 000 fr.", "environ 175 000 fr."]])}
<p>Exemple fictif, rendement constant de 3 % par an, intérêts ajoutés chaque mois, sans frais ni impôts.</p>

<h3>Les intérêts composés</h3>
<p>Quand l’argent placé rapporte des intérêts et que ces intérêts restent placés, ils rapportent à leur tour des intérêts l’année suivante. Ce sont les <b>intérêts composés</b>, qui font grossir l’épargne comme une boule de neige qui roule. La première année, l’effet est minime. Au bout de plusieurs décennies, il devient considérable. Dans l’exemple, près de la moitié du capital de Léa vient des intérêts, et non de ses versements.</p>
<p>Une règle simple donne un ordre de grandeur. En divisant 72 par le taux de rendement annuel, on obtient à peu près le nombre d’années qu’il faut pour doubler un capital. À 3 %, il faut environ 24 ans, et à 6 %, environ 12 ans. Doubler le rendement divise donc à peu près par deux le temps d’attente.</p>
<div class="vq-calc" data-calc="epargne"><p>Le calculateur demande JavaScript. Capital final = versement mensuel × ((1 + taux mensuel) puissance nombre de mois − 1) ÷ taux mensuel. Pour le ramener en francs d’aujourd’hui, on le divise par (1 + inflation) puissance nombre d’années.</p></div>

<h3>Le rendement réel</h3>
<p>Un rendement de 3 % n’enrichit pas de 3 % si les prix montent en même temps. Ce qui compte, c’est le <b>rendement réel</b>, à peu près égal au rendement affiché, dit nominal, moins l’inflation. Un compte qui rapporte 0,5 % quand les prix montent de 1,5 % fait ainsi perdre environ 1 % de pouvoir d’achat par an. Le solde augmente, mais on peut acheter un peu moins de choses avec cet argent chaque année (voir la situation <a href="#vq-mon-inflation">sur l’inflation</a>).</p>
<p>Les placements qui promettent davantage comportent en général plus de risque. Une action peut rapporter beaucoup sur une longue période, mais aussi perdre une grande partie de sa valeur en quelques mois. Un placement réunit rarement à la fois la sécurité, le rendement et la disponibilité de l’argent, et l’arbitrage entre les trois dépend de la situation de chacun. Cette fiche décrit des mécanismes et ne donne pas de conseil de placement.</p>

<h3>Pourquoi épargner, et pourquoi c’est difficile</h3>
<p>Épargner, c’est renoncer à consommer aujourd’hui pour consommer plus tard. Ce renoncement a un prix, le <a href="#c-cout-opportunite">coût d’opportunité</a> de ce qu’on aurait pu acheter. Pourquoi l’accepter ? Les économistes avancent deux grandes raisons.</p>
<p>La première est de <b>lisser sa consommation</b> au fil de la vie. Selon la théorie du revenu permanent de <a href="#eco-friedman">Milton Friedman</a> (1957), les ménages règlent leurs dépenses sur le revenu qu’ils attendent à long terme plutôt que sur celui du mois. Ils mettent de côté dans les années où ils gagnent bien, puis puisent dans cette réserve à la retraite. La seconde raison est la <b>précaution</b>, pour faire face à une perte d’emploi, une maladie ou une grosse réparation.</p>
<p>En pratique, beaucoup de gens épargnent moins qu’ils ne le souhaitent eux-mêmes. La récompense est lointaine, alors que la dépense se fait tout de suite, et l’esprit humain accorde un poids excessif au présent.</p>
<p>Les économistes du comportement ont montré que la façon de présenter le choix compte beaucoup. Quand les salariés sont inscrits d’office à un plan d’épargne, tout en gardant la possibilité d’en sortir, la participation augmente fortement. On parle d’<b>inscription automatique</b>. Le programme « Save More Tomorrow » (épargner plus demain), décrit par Richard Thaler et Shlomo Benartzi dans un article de 2004, engage les salariés à épargner une part de leurs futures augmentations de salaire. L’effort d’épargne arrive ainsi en même temps que la hausse, et ils ne voient jamais leur revenu baisser, ce qui ménage leur <a href="#c-aversion-pertes">aversion aux pertes</a>.</p>

<h3>En Suisse, les trois piliers</h3>
<p>La prévoyance vieillesse suisse repose sur trois piliers. Le premier, l’assurance-vieillesse et survivants (AVS), est obligatoire. Il est financé surtout par les cotisations des actifs, et aussi par la Confédération et la taxe sur la valeur ajoutée (TVA). Le deuxième, la prévoyance professionnelle, est une épargne obligatoire pour la plupart des salariés, gérée par les caisses de pension. Le troisième, enfin, relève de l’épargne individuelle.</p>
<p>Au sein de ce troisième pilier, l’État encourage le <b>pilier 3a</b>. Les versements se déduisent du revenu imposable, dans la limite d’un plafond (voir la situation <a href="#vq-impots">sur les impôts</a>). Pour un salarié affilié à une caisse de pension, ce plafond est de 7 258 francs par an en 2026 et de 7 373 francs dès 2027. En contrepartie, l’argent est bloqué, en principe jusqu’à cinq ans avant l’âge de la retraite, sauf exceptions comme l’achat d’un logement ou le départ à l’étranger. Ailleurs, des dispositifs comparables existent, comme le plan d’épargne retraite en France ou les comptes 401(k) aux États-Unis.</p>

<h3>Quand tout le monde épargne en même temps</h3>
<p>Ce qui est sage pour un ménage ne l’est pas forcément pour l’économie entière. <a href="#eco-keynes">John Maynard Keynes</a> a donné toute sa force à une idée plus ancienne, le <a href="#c-paradoxe-epargne">paradoxe de l’épargne</a>. Si tous les ménages se mettent à épargner davantage en même temps, par exemple par crainte d’une crise, ils dépensent moins. Les entreprises vendent donc moins, produisent moins et embauchent moins. Les revenus baissent, et au bout de la chaîne, l’épargne totale peut ne pas augmenter.</p>
<p>Tous les économistes ne voient pas les choses ainsi. Pour d’autres, une épargne plus forte fait baisser les taux d’intérêt et finance davantage d’investissement. L’effet décrit par Keynes joue surtout en période de crise, quand les taux sont déjà très bas.</p>
<p>À l’inverse, emprunter revient à consommer aujourd’hui un revenu futur. C’est l’image en miroir de l’épargne, avec des intérêts à payer au lieu d’en recevoir (voir la situation <a href="#vq-credit">sur le crédit</a>).</p>

<h3>Sources</h3>
<ul>
<li>Milton Friedman, <i>A Theory of the Consumption Function</i>, Princeton University Press, 1957.</li>
<li>Brigitte C. Madrian et Dennis F. Shea, « The Power of Suggestion: Inertia in 401(k) Participation and Savings Behavior », <i>Quarterly Journal of Economics</i>, 116 (4), 2001.</li>
<li>Richard H. Thaler et Shlomo Benartzi, « Save More Tomorrow: Using Behavioral Economics to Increase Employee Saving », <i>Journal of Political Economy</i>, 112 (S1), 2004.</li>
<li>John Maynard Keynes, <i>Théorie générale de l’emploi, de l’intérêt et de la monnaie</i>, 1936.</li>
<li>Office fédéral des assurances sociales, montants limites du pilier 3a.</li>
</ul>

${retenir([
  "Avec les intérêts composés, les intérêts produisent eux-mêmes des intérêts. Le temps compte souvent plus que le montant versé.",
  "Ce qui compte est le rendement réel, à peu près le rendement affiché moins l’inflation.",
  "Un rendement plus élevé va en général avec plus de risque.",
  "On épargne pour lisser sa consommation au fil de la vie et par précaution. L’inscription par défaut aide beaucoup de gens à épargner.",
  "En Suisse, la prévoyance repose sur trois piliers. Le pilier 3a est déductible des impôts mais bloqué en principe jusqu’à cinq ans avant l’âge de la retraite, sauf exceptions.",
  "Si tout le monde épargne en même temps, la demande baisse. C’est le paradoxe de l’épargne de Keynes."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-aversion-pertes">aversion aux pertes</a> et <a href="#c-paradoxe-epargne">paradoxe de l’épargne</a>, et les situations <a href="#vq-credit">sur le crédit</a>, <a href="#vq-mon-inflation">sur l’inflation</a> et <a href="#vq-impots">sur les impôts</a>.`)}
`
  };
})();
