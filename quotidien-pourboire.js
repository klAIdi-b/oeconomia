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
<h3>Combien laissez-vous sur la table ?</h3>
<p>À Genève ou à Zurich, vous arrondissez l’addition ou vous laissez quelques francs. À New York, l’écran de paiement vous propose tout de suite 18, 20 ou 25 %. Laisser moins de 15 % est souvent mal vu. À Tokyo, votre pourboire peut au contraire mettre le serveur mal à l’aise.</p>
<p>Pourtant, le travail est le même. Quelqu’un vous apporte votre repas. Pourquoi les habitudes changent-elles autant d’un pays à l’autre ?</p>

<h3>Qui paie le serveur ?</h3>
<p>En Suisse, le service est compris dans le prix depuis 1974. Le menu affiche un prix qui contient déjà la TVA et le salaire du personnel. Une convention entre les patrons et les syndicats fixe des salaires minimaux, et le pourboire n’est pas compté dedans. Vous pouvez donc laisser quelque chose si le service vous a plu, mais rien ne vous y oblige. C’est à peu près la même chose dans beaucoup de pays européens.</p>
<p>Aux États-Unis, le prix du menu ne comprend ni la taxe ni le service. Selon la loi fédérale, un patron peut payer ses serveurs seulement 2,13 dollars de l’heure, si les pourboires leur permettent d’atteindre le salaire minimum normal. Sinon, il doit compléter. Certains États, comme la Californie, obligent tout de même les patrons à payer le salaire minimum complet.</p>
<p>Là-bas, le pourboire est donc une partie du salaire. Pour un plat à 40 dollars, vous payez souvent plus de 50 dollars à la fin.</p>
<div class="vq-calc" data-calc="pourboire"><p>Le calculateur demande JavaScript. Montant payé = prix affiché × (1 + taxe de vente + pourboire). Exemple, 40 × (1 + 0,08 + 0,18) = 50,40.</p></div>

<h3>Le pourboire améliore-t-il le service ?</h3>
<p>L’idée semble bonne. Le patron ne peut pas surveiller chaque table, mais vous voyez très bien si le serveur est aimable. Si une partie de son salaire dépend de vous, il a une raison de faire des efforts. Quand on ne peut pas contrôler le travail de quelqu’un, les économistes parlent d’<a href="#c-alea-moral">aléa moral</a>, et le pourboire est une manière d’y répondre.</p>
<p>En pratique, cela marche mal. Le psychologue Michael Lynn a étudié la question pendant des années. La qualité du service n’explique qu’une petite partie du pourboire. Le montant de l’addition, votre humeur ou un simple sourire comptent beaucoup.</p>
<p>Si vous mangez chaque semaine au même endroit, vous êtes peut-être plus généreux. Vous reviendrez, et vous voulez que l’on vous serve bien la prochaine fois (voir <a href="#c-jeux-repetes">les jeux répétés</a>).</p>

<h3>Pourquoi laisse-t-on un pourboire quand on ne reviendra jamais ?</h3>
<p>Imaginez que vous soyez en vacances à New York. Vous avez fini de manger, et vous ne reverrez jamais ce serveur. Vous pourriez partir sans rien laisser. Pourtant, comme la plupart des gens, vous laissez quelque chose.</p>
<p>Vous n’y gagnez rien. Mais vous savez que cela se fait, vous trouvez cela juste, ou vous n’avez pas envie de croiser un regard fâché. Nos décisions ne dépendent donc pas seulement de notre intérêt. L’économiste et anthropologue <a href="#eco-polanyi">Karl Polanyi</a> disait que l’économie est <a href="#c-encastrement">encastrée</a> dans la société, c’est-à-dire qu’elle dépend de nos habitudes et de nos relations. En 1985, le sociologue Mark Granovetter a montré que c’est encore vrai aujourd’hui.</p>

<h3>Faut-il supprimer le pourboire ?</h3>
<p>Ses défenseurs y voient une façon simple de dire merci. Il donne aussi une certaine souplesse aux restaurants. Ses adversaires ont trois critiques.</p>
<ul>
<li>Le serveur ne sait jamais combien il va gagner, car cela dépend de l’humeur des clients.</li>
<li>Selon des études américaines, les pourboires changent aussi avec l’apparence, l’âge ou l’origine du serveur. Deux personnes qui font le même travail ne gagnent donc pas la même chose.</li>
<li>Les personnes qui travaillent en cuisine reçoivent peu de pourboires, alors qu’elles ont préparé votre plat.</li>
</ul>
<p>Depuis quelques années, les écrans de paiement proposent aussi un pourboire dans des cafés et des boulangeries, où ce n’était pas l’habitude. Les Américains appellent cela « tip creep », la dérive du pourboire.</p>
<p>Des restaurants ont essayé de le supprimer et d’augmenter leurs prix. Certains ont dû revenir en arrière. Les clients trouvaient le menu trop cher, même s’ils payaient à peu près la même somme à la fin. Des serveurs sont aussi partis, parce qu’ils gagnaient moins. Un prix de 50 dollars tout compris vous paraît-il plus cher qu’un prix de 40 dollars auquel il faut ajouter 10 dollars ?</p>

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
