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
        ? "Le prix soldé n’est pas inférieur au prix pratiqué juste avant. Le rabais affiché ne correspond donc à aucune économie réelle."
        : b > a
          ? `Le rabais affiché de ${aff} % se calcule sur un prix qui n’était plus pratiqué. Par rapport au prix réel d’avant les soldes, le rabais n’est que de ${reel} %.`
          : b < a
            ? `Le prix barré est inférieur au prix pratiqué juste avant. Le rabais réel, de ${reel} %, dépasse le rabais affiché.`
            : "Le prix barré est bien le prix pratiqué juste avant. Le rabais affiché correspond alors au rabais réel.";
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
        e: "Les clients qui veulent un vêtement dès sa sortie acceptent de payer plus, alors que ceux qui peuvent attendre ne l’achètent qu’à prix réduit. En étalant ses prix dans le temps, le magasin vend à chacun près du prix qu’il accepte de payer. C’est une forme de discrimination par les prix. Les soldes servent aussi à écouler les invendus avant la saison suivante." },
      { q: "Qu’est-ce que l’effet d’ancrage dans le cas d’un prix barré ?", o: ["Le prix barré sert de repère et embellit le prix soldé", "Le client mémorise mieux les prix ronds que les autres", "Le client préfère acheter dans les magasins proches de chez lui", "Le prix barré oblige le magasin à garder ce prix toute l’année"], c: 0,
        e: "Daniel Kahneman et Amos Tversky ont montré en 1974 qu’un chiffre de départ, même sans rapport avec la valeur réelle, influence les estimations qui suivent. Un prix barré élevé sert d’ancre, et le prix soldé paraît alors une bonne affaire, même si l’ancien prix n’a presque jamais été pratiqué." },
      { q: "Un article est affiché « 200 francs, soldé à 120 francs ». Il était vendu 140 francs le mois précédent. Quel est le rabais réel par rapport à ce dernier prix ?", o: ["40 %", "60 %", "20 %", "14 %"], c: 3,
        e: "Le rabais affiché, 40 %, se calcule sur 200 francs. Mais le dernier prix réellement pratiqué était 140 francs. L’économie réelle n’est donc que de 20 francs, soit 20 ÷ 140, environ 14 %." },
      { q: "Dans l’Union européenne, quel prix un commerçant doit-il indiquer comme prix antérieur lors d’une réduction ?", o: ["Le prix de vente conseillé par le fabricant", "Le prix le plus élevé de l’année écoulée", "Le prix le plus bas des 30 jours précédents", "Le prix moyen pratiqué par les concurrents"], c: 2,
        e: "Depuis 2022, une directive européenne impose de prendre comme référence le prix le plus bas des 30 jours précédant la réduction. Elle empêche ainsi de gonfler brièvement un prix juste avant de l’afficher en soldes. En Suisse, l’ordonnance sur l’indication des prix fixe ses propres règles pour les prix comparatifs." },
      { q: "Pourquoi la discrimination par les prix peut-elle profiter aussi à certains consommateurs ?", o: ["Parce qu’elle oblige le vendeur à baisser tous ses prix", "Parce qu’elle supprime la concurrence entre les magasins", "Parce qu’elle permet au vendeur de mieux connaître les coûts", "Parce que des clients exclus au prix fort peuvent acheter"], c: 3,
        e: "Sans soldes, les clients qui jugent un article trop cher ne l’achètent pas. Avec un prix réduit plus tard, une partie d’entre eux l’achète. Ils y gagnent, le vendeur aussi. En revanche, le vendeur capte une plus grande part du surplus des clients pressés, qui paient le prix fort." }
    ] },
    html: `
<h3>« Jusqu’à moins 70 % »</h3>
<p>Fin juin et début janvier, les vitrines se couvrent d’affiches rouges. Une veste affichée 200 francs est barrée et vendue 120 francs, puis fin novembre, le « Black Friday » promet à son tour des rabais spectaculaires. Derrière ces promotions se cachent deux questions. Pourquoi un magasin vend-il le même article à des prix si différents selon le moment ? Et le rabais affiché est-il vraiment un rabais ?</p>

<h3>Faire payer chacun selon sa patience</h3>
<p>Tous les clients ne tiennent pas autant à un vêtement. Certains le veulent dès sa sortie et acceptent de le payer cher. D’autres peuvent attendre, et ne l’achèteront qu’à prix réduit. Avec un prix unique, le magasin est coincé. Un prix élevé ferait fuir les clients patients, un prix bas laisserait les clients pressés payer bien moins que ce qu’ils acceptent. La parade consiste à vendre cher en début de saison, puis moins cher en fin de saison. Chacun paie alors un prix proche de ce qu’il est prêt à donner.</p>
<p>Les économistes parlent de <b>discrimination par les prix</b>. Le mot ne désigne pas ici une injustice, mais le fait de vendre le même bien à des prix différents selon les clients, sans que ces écarts reflètent des différences de coûts. Les billets de train moins chers à l’avance, les tarifs étudiants ou les prix des billets d’avion qui changent selon la date en sont d’autres exemples. La pratique suppose toutefois deux conditions. Le vendeur doit disposer d’un certain pouvoir sur ses prix, comme en <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>. Et les clients doivent réagir différemment au prix, autrement dit avoir une <a href="#c-elasticite">élasticité</a> différente.</p>
<p>Prenons deux clients, l’un pressé, l’autre patient. Un prix unique de 150 francs écarte le client patient. Un prix de 110 francs les garde tous les deux, mais le client pressé paie alors bien moins que ce qu’il aurait accepté.</p>
${table(["", "Prix maximal accepté", "Sans soldes (prix unique de 150 fr.)", "Avec soldes"], [["Client pressé", "200 fr.", "achète à 150 fr.", "achète à 200 fr. en début de saison"], ["Client patient", "110 fr.", "n’achète pas", "achète à 100 fr. en soldes"]])}
<p>Dans cet exemple fictif, les soldes rapportent 300 francs au magasin, contre 150 avec un prix unique de 150 francs. Même le meilleur prix unique, 110 francs, ne rapporterait que 220 francs. Le client patient y trouve aussi son compte, puisqu’il repart avec un article qu’il n’aurait pas acheté. Le client pressé, lui, paie plus cher. Au total, le magasin capte une plus grande part du <a href="#c-surplus">surplus</a> des consommateurs, c’est-à-dire de l’écart entre ce qu’ils étaient prêts à payer et ce qu’ils paient.</p>
<p>Les soldes ont aussi une raison plus simple. Les vêtements passent de mode, et un stock invendu occupe de la place et immobilise de l’argent. Mieux vaut le vendre à prix réduit que de le laisser dormir en réserve.</p>

<h3>Le prix barré, une ancre</h3>
<p>Un prix barré ne sert pas seulement à informer, il sert aussi de point de comparaison. Les psychologues <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky ont montré en 1974 qu’un chiffre de départ, même arbitraire, influence les estimations qui suivent. C’est l’<b>effet d’ancrage</b>. Face à « 200 francs, soldé à 120 », le client juge le prix de 120 francs par rapport à 200, pas par rapport à la valeur de la veste ou aux prix des autres magasins.</p>
<p>La tentation est donc grande d’afficher un prix barré élevé, voire un prix qui n’a jamais été vraiment pratiqué. Le calcul change alors du tout au tout. Si la veste se vendait 140 francs le mois précédent, l’économie réelle n’est que de 20 francs, soit un rabais d’environ 14 %, et non de 40 %.</p>
<div class="vq-calc" data-calc="soldes"><p>Le calculateur demande JavaScript. Rabais affiché = 1 − prix soldé ÷ prix barré. Rabais réel = 1 − prix soldé ÷ prix pratiqué juste avant les soldes.</p></div>

<h3>Ce que dit le droit</h3>
<p>En Suisse, l’ordonnance sur l’indication des prix encadre les prix comparatifs. Le principe est simple. Un commerçant ne peut afficher un ancien prix que s’il l’a réellement pratiqué. Le texte prévoit ensuite deux cas. Dans le premier, l’ancien prix a été pratiqué juste avant la baisse, et il peut être affiché pendant la moitié de la durée où il a été pratiqué, au plus deux mois. Dans le second, l’ancien prix a été pratiqué au moins 30 jours de suite, et il peut alors être affiché sans limite de durée.</p>
<p>Ces règles datent de la révision entrée en vigueur le 1er janvier 2025. Leur application revient aux cantons, sous la surveillance de la Confédération, et le Secrétariat d’État à l’économie, le SECO, publie des explications.</p>
<p>Dans l’Union européenne, une directive applicable depuis mai 2022 impose de prendre comme prix antérieur le prix le plus bas pratiqué pendant au moins les 30 jours précédant la réduction, avec quelques exceptions. Elle vise un procédé précis, qui consiste à augmenter brièvement un prix juste avant de le « solder ». Aux États-Unis, des lignes directrices fédérales demandent que l’ancien prix ait été réellement pratiqué pendant une durée raisonnable, sans fixer de durée précise. Certains États y ajoutent leurs propres règles.</p>
<p>Le Black Friday, lui, a été passé au crible par plusieurs enquêtes de consommateurs en Europe. Elles ont souvent trouvé des produits dont le prix était le même, voire plus bas, dans les mois précédents ou suivants. Le rabais réel se juge donc en comparant avec le prix pratiqué auparavant, ou avec celui des autres vendeurs.</p>

<h3>Sources</h3>
<ul>
<li>Amos Tversky et Daniel Kahneman, « Judgment under Uncertainty: Heuristics and Biases », <i>Science</i>, 185 (4157), 1974.</li>
<li>Arthur C. Pigou, <i>The Economics of Welfare</i>, 1920 (les degrés de discrimination par les prix).</li>
<li>Ordonnance sur l’indication des prix (OIP), RS 942.211, art. 16 (prix comparatifs) ; SECO, informations sur l’indication des prix.</li>
<li>Which?, enquêtes annuelles sur les prix du Black Friday au Royaume-Uni, 2024 et 2025.</li>
<li>Directive (UE) 2019/2161, dite « Omnibus », qui ajoute l’art. 6 bis à la directive 98/6/CE (annonce d’une réduction de prix).</li>
</ul>

${retenir([
  "Vendre plus cher en début de saison et moins cher en soldes permet de faire payer chaque client selon sa patience. C’est une discrimination par les prix.",
  "Elle profite au vendeur et à certains clients patients, mais fait payer plus les clients pressés.",
  "Les soldes servent aussi à écouler les stocks avant qu’ils passent de mode.",
  "Un prix barré sert d’ancre. Le rabais réel se mesure par rapport au prix pratiqué juste avant.",
  "En Suisse et dans l’Union européenne, la loi encadre l’affichage des prix comparatifs."
], `les notions <a href="#c-surplus">surplus</a>, <a href="#c-elasticite">élasticité</a> et <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>, et les situations <a href="#vq-abonnement">sur l’abonnement</a> et <a href="#vq-mon-inflation">sur l’inflation</a>.`)}
`
  };
})();
