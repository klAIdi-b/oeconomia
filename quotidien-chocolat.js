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
        ? `À 2 500 dollars la tonne, niveau courant avant 2023, le cacao ne pèse que ${fr(cout)} dans une tablette à 2 francs. Le reste paie le sucre, le lait, la fabrication, l’emballage, le transport, le commerce et les marges.`
        : `Par rapport à un cours de 2 500 dollars, le cacao de la tablette coûte ${fr(cout - base)} ${cout > base ? "de plus" : "de moins"}. Le prix en magasin ne suit qu’avec retard, et en partie seulement, car les fabricants achètent leur cacao des mois à l’avance.`;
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
        e: "La Côte d’Ivoire et le Ghana produisent environ la moitié du cacao mondial. Des pluies excessives, puis la sécheresse et une maladie des cacaoyers ont fait chuter leurs récoltes. L’offre a baissé alors que la demande restait stable, et le cours a dépassé 10 000 dollars la tonne en 2024." },
      { q: "Pourquoi une petite baisse de la récolte peut-elle faire beaucoup monter le prix du cacao ?", o: ["Parce que l’offre et la demande réagissent peu au prix", "Parce que le prix est fixé par une loi internationale", "Parce que la demande explose dès que le prix baisse", "Parce que les acheteurs préfèrent payer cher leurs fèves"], c: 0,
        e: "Un cacaoyer met plusieurs années avant de produire, donc l’offre ne peut pas augmenter vite. Et les fabricants de chocolat ont besoin de cacao, quel qu’en soit le prix. Quand l’offre et la demande sont peu élastiques, une petite pénurie provoque une forte hausse du prix." },
      { q: "Quelle part du prix d’une tablette de chocolat revient en moyenne aux producteurs de cacao, selon les estimations courantes ?", o: ["Environ la moitié", "Environ un tiers", "Environ un cinquième", "Environ 6 %"], c: 3,
        e: "Selon les estimations courantes, les producteurs reçoivent souvent 5 à 7 % du prix de vente d’une tablette. L’essentiel va à la transformation, à la marque, au transport, au commerce de détail et aux taxes. La plus grande part de la valeur est créée et captée dans les pays qui transforment et vendent le chocolat." },
      { q: "La Suisse ne cultive pas de cacao, mais exporte du chocolat. Quelle idée de David Ricardo aide à le comprendre ?", o: ["La théorie de la valeur travail", "L’avantage comparatif", "La rente foncière", "L’équivalence entre dette et impôts"], c: 1,
        e: "Selon Ricardo, chaque pays gagne à se spécialiser dans ce qu’il fait relativement le mieux et à échanger le reste. La Suisse a un savoir-faire, des marques et des machines pour transformer le cacao. Les pays producteurs ont le climat. Le partage des gains de cet échange, lui, fait débat." },
      { q: "Pourquoi le prix des tablettes monte-t-il moins vite que le cours du cacao ?", o: ["Parce que les prix du chocolat sont plafonnés en Suisse", "Parce que le cacao est subventionné par la Confédération", "Parce que le cacao n’est qu’une partie du coût", "Parce que les supermarchés vendent à perte"], c: 2,
        e: "Dans une tablette au lait, le cacao ne représente qu’une partie du coût, à côté du sucre, du lait, de la fabrication et du commerce. Les fabricants achètent aussi leur cacao des mois à l’avance par des contrats à terme. La hausse se répercute donc avec retard et en partie, parfois en réduisant le poids des tablettes." }
    ] },
    html: `
<h3>Une tablette qui rapetisse</h3>
<p>En 2024 et 2025, les amateurs de chocolat ont vu les prix grimper, et parfois les tablettes rapetisser pour le même prix. L’explication se trouve à des milliers de kilomètres, en Afrique de l’Ouest. Le cours mondial du cacao, c’est-à-dire son prix sur les marchés internationaux, tournait depuis des années autour de 2 500 dollars la tonne. En 2024, il a dépassé 10 000 dollars. Pourquoi un tel bond, et qui en profite ?</p>

<h3>Un marché très concentré</h3>
<p>Le cacao pousse près de l’équateur, et sa production se concentre sur très peu de pays. La Côte d’Ivoire et le Ghana en fournissent à eux seuls environ la moitié, surtout grâce à de petites exploitations familiales. À l’autre bout de la chaîne, quelques grandes entreprises broient les fèves et fabriquent le chocolat, que l’on mange surtout en Europe et en Amérique du Nord. La Suisse compte parmi les plus gourmands, avec environ 10 kilos par habitant et par an, l’équivalent d’une centaine de tablettes de 100 grammes.</p>
<p>Or en 2023 et 2024, les mauvaises nouvelles se sont enchaînées. Des pluies excessives, puis la sécheresse et une maladie des cacaoyers ont fait chuter les récoltes ivoiriennes et ghanéennes. L’<a href="#c-offre-demande">offre</a> a donc baissé, alors que la demande restait à peu près stable, et le prix a triplé en quelques mois avant de redescendre en partie. En décembre 2026, il tourne autour de 5 500 dollars la tonne, encore plus du double de son niveau d’avant la crise.</p>

<h3>Pourquoi le prix s’envole</h3>
<p>Le marché du cacao réagit fortement parce que, à court terme, l’offre et la demande sont peu <a href="#c-elasticite">élastiques</a>, c’est-à-dire qu’elles bougent peu quand le prix change. Un cacaoyer planté aujourd’hui ne produira pas avant trois à cinq ans, si bien que les producteurs ne peuvent pas augmenter vite leur récolte quand le prix monte. Les fabricants, eux, ont besoin de cacao pour tenir leurs contrats et remplir les rayons, quel qu’en soit le prix. Dans ces conditions, une petite pénurie suffit à faire grimper fortement le prix.</p>
<p>La finance s’en mêle aussi. Le cacao se négocie sur des marchés à terme, à Londres et à New York, où les fabricants achètent leur cacao des mois à l’avance pour se protéger contre les variations de prix. Mais ces contrats attirent aussi des investisseurs qui parient sur la hausse ou la baisse, ce qui peut amplifier les mouvements.</p>

<h3>Qui gagne quoi dans une tablette</h3>
<p>Une tablette de chocolat au lait ne se résume pas à son cacao, qui ne représente qu’une partie du coût. Le sucre, le lait, la fabrication, l’emballage, le transport, la publicité, le commerce et les marges pèsent davantage. C’est pourquoi le prix en magasin monte moins vite que le cours du cacao, et avec retard.</p>
<div class="vq-calc" data-calc="chocolat"><p>Le calculateur demande JavaScript. Coût du cacao = cours par tonne × 0,80 (franc par dollar, fictif) × teneur en cacao × 100 g ÷ 1 000 000 g.</p></div>
<p>Et ceux qui cultivent le cacao ? Selon des estimations antérieures à la flambée, ils reçoivent en moyenne 5 à 7 % du prix de vente d’une tablette. Ces estimations portent toutefois sur des chocolats souvent plus riches en cacao que la tablette au lait du calculateur. Beaucoup de producteurs vivent sous le seuil de pauvreté, et des études ont estimé à environ 1,5 million le nombre d’enfants qui travaillent dans les plantations ivoiriennes et ghanéennes, presque tous à des tâches dangereuses.</p>
<p>La flambée ne leur a profité qu’en partie. En Côte d’Ivoire et au Ghana, l’État fixe chaque saison le prix payé aux producteurs. Ces prix ont bien été relevés, mais beaucoup moins que le cours mondial.</p>

<h3>Le débat sur l’échange</h3>
<p>Voilà un paradoxe bien suisse. Le pays ne cultive pas un seul cacaoyer, mais exporte du chocolat dans le monde entier. L’<a href="#c-avantage-comparatif">avantage comparatif</a>, décrit par <a href="#eco-ricardo">David Ricardo</a> en 1817, aide à le comprendre. Chaque pays gagne à se spécialiser dans ce qu’il fait relativement le mieux. Les pays producteurs ont le climat, la Suisse le savoir-faire, les marques et les machines, et l’échange, selon Ricardo, profite aux deux.</p>
<p>D’autres économistes rappellent que les gains de l’échange se partagent mal. Les pays qui exportent des matières premières subissent des prix très instables, et ils captent peu de la valeur, créée surtout par la transformation et les marques.</p>
<p>Plusieurs pistes cherchent à corriger ce déséquilibre. La Côte d’Ivoire et le Ghana veulent transformer davantage de fèves sur place, et des labels comme le commerce équitable promettent un prix minimum. L’Union européenne, de son côté, a adopté une loi contre la déforestation importée, qui vise notamment le cacao. Repoussée deux fois, elle doit s’appliquer aux grandes entreprises à partir de fin 2026.</p>

<h3>Sources</h3>
<ul>
<li>Organisation internationale du cacao (ICCO), statistiques et cours du cacao.</li>
<li>NORC, Université de Chicago, <i>Assessing Progress in Reducing Child Labor in Cocoa Growing Areas of Côte d’Ivoire and Ghana</i>, 2020.</li>
<li>Chocosuisse, statistiques de la consommation de chocolat en Suisse.</li>
<li>David Ricardo, <i>Des principes de l’économie politique et de l’impôt</i>, 1817, chapitre VII.</li>
</ul>

${retenir([
  "Le cours du cacao a triplé en 2024 après de mauvaises récoltes en Côte d’Ivoire et au Ghana, qui produisent environ la moitié du cacao mondial.",
  "L’offre et la demande de cacao réagissent peu au prix à court terme, si bien qu’une petite pénurie fait beaucoup monter le prix.",
  "Le cacao n’est qu’une partie du coût d’une tablette. Son prix en magasin monte donc moins vite et avec retard.",
  "Les producteurs reçoivent en moyenne une petite part du prix final. L’essentiel de la valeur naît dans la transformation et la vente.",
  "L’avantage comparatif explique l’échange entre pays producteurs et pays chocolatiers, mais le partage des gains fait débat."
], `les notions <a href="#c-offre-demande">offre et demande</a>, <a href="#c-elasticite">élasticité</a> et <a href="#c-avantage-comparatif">avantage comparatif</a>, et les situations <a href="#vq-mon-inflation">sur l’inflation</a> et <a href="#vq-essence">sur le prix de l’essence</a>.`)}
`
  };
})();
