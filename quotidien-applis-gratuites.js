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
        e: "Sans abonnement, l’appli gagne de l’argent en montrant des publicités à l’utilisateur. Si elle n’en montre plus, elle perd cette recette. L’abonnement doit donc rapporter au moins autant." }
    ] },
    html: `
<h3>Gratuit, vraiment ?</h3>
<p>Ce matin, vous avez peut-être envoyé un message, regardé une vidéo, cherché une adresse et consulté un réseau social. Vous n’avez rien payé. Pourtant, les entreprises qui vous offrent ces services comptent parmi les plus riches du monde.</p>
<p>On entend souvent cette phrase, « si c’est gratuit, c’est que le produit, c’est vous ». Qu’est-ce que cela veut dire ?</p>

<h3>Qui paie à votre place ?</h3>
<p>Un réseau social a deux sortes de clients. Il y a vous, qui ne payez rien. Et il y a les entreprises qui paient pour vous montrer leurs publicités. Elles viennent parce que vous êtes là, avec des millions d’autres personnes. Le réseau a donc intérêt à vous laisser entrer gratuitement. Les économistes parlent de <b>marché biface</b>, car il a deux faces, les utilisateurs et les annonceurs.</p>
<p>Et cela rapporte beaucoup. En 2024, Meta, qui possède Facebook, Instagram et WhatsApp, a gagné près de 98 % de son argent grâce à la publicité.</p>
<p>Les journaux gratuits et les chaînes de télévision privées vivent aussi de la publicité. Mais ils montrent la même à tout le monde. Une appli connaît votre âge, votre ville, vos goûts et ce que vous avez cherché hier. Si vous avez regardé des chaussures de randonnée, vous en verrez sans doute dans vos publicités. Un vendeur de chaussures est prêt à payer plus cher pour cela.</p>
<div class="vq-calc" data-calc="applis"><p>Le calculateur demande JavaScript. Recettes par an = minutes par jour ÷ 10 × publicités toutes les 10 minutes × 365 × prix pour 1000 affichages ÷ 1000.</p></div>

<h3>Que donnez-vous en échange ?</h3>
<p>Vous donnez du <b>temps</b>, de l’<b>attention</b> et des <b>données</b>.</p>
<p>Plus vous restez, plus vous voyez de publicités, et plus l’appli gagne d’argent. Elle est donc faite pour vous garder. Une notification vous rappelle qu’il y a du nouveau. La page n’a pas de fin. Une vidéo commence dès que la précédente est terminée. Vous vouliez regarder une seule chose, et une demi-heure a passé.</p>
<p>Pour les données, il est difficile de savoir ce que vous donnez. L’entreprise sait très bien ce qu’elle garde et à quoi cela lui sert. De votre côté, vous avez sans doute accepté les conditions sans les lire, comme presque tout le monde.</p>

<h3>La publicité nous fait-elle acheter des choses inutiles ?</h3>
<p>On se posait la question bien avant les applis. En 1958, <a href="#eco-galbraith">John Kenneth Galbraith</a> disait que les entreprises ne répondent pas seulement à nos envies. Elles en créent aussi, grâce à la publicité.</p>
<p><a href="#eco-hayek">Friedrich Hayek</a> lui a répondu que nous apprenons presque toutes nos envies des autres. Personne ne naît avec le goût de la musique classique ou du café. Nos envies n’en sont pas moins réelles.</p>
<p>Il ne faut pas oublier non plus que ces services nous sont utiles. Des études montrent que les utilisateurs leur donnent une grande valeur, même s’ils ne paient rien.</p>

<h3>Pourquoi utilisons-nous tous les mêmes applis ?</h3>
<p>Imaginez qu’un ami vous propose une nouvelle messagerie, plus jolie et plus respectueuse de vos données. Vous l’installez, mais aucun de vos proches n’y est. Vous revenez donc à l’ancienne.</p>
<p>Une messagerie est utile quand les autres l’utilisent aussi. Chaque nouvelle personne la rend plus intéressante pour toutes les autres. C’est l’<b>effet de réseau</b>. Les économistes y voient une <a href="#c-externalite">externalité</a> positive, parce que cette personne vous rend service sans être payée.</p>
<p>Une autre raison vient des coûts. Il est cher de créer une appli, mais accueillir un utilisateur de plus ne coûte presque rien. Plus l’entreprise est grande, moins chaque utilisateur lui coûte (voir <a href="#c-rendements-croissants">les rendements croissants</a>).</p>
<p>À la fin, il ne reste souvent qu’une ou deux grandes entreprises (voir <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a>). Elles peuvent alors ajouter des publicités ou changer leurs conditions. Vous râlez peut-être, mais vous restez, parce que tous vos contacts sont là.</p>

<h3>Peut-on faire autrement ?</h3>
<p>Certaines applis gagnent leur vie d’une autre manière.</p>
<ul>
<li><b>Une version de base gratuite</b> et des fonctions payantes. On appelle cela le « freemium ».</li>
<li><b>Des achats dans l’appli,</b> comme dans beaucoup de jeux.</li>
<li><b>Des dons,</b> comme pour Wikipédia.</li>
<li><b>Un abonnement sans publicité.</b> Vous découvrez alors combien vaut votre attention, puisque l’appli vous demande de la remplacer par de l’argent.</li>
</ul>
<p>Les États ont aussi fixé des règles. Dans l’Union européenne, une loi protège les données personnelles depuis 2018. Une autre impose des obligations aux très grandes plateformes depuis 2024. En Suisse, la nouvelle loi sur la protection des données s’applique depuis le 1er septembre 2023. Les entreprises doivent notamment vous dire clairement ce qu’elles font de vos données.</p>
<p>Accepteriez-vous de payer 10 francs par mois pour vos applis préférées, si elles arrêtaient la publicité ?</p>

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
