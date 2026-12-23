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
        e: "Un cacaoyer met plusieurs années avant de donner des fèves. On ne peut donc pas en produire vite davantage. Les fabricants, eux, ont besoin de cacao, même s’il est cher. On dit que l’offre et la demande sont peu élastiques. Quand il en manque un peu, le prix monte beaucoup." },
      { q: "Quelle part du prix d’une tablette de chocolat revient en moyenne aux producteurs de cacao, selon les estimations courantes ?", o: ["Environ la moitié", "Environ un tiers", "Environ un cinquième", "Environ 6 %"], c: 3,
        e: "Selon les estimations courantes, les producteurs reçoivent souvent 5 à 7 % du prix de vente d’une tablette. Le reste paie la fabrication, la marque, le transport, le magasin et les taxes. La plus grande partie de l’argent est donc gagnée dans les pays qui fabriquent et vendent le chocolat." },
      { q: "La Suisse ne cultive pas de cacao, mais exporte du chocolat. Quelle idée de David Ricardo aide à le comprendre ?", o: ["La théorie de la valeur travail", "L’avantage comparatif", "La rente foncière", "L’équivalence entre dette et impôts"], c: 1,
        e: "Selon Ricardo, chaque pays gagne à se spécialiser dans ce qu’il fait relativement le mieux et à échanger le reste. La Suisse a un savoir-faire, des marques et des machines pour transformer le cacao. Les pays producteurs ont le climat. Le partage des gains de cet échange, lui, fait débat." },
      { q: "Pourquoi le prix des tablettes monte-t-il moins vite que le cours du cacao ?", o: ["Parce que les prix du chocolat sont plafonnés en Suisse", "Parce que le cacao est subventionné par la Confédération", "Parce que le cacao n’est qu’une partie du coût", "Parce que les supermarchés vendent à perte"], c: 2,
        e: "Dans une tablette au lait, le cacao ne représente qu’une partie du coût, à côté du sucre, du lait, de la fabrication et du commerce. Les fabricants achètent aussi leur cacao des mois à l’avance par des contrats à terme. Le prix en magasin augmente donc moins, et plus tard. Parfois, c’est la tablette qui devient plus petite." }
    ] },
    html: `
<h3>Votre tablette a-t-elle rétréci ?</h3>
<p>En 2024 ou en 2025, vous avez peut-être remarqué que votre chocolat préféré coûtait plus cher. Parfois, le prix n’avait pas changé, mais la tablette était plus légère.</p>
<p>Pour comprendre, il faut partir à des milliers de kilomètres, en Afrique de l’Ouest. Pendant des années, une tonne de cacao a coûté environ 2500 dollars. En 2024, elle en a coûté plus de 10 000. Que s’est-il passé, et qui a gagné cet argent ?</p>

<h3>D’où vient votre cacao ?</h3>
<p>Les cacaoyers ont besoin d’un climat chaud et humide, et ils poussent près de l’équateur. La Côte d’Ivoire et le Ghana produisent à eux seuls environ la moitié du cacao mondial. Il vient surtout de petites fermes familiales.</p>
<p>Quelques grandes entreprises achètent ensuite les fèves et les transforment. Le chocolat est surtout mangé en Europe et en Amérique du Nord. En Suisse, chaque habitant en mange environ 10 kilos par an, soit une centaine de tablettes.</p>
<p>En 2023 et en 2024, tout s’est mal passé en même temps. Il a trop plu, puis il a fait trop sec, et une maladie a touché les arbres. En Côte d’Ivoire et au Ghana, les récoltes ont été très mauvaises. Il y avait donc moins de cacao, alors que nous voulions toujours autant de chocolat. Le prix a triplé en quelques mois (voir <a href="#c-offre-demande">l’offre et la demande</a>). Il a baissé depuis. En décembre 2026, une tonne coûte environ 5500 dollars, encore plus du double d’avant la crise.</p>

<h3>Pourquoi le prix a-t-il monté si vite ?</h3>
<p>Quand il manque des chaussures, une usine peut en fabriquer davantage le mois suivant. Avec le cacao, c’est impossible. Un arbre planté aujourd’hui ne donnera pas de fèves avant trois à cinq ans.</p>
<p>De leur côté, les fabricants ne peuvent pas faire de chocolat sans cacao. Ils ont promis des livraisons aux magasins, et ils paient donc le prix demandé. Les économistes disent que l’offre et la demande sont peu <a href="#c-elasticite">élastiques</a>. Il suffit alors qu’il manque un peu de cacao pour que le prix s’envole.</p>
<p>La bourse joue aussi un rôle. À Londres et à New York, les fabricants achètent leur cacao plusieurs mois à l’avance, pour connaître leur prix. Mais des investisseurs achètent et vendent aussi ces contrats, sans jamais vouloir de cacao. Ils espèrent gagner de l’argent quand le prix change. Cela peut rendre les hausses et les baisses encore plus fortes.</p>

<h3>Que payez-vous dans une tablette ?</h3>
<p>Dans une tablette au lait, il y a du cacao, mais aussi du sucre et du lait. Vous payez également la fabrication, l’emballage, le transport, la publicité et le magasin. Le cacao n’est donc qu’une partie du prix.</p>
<p>C’est pourquoi le prix du chocolat augmente moins que celui du cacao. Il augmente aussi plus tard, puisque les fabricants ont acheté leurs fèves des mois à l’avance.</p>
<div class="vq-calc" data-calc="chocolat"><p>Le calculateur demande JavaScript. Coût du cacao = cours par tonne × 0,80 (franc par dollar, fictif) × teneur en cacao × 100 g ÷ 1 000 000 g.</p></div>

<h3>Combien reçoivent les personnes qui cultivent le cacao ?</h3>
<p>Selon des estimations faites avant la hausse de 2024, elles reçoivent en moyenne 5 à 7 % du prix d’une tablette. Pour un chocolat à 2 francs, cela représente 10 à 14 centimes. Ces estimations concernent souvent des chocolats plus riches en cacao que celui du calculateur.</p>
<p>Beaucoup de ces familles vivent dans la pauvreté. Selon une étude, environ 1,5 million d’enfants travaillent dans les plantations de Côte d’Ivoire et du Ghana. Presque tous font des travaux dangereux.</p>
<p>La hausse du prix les a-t-elle aidées ? Un peu seulement. Dans ces deux pays, l’État fixe à chaque saison le prix payé aux producteurs. Il l’a augmenté, mais beaucoup moins que le prix mondial.</p>

<h3>Pourquoi la Suisse vend-elle du chocolat sans cultiver de cacao ?</h3>
<p>Il n’y a pas un seul cacaoyer dans les champs suisses. Pourtant, on mange du chocolat suisse dans le monde entier. En 1817, <a href="#eco-ricardo">David Ricardo</a> a expliqué pourquoi les pays échangent. Chacun peut se concentrer sur ce qu’il fait relativement le mieux. L’Afrique de l’Ouest a le climat. La Suisse a les machines, les marques et l’expérience. Selon lui, les deux y gagnent (voir <a href="#c-avantage-comparatif">l’avantage comparatif</a>).</p>
<p>D’autres économistes répondent que les deux ne gagnent pas autant. Un pays qui vend du cacao dépend d’un prix qui change sans cesse. Et la plus grande partie de l’argent se gagne plus tard, quand on fabrique et que l’on vend le chocolat.</p>

<h3>Peut-on mieux partager ?</h3>
<ul>
<li>La Côte d’Ivoire et le Ghana veulent transformer davantage de fèves chez eux.</li>
<li>Des labels, comme ceux du commerce équitable, promettent un prix minimum aux producteurs.</li>
<li>L’Union européenne a adopté une loi pour ne plus acheter de produits qui détruisent les forêts, dont le cacao. Elle l’a déjà repoussée deux fois. Les grandes entreprises doivent la respecter à partir de la fin de 2026.</li>
</ul>
<p>Si une tablette coûtait 20 centimes de plus et que tout cet argent allait aux producteurs, ils recevraient plus du double. Mais comment être sûr qu’il arrive jusqu’à eux ?</p>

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
