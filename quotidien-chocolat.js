/* Œconomia, l’économie du quotidien : le prix du chocolat (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const fr = (x) => x.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " fr.";

  OEC.calculs = OEC.calculs || {};
  /* Part du cacao dans le prix d’une tablette de 100 g vendue 2 francs, selon le cours mondial et la teneur en cacao (1 dollar = 0,80 franc, fictif). */
  OEC.calculs.chocolat = (el) => {
    el.innerHTML = `<p class="vq-t">Le cacao dans une tablette de 100 g à 2 francs (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqcP">Cours mondial du cacao, par tonne<output id="vqcP-o"></output></label><input type="range" id="vqcP" min="2000" max="12000" step="500" value="2500"></div>
        <div class="ctrl"><label for="vqcT">Teneur en cacao de la tablette<output id="vqcT-o"></output></label><input type="range" id="vqcT" min="20" max="80" step="5" value="30"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Coût du cacao dans la tablette</small><b id="vqcR1"></b></div>
        <div><small>Part du prix de vente</small><b id="vqcR2"></b></div>
      </div>
      <p class="vq-msg" id="vqcMsg"></p>`;
    const q = (s) => el.querySelector(s), P = q("#vqcP"), T = q("#vqcT");
    const maj = () => {
      const p = +P.value, t = +T.value, cout = p * 0.8 * t / 1e6, base = 2500 * 0.8 * t / 1e6;
      q("#vqcP-o").textContent = p.toLocaleString("fr-CH") + " $"; q("#vqcT-o").textContent = t + " %";
      q("#vqcR1").textContent = fr(cout); q("#vqcR2").textContent = Math.round(cout / 2 * 100) + " %";
      q("#vqcMsg").textContent = p === 2500
        ? `À 2 500 dollars la tonne, niveau courant avant 2023, le cacao ne coûte que ${fr(cout)} dans une tablette à 2 francs. Le reste paie le sucre, le lait, la fabrication, l’emballage, le transport et le magasin.`
        : `Par rapport à un cours de 2 500 dollars, le cacao de la tablette coûte ${fr(cout - base)} ${cout > base ? "de plus" : "de moins"}. Vous ne le verrez pas tout de suite en magasin, car les fabricants achètent leur cacao des mois à l’avance.`;
    };
    [P, T].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["chocolat"] = {
    auteurs: ["ricardo"],
    notions: ["offre-demande", "elasticite", "avantage-comparatif"],
    liens: { questions: ["commerce", "inegalites"], situations: ["mon-inflation", "essence"] },
    quiz: { theme: "commerce", quiz: [
      { q: "Pourquoi le cours du cacao a-t-il triplé entre 2023 et 2024 ?", o: ["Parce que la Suisse a augmenté ses droits de douane", "Parce que la consommation de chocolat a doublé en un an", "Parce que de mauvaises récoltes ont réduit l’offre", "Parce que les fabricants ont cessé de produire du chocolat"], c: 2,
        e: "La Côte d’Ivoire et le Ghana produisent environ la moitié du cacao mondial. Des pluies excessives, puis la sécheresse et une maladie des cacaoyers ont fait chuter leurs récoltes. Il y avait moins de cacao, alors que nous voulions toujours autant de chocolat. Le prix a dépassé 10 000 dollars la tonne en 2024." },
      { q: "Pourquoi une petite baisse de la récolte peut-elle faire beaucoup monter le prix du cacao ?", o: ["Parce que l’offre et la demande réagissent peu au prix", "Parce que le prix est fixé par une loi internationale", "Parce que la demande explose dès que le prix baisse", "Parce que les acheteurs préfèrent payer cher leurs fèves"], c: 0,
        e: "Un cacaoyer met plusieurs années avant de donner des fèves. On ne peut donc pas en produire vite davantage. Les fabricants, eux, ont besoin de cacao, même s’il est cher. On dit que l’offre et la demande sont peu élastiques, si bien que le prix monte beaucoup dès qu’il en manque un peu." },
      { q: "Quelle part du prix d’une tablette de chocolat revient en moyenne aux producteurs de cacao, selon les estimations courantes ?", o: ["Environ la moitié", "Environ un tiers", "Environ un cinquième", "Environ 6 %"], c: 3,
        e: "Selon les estimations courantes, les producteurs reçoivent souvent 5 à 7 % du prix de vente d’une tablette. Le reste paie la fabrication, la marque, le transport, le magasin et les taxes. La plus grande partie de l’argent est donc gagnée dans les pays qui fabriquent et vendent le chocolat." },
      { q: "La Suisse ne cultive pas de cacao, mais exporte du chocolat. Quelle idée de David Ricardo aide à le comprendre ?", o: ["La théorie de la valeur travail", "L’avantage comparatif", "La rente foncière", "L’équivalence entre dette et impôts"], c: 1,
        e: "Selon Ricardo, chaque pays gagne à se spécialiser dans ce qu’il fait relativement le mieux et à échanger le reste. La Suisse a un savoir-faire, des marques et des machines pour transformer le cacao. Les pays producteurs ont le climat. Le partage des gains de cet échange, lui, fait débat." },
      { q: "Pourquoi le prix des tablettes monte-t-il moins vite que le cours du cacao ?", o: ["Parce que les prix du chocolat sont plafonnés en Suisse", "Parce que le cacao est subventionné par la Confédération", "Parce que le cacao n’est qu’une partie du coût", "Parce que les supermarchés vendent à perte"], c: 2,
        e: "Dans une tablette au lait, le cacao ne représente qu’une partie du coût, à côté du sucre, du lait, de la fabrication et du commerce. Les fabricants achètent aussi leur cacao des mois à l’avance par des contrats à terme. Le prix en magasin augmente donc moins, et plus tard. Parfois, c’est la tablette qui devient plus petite." }
    ] },
    html: `
<h3>La tablette qui rétrécit</h3>
<p>Les amateurs de chocolat ont l’œil. En 2024 et en 2025, beaucoup ont remarqué que leur tablette préférée avait augmenté, ou, plus sournois, qu’elle coûtait toujours le même prix tout en ayant perdu quelques carrés. On a pu soupçonner le magasin ou la marque, mais il fallait chercher bien plus loin.</p>
<p>Pendant des années, une tonne de cacao s’est vendue environ 2500 dollars. En 2024, elle en a coûté plus de 10 000. Que s’est-il passé, et surtout, dans quelles poches est allé tout cet argent ?</p>

<h3>La moitié du cacao vient de deux pays</h3>
<p>Le cacaoyer est un arbre difficile, qui ne se plaît que dans la chaleur et l’humidité, près de l’équateur. La Côte d’Ivoire et le Ghana produisent à eux seuls environ la moitié du cacao mondial, principalement dans de petites fermes familiales. Les fèves partent ensuite vers quelques grandes entreprises qui les transforment, avant de finir pour l’essentiel en Europe et en Amérique du Nord. La Suisse tient évidemment son rang, avec une dizaine de kilos par habitant et par an, soit une centaine de tablettes chacun.</p>
<p>Quand une telle part de la production dépend de deux pays voisins, il suffit d’une mauvaise saison pour que le monde entier s’en aperçoive. Or, en 2023 et en 2024, tout est arrivé en même temps : des pluies trop fortes, puis la sécheresse, et une maladie des arbres par-dessus le marché. Les récoltes se sont effondrées, alors que notre goût pour le chocolat, lui, était resté intact. Le prix a triplé en quelques mois (voir <a href="#c-offre-demande">l’offre et la demande</a>). Il est redescendu depuis, mais en décembre 2026, une tonne coûte encore environ 5500 dollars, plus du double d’avant la crise.</p>

<h3>Un arbre ne se presse pas</h3>
<p>Une usine de chaussures qui manque de stock peut produire davantage le mois suivant. Un cacaoyer ne connaît pas l’urgence : planté aujourd’hui, il donnera ses premières fèves dans trois à cinq ans. De leur côté, les fabricants ont des contrats à honorer et des rayons à remplir, et ils paient donc ce qu’on leur demande. Les économistes disent que l’offre et la demande sont peu <a href="#c-elasticite">élastiques</a>, ce qui signifie qu’elles réagissent à peine au prix. Dans ces conditions, il suffit qu’il manque un peu de cacao pour que son prix s’envole.</p>
<p>La bourse ajoute son grain de sel. À Londres et à New York, les fabricants achètent leur cacao des mois à l’avance, afin de savoir à quoi s’attendre. Mais ces mêmes contrats intéressent aussi des investisseurs qui n’ont aucune intention de recevoir un jour un sac de fèves, et qui espèrent simplement gagner de l’argent sur les variations du prix. Les hausses comme les baisses peuvent s’en trouver amplifiées.</p>

<h3>Ce que l’on paie dans une tablette</h3>
<p>On pourrait s’attendre à ce que la tablette triple elle aussi. Heureusement pour les gourmands, elle ne contient pas que du cacao. Dans un chocolat au lait, il y a du sucre et du lait, et l’on paie également la fabrication, l’emballage, le transport, la publicité et le magasin. Le cacao n’est donc qu’une partie du prix, ce qui explique que le chocolat augmente bien moins que lui. Il augmente aussi plus tard, puisque les fabricants avaient acheté leurs fèves à l’avance.</p>
<div class="vq-calc" data-calc="chocolat"><p>Le calculateur demande JavaScript. Coût du cacao = cours par tonne × 0,80 (franc par dollar, fictif) × teneur en cacao × 100 g ÷ 1 000 000 g.</p></div>

<h3>Et ceux qui le cultivent ?</h3>
<p>C’est ici que l’histoire devient moins sucrée. D’après des estimations antérieures à la hausse de 2024, les producteurs reçoivent en moyenne 5 à 7 % du prix d’une tablette. Sur un chocolat vendu 2 francs, cela fait 10 à 14 centimes, et ces estimations portent souvent sur des chocolats plus riches en cacao que celui du calculateur. Beaucoup de ces familles vivent dans la pauvreté. Une étude évalue à environ 1,5 million le nombre d’enfants qui travaillent dans les plantations de Côte d’Ivoire et du Ghana, presque tous à des tâches dangereuses.</p>
<p>La flambée des prix aurait pu changer leur sort. Elle ne l’a fait qu’en partie, car dans ces deux pays, c’est l’État qui fixe à chaque saison le prix payé aux producteurs. Il l’a bien relevé, mais beaucoup moins que le prix mondial.</p>

<h3>Le chocolat suisse, un drôle de paradoxe</h3>
<p>À y réfléchir, notre réputation a quelque chose d’étonnant. Aucun cacaoyer ne pousse dans le Gros-de-Vaud, et l’on mange pourtant du chocolat suisse dans le monde entier. <a href="#eco-ricardo">David Ricardo</a> aurait trouvé cela parfaitement normal. Il expliquait en 1817 que chaque pays a intérêt à se concentrer sur ce qu’il fait relativement le mieux : à l’Afrique de l’Ouest le climat, à la Suisse les machines, les marques et le savoir-faire. Selon lui, les deux y gagnent (voir <a href="#c-avantage-comparatif">l’avantage comparatif</a>).</p>
<p>D’autres économistes ne contestent pas l’échange, mais la manière dont il se partage. Le pays qui vend des fèves dépend d’un prix qui change sans cesse, alors que l’essentiel de l’argent se gagne plus tard, au moment de fabriquer et de vendre le chocolat.</p>
<p>Plusieurs pistes existent pour rééquilibrer les choses. La Côte d’Ivoire et le Ghana cherchent à transformer davantage de fèves chez eux, et des labels comme ceux du commerce équitable promettent un prix minimum aux producteurs. L’Union européenne a quant à elle adopté une loi pour ne plus acheter de produits qui détruisent les forêts, dont le cacao ; repoussée deux fois, elle doit s’appliquer aux grandes entreprises à partir de la fin de 2026. Un petit calcul donne la mesure de l’enjeu. Si chaque tablette coûtait 20 centimes de plus et que cette somme allait entièrement aux producteurs, ils recevraient plus du double. Le plus difficile serait sans doute de s’assurer qu’elle arrive jusqu’à eux.</p>

<h3>Sources</h3>
<ul>
<li>Organisation internationale du cacao (ICCO), statistiques et cours du cacao.</li>
<li>NORC, Université de Chicago, <i>Assessing Progress in Reducing Child Labor in Cocoa Growing Areas of Côte d’Ivoire and Ghana</i>, 2020.</li>
<li>Chocosuisse, statistiques de la consommation de chocolat en Suisse.</li>
<li>David Ricardo, <i>Des principes de l’économie politique et de l’impôt</i>, 1817, chapitre VII.</li>
</ul>

${retenir([
  "Le prix du cacao a triplé en 2024, après de mauvaises récoltes en Côte d’Ivoire et au Ghana.",
  "Un cacaoyer met trois à cinq ans avant de produire. On ne peut donc pas remplacer rapidement le cacao qui manque.",
  "Le cacao n’est qu’une partie du prix d’une tablette. C’est pourquoi le chocolat augmente moins, et plus tard.",
  "Les producteurs reçoivent en moyenne 5 à 7 % du prix d’une tablette, selon des estimations faites avant la hausse.",
  "La Suisse et les pays producteurs ont tous intérêt à échanger, mais les gains sont partagés de manière inégale."
], `les notions <a href="#c-offre-demande">offre et demande</a>, <a href="#c-elasticite">élasticité</a> et <a href="#c-avantage-comparatif">avantage comparatif</a>, et les situations <a href="#vq-mon-inflation">sur l’inflation</a> et <a href="#vq-essence">sur le prix de l’essence</a>.`)}
`
  };
})();
