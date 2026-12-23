/* Œconomia, l’économie du quotidien : les soldes, le prix barré et la discrimination par les prix (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemples chiffrés fictifs. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  OEC.calculs = OEC.calculs || {};
  /* Rabais affiché, calculé sur le prix barré, et rabais réel, calculé sur le prix le plus bas pratiqué avant les soldes. */
  OEC.calculs.soldes = (el) => {
    el.innerHTML = `<p class="vq-t">Le vrai rabais d’un prix barré (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqsB">Prix barré affiché<output id="vqsB-o"></output></label><input type="range" id="vqsB" min="50" max="300" step="10" value="200"></div>
        <div class="ctrl"><label for="vqsA">Prix pratiqué juste avant les soldes<output id="vqsA-o"></output></label><input type="range" id="vqsA" min="50" max="300" step="10" value="140"></div>
        <div class="ctrl"><label for="vqsS">Prix soldé<output id="vqsS-o"></output></label><input type="range" id="vqsS" min="20" max="300" step="10" value="120"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Rabais affiché</small><b id="vqsR1"></b></div>
        <div><small>Rabais réel</small><b id="vqsR2"></b></div>
        <div><small>Économie réelle</small><b id="vqsR3"></b></div>
      </div>
      <p class="vq-msg" id="vqsMsg"></p>`;
    const q = (s) => el.querySelector(s), B = q("#vqsB"), A = q("#vqsA"), S = q("#vqsS");
    const maj = () => {
      const b = +B.value, a = +A.value, s = +S.value;
      q("#vqsB-o").textContent = chf(b); q("#vqsA-o").textContent = chf(a); q("#vqsS-o").textContent = chf(s);
      const aff = Math.round((1 - s / b) * 100), reel = Math.round((1 - s / a) * 100);
      q("#vqsR1").textContent = Math.max(0, aff) + " %"; q("#vqsR2").textContent = Math.max(0, reel) + " %"; q("#vqsR3").textContent = a > s ? chf(a - s) : "aucune";
      q("#vqsMsg").textContent = s >= b && s >= a
        ? "Le prix soldé n’est pas inférieur au prix barré. Il n’y a donc aucun rabais."
        : s >= a
        ? "Le prix soldé n’est pas plus bas que celui d’avant les soldes. Malgré le rabais affiché, vous ne gagnez rien."
        : b > a
          ? `Le magasin annonce un rabais de ${aff} %, mais l’article n’était plus vendu au prix barré. Par rapport au prix d’avant les soldes, vous ne gagnez que ${reel} %.`
          : b < a
            ? `Le prix barré est plus bas que celui d’avant les soldes. Votre vrai rabais est de ${reel} %, plus que le rabais affiché.`
            : "Le prix barré est bien celui d’avant les soldes. Le rabais affiché est donc le vrai rabais.";
    };
    [B, A, S].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["soldes"] = {
    auteurs: ["kahneman"],
    notions: ["surplus", "elasticite", "concurrence-imparfaite"],
    liens: { situations: ["abonnement", "mon-inflation"] },
    quiz: { theme: "marche", quiz: [
      { q: "Pourquoi un magasin de vêtements vend-il plus cher en début de saison et brade-t-il ensuite ?", o: ["Parce que ses coûts de fabrication baissent pendant la saison", "Parce que les clients pressés acceptent de payer plus", "Parce que les fournisseurs imposent des prix plus bas en fin de saison", "Parce que les vêtements s’abîment à force d’être essayés"], c: 1,
        e: "Certains clients veulent le vêtement tout de suite et acceptent de payer plus. D’autres préfèrent attendre les soldes. En changeant son prix au fil des mois, le magasin vend aux deux. C’est une forme de discrimination par les prix. Les soldes servent aussi à se débarrasser des invendus avant la saison suivante." },
      { q: "Qu’est-ce que l’effet d’ancrage dans le cas d’un prix barré ?", o: ["Le prix barré sert de repère et embellit le prix soldé", "Le client mémorise mieux les prix ronds que les autres", "Le client préfère acheter dans les magasins proches de chez lui", "Le prix barré oblige le magasin à garder ce prix toute l’année"], c: 0,
        e: "Le premier chiffre que l’on voit nous influence, même quand il n’a pas de sens. Daniel Kahneman et Amos Tversky l’ont montré en 1974. Face à un prix barré élevé, le prix soldé paraît une bonne affaire, même si l’article n’a presque jamais été vendu à l’ancien prix." },
      { q: "Un article est affiché « 200 francs, soldé à 120 francs ». Il était vendu 140 francs le mois précédent. Quel est le rabais réel par rapport à ce dernier prix ?", o: ["40 %", "60 %", "20 %", "14 %"], c: 3,
        e: "Le rabais affiché, 40 %, se calcule sur 200 francs. Mais le dernier prix réellement pratiqué était 140 francs. L’économie réelle n’est donc que de 20 francs, soit 20 ÷ 140, environ 14 %." },
      { q: "Dans l’Union européenne, quel prix un commerçant doit-il indiquer comme prix antérieur lors d’une réduction ?", o: ["Le prix de vente conseillé par le fabricant", "Le prix le plus élevé de l’année écoulée", "Le prix le plus bas des 30 jours précédents", "Le prix moyen pratiqué par les concurrents"], c: 2,
        e: "Depuis 2022, une directive européenne impose de prendre comme référence le prix le plus bas des 30 jours précédant la réduction. Elle empêche ainsi de gonfler brièvement un prix juste avant de l’afficher en soldes. En Suisse, l’ordonnance sur l’indication des prix fixe ses propres règles pour les prix comparatifs." },
      { q: "Pourquoi la discrimination par les prix peut-elle profiter aussi à certains consommateurs ?", o: ["Parce qu’elle oblige le vendeur à baisser tous ses prix", "Parce qu’elle supprime la concurrence entre les magasins", "Parce qu’elle permet au vendeur de mieux connaître les coûts", "Parce que des clients exclus au prix fort peuvent acheter"], c: 3,
        e: "Sans soldes, les clients qui trouvent l’article trop cher ne l’achètent pas. Quand le prix baisse, une partie d’entre eux l’achète. Ils y gagnent, et le vendeur aussi. En revanche, les clients pressés paient plus cher qu’avec un prix unique." }
    ] },
    html: `
<h3>Moins 40 %, vraiment ?</h3>
<p>Début janvier, dans une vitrine couverte d’affiches rouges, une veste vous plaît. Le prix de 200 francs est barré et remplacé par 120 francs, ce qui donne l’impression de gagner 80 francs. Avant de passer à la caisse, on peut tout de même se demander si ce gain est bien réel. Et pourquoi le magasin vend-il la même veste à un prix si différent selon le moment ?</p>

<h3>Pourquoi les magasins baissent-ils leurs prix ?</h3>
<p>La première raison est toute simple. Les vêtements passent de mode, et plus personne ne veut d’un manteau d’hiver au prix fort en février, alors qu’il faut faire de la place pour la collection de printemps. Le magasin préfère donc gagner moins plutôt que de garder ses invendus.</p>
<p>L’autre raison est plus maligne. Imaginons deux clients devant la même veste. Le premier la veut tout de suite et accepterait de la payer 200 francs, tandis que le second la trouve jolie, mais ne mettrait pas plus de 110 francs. À 150 francs, seul le client pressé achète. À 110 francs, les deux achètent, mais le client pressé paie bien moins que ce qu’il aurait accepté. Grâce aux soldes, le magasin peut demander 200 francs en octobre, puis 100 francs en janvier.</p>
${table(["", "Prix maximal accepté", "Sans soldes (prix unique de 150 fr.)", "Avec soldes"], [["Client pressé", "200 fr.", "achète à 150 fr.", "achète à 200 fr. en début de saison"], ["Client patient", "110 fr.", "n’achète pas", "achète à 100 fr. en soldes"]])}
<p>Dans cet exemple imaginaire, les soldes lui rapportent 300 francs. Avec un prix unique, il en aurait encaissé 150 en vendant la veste 150 francs, ou 220 en la vendant 110 francs à chacun.</p>
<p>Le magasin y gagne, bien sûr, mais le client patient aussi, puisqu’il repart avec une veste qu’il n’aurait pas achetée. C’est le client pressé qui y perd, car il paie plus cher et voit disparaître l’écart entre ce qu’il était prêt à payer et ce qu’il paie vraiment. Cet écart porte un nom, le <a href="#c-surplus">surplus</a>.</p>
<p>Les économistes appellent cette méthode la <b>discrimination par les prix</b>. Le mot est trompeur, car il ne signifie pas que l’on traite quelqu’un injustement, mais que le même produit est vendu à des prix différents selon les clients. On en profite d’ailleurs soi-même en achetant un billet de train à l’avance ou une entrée au tarif étudiant. Il faut toutefois que le vendeur puisse choisir son prix, ce qui devient impossible quand des dizaines de concurrents proposent la même chose (voir <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a>). Il faut aussi que certains clients regardent davantage le prix que d’autres (voir <a href="#c-elasticite">l’élasticité</a>).</p>

<h3>L’effet du prix barré</h3>
<p>Si l’étiquette avait simplement indiqué 120 francs, vous vous seriez demandé si la veste les vaut. En voyant 200 francs barrés, on pense plutôt que 120 francs, ce n’est pas cher. Le premier chiffre que l’on voit nous sert de point de comparaison, même quand il n’a pas beaucoup de sens. Les psychologues <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky l’ont montré en 1974 et ont appelé cela l’<b>effet d’ancrage</b>.</p>
<p>Un vendeur peut donc être tenté d’afficher un ancien prix très élevé. Supposons que la veste se vendait déjà 140 francs en décembre. Le gain n’est alors que de 20 francs, et le vrai rabais tombe à environ 14 %, bien loin des 40 % annoncés.</p>
<div class="vq-calc" data-calc="soldes"><p>Le calculateur demande JavaScript. Rabais affiché = 1 − prix soldé ÷ prix barré. Rabais réel = 1 − prix soldé ÷ prix pratiqué juste avant les soldes.</p></div>

<h3>On ne peut pas barrer n’importe quel prix</h3>
<p>En Suisse, un magasin doit avoir réellement vendu l’article au prix qu’il barre. Depuis le 1er janvier 2025, il a deux possibilités. Si l’ancien prix a été pratiqué juste avant la baisse, il peut l’afficher pendant la moitié de cette durée, et au maximum pendant deux mois. Une veste vendue 200 francs pendant quatre semaines peut ainsi porter ce prix barré pendant deux semaines. Si l’ancien prix a été pratiqué au moins 30 jours de suite, il n’y a en revanche plus de limite de durée. Ce sont les cantons qui contrôlent, et le Secrétariat d’État à l’économie (SECO) explique ces règles sur son site.</p>
<p>Dans l’Union européenne, le magasin doit indiquer le prix le plus bas des 30 derniers jours, avec quelques exceptions, ce qui l’empêche d’augmenter un prix le lundi pour le « solder » le vendredi. Aux États-Unis, l’ancien prix doit avoir été pratiqué pendant une durée raisonnable, mais les recommandations nationales ne précisent pas laquelle.</p>

<h3>Et le Black Friday ?</h3>
<p>Des associations de consommateurs ont suivi les prix de nombreux produits pendant plusieurs mois. Bien souvent, elles ont découvert que le même article était vendu au même prix, ou même moins cher, avant ou après le Black Friday.</p>
<p>Pour savoir si l’on fait une bonne affaire, il vaut donc mieux oublier le prix barré et chercher combien le produit coûtait il y a quelques semaines, ou combien il coûte ailleurs. Une autre question peut aider devant la vitrine, celle de savoir si l’on aurait acheté cette veste à 120 francs sans l’étiquette rouge.</p>

<h3>Sources</h3>
<ul>
<li>Amos Tversky et Daniel Kahneman, « Judgment under Uncertainty: Heuristics and Biases », <i>Science</i>, 185 (4157), 1974.</li>
<li>Arthur C. Pigou, <i>The Economics of Welfare</i>, 1920 (les degrés de discrimination par les prix).</li>
<li>Ordonnance sur l’indication des prix (OIP), RS 942.211, art. 16 (prix comparatifs) ; SECO, informations sur l’indication des prix.</li>
<li>Which?, enquêtes annuelles sur les prix du Black Friday au Royaume-Uni, 2024 et 2025.</li>
<li>Directive (UE) 2019/2161, dite « Omnibus », qui ajoute l’art. 6 bis à la directive 98/6/CE (annonce d’une réduction de prix).</li>
</ul>

${retenir([
  "Les soldes servent à vendre les invendus avant qu’ils passent de mode.",
  "Elles permettent aussi de faire payer plus cher les clients pressés et moins cher les clients patients. C’est une discrimination par les prix.",
  "Un prix barré nous sert de point de comparaison, même quand il est trompeur. C’est l’effet d’ancrage.",
  "Pour connaître le vrai rabais, comparez avec le prix d’il y a quelques semaines ou avec celui d’un autre magasin.",
  "En Suisse et dans l’Union européenne, un magasin ne peut pas barrer un prix inventé."
], `les notions <a href="#c-surplus">surplus</a>, <a href="#c-elasticite">élasticité</a> et <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>, et les situations <a href="#vq-abonnement">sur l’abonnement</a> et <a href="#vq-mon-inflation">sur l’inflation</a>.`)}
`
  };
})();
