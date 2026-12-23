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
<p>Léa a 25 ans et met 200 francs de côté chaque mois. Son collègue Marc se dit qu’il a le temps. Il commence à 35 ans, mais il verse 300 francs par mois. Tous les deux s’arrêtent à 65 ans, et leur argent rapporte 3 % par an.</p>
<p>Marc a versé 108 000 francs et Léa seulement 96 000. Vous pensez sans doute que Marc a plus d’argent à la fin. C’est pourtant Léa qui gagne, avec environ 185 000 francs contre 175 000.</p>
${table(["", "Versement mensuel", "Durée", "Total versé", "Capital à 65 ans"], [["Léa", "200 fr.", "40 ans", "96 000 fr.", "environ 185 000 fr."], ["Marc", "300 fr.", "30 ans", "108 000 fr.", "environ 175 000 fr."]])}
<p>Exemple imaginaire, avec 3 % par an pendant toute la durée, des intérêts ajoutés chaque mois, sans frais ni impôts.</p>

<h3>Pourquoi Léa a-t-elle plus d’argent que Marc ?</h3>
<p>Son argent a eu dix ans de plus pour grandir. La première année, Léa reçoit quelques francs d’intérêts et les laisse sur son compte. L’année suivante, ces quelques francs rapportent eux aussi des intérêts. On parle d’<b>intérêts composés</b>.</p>
<p>Au début, on ne voit presque pas la différence. Après plusieurs dizaines d’années, elle devient énorme. Près de la moitié de l’argent de Léa vient des intérêts, et non de ses versements.</p>
<p>Il existe un petit truc pour savoir en combien de temps votre argent double. Divisez 72 par le taux. Avec 3 % par an, il faut environ 24 ans. Avec 6 %, il en faut environ 12.</p>
<div class="vq-calc" data-calc="epargne"><p>Le calculateur demande JavaScript. Capital final = versement mensuel × ((1 + taux mensuel) puissance nombre de mois − 1) ÷ taux mensuel. Pour le ramener en francs d’aujourd’hui, on le divise par (1 + inflation) puissance nombre d’années.</p></div>

<h3>Que se passe-t-il quand les prix montent ?</h3>
<p>Supposons que votre compte rapporte 0,5 % par an et que les prix augmentent de 1,5 %. Vous voyez un peu plus de francs sur votre relevé chaque année. Pourtant, vous pouvez acheter un peu moins de choses avec cet argent. Vous perdez environ 1 % par an.</p>
<p>Pour savoir ce que vous gagnez vraiment, il faut donc prendre le <a href="#c-taux-interet">taux d’intérêt</a> et retirer l’inflation. On obtient le <b>rendement réel</b> (voir <a href="#vq-mon-inflation">mon inflation à moi</a>).</p>

<h3>Peut-on gagner plus sans prendre de risque ?</h3>
<p>En général, non. Une action peut rapporter beaucoup sur une longue période, mais elle peut aussi perdre une grande partie de sa valeur en quelques mois. Si quelqu’un vous promet un gain élevé, sans risque, et de l’argent disponible à tout moment, méfiez-vous.</p>
<p>Le bon choix dépend de votre situation. Une personne qui a besoin de son argent l’année prochaine ne peut pas prendre les mêmes risques qu’une personne qui l’utilisera dans trente ans. Cette page explique comment cela fonctionne, mais elle ne vous conseille aucun placement.</p>

<h3>Pourquoi met-on de l’argent de côté ?</h3>
<p>Épargner demande un effort, puisque vous renoncez à acheter quelque chose aujourd’hui (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>). Il y a deux grandes raisons de le faire.</p>
<p>La première est de vivre à peu près de la même façon toute sa vie. On épargne pendant les années où l’on gagne bien, et l’on utilise cet argent à la retraite. En 1957, <a href="#eco-friedman">Milton Friedman</a> a expliqué que les ménages règlent leurs dépenses sur ce qu’ils pensent gagner à long terme, et non sur leur salaire du mois.</p>
<p>La seconde est de se protéger. La voiture tombe en panne, vous perdez votre emploi ou vous tombez malade, et vous avez de quoi tenir.</p>

<h3>Et pourquoi est-ce si difficile ?</h3>
<p>Beaucoup de gens aimeraient épargner davantage, mais ils n’y arrivent pas. Le restaurant de ce soir est très concret, alors que la retraite paraît bien lointaine.</p>
<p>Un simple changement peut pourtant aider. Dans certaines entreprises, les nouveaux salariés sont inscrits automatiquement à un plan d’épargne. Ils peuvent en sortir quand ils veulent, mais la plupart y restent.</p>
<p>En 2004, Richard Thaler et Shlomo Benartzi ont décrit une autre idée. Les salariés promettent d’épargner une partie de leurs prochaines augmentations. Ils ne voient donc jamais leur salaire baisser. Cela compte beaucoup, parce que nous détestons perdre quelque chose que nous avons déjà (voir <a href="#c-aversion-pertes">l’aversion aux pertes</a>).</p>

<h3>Comment prépare-t-on sa retraite en Suisse ?</h3>
<p>Le système repose sur trois piliers.</p>
<ul>
<li><b>Le premier pilier, l’AVS,</b> est obligatoire. Les personnes qui travaillent aujourd’hui paient surtout les rentes des retraités d’aujourd’hui. La Confédération et la TVA apportent aussi de l’argent.</li>
<li><b>Le deuxième pilier</b> est obligatoire pour la plupart des salariés. Une caisse de pension gère l’argent que vous et votre employeur versez.</li>
<li><b>Le troisième pilier</b> est l’épargne que chacun choisit de faire.</li>
</ul>
<p>L’État encourage une forme de troisième pilier, le <b>pilier 3a</b>. Vous pouvez déduire vos versements de votre revenu quand vous remplissez vos impôts, jusqu’à une limite (voir <a href="#vq-impots">payer ses impôts</a>). Pour un salarié qui a une caisse de pension, elle est de 7258 francs en 2026 et de 7373 francs dès 2027.</p>
<p>En échange, votre argent est bloqué. En principe, vous pouvez le reprendre seulement cinq ans avant l’âge de la retraite. Il y a des exceptions, par exemple si vous achetez votre logement ou si vous partez vivre à l’étranger. D’autres pays ont des systèmes semblables, comme le plan d’épargne retraite en France ou les comptes 401(k) aux États-Unis.</p>

<h3>Et si tout le monde épargnait en même temps ?</h3>
<p>Imaginez que tous vos voisins aient peur d’une crise. Ils ne vont plus au restaurant et repoussent l’achat d’une voiture. Les restaurants et les garages vendent moins, et ils licencient une partie de leur personnel. Des gens gagnent moins d’argent, et ils ne peuvent plus épargner autant.</p>
<p>À la fin, l’épargne de tout le pays peut très bien ne pas avoir augmenté. <a href="#eco-keynes">John Maynard Keynes</a> a rendu célèbre cette idée, que l’on appelle le <a href="#c-paradoxe-epargne">paradoxe de l’épargne</a>.</p>
<p>Tous les économistes ne sont pas d’accord. Pour certains, quand on épargne plus, les taux d’intérêt baissent, et les entreprises empruntent davantage pour investir. Le problème décrit par Keynes apparaît surtout pendant une crise, quand les taux sont déjà très bas.</p>
<p>Et si vous préférez acheter aujourd’hui et payer plus tard ? C’est l’inverse de l’épargne, et cette fois, c’est vous qui payez les intérêts (voir <a href="#vq-credit">le crédit</a>).</p>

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
