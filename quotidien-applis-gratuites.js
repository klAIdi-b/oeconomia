/* Œconomia, l’économie du quotidien : les applis gratuites (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => x.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " fr.";

  OEC.calculs = OEC.calculs || {};
  /* Ce que rapporte en publicité une personne qui utilise une appli gratuite : minutes par jour, publicités vues, prix payé par les annonceurs pour mille affichages. */
  OEC.calculs.applis = (el) => {
    el.innerHTML = `<p class="vq-t">Ce que rapporte un utilisateur (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqaM">Temps passé sur l’appli par jour<output id="vqaM-o"></output></label><input type="range" id="vqaM" min="10" max="180" step="10" value="60"></div>
        <div class="ctrl"><label for="vqaP">Publicités vues toutes les 10 minutes<output id="vqaP-o"></output></label><input type="range" id="vqaP" min="1" max="10" step="1" value="5"></div>
        <div class="ctrl"><label for="vqaC">Prix payé par l’annonceur pour 1000 affichages<output id="vqaC-o"></output></label><input type="range" id="vqaC" min="2" max="20" step="1" value="8"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Publicités vues par an</small><b id="vqaR1"></b></div>
        <div><small>Recettes publicitaires par an</small><b id="vqaR2"></b></div>
        <div><small>Soit par mois</small><b id="vqaR3"></b></div>
      </div>
      <p class="vq-msg" id="vqaMsg"></p>`;
    const q = (s) => el.querySelector(s), M = q("#vqaM"), P = q("#vqaP"), C = q("#vqaC");
    const maj = () => {
      const m = +M.value, p = +P.value, c = +C.value, pubs = m / 10 * p * 365, an = pubs * c / 1000;
      q("#vqaM-o").textContent = m + " min"; q("#vqaP-o").textContent = p; q("#vqaC-o").textContent = c + " fr.";
      q("#vqaR1").textContent = Math.round(pubs).toLocaleString("fr-CH"); q("#vqaR2").textContent = chf(an); q("#vqaR3").textContent = chf(an / 12);
      q("#vqaMsg").textContent = an / 12 >= 10
        ? `L’appli tire de cet utilisateur environ ${chf(an / 12)} par mois, autant ou plus qu’un abonnement de 10 francs. Elle a donc tout intérêt à rester gratuite et à le retenir le plus longtemps possible.`
        : `L’appli tire de cet utilisateur environ ${chf(an / 12)} par mois. C’est peu pour une seule personne. Mais multiplié par 500 millions d’utilisateurs, cela ferait environ ${Math.round(an * 500).toLocaleString("fr-CH")} millions de francs par an, et chaque minute d’attention en plus grossit la recette.`;
    };
    [M, P, C].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["applis-gratuites"] = {
    auteurs: ["galbraith"],
    notions: ["externalite", "rendements-croissants", "concurrence-imparfaite"],
    liens: { situations: ["abonnement", "soldes"] },
    quiz: { theme: "marche", quiz: [
      { q: "Comment un réseau social gratuit gagne-t-il l’essentiel de son argent ?", o: ["En vendant les téléphones de ses utilisateurs", "En vendant l’attention des utilisateurs", "En recevant des subventions des États où il opère", "En prélevant une taxe sur chaque message envoyé"], c: 1,
        e: "Le service est gratuit pour l’utilisateur, mais les annonceurs paient pour lui montrer des publicités ciblées. En 2024, Meta, qui possède Facebook et Instagram, a tiré près de 98 % de ses recettes de la publicité. L’utilisateur ne paie pas en argent, mais en temps, en attention et en données." },
      { q: "Pourquoi parle-t-on de « marché biface » pour une plateforme comme un réseau social ?", o: ["Parce qu’elle vend des données et des publicités", "Parce qu’elle a une version gratuite et une payante", "Parce qu’elle vend deux fois le même produit", "Parce qu’elle sert utilisateurs et annonceurs"], c: 3,
        e: "Une plateforme biface met en relation deux groupes qui ont besoin l’un de l’autre. Les annonceurs viennent là où se trouvent les utilisateurs. La plateforme fait donc payer le groupe prêt à payer, les annonceurs, et offre le service à l’autre pour l’attirer en grand nombre." },
      { q: "Qu’est-ce qu’un effet de réseau ?", o: ["Un service qui vaut plus pour chacun quand il a plus d’utilisateurs", "Un service qui devient moins cher avec la concurrence", "Un virus qui se propage d’un ordinateur à l’autre", "Une baisse des prix due à la concurrence entre opérateurs"], c: 0,
        e: "Une messagerie ne sert à rien si personne d’autre ne l’utilise. Plus elle compte d’utilisateurs, plus elle est utile à chacun. Cet effet de réseau aide la plus grande plateforme à grandir encore, et rend difficile l’arrivée de concurrents, même meilleurs." },
      { q: "Pourquoi les applis gratuites cherchent-elles à retenir l’utilisateur le plus longtemps possible ?", o: ["Parce que la loi fixe une durée minimale d’usage", "Parce que leurs serveurs coûtent moins cher la nuit", "Parce que chaque minute affiche des publicités", "Parce que les utilisateurs paient à la minute passée"], c: 2,
        e: "Les recettes publicitaires augmentent avec le temps passé. Notifications, défilement sans fin et vidéos qui s’enchaînent servent donc à capter l’attention, et à la garder. C’est ce que l’on appelle parfois l’économie de l’attention." },
      { q: "Que fait payer une appli qui propose un abonnement pour ne plus voir de publicité ?", o: ["L’accès aux données des autres utilisateurs", "L’attention qu’il ne vend plus aux annonceurs", "Une version de l’appli limitée en fonctions", "Un don versé à une fondation partenaire"], c: 1,
        e: "Sans abonnement, l’utilisateur paie en attention, en regardant des publicités que les annonceurs financent. L’abonnement donne un prix à cette attention. Pour que l’appli n’y perde pas, il doit rapporter au moins autant que la publicité qu’elle ne montre plus." }
    ] },
    html: `
<h3>Gratuit, vraiment ?</h3>
<p>Messagerie, réseau social, carte routière, moteur de recherche, vidéos en ligne. Beaucoup des services les plus utilisés au monde ne coûtent pas un centime à leurs utilisateurs. Et pourtant, les entreprises qui les proposent comptent parmi les plus riches de la planète. Une formule devenue célèbre résume l’énigme, « si c’est gratuit, c’est que le produit, c’est l’utilisateur ». Comment gagne-t-on des milliards en offrant un service ?</p>

<h3>Deux clients pour un même service</h3>
<p>Un réseau social sert en réalité deux sortes de clients. D’un côté, les utilisateurs, qui ne paient rien. De l’autre, les annonceurs, qui paient pour leur montrer des publicités. Les économistes parlent de <b>marché biface</b>. La plateforme fait payer le groupe prêt à payer, les annonceurs, et offre le service à l’autre pour l’attirer en grand nombre, car c’est ce nombre qui fait venir les annonceurs.</p>
<p>Le modèle a fait ses preuves. En 2024, Meta, qui possède Facebook, Instagram et WhatsApp, a tiré près de 98 % de ses recettes de la publicité, autrement dit presque tout son chiffre d’affaires.</p>
<p>L’idée n’est pas nouvelle, puisque les journaux gratuits et la télévision privée vivent eux aussi de la publicité. Ce qui change avec les applis, c’est la précision du tir. Grâce aux données collectées, l’annonceur peut viser une personne selon son âge, sa ville, ses goûts ou ses recherches récentes. Or une publicité ciblée se vend plus cher qu’une publicité vue par tout le monde.</p>
<div class="vq-calc" data-calc="applis"><p>Le calculateur demande JavaScript. Recettes par an = minutes par jour ÷ 10 × publicités toutes les 10 minutes × 365 × prix pour 1000 affichages ÷ 1000.</p></div>

<h3>Le prix payé par l’utilisateur</h3>
<p>L’utilisateur ne paie pas en argent, mais en <b>temps</b>, en <b>attention</b> et en <b>données</b>. Le temps, surtout, se convertit vite en recettes, car plus il passe de minutes sur l’appli, plus elle affiche de publicités. Les applis sont donc conçues pour retenir le regard, avec des notifications qui rappellent à l’ordre, un défilement sans fin et des vidéos qui s’enchaînent. On parle d’économie de l’attention.</p>
<p>Ce prix-là ne figure sur aucune étiquette. L’utilisateur ne sait pas exactement quelles données sont collectées, ni à qui elles servent, alors que l’entreprise, elle, le sait. Les conditions d’utilisation, longues et rarement lues, ne corrigent guère ce déséquilibre.</p>
<p>Reste une question plus ancienne que les applis. La publicité se contente-t-elle de répondre à des envies, ou les fabrique-t-elle ? L’économiste <a href="#eco-galbraith">John Kenneth Galbraith</a> soutenait déjà en 1958 que la production crée elle-même une partie des désirs qu’elle satisfait, notamment par la publicité. <a href="#eco-hayek">Friedrich Hayek</a> lui a répondu que la plupart des désirs sont appris, sans être moins réels pour autant. Des études montrent d’ailleurs que les utilisateurs accordent une grande valeur à ces services gratuits.</p>

<h3>Le gagnant rafle presque tout</h3>
<p>Une messagerie n’a de valeur que si les proches l’utilisent aussi, car personne n’installe une appli pour y discuter seul. Plus un service compte d’utilisateurs, plus il est utile à chacun. C’est un <b>effet de réseau</b>, une forme d’<a href="#c-externalite">externalité</a> positive, puisque chaque nouvel utilisateur rend service aux autres sans être payé pour cela.</p>
<p>À cet effet s’ajoutent des coûts très particuliers. Créer une appli coûte cher, mais servir un utilisateur de plus ne coûte presque rien, si bien que le coût par utilisateur fond à mesure que la plateforme grandit. Ces <a href="#c-rendements-croissants">rendements croissants</a> favorisent donc les plus grandes.</p>
<p>Au bout du compte, le marché est souvent dominé par une ou deux entreprises, une situation de <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>. Un nouveau venu, même meilleur, peine à attirer des utilisateurs qui trouveraient chez lui un réseau vide. Une fois bien installée, la plateforme dominante peut alors augmenter le nombre de publicités ou durcir ses conditions, sans perdre beaucoup d’utilisateurs.</p>

<h3>D’autres modèles et des règles</h3>
<p>Toutes les applis gratuites ne vivent pas de la publicité. Le modèle « freemium » offre une version de base et fait payer les fonctions supplémentaires. Certaines applis vivent de dons, comme Wikipédia, ou d’achats à l’intérieur des jeux. D’autres, enfin, proposent un abonnement pour ne plus voir de publicité. Elles donnent ainsi un prix, affiché cette fois, à l’attention de l’utilisateur.</p>
<p>Face à ces géants, les autorités ont commencé à fixer des règles. Dans l’Union européenne, le règlement général sur la protection des données s’applique depuis 2018, et le règlement sur les marchés numériques impose depuis 2024 des obligations particulières aux plus grandes plateformes. En Suisse, la nouvelle loi sur la protection des données est en vigueur depuis le 1er septembre 2023. Ces textes exigent notamment que les entreprises disent clairement ce qu’elles font des données.</p>

<h3>Sources</h3>
<ul>
<li>Meta Platforms, rapport annuel 2024 (formulaire 10-K).</li>
<li>Jean-Charles Rochet et Jean Tirole, « Platform Competition in Two-Sided Markets », <i>Journal of the European Economic Association</i>, 2003.</li>
<li>John Kenneth Galbraith, <i>L’Ère de l’opulence</i>, 1958.</li>
<li>Règlement (UE) 2016/679 (RGPD) ; règlement (UE) 2022/1925 sur les marchés numériques ; loi fédérale sur la protection des données (LPD), RS 235.1.</li>
</ul>

${retenir([
  "Une appli gratuite vit le plus souvent de la publicité. Elle sert deux groupes, les utilisateurs et les annonceurs, qui paient.",
  "L’utilisateur paie en temps, en attention et en données. Plus il reste longtemps, plus l’appli gagne.",
  "Les effets de réseau et les rendements croissants favorisent les plus grandes plateformes, qui dominent souvent leur marché.",
  "D’autres modèles existent, comme le freemium, les dons ou l’abonnement sans publicité.",
  "Dans l’Union européenne et en Suisse, des lois encadrent l’usage des données personnelles."
], `les notions <a href="#c-externalite">externalité</a>, <a href="#c-rendements-croissants">rendements croissants</a> et <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>, et les situations <a href="#vq-abonnement">sur les abonnements</a> et <a href="#vq-soldes">sur les soldes</a>.`)}
`
  };
})();
