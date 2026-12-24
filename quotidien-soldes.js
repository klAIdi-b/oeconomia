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
        e: "Sans soldes, les clients qui trouvent l’article trop cher ne l’achètent pas. Quand le prix baisse, une partie d’entre eux se décide ; ils y gagnent, et le vendeur aussi. En revanche, les clients pressés paient plus cher qu’avec un prix unique." }
    ] },
    html: `
<h3>La veste à moins 40 %</h3>
<p>Début janvier, les vitrines se couvrent d’affiches rouges, et il faut une certaine force de caractère pour passer devant sans ralentir. Une veste attire votre regard. Elle coûtait 200 francs, le prix est barré d’un trait épais, et la voilà à 120 francs. Difficile de ne pas penser aux 80 francs que l’on s’apprête à économiser.</p>
<p>Avant de sortir sa carte, deux questions méritent pourtant d’être posées. Pourquoi un magasin accepte-t-il de vendre la même veste à un prix si différent selon le moment ? Et ces 80 francs, les gagne-t-on vraiment ?</p>

<h3>Se débarrasser des invendus, mais pas seulement</h3>
<p>La première raison des soldes saute aux yeux. Les vêtements passent de mode, et plus personne ne veut payer un manteau d’hiver au prix fort en février, alors que la collection de printemps attend déjà dans les cartons. Mieux vaut donc le vendre moins cher que de le garder en réserve.</p>
<p>La seconde raison est plus maligne. Imaginons deux clients devant la même veste, en octobre. Le premier la veut tout de suite, et il irait jusqu’à 200 francs. Le second la trouve belle, sans plus, et il ne mettrait pas plus de 110 francs. Quel prix afficher ? À 150 francs, seul le client pressé l’achète. À 110 francs, les deux repartent avec leur veste, mais le client pressé la paie bien moins que ce qu’il aurait accepté. Les soldes permettent de ne pas choisir : il suffit de vendre la veste 200 francs en octobre, puis 100 francs en janvier.</p>
${table(["", "Prix maximal accepté", "Sans soldes (prix unique de 150 fr.)", "Avec soldes"], [["Client pressé", "200 fr.", "achète à 150 fr.", "achète à 200 fr. en début de saison"], ["Client patient", "110 fr.", "n’achète pas", "achète à 100 fr. en soldes"]])}
<p>Dans cet exemple imaginaire, le magasin encaisse 300 francs, contre 150 francs avec un prix unique de 150 francs et 220 francs avec un prix unique de 110 francs. Le client patient y trouve également son compte, puisqu’il repart avec une veste qu’il n’aurait jamais achetée autrement. Le grand perdant, c’est le client pressé, qui paie désormais le prix fort. Il perd ce que les économistes appellent son <a href="#c-surplus">surplus</a>, autrement dit l’écart entre ce qu’il était prêt à payer et ce qu’il paie réellement.</p>
<p>Cette façon de faire porte un nom un peu inquiétant, la <b>discrimination par les prix</b>. Il ne faut pas y voir une injustice : on veut seulement dire que le même produit est vendu à des prix différents selon les clients. Nous en profitons d’ailleurs souvent, avec un billet de train acheté à l’avance ou une entrée au tarif étudiant. Encore faut-il que le vendeur puisse choisir son prix, ce qui est impossible quand des dizaines de concurrents vendent exactement la même chose (voir <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a>), et que certains clients soient plus sensibles au prix que d’autres (voir <a href="#c-elasticite">l’élasticité</a>).</p>

<h3>Le pouvoir d’un prix barré</h3>
<p>Revenons devant la vitrine. Si l’étiquette avait simplement indiqué « 120 francs », on se serait demandé si la veste les valait. Mais elle indique aussi 200 francs, et ce chiffre barré change tout, parce que c’est à lui que nous comparons le reste. La question n’est plus de savoir si la veste vaut 120 francs ; on se dit plutôt que 120 francs, ce n’est vraiment pas cher.</p>
<p>Les psychologues <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky ont montré dès 1974 que le premier chiffre que nous voyons influence tous nos jugements suivants, même lorsqu’il ne veut rien dire. Ils ont appelé cela l’<b>effet d’ancrage</b>, comme si notre esprit jetait l’ancre et n’osait plus s’en éloigner.</p>
<p>On devine la tentation pour un commerçant peu scrupuleux : plus l’ancien prix est élevé, plus la remise impressionne. Supposons que cette veste se vendait en réalité 140 francs au mois de décembre. L’économie n’est alors plus de 80 francs, mais de 20, et le rabais tombe de 40 % à environ 14 %. L’affaire est tout de suite moins belle.</p>
<div class="vq-calc" data-calc="soldes"><p>Le calculateur demande JavaScript. Rabais affiché = 1 − prix soldé ÷ prix barré. Rabais réel = 1 − prix soldé ÷ prix pratiqué juste avant les soldes.</p></div>

<h3>Peut-on barrer n’importe quel prix ?</h3>
<p>Heureusement, non. En Suisse, un magasin ne peut barrer qu’un prix auquel il a réellement vendu l’article, et les règles ont été précisées au 1er janvier 2025. Si cet ancien prix a été pratiqué juste avant la baisse, il peut rester affiché pendant la moitié de la durée où il l’a été, et au maximum pendant deux mois ; une veste vendue 200 francs pendant quatre semaines pourra donc porter ce prix barré durant deux semaines. Si le prix a été pratiqué pendant au moins 30 jours de suite, il peut en revanche être affiché sans limite de durée. Ce sont les cantons qui contrôlent, et le Secrétariat d’État à l’économie (SECO) explique ces règles sur son site.</p>
<p>L’Union européenne a choisi une solution plus simple à retenir : le prix de comparaison doit être le plus bas des 30 derniers jours, à quelques exceptions près. Impossible, dès lors, d’augmenter un prix le lundi pour le « solder » le vendredi. Les États-Unis se montrent plus vagues, puisque les recommandations nationales demandent seulement que l’ancien prix ait été pratiqué pendant une durée raisonnable.</p>

<h3>Et le Black Friday ?</h3>
<p>Des associations de consommateurs ont eu la patience de suivre les prix de nombreux produits pendant des mois, et le résultat refroidit un peu l’enthousiasme. Bien souvent, le même article était vendu au même prix, voire moins cher, avant ou après le Black Friday.</p>
<p>La meilleure protection reste donc de ne pas croire l’étiquette sur parole, mais de chercher ce que coûtait le produit quelques semaines plus tôt et ce qu’il coûte ailleurs. Et devant la veste, on peut aussi se poser une question toute bête : l’aurais-je achetée à 120 francs s’il n’y avait pas eu de prix barré ?</p>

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
