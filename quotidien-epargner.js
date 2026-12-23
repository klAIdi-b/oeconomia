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
        ? "Les prix montent au moins aussi vite que votre épargne. Vous avez plus de francs, mais vous ne pouvez pas acheter plus de choses."
        : `À la fin, ${Math.round((cap - verse) / cap * 100)} % de votre argent vient des intérêts. Plus vous attendez, plus cette part grandit. En francs d’aujourd’hui, la somme est plus petite, car les prix auront monté entre-temps.`;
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
        e: "Léa a versé 96 000 francs et Marc 108 000. Mais elle a commencé dix ans plus tôt. Les intérêts qu’elle a reçus ont eux-mêmes rapporté des intérêts pendant plus longtemps, et cela a suffi pour dépasser Marc." },
      { q: "Un compte rapporte 0,5 % par an et l’inflation atteint 1,5 %. Que devient le pouvoir d’achat de l’argent placé ?", o: ["Il augmente de 0,5 % par an", "Il reste stable, car le capital ne baisse pas", "Il augmente de 2 % par an", "Il baisse d’environ 1 % par an"], c: 3,
        e: "Le rendement réel est à peu près égal au rendement nominal moins l’inflation, ici 0,5 − 1,5 = −1 %. Le nombre de francs sur le compte augmente, mais on peut acheter un peu moins de choses avec eux chaque année." },
      { q: "Selon la théorie du revenu permanent de Milton Friedman, comment un ménage réagit-il à une prime exceptionnelle versée une seule fois ?", o: ["Il en épargne une grande partie", "Il la dépense en entier dans le mois", "Il réduit son temps de travail l’année suivante", "Il emprunte davantage pour consommer encore plus"], c: 0,
        e: "Pour Friedman, nous réglons nos dépenses sur ce que nous pensons gagner pendant de longues années. Une prime reçue une seule fois n’y change presque rien. Le ménage en met donc une grande partie de côté et la dépense peu à peu." },
      { q: "Pourquoi l’inscription automatique à un plan d’épargne, avec possibilité d’en sortir, augmente-t-elle fortement le nombre d’épargnants ?", o: ["Parce que la loi interdit d’en sortir la première année", "Parce que l’épargne y rapporte un taux garanti plus élevé", "Parce que beaucoup de gens gardent l’option choisie par défaut", "Parce que les salariés ne savent pas que le plan existe"], c: 2,
        e: "Beaucoup de gens gardent ce qui a été choisi pour eux, parce que c’est plus simple ou parce qu’ils y voient un conseil. Une étude de Brigitte Madrian et Dennis Shea, publiée en 2001, l’a mesuré sur un plan d’épargne d’entreprise. Avec l’inscription automatique, la participation des nouveaux salariés est passée d’un peu plus d’un tiers à plus de 85 %." },
      { q: "Que décrit le paradoxe de l’épargne de Keynes ?", o: ["Épargner rapporte moins quand les taux d’intérêt montent fortement", "Si tous épargnent plus en même temps, l’épargne totale peut ne pas augmenter", "Les ménages pauvres épargnent une plus grande part de leur revenu que les riches", "L’épargne d’un ménage diminue quand son revenu augmente avec l’âge"], c: 1,
        e: "Une bonne décision pour une famille peut poser problème quand tout le monde la prend en même temps. Si personne ne dépense plus, les entreprises vendent moins et versent moins de salaires. Les gens gagnent moins, et ils ne peuvent plus épargner autant." }
    ] },
    html: `
<h3>Dix ans d’avance</h3>
<p>À 25 ans, Léa met 200 francs de côté chaque mois. Son collègue Marc se dit qu’il a le temps et ne commence qu’à 35 ans, mais avec 300 francs par mois. Tous les deux s’arrêtent à 65 ans, et leur argent rapporte 3 % par an.</p>
<p>Marc a versé 108 000 francs et Léa seulement 96 000. On pourrait donc penser qu’il termine avec plus d’argent. C’est pourtant Léa qui l’emporte, avec environ 185 000 francs contre 175 000.</p>
${table(["", "Versement mensuel", "Durée", "Total versé", "Capital à 65 ans"], [["Léa", "200 fr.", "40 ans", "96 000 fr.", "environ 185 000 fr."], ["Marc", "300 fr.", "30 ans", "108 000 fr.", "environ 175 000 fr."]])}
<p>Exemple imaginaire, avec 3 % par an pendant toute la durée, des intérêts ajoutés chaque mois, sans frais ni impôts.</p>

<h3>L’argent de Léa a eu plus de temps pour grandir</h3>
<p>La première année, Léa ne reçoit que quelques francs d’intérêts, qu’elle laisse sur son compte. L’année suivante, ces francs rapportent à leur tour des intérêts, et ainsi de suite. On parle d’<b>intérêts composés</b>. Au début, la différence se voit à peine, mais après plusieurs dizaines d’années, elle devient énorme. À la fin, près de la moitié de l’argent de Léa vient des intérêts et non de ses versements.</p>
<p>Un petit calcul permet de savoir en combien de temps une somme double. Il suffit de diviser 72 par le taux. À 3 % par an, il faut environ 24 ans, et à 6 %, environ 12.</p>
<div class="vq-calc" data-calc="epargne"><p>Le calculateur demande JavaScript. Capital final = versement mensuel × ((1 + taux mensuel) puissance nombre de mois − 1) ÷ taux mensuel. Pour le ramener en francs d’aujourd’hui, on le divise par (1 + inflation) puissance nombre d’années.</p></div>

<h3>Et si les prix montent aussi ?</h3>
<p>Supposons que votre compte rapporte 0,5 % par an alors que les prix augmentent de 1,5 %. Le relevé affiche un peu plus de francs chaque année, mais ils permettent d’acheter un peu moins de choses, si bien que l’on perd en réalité environ 1 % par an. Pour connaître le <b>rendement réel</b>, il faut donc retirer l’inflation du <a href="#c-taux-interet">taux d’intérêt</a> (voir <a href="#vq-mon-inflation">mon inflation à moi</a>).</p>

<h3>Gagner plus sans prendre de risque ?</h3>
<p>En général, ce n’est pas possible. Une action peut rapporter beaucoup sur une longue période, mais elle peut aussi perdre une grande partie de sa valeur en quelques mois. Si quelqu’un promet à la fois un gain élevé, aucun risque et de l’argent disponible à tout moment, mieux vaut se méfier.</p>
<p>Le bon choix dépend surtout du temps dont on dispose. Une personne qui aura besoin de son argent l’année prochaine ne peut pas prendre les mêmes risques qu’une autre qui l’utilisera dans trente ans. Cette page explique comment cela fonctionne et ne conseille aucun placement.</p>

<h3>Pourquoi met-on de l’argent de côté ?</h3>
<p>Épargner demande un effort, puisqu’il faut renoncer à quelque chose aujourd’hui (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>). On le fait d’abord pour vivre à peu près de la même façon toute sa vie, en profitant des années où l’on gagne bien pour préparer la retraite. En 1957, <a href="#eco-friedman">Milton Friedman</a> a expliqué que les ménages règlent leurs dépenses sur ce qu’ils pensent gagner à long terme, et non sur leur salaire du mois. On épargne aussi pour se protéger, car une voiture peut tomber en panne et un emploi peut disparaître.</p>
<p>Beaucoup de gens aimeraient d’ailleurs épargner davantage sans y arriver, parce que le restaurant de ce soir est très concret, alors que la retraite paraît bien lointaine. Un simple changement peut pourtant aider. Dans certaines entreprises, les nouveaux salariés sont inscrits automatiquement à un plan d’épargne. Ils peuvent en sortir quand ils veulent, mais la plupart y restent.</p>
<p>En 2004, Richard Thaler et Shlomo Benartzi ont décrit une autre idée, qui consiste à promettre d’épargner une partie de ses prochaines augmentations. On ne voit ainsi jamais son salaire baisser, ce qui compte beaucoup, car nous détestons perdre ce que nous avons déjà (voir <a href="#c-aversion-pertes">l’aversion aux pertes</a>).</p>

<h3>La retraite en Suisse, un système à trois piliers</h3>
<p>Le <b>premier pilier, l’AVS</b>, est obligatoire. Les personnes qui travaillent aujourd’hui paient surtout les rentes des retraités d’aujourd’hui, avec l’aide de la Confédération et de la TVA. Le <b>deuxième pilier</b> est obligatoire pour la plupart des salariés, et une caisse de pension gère l’argent qu’ils versent avec leur employeur. Le <b>troisième pilier</b> correspond à ce que chacun choisit de mettre de côté.</p>
<p>L’État encourage une forme de ce troisième pilier, le <b>pilier 3a</b>, en permettant de déduire les versements de son revenu imposable, jusqu’à une limite (voir <a href="#vq-impots">payer ses impôts</a>). Pour un salarié qui a une caisse de pension, elle est de 7258 francs en 2026 et de 7373 francs dès 2027. En échange, l’argent est bloqué, en principe jusqu’à cinq ans avant l’âge de la retraite, sauf dans quelques cas comme l’achat de son logement ou un départ à l’étranger. D’autres pays ont des systèmes semblables, comme le plan d’épargne retraite en France ou les comptes 401(k) aux États-Unis.</p>

<h3>Et si tout le monde épargnait en même temps ?</h3>
<p>Imaginons que tout le quartier ait peur d’une crise. On ne va plus au restaurant, on repousse l’achat d’une voiture, et les commerces vendent moins. Ils licencient alors une partie de leur personnel, et ces personnes, qui gagnent moins, ne peuvent plus épargner autant. À la fin, l’épargne de tout le pays peut très bien ne pas avoir augmenté. <a href="#eco-keynes">John Maynard Keynes</a> a rendu célèbre cette idée, que l’on appelle le <a href="#c-paradoxe-epargne">paradoxe de l’épargne</a>.</p>
<p>Tous les économistes ne sont pas d’accord. Pour certains, une épargne plus forte fait baisser les taux d’intérêt, ce qui pousse les entreprises à emprunter pour investir. Le problème décrit par Keynes apparaît surtout pendant une crise, quand les taux sont déjà très bas.</p>
<p>Quant à ceux qui préfèrent acheter aujourd’hui et payer plus tard, ils font exactement l’inverse de l’épargne, et ce sont eux qui versent les intérêts (voir <a href="#vq-credit">le crédit</a>).</p>

<h3>Sources</h3>
<ul>
<li>Milton Friedman, <i>A Theory of the Consumption Function</i>, Princeton University Press, 1957.</li>
<li>Brigitte C. Madrian et Dennis F. Shea, « The Power of Suggestion: Inertia in 401(k) Participation and Savings Behavior », <i>Quarterly Journal of Economics</i>, 116 (4), 2001.</li>
<li>Richard H. Thaler et Shlomo Benartzi, « Save More Tomorrow: Using Behavioral Economics to Increase Employee Saving », <i>Journal of Political Economy</i>, 112 (S1), 2004.</li>
<li>John Maynard Keynes, <i>Théorie générale de l’emploi, de l’intérêt et de la monnaie</i>, 1936.</li>
<li>Office fédéral des assurances sociales, montants limites du pilier 3a.</li>
</ul>

${retenir([
  "Les intérêts rapportent à leur tour des intérêts. Commencer tôt compte souvent plus que verser beaucoup.",
  "Pour savoir ce que vous gagnez vraiment, retirez la hausse des prix du taux affiché.",
  "Un placement qui rapporte plus est en général plus risqué.",
  "On épargne pour ses vieux jours et pour les imprévus. Une inscription automatique aide beaucoup de gens à le faire.",
  "En Suisse, la retraite repose sur trois piliers. L’argent du pilier 3a réduit vos impôts, mais il est bloqué longtemps, sauf exceptions.",
  "Si tout le monde épargne en même temps, les entreprises vendent moins, et chacun finit par gagner moins."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-aversion-pertes">aversion aux pertes</a> et <a href="#c-paradoxe-epargne">paradoxe de l’épargne</a>, et les situations <a href="#vq-credit">sur le crédit</a>, <a href="#vq-mon-inflation">sur l’inflation</a> et <a href="#vq-impots">sur les impôts</a>.`)}
`
  };
})();
