/* Œconomia, l’économie du quotidien : le pourboire, d’un pays à l’autre (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const m2 = (x) => x.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  OEC.calculs = OEC.calculs || {};
  /* Addition « à l’américaine » : prix du menu hors taxe, taxe de vente ajoutée, pourboire calculé sur le montant hors taxe. */
  OEC.calculs.pourboire = (el) => {
    el.innerHTML = `<p class="vq-t">Une addition aux États-Unis (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqtM">Prix affiché au menu<output id="vqtM-o"></output></label><input type="range" id="vqtM" min="10" max="100" step="5" value="40"></div>
        <div class="ctrl"><label for="vqtX">Taxe de vente ajoutée à la caisse<output id="vqtX-o"></output></label><input type="range" id="vqtX" min="0" max="10" step="1" value="8"></div>
        <div class="ctrl"><label for="vqtP">Pourboire attendu<output id="vqtP-o"></output></label><input type="range" id="vqtP" min="0" max="25" step="1" value="18"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Montant payé</small><b id="vqtR1"></b></div>
        <div><small>Au-dessus du prix affiché</small><b id="vqtR2"></b></div>
      </div>
      <p class="vq-msg" id="vqtMsg"></p>`;
    const q = (s) => el.querySelector(s), M = q("#vqtM"), X = q("#vqtX"), P = q("#vqtP");
    const maj = () => {
      const m = +M.value, x = +X.value / 100, p = +P.value / 100, tot = m * (1 + x + p);
      q("#vqtM-o").textContent = m2(m) + " dollars"; q("#vqtX-o").textContent = Math.round(x * 100) + " %"; q("#vqtP-o").textContent = Math.round(p * 100) + " %";
      q("#vqtR1").textContent = m2(tot) + " dollars"; q("#vqtR2").textContent = "+" + Math.round((x + p) * 100) + " %";
      q("#vqtMsg").textContent = x + p === 0
        ? "Sans taxe ajoutée ni pourboire attendu, le prix payé est celui du menu. C’est en gros la situation suisse, où la TVA et le service sont compris dans le prix affiché."
        : `Le client paie ${m2(tot)} dollars pour un plat affiché ${m2(m)} dollars, soit ${Math.round((x + p) * 100)} % de plus. Dans une grande partie de l’Europe, la taxe et le service sont compris dans le prix affiché.`;
    };
    [M, X, P].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["pourboire"] = {
    auteurs: ["polanyi"],
    notions: ["alea-moral", "jeux-repetes", "encastrement"],
    liens: { situations: ["concert", "abonnement"] },
    quiz: { theme: "marche", quiz: [
      { q: "Pourquoi le pourboire est-il beaucoup plus élevé aux États-Unis qu’en Suisse ?", o: ["Parce que les clients américains sont plus satisfaits du service", "Parce qu’une partie du salaire des serveurs en dépend", "Parce que la loi américaine fixe le pourboire à 20 %", "Parce que les restaurants suisses découragent le pourboire"], c: 1,
        e: "Aux États-Unis, le salaire minimum fédéral des employés qui reçoivent des pourboires peut descendre à 2,13 dollars de l’heure, à condition que les pourboires permettent d’atteindre le salaire minimum ordinaire. Le pourboire fait donc partie de la rémunération. En Suisse, le service est compris dans le prix depuis 1974, et le pourboire reste un geste facultatif." },
      { q: "Que montrent la plupart des études sur le lien entre qualité du service et montant du pourboire ?", o: ["Le lien est fort, le service explique l’essentiel du pourboire", "Il n’existe pas de lien mesurable entre les deux", "Le lien est positif mais faible, d’autres facteurs comptent davantage", "Les clients mécontents laissent les plus gros pourboires"], c: 2,
        e: "Les travaux du psychologue Michael Lynn montrent que la qualité du service perçue n’explique qu’une petite part des écarts de pourboire. La taille de l’addition, les habitudes, l’humeur, le sourire ou le fait d’être un habitué comptent aussi beaucoup." },
      { q: "Pourquoi le pourboire laissé par un touriste qui ne reviendra jamais surprend-il les économistes ?", o: ["Parce qu’un individu intéressé ne laisserait rien", "Parce que les touristes paient plus souvent en espèces", "Parce que le pourboire fait baisser le prix du repas", "Parce que les touristes ne connaissent pas le prix du menu"], c: 0,
        e: "Un client purement intéressé ne laisserait rien, surtout s’il ne reviendra pas. Pourtant, la plupart des gens laissent le pourboire attendu, car ils suivent une norme sociale, par souci d’équité ou pour éviter la gêne. Le comportement économique est encastré dans des normes et des relations sociales." },
      { q: "Quel problème le pourboire est-il censé résoudre, selon une explication économique classique ?", o: ["Le manque de concurrence entre restaurants", "La hausse du prix des matières premières en cuisine", "La difficulté de fixer un prix pour chaque plat", "La surveillance difficile de l’effort des serveurs"], c: 3,
        e: "Le patron ne peut pas observer à chaque instant l’amabilité et l’attention de chaque serveur. Le client, lui, les voit. En lui confiant une partie de la rémunération, on espère pousser le serveur à bien servir. C’est une réponse à un problème d’aléa moral, même si les études montrent que l’incitation reste faible." },
      { q: "Qu’appelle-t-on la « dérive du pourboire » observée aux États-Unis ces dernières années ?", o: ["La baisse du pourboire moyen dans les restaurants", "Un pourboire demandé dans de plus en plus de commerces", "L’interdiction du pourboire dans plusieurs États", "Le remplacement du pourboire par un prix fixe en ville"], c: 1,
        e: "Avec les terminaux de paiement à écran, un pourboire est désormais proposé dans des cafés, des boulangeries ou des kiosques où il n’était pas d’usage, souvent avec des montants suggérés de 18 à 25 %. Beaucoup de clients s’en agacent, mais cliquent quand même, sous le regard du vendeur." }
    ] },
    html: `
<h3>Un même repas, des usages opposés</h3>
<p>À Zurich ou à Genève, on arrondit souvent l’addition, ou on laisse quelques francs. À New York, laisser moins de 15 % passe souvent pour un manque de savoir-vivre, et l’écran de paiement propose d’emblée 18, 20 ou 25 %. À Tokyo, un pourboire peut même gêner le serveur. Le même service, un repas apporté à table, donne ainsi lieu à des usages opposés. Le pourboire rappelle que les prix ne dépendent pas seulement de l’offre et de la demande, mais aussi des règles et des habitudes propres à chaque société.</p>

<h3>Deux systèmes</h3>
<p>En Suisse, le service est compris dans le prix depuis 1974. Le prix affiché au menu inclut la TVA, l’impôt sur la consommation, et le salaire du personnel. La convention collective de l’hôtellerie-restauration, un accord entre patrons et syndicats, fixe des salaires minimaux, dont le pourboire ne fait pas partie. Il reste un geste libre, qui récompense un service apprécié, et beaucoup de pays européens fonctionnent de façon proche.</p>
<p>Aux États-Unis, la logique est inverse. Le prix du menu n’inclut ni la taxe de vente, ajoutée à la caisse, ni le service. Le salaire minimum fédéral des employés qui reçoivent des pourboires peut descendre à 2,13 dollars de l’heure, à condition que les pourboires permettent d’atteindre le salaire minimum ordinaire. Sinon, l’employeur doit compléter. Plusieurs États, comme la Californie, imposent toutefois le salaire minimum complet. Le pourboire, autour de 15 à 20 %, fait donc partie du salaire, et le client paie nettement plus que le prix affiché.</p>
<div class="vq-calc" data-calc="pourboire"><p>Le calculateur demande JavaScript. Montant payé = prix affiché × (1 + taxe de vente + pourboire). Exemple, 40 × (1 + 0,08 + 0,18) = 50,40.</p></div>

<h3>Pourquoi payer après coup ?</h3>
<p>Une explication économique classique voit dans le pourboire une réponse à un problème de surveillance. Le patron ne peut pas observer à chaque instant l’attention de chaque serveur, mais le client, lui, la voit. En lui confiant une partie de la rémunération, on espère pousser le serveur à bien servir. Les économistes y voient une réponse à un problème d’<a href="#c-alea-moral">aléa moral</a>, qui apparaît quand l’effort d’une personne ne peut pas être contrôlé.</p>
<p>Sur le papier, l’idée est séduisante. Les études montrent pourtant que ce mécanisme marche mal. Selon les travaux du psychologue Michael Lynn, la qualité du service n’explique qu’une petite part des écarts de pourboire. Le montant de l’addition, l’humeur du client, un sourire ou le fait d’être un habitué pèsent beaucoup. Les habitués ont d’ailleurs une raison de plus d’être généreux, car ils reviendront et veulent être bien servis. C’est la logique des <a href="#c-jeux-repetes">jeux répétés</a>.</p>
<p>Le cas du touriste est plus surprenant. Il ne reviendra jamais, et rien ne l’oblige à payer une fois servi. Un individu purement intéressé ne laisserait donc rien. Pourtant, la plupart des gens laissent le pourboire attendu, car ils suivent une norme sociale, par souci d’équité envers le serveur ou pour éviter la gêne. L’économiste et anthropologue <a href="#eco-polanyi">Karl Polanyi</a> soulignait que l’économie est <a href="#c-encastrement">encastrée</a> dans la société. En 1985, le sociologue Mark Granovetter a montré que c’est vrai aussi dans les marchés modernes, et le pourboire en offre une bonne illustration.</p>

<h3>Les critiques</h3>
<p>Le pourboire a ses défenseurs, qui y voient une récompense du bon service et une souplesse pour les restaurants. Ses critiques avancent trois arguments. D’abord, il rend le revenu des serveurs irrégulier et dépendant de l’humeur des clients. Ensuite, des études américaines ont trouvé que les pourboires varient selon l’apparence, l’âge ou l’origine du serveur, ce qui pose une question d’égalité. Enfin, il crée des écarts entre les employés en salle, qui en reçoivent, et ceux de la cuisine, qui en reçoivent peu.</p>
<p>Ces dernières années, les écrans de paiement ont étendu la demande de pourboire à des cafés, des boulangeries ou des comptoirs où il n’était pas d’usage. Les Américains parlent de « tip creep », la dérive du pourboire. Pour sortir de ce système, plusieurs restaurants ont tenté de supprimer le pourboire et de monter leurs prix d’autant. Certains y ont renoncé, parce que leurs prix affichés paraissaient plus chers que ceux des concurrents, même si le total payé était semblable, ou parce que des serveurs gagnaient moins et partaient.</p>

<h3>Sources</h3>
<ul>
<li>Département du Travail des États-Unis, salaire minimum des employés recevant des pourboires (Fair Labor Standards Act, 29 U.S.C. § 203(m)).</li>
<li>Michael Lynn et Michael McCall, « Gratitude and Gratuity: A Meta-Analysis of Research on the Service-Tipping Relationship », <i>Journal of Socio-Economics</i>, 29 (2), 2000.</li>
<li>Ofer H. Azar, « The Social Norm of Tipping: A Review », <i>Journal of Applied Social Psychology</i>, 37 (2), 2007.</li>
<li>Mark Granovetter, « Economic Action and Social Structure: The Problem of Embeddedness », <i>American Journal of Sociology</i>, 91 (3), 1985.</li>
<li>Convention collective nationale de travail pour l’hôtellerie-restauration suisse (L-GAV).</li>
</ul>

${retenir([
  "En Suisse, comme dans beaucoup de pays européens, le service et la TVA sont compris dans le prix affiché, et le pourboire est un geste libre.",
  "Aux États-Unis, la taxe et le pourboire s’ajoutent au prix du menu, et le pourboire fait partie du salaire.",
  "Le pourboire est censé inciter au bon service, mais le lien entre service et pourboire est faible.",
  "Les pourboires laissés sans espoir de retour montrent la force des normes sociales.",
  "Le pourboire rend les revenus irréguliers et peut créer des inégalités entre serveurs."
], `les notions <a href="#c-alea-moral">aléa moral</a>, <a href="#c-jeux-repetes">jeux répétés</a> et <a href="#c-encastrement">encastrement</a>, et les situations <a href="#vq-concert">sur les billets de concert</a> et <a href="#vq-abonnement">sur l’abonnement</a>.`)}
`
  };
})();
