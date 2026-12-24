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
        : `Vous payez ${m2(tot)} dollars pour un plat affiché à ${m2(m)} dollars, soit ${Math.round((x + p) * 100)} % de plus. Dans une grande partie de l’Europe, la taxe et le service sont compris dans le prix affiché.`;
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
        e: "Aux États-Unis, le salaire minimum fédéral des employés qui reçoivent des pourboires peut descendre à 2,13 dollars de l’heure, à condition que les pourboires permettent d’atteindre le salaire minimum ordinaire. Le pourboire fait donc partie du salaire. En Suisse, le service est compris dans le prix depuis 1974, et le pourboire reste un geste facultatif." },
      { q: "Que montrent la plupart des études sur le lien entre qualité du service et montant du pourboire ?", o: ["Le lien est fort, le service explique l’essentiel du pourboire", "Il n’existe pas de lien mesurable entre les deux", "Le lien est positif mais faible, d’autres facteurs comptent davantage", "Les clients mécontents laissent les plus gros pourboires"], c: 2,
        e: "Les travaux du psychologue Michael Lynn montrent que la qualité du service perçue n’explique qu’une petite part des écarts de pourboire. La taille de l’addition, les habitudes, l’humeur, le sourire ou le fait d’être un habitué comptent aussi beaucoup." },
      { q: "Pourquoi le pourboire laissé par un touriste qui ne reviendra jamais surprend-il les économistes ?", o: ["Parce qu’un individu intéressé ne laisserait rien", "Parce que les touristes paient plus souvent en espèces", "Parce que le pourboire fait baisser le prix du repas", "Parce que les touristes ne connaissent pas le prix du menu"], c: 0,
        e: "Une personne qui ne pense qu’à son intérêt ne laisserait rien, puisqu’elle ne reviendra pas. Pourtant, la plupart des gens laissent quelque chose, parce que cela se fait, parce qu’ils trouvent cela juste ou parce qu’ils ne veulent pas être gênés. Nos décisions dépendent aussi de nos habitudes et de nos relations avec les autres." },
      { q: "Quel problème le pourboire est-il censé résoudre, selon une explication économique classique ?", o: ["Le manque de concurrence entre restaurants", "La hausse du prix des matières premières en cuisine", "La difficulté de fixer un prix pour chaque plat", "La surveillance difficile de l’effort des serveurs"], c: 3,
        e: "Le patron ne peut pas observer à chaque instant l’amabilité et l’attention de chaque serveur. Le client, lui, les voit. Si le client décide d’une partie du salaire, on espère que le serveur fera plus d’efforts. C’est une réponse à un problème d’aléa moral, même si les études montrent que cela marche mal." },
      { q: "Qu’appelle-t-on la « dérive du pourboire » observée aux États-Unis ces dernières années ?", o: ["La baisse du pourboire moyen dans les restaurants", "Un pourboire demandé dans de plus en plus de commerces", "L’interdiction du pourboire dans plusieurs États", "Le remplacement du pourboire par un prix fixe en ville"], c: 1,
        e: "Avec les terminaux de paiement à écran, un pourboire est désormais proposé dans des cafés, des boulangeries ou des kiosques où il n’était pas d’usage, souvent avec des montants suggérés de 18 à 25 %. Beaucoup de clients s’en agacent, mais cliquent quand même, sous le regard du vendeur." }
    ] },
    html: `
<h3>Le moment gênant de l’addition</h3>
<p>Le repas est terminé, l’addition arrive, et avec elle une question que l’on résout rarement avec certitude : combien faut-il laisser ? À Genève ou à Zurich, on arrondit, ou l’on ajoute quelques francs. À New York, l’écran de paiement propose d’emblée 18, 20 ou 25 %, et descendre sous les 15 % est souvent mal vu. À Tokyo, c’est l’inverse, puisque le même geste peut mettre le serveur mal à l’aise.</p>
<p>Le travail est pourtant le même partout. Quelqu’un a pris la commande, apporté les plats et débarrassé la table. Comment expliquer que les habitudes soient si différentes ?</p>

<h3>Tout dépend de qui paie le serveur</h3>
<p>En Suisse, le service est compris dans le prix depuis 1974. Le montant inscrit sur le menu couvre déjà la TVA et le salaire du personnel, et une convention entre patrons et syndicats fixe des salaires minimaux dans lesquels le pourboire n’est pas compté. Laisser quelque chose reste donc un geste libre, que l’on fait quand le service a plu. Beaucoup de pays européens fonctionnent à peu près de cette façon.</p>
<p>Aux États-Unis, le prix du menu n’est qu’un point de départ, car il ne comprend ni la taxe ni le service. La loi fédérale autorise même un patron à ne payer ses serveurs que 2,13 dollars de l’heure, si les pourboires leur permettent d’atteindre le salaire minimum normal ; sinon, il doit compléter. Certains États, comme la Californie, exigent tout de même le salaire minimum complet. Dans ces conditions, le pourboire n’a plus grand-chose d’un cadeau. C’est une partie du salaire, et un plat affiché à 40 dollars en coûte souvent plus de 50 au moment de partir.</p>
<div class="vq-calc" data-calc="pourboire"><p>Le calculateur demande JavaScript. Montant payé = prix affiché × (1 + taxe de vente + pourboire). Exemple, 40 × (1 + 0,08 + 0,18) = 50,40.</p></div>

<h3>Le pourboire améliore-t-il le service ?</h3>
<p>L’idée est séduisante sur le papier. Un patron ne peut pas surveiller toutes les tables, alors que le client, lui, voit parfaitement si le serveur est aimable. Si une partie du salaire dépend de ce client, le serveur a donc toutes les raisons de faire des efforts. Les économistes y voient une réponse à un problème d’<a href="#c-alea-moral">aléa moral</a>, qui apparaît chaque fois que l’on ne peut pas contrôler le travail de quelqu’un.</p>
<p>Malheureusement, la réalité est moins convaincante. Le psychologue Michael Lynn étudie la question depuis des années, et il constate que la qualité du service n’explique qu’une petite partie du pourboire. Le montant de l’addition, l’humeur du client ou un simple sourire comptent beaucoup. Les habitués se montrent parfois plus généreux, mais ils ont une bonne raison pour cela, puisqu’ils reviendront et qu’ils aimeraient être bien accueillis (voir <a href="#c-jeux-repetes">les jeux répétés</a>).</p>

<h3>Le mystère du touriste</h3>
<p>Il y a plus étonnant encore. Imaginons un touriste en vacances à New York, qui termine son repas et reprend l’avion le lendemain. Il ne reverra jamais ce serveur, et rien ne l’empêche de partir sans rien laisser. Pourtant, comme la plupart des gens, il laisse un pourboire.</p>
<p>Un être purement calculateur n’agirait pas ainsi. Mais nous savons que cela se fait, nous trouvons cela juste, ou nous n’avons simplement pas envie de croiser un regard noir en sortant. L’économiste et anthropologue <a href="#eco-polanyi">Karl Polanyi</a> disait que l’économie est <a href="#c-encastrement">encastrée</a> dans la société, c’est-à-dire prise dans nos habitudes et nos relations avec les autres. Le sociologue Mark Granovetter a montré en 1985 que c’est encore le cas aujourd’hui, et une simple addition de restaurant suffit à le vérifier.</p>

<h3>Faut-il en finir avec le pourboire ?</h3>
<p>Ses défenseurs y voient une manière simple de dire merci, et une certaine souplesse pour les restaurants. Ses adversaires font remarquer que le serveur ne sait jamais combien il gagnera, puisque tout dépend de l’humeur des clients. Plus dérangeant, des études américaines montrent que les pourboires varient aussi selon l’apparence, l’âge ou l’origine de la personne qui sert, si bien que deux employés ne gagnent pas la même chose pour le même travail. Et en cuisine, où l’on a tout de même préparé le repas, on en voit rarement la couleur.</p>
<p>Depuis quelques années, un autre phénomène agace les Américains, qui l’appellent « tip creep », la dérive du pourboire : les écrans de paiement en réclament désormais dans des cafés et des boulangeries où personne n’en laissait auparavant.</p>
<p>Des restaurateurs ont bien essayé de le supprimer, en augmentant leurs prix pour mieux payer leur personnel. Certains ont dû faire marche arrière. Les clients trouvaient la carte trop chère, même s’ils payaient à peu près la même somme à la fin, et des serveurs qui gagnaient moins sont partis. Un prix de 50 dollars tout compris paraît décidément plus élevé qu’un prix de 40 dollars auquel il faudra en ajouter 10. Nos habitudes ont la vie dure, même quand le calcul est le même.</p>

<h3>Sources</h3>
<ul>
<li>Département du Travail des États-Unis, salaire minimum des employés recevant des pourboires (Fair Labor Standards Act, 29 U.S.C. § 203(m)).</li>
<li>Michael Lynn et Michael McCall, « Gratitude and Gratuity: A Meta-Analysis of Research on the Service-Tipping Relationship », <i>Journal of Socio-Economics</i>, 29 (2), 2000.</li>
<li>Ofer H. Azar, « The Social Norm of Tipping: A Review », <i>Journal of Applied Social Psychology</i>, 37 (2), 2007.</li>
<li>Mark Granovetter, « Economic Action and Social Structure: The Problem of Embeddedness », <i>American Journal of Sociology</i>, 91 (3), 1985.</li>
<li>Convention collective nationale de travail pour l’hôtellerie-restauration suisse (L-GAV).</li>
</ul>

${retenir([
  "En Suisse et dans beaucoup de pays européens, le service est compris dans le prix. Le pourboire est un geste libre.",
  "Aux États-Unis, la taxe et le pourboire s’ajoutent au prix du menu, et le pourboire fait partie du salaire.",
  "Le pourboire devrait récompenser un bon service, mais les études montrent que le lien est faible.",
  "Nous laissons un pourboire même quand nous ne reviendrons jamais, par habitude et parce que cela nous paraît juste.",
  "Avec le pourboire, le revenu des serveurs est irrégulier, et il peut être inégal."
], `les notions <a href="#c-alea-moral">aléa moral</a>, <a href="#c-jeux-repetes">jeux répétés</a> et <a href="#c-encastrement">encastrement</a>, et les situations <a href="#vq-concert">sur les billets de concert</a> et <a href="#vq-abonnement">sur l’abonnement</a>.`)}
`
  };
})();
