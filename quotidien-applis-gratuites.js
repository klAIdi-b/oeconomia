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
        ? `L’appli gagne environ ${chf(an / 12)} par mois grâce à vous. C’est autant ou plus qu’un abonnement à 10 francs. Elle a donc intérêt à rester gratuite et à vous garder le plus longtemps possible.`
        : `L’appli gagne environ ${chf(an / 12)} par mois grâce à vous. C’est peu. Mais avec 500 millions d’utilisateurs comme vous, elle gagnerait environ ${(Math.round(an * 5) / 10).toLocaleString("fr-CH")} milliards de francs par an. Chaque minute que vous passez en plus lui rapporte encore un peu.`;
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
        e: "Le service est gratuit pour l’utilisateur, mais les annonceurs paient pour lui montrer des publicités ciblées. En 2024, Meta, qui possède Facebook et Instagram, a tiré près de 98 % de ses recettes de la publicité. L’utilisateur ne donne pas d’argent, mais du temps, de l’attention et des données." },
      { q: "Pourquoi parle-t-on de « marché biface » pour une plateforme comme un réseau social ?", o: ["Parce qu’elle vend des données et des publicités", "Parce qu’elle a une version gratuite et une payante", "Parce qu’elle vend deux fois le même produit", "Parce qu’elle sert utilisateurs et annonceurs"], c: 3,
        e: "Un réseau social a deux sortes de clients. Les annonceurs viennent parce qu’il y a beaucoup d’utilisateurs. Le réseau fait donc payer les annonceurs, et il laisse entrer les utilisateurs gratuitement pour en attirer le plus possible." },
      { q: "Qu’est-ce qu’un effet de réseau ?", o: ["Un service qui vaut plus pour chacun quand il a plus d’utilisateurs", "Un service qui devient moins cher avec la concurrence", "Un virus qui se propage d’un ordinateur à l’autre", "Une baisse des prix due à la concurrence entre opérateurs"], c: 0,
        e: "Une messagerie ne sert à rien si personne d’autre ne l’utilise. Plus elle compte d’utilisateurs, plus elle est utile à chacun. La plus grande plateforme grandit donc encore, et un concurrent a du mal à s’installer, même s’il est meilleur." },
      { q: "Pourquoi les applis gratuites cherchent-elles à retenir l’utilisateur le plus longtemps possible ?", o: ["Parce que la loi fixe une durée minimale d’usage", "Parce que leurs serveurs coûtent moins cher la nuit", "Parce que chaque minute affiche des publicités", "Parce que les utilisateurs paient à la minute passée"], c: 2,
        e: "Plus l’utilisateur reste, plus il voit de publicités. Les notifications, les pages sans fin et les vidéos qui s’enchaînent servent donc à le garder. On parle parfois d’économie de l’attention." },
      { q: "Que fait payer une appli qui propose un abonnement pour ne plus voir de publicité ?", o: ["L’accès aux données des autres utilisateurs", "L’attention qu’il ne vend plus aux annonceurs", "Une version de l’appli limitée en fonctions", "Un don versé à une fondation partenaire"], c: 1,
        e: "Sans abonnement, l’appli gagne de l’argent en montrant des publicités à l’utilisateur. Si elle n’en montre plus, elle perd cette recette, et l’abonnement doit donc rapporter au moins autant." }
    ] },
    html: `
<h3>Tout est offert</h3>
<p>Entre le réveil et le premier café, beaucoup d’entre nous ont déjà envoyé un message, regardé une vidéo, consulté un réseau social et vérifié l’itinéraire de la journée. Tout cela sans débourser un centime. On finit par trouver la chose normale, alors qu’elle est assez extraordinaire : ces services coûtent très cher à fabriquer, et les entreprises qui nous les offrent comptent parmi les plus riches du monde.</p>
<p>Une phrase revient souvent pour résoudre l’énigme, « si c’est gratuit, c’est que le produit, c’est vous ». La formule est un peu brutale. Est-elle juste ?</p>

<h3>Deux clients, dont un seul paie</h3>
<p>Un réseau social a en réalité deux sortes de clients. Il y a nous, qui ne payons rien, et il y a les entreprises qui paient pour nous montrer leurs publicités. Les secondes ne viennent que parce que les premiers sont là, et en grand nombre. Le réseau a donc tout intérêt à nous laisser entrer gratuitement, un peu comme une fête foraine qui offrirait l’entrée pour remplir ses stands. Les économistes parlent de <b>marché biface</b>, parce qu’il présente une face aux utilisateurs et une autre aux annonceurs.</p>
<p>L’affaire est rentable. En 2024, Meta, qui possède Facebook, Instagram et WhatsApp, a tiré près de 98 % de ses recettes de la publicité. L’idée n’a pourtant rien de nouveau, puisque les journaux gratuits et les chaînes de télévision privées en vivent depuis longtemps. Ce qui change, c’est la précision. La télévision montre la même publicité à tout le monde, alors qu’une appli connaît notre âge, notre ville, nos goûts et ce que nous avons cherché la veille. Il suffit d’avoir regardé des chaussures de randonnée pour en voir partout le lendemain, et un marchand de chaussures est prêt à payer plus cher pour s’adresser à la bonne personne.</p>
<div class="vq-calc" data-calc="applis"><p>Le calculateur demande JavaScript. Recettes par an = minutes par jour ÷ 10 × publicités toutes les 10 minutes × 365 × prix pour 1000 affichages ÷ 1000.</p></div>

<h3>Ce que nous laissons sur la table</h3>
<p>Si nous ne donnons pas d’argent, nous donnons autre chose : du <b>temps</b>, de l’<b>attention</b> et des <b>données</b>. Plus nous restons, plus nous voyons de publicités, et plus l’appli gagne. Il ne faut donc pas s’étonner qu’elle fasse tout pour nous retenir. Une notification rappelle qu’il s’est passé quelque chose, la page n’a pas de fin, et une nouvelle vidéo démarre avant que nous ayons eu le temps d’hésiter. On voulait vérifier un détail, et une demi-heure a disparu.</p>
<p>Pour les données, c’est plus difficile encore, car nous ne savons pas très bien ce que nous donnons. L’entreprise, elle, le sait parfaitement. Il est vrai que tout est expliqué dans les conditions d’utilisation, que nous avons acceptées comme presque tout le monde, c’est-à-dire sans les lire.</p>

<h3>La publicité crée-t-elle nos envies ?</h3>
<p>On n’a pas attendu les téléphones pour se le demander. En 1958, <a href="#eco-galbraith">John Kenneth Galbraith</a> soutenait que les entreprises ne se contentent pas de répondre à nos désirs, mais qu’elles en fabriquent une partie, à grand renfort de publicité. <a href="#eco-hayek">Friedrich Hayek</a> lui a répondu avec un argument que l’on oublie souvent : presque toutes nos envies nous viennent des autres. Personne ne naît avec le goût de la musique classique ou du café, et ces goûts n’en sont pas moins réels.</p>
<p>Il serait d’ailleurs un peu hypocrite de ne voir dans ces applis qu’un piège. Elles nous rendent service, et des études montrent que les utilisateurs leur accordent une grande valeur, même s’ils ne sortent jamais leur porte-monnaie.</p>

<h3>Pourquoi nous sommes tous au même endroit</h3>
<p>Un ami vous parle d’une nouvelle messagerie, plus jolie et bien plus respectueuse de vos données. Vous l’installez aussitôt, avec les meilleures intentions, et vous découvrez que vous n’y connaissez que lui. Une semaine plus tard, vous êtes de retour sur l’ancienne.</p>
<p>Une messagerie n’a d’intérêt que si les autres l’utilisent, et chaque nouvelle personne la rend plus utile à toutes les autres. C’est l’<b>effet de réseau</b>, dans lequel les économistes voient une <a href="#c-externalite">externalité</a> positive, puisque ce nouvel arrivant nous rend service sans être payé pour cela. Les coûts jouent dans le même sens. Créer une appli est très cher, mais accueillir un utilisateur de plus ne coûte presque rien, ce qui avantage les plus grandes (voir <a href="#c-rendements-croissants">les rendements croissants</a>).</p>
<p>À l’arrivée, il ne reste souvent qu’une ou deux entreprises (voir <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a>). Elles peuvent alors ajouter des publicités ou changer leurs conditions sans grand risque. On râle, on menace de partir, et l’on reste, parce que tous nos contacts sont là.</p>

<h3>D’autres façons de payer</h3>
<p>Toutes les applis ne vivent pas ainsi. Certaines offrent une version de base et font payer le reste, une formule que l’on appelle « freemium » ; d’autres vendent des bonus à l’intérieur d’un jeu, ou comptent sur les dons, comme Wikipédia. Les plus intéressantes à observer sont peut-être celles qui proposent un abonnement sans publicité. Pour une fois, on découvre noir sur blanc ce que vaut notre attention, puisque l’on nous demande de la remplacer par de l’argent.</p>
<p>Les États ont également fixé des règles. L’Union européenne protège les données personnelles par une loi appliquée depuis 2018, et elle impose depuis 2024 des obligations particulières aux très grandes plateformes. En Suisse, la nouvelle loi sur la protection des données est en vigueur depuis le 1er septembre 2023. Les entreprises doivent notamment dire clairement ce qu’elles font de nos informations.</p>
<p>Alors, sommes-nous le produit ? En partie, sans doute. Mais une question toute simple permet de mesurer à quel point cela nous dérange : accepterions-nous de payer 10 francs par mois pour nos applis préférées, si elles cessaient de nous montrer de la publicité ?</p>

<h3>Sources</h3>
<ul>
<li>Meta Platforms, rapport annuel 2024 (formulaire 10-K).</li>
<li>Jean-Charles Rochet et Jean Tirole, « Platform Competition in Two-Sided Markets », <i>Journal of the European Economic Association</i>, 2003.</li>
<li>John Kenneth Galbraith, <i>L’Ère de l’opulence</i>, 1958.</li>
<li>Règlement (UE) 2016/679 (RGPD) ; règlement (UE) 2022/1925 sur les marchés numériques ; loi fédérale sur la protection des données (LPD), RS 235.1.</li>
</ul>

${retenir([
  "Une appli gratuite vit le plus souvent de la publicité. Les annonceurs paient pour que vous voyiez leurs messages.",
  "Vous donnez en échange du temps, de l’attention et des données. Plus vous restez, plus l’appli gagne.",
  "Nous utilisons une messagerie parce que nos proches l’utilisent. Cet effet de réseau aide les plus grandes entreprises à le rester.",
  "D’autres solutions existent, comme les dons, les fonctions payantes ou l’abonnement sans publicité.",
  "Dans l’Union européenne et en Suisse, des lois protègent vos données personnelles."
], `les notions <a href="#c-externalite">externalité</a>, <a href="#c-rendements-croissants">rendements croissants</a> et <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>, et les situations <a href="#vq-abonnement">sur les abonnements</a> et <a href="#vq-soldes">sur les soldes</a>.`)}
`
  };
})();
