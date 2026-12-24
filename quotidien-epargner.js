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
        e: "Léa a versé 96 000 francs et Marc 108 000, mais elle a commencé dix ans plus tôt. Les intérêts qu’elle a reçus ont eux-mêmes rapporté des intérêts pendant plus longtemps, et cela a suffi pour dépasser Marc." },
      { q: "Un compte rapporte 0,5 % par an et l’inflation atteint 1,5 %. Que devient le pouvoir d’achat de l’argent placé ?", o: ["Il augmente de 0,5 % par an", "Il reste stable, car le capital ne baisse pas", "Il augmente de 2 % par an", "Il baisse d’environ 1 % par an"], c: 3,
        e: "Le rendement réel est à peu près égal au rendement nominal moins l’inflation, ici 0,5 − 1,5 = −1 %. Le nombre de francs sur le compte augmente, mais on peut acheter un peu moins de choses avec eux chaque année." },
      { q: "Selon la théorie du revenu permanent de Milton Friedman, comment un ménage réagit-il à une prime exceptionnelle versée une seule fois ?", o: ["Il en épargne une grande partie", "Il la dépense en entier dans le mois", "Il réduit son temps de travail l’année suivante", "Il emprunte davantage pour consommer encore plus"], c: 0,
        e: "Pour Friedman, nous réglons nos dépenses sur ce que nous pensons gagner pendant de longues années. Une prime reçue une seule fois n’y change presque rien. Le ménage en met donc une grande partie de côté et la dépense peu à peu." },
      { q: "Pourquoi l’inscription automatique à un plan d’épargne, avec possibilité d’en sortir, augmente-t-elle fortement le nombre d’épargnants ?", o: ["Parce que la loi interdit d’en sortir la première année", "Parce que l’épargne y rapporte un taux garanti plus élevé", "Parce que beaucoup de gens gardent l’option choisie par défaut", "Parce que les salariés ne savent pas que le plan existe"], c: 2,
        e: "Beaucoup de gens gardent ce qui a été choisi pour eux, parce que c’est plus simple ou parce qu’ils y voient un conseil. Une étude de Brigitte Madrian et Dennis Shea, publiée en 2001, l’a mesuré sur un plan d’épargne d’entreprise. Avec l’inscription automatique, la participation des nouveaux salariés est passée d’un peu plus d’un tiers à plus de 85 %." },
      { q: "Que décrit le paradoxe de l’épargne de Keynes ?", o: ["Épargner rapporte moins quand les taux d’intérêt montent fortement", "Si tous épargnent plus en même temps, l’épargne totale peut ne pas augmenter", "Les ménages pauvres épargnent une plus grande part de leur revenu que les riches", "L’épargne d’un ménage diminue quand son revenu augmente avec l’âge"], c: 1,
        e: "Une bonne décision pour une famille peut poser problème quand tout le monde la prend en même temps. Si tout le monde se met à moins dépenser, les entreprises vendent moins et versent moins de salaires. Les gens gagnent alors moins, et ils ne peuvent plus épargner autant." }
    ] },
    html: `
<h3>Léa, Marc et les dix ans d’écart</h3>
<p>Léa a 25 ans, un premier vrai salaire, et elle décide de mettre 200 francs de côté chaque mois. Son collègue Marc trouve l’idée excellente, mais il se dit qu’il a le temps. Il s’y met finalement à 35 ans et, pour rattraper son retard, il verse 300 francs par mois. Tous les deux s’arrêtent à 65 ans, avec un argent qui a rapporté 3 % par an.</p>
<p>À votre avis, qui a le plus d’argent ? Marc a versé 108 000 francs, et Léa seulement 96 000. C’est pourtant elle qui l’emporte, avec environ 185 000 francs contre 175 000.</p>
${table(["", "Versement mensuel", "Durée", "Total versé", "Capital à 65 ans"], [["Léa", "200 fr.", "40 ans", "96 000 fr.", "environ 185 000 fr."], ["Marc", "300 fr.", "30 ans", "108 000 fr.", "environ 175 000 fr."]])}
<p>Exemple imaginaire, avec un rendement de 3 % par an pendant toute la durée, des intérêts ajoutés chaque mois, sans frais ni impôts.</p>

<h3>Le temps travaille pour nous</h3>
<p>L’explication tient en deux mots, les <b>intérêts composés</b>. La première année, Léa reçoit quelques francs d’intérêts, presque rien, et elle les laisse sur son compte. L’année suivante, ces quelques francs rapportent à leur tour, et ainsi de suite, un peu comme une boule de neige qui grossit en descendant la pente. Au début, on ne remarque rien. Quarante ans plus tard, près de la moitié de son argent vient des intérêts et non de sa poche. Les dix ans d’avance ont donc fait mieux que les 100 francs de plus versés par Marc chaque mois.</p>
<p>Il existe d’ailleurs un petit truc pour savoir en combien de temps une somme double : il suffit de diviser 72 par le taux. À 3 % par an, il faut environ 24 ans ; à 6 %, il n’en faut plus que 12.</p>
<div class="vq-calc" data-calc="epargne"><p>Le calculateur demande JavaScript. Capital final = versement mensuel × ((1 + taux mensuel) puissance nombre de mois − 1) ÷ taux mensuel. Pour le ramener en francs d’aujourd’hui, on le divise par (1 + inflation) puissance nombre d’années.</p></div>

<h3>Ce que la hausse des prix reprend</h3>
<p>Avant de se réjouir trop vite, il faut encore compter avec l’inflation. Imaginons un compte qui rapporte 0,5 % par an, alors que les prix augmentent de 1,5 %. Le relevé affiche chaque année un peu plus de francs, ce qui fait toujours plaisir, mais ces francs permettent d’acheter un peu moins de choses. En réalité, on perd environ 1 % par an, sans que la banque nous envoie jamais de courrier pour nous prévenir.</p>
<p>Ce qui compte, c’est donc le <b>rendement réel</b>, c’est-à-dire le <a href="#c-taux-interet">taux d’intérêt</a> moins la hausse des prix (voir <a href="#vq-mon-inflation">mon inflation à moi</a>).</p>

<h3>Peut-on gagner plus sans risque ?</h3>
<p>La réponse est malheureusement non, ou presque. Une action peut rapporter beaucoup sur une longue période, mais elle peut aussi perdre une grande partie de sa valeur en quelques mois. Un placement à la fois rentable, sans danger et disponible à tout moment n’existe pas vraiment, et quand quelqu’un en propose un avec un grand sourire, mieux vaut se méfier.</p>
<p>Tout dépend en fait du moment où l’on aura besoin de son argent. Une personne qui doit payer un appartement l’année prochaine ne peut pas se permettre les mêmes secousses qu’une autre qui n’y touchera pas avant trente ans. Cette page explique comment les choses fonctionnent, mais elle ne conseille aucun placement.</p>

<h3>Une bonne idée que l’on remet à demain</h3>
<p>Épargner demande un effort, puisqu’il faut renoncer à quelque chose aujourd’hui (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>). Pourquoi s’infliger cela ? D’abord pour garder à peu près le même niveau de vie du début à la fin, en mettant de côté durant les bonnes années ce que l’on utilisera à la retraite. <a href="#eco-friedman">Milton Friedman</a> expliquait en 1957 que les ménages règlent leurs dépenses sur ce qu’ils pensent gagner à long terme, plutôt que sur leur salaire du mois. Ensuite, plus simplement, pour les mauvaises surprises : une voiture qui lâche, un emploi perdu, une maladie.</p>
<p>Tout le monde est à peu près d’accord sur le principe, et beaucoup de gens reconnaissent pourtant qu’ils épargnent moins qu’ils ne le voudraient. Il faut dire que le combat est inégal. Le restaurant de ce soir est très concret, alors que la retraite reste une idée vague, quelque part après l’horizon.</p>
<p>Un petit coup de pouce suffit parfois à changer les choses. Dans certaines entreprises, les nouveaux salariés sont inscrits automatiquement à un plan d’épargne ; ils peuvent en sortir quand ils le souhaitent, mais la plupart y restent. En 2004, Richard Thaler et Shlomo Benartzi ont décrit une idée encore plus fine, qui consiste à demander aux salariés de réserver à l’épargne une partie de leurs prochaines augmentations. Comme ils ne voient jamais leur paie diminuer, ils n’ont pas le sentiment de perdre quoi que ce soit, et c’est justement cela qui nous coûte le plus (voir <a href="#c-aversion-pertes">l’aversion aux pertes</a>).</p>

<h3>Et la retraite, en Suisse ?</h3>
<p>Le système suisse repose sur trois piliers. Le premier, l’AVS, est obligatoire, et il est surtout payé par les personnes qui travaillent aujourd’hui, dont les cotisations financent les rentes des retraités actuels ; la Confédération et la TVA apportent le reste. Le deuxième, lui aussi obligatoire pour la plupart des salariés, est une véritable épargne, constituée par l’employé et son employeur et gérée par une caisse de pension. Le troisième dépend de chacun.</p>
<p>C’est à ce troisième étage que se trouve le fameux <b>pilier 3a</b>, que l’État encourage en permettant de déduire les versements de ses impôts (voir <a href="#vq-impots">payer ses impôts</a>). Un salarié qui a une caisse de pension peut y verser jusqu’à 7258 francs en 2026, et 7373 francs dès 2027. En contrepartie, l’argent est bloqué, en principe jusqu’à cinq ans avant l’âge de la retraite, sauf si l’on achète son logement ou que l’on part vivre à l’étranger, par exemple. D’autres pays ont des formules comparables, comme le plan d’épargne retraite en France ou les comptes 401(k) aux États-Unis.</p>

<h3>Et si tout le monde s’y mettait ?</h3>
<p>Voilà une question étrange, puisque l’on vient de voir à quel point il est utile d’épargner. Imaginons pourtant que tout un pays prenne peur en même temps et se mette à économiser. On ne va plus au restaurant, on garde sa vieille voiture, on reporte les travaux. Les restaurateurs, les garagistes et les menuisiers ont moins de clients, ils licencient, et ceux qui perdent leur emploi ne peuvent plus rien mettre de côté. Au bout du compte, l’épargne du pays n’a peut-être pas augmenté du tout.</p>
<p><a href="#eco-keynes">John Maynard Keynes</a> a rendu célèbre cette idée, que l’on appelle le <a href="#c-paradoxe-epargne">paradoxe de l’épargne</a>. Tous les économistes n’en tirent pas les mêmes conclusions. Pour certains, une épargne plus abondante fait baisser les taux d’intérêt, ce qui encourage les entreprises à emprunter et à investir. Le mécanisme de Keynes se fait surtout sentir en pleine crise, quand les taux sont déjà au plus bas.</p>
<p>Quant à ceux qui préfèrent acheter tout de suite et payer plus tard, ils font exactement le chemin inverse, et ce sont eux, cette fois, qui versent les intérêts (voir <a href="#vq-credit">le crédit</a>).</p>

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
