/* Œconomia, L’actualité décodée : la Réserve fédérale relève ses taux (fiche rédigée le 17.12.2026).
   Fiche chargée à la demande (table TOURNANTS de chargement.js, rubrique « actualite », adresse #ad-…). */
(function () {
  OEC.tournants = OEC.tournants || {};
  OEC.tournants["fed-taux-2026"] = {
    notions: ["politique-monetaire", "anticipations-rationnelles", "stagflation", "choix-public", "taux-de-change"],
    quiz: { theme: "monnaie", quiz: [
      { q: "Quel taux la Réserve fédérale a-t-elle relevé le 9 décembre 2026 ?", o: ["Le taux des crédits immobiliers à trente ans", "Le taux des prêts d’une nuit entre banques", "Le rendement des obligations d’État à dix ans", "Le taux versé sur les comptes d’épargne"], c: 1,
        e: "La Fed fixe une fourchette pour le taux des prêts d’une nuit entre banques. Les autres taux, comme ceux des crédits immobiliers ou des obligations à dix ans, en dépendent en partie, mais ils dépendent aussi de ce que les marchés attendent pour les années suivantes." },
      { q: "Pourquoi une hausse des taux ne fait-elle pas baisser tout de suite le prix de l’essence ?", o: ["Parce qu’elle fait baisser le dollar et renchérit le pétrole", "Parce qu’elle ne touche que les crédits des ménages", "Parce que la Fed fixe aussi les taxes sur l’essence", "Parce qu’elle freine la demande sans produire de pétrole"], c: 3,
        e: "Une hausse des taux rend le crédit plus cher et freine les dépenses des ménages comme des entreprises. Elle ne produit pas un baril de plus, et elle tend plutôt à faire monter le dollar. Face à un choc sur l’offre d’énergie, elle cherche surtout à empêcher que la hausse des prix se propage aux salaires et aux autres prix. Les taxes sur l’essence, elles, sont fixées par les élus." },
      { q: "Pourquoi une banque centrale peut-elle monter ses taux alors que l’économie se porte bien ?", o: ["Pour freiner l’inflation avant qu’elle ne s’installe", "Pour aider l’État à payer moins d’intérêts", "Pour pousser les ménages à emprunter davantage", "Pour faire baisser le dollar face aux autres monnaies"], c: 0,
        e: "Quand l’activité est forte et que les prix montent trop vite, une banque centrale monte ses taux pour calmer la demande avant que l’inflation ne s’installe dans les salaires et les contrats. Une hausse des taux renchérit au contraire la dette de l’État, freine les emprunts et tend à faire monter le dollar." }
    ] },
    html: `
<p class="ad-date">Fiche rédigée le 17 décembre 2026, avec les informations connues à cette date. Les décisions et les chiffres ont pu changer depuis.</p>

<h3>Ce qui s’est passé</h3>
<p>Le 9 décembre 2026, la Réserve fédérale des États-Unis (la Fed) a relevé son principal taux d’un quart de point de pourcentage (0,25 point) : il doit désormais se situer entre 4 % et 4,25 %. La décision a été prise à l’unanimité des douze membres du comité qui fixe les taux, et c’est déjà la deuxième hausse de l’année, après celle du 16 septembre, qui était elle-même la première depuis juillet 2023.</p>
<p>Pourquoi serrer la vis alors que tout semble aller bien ? Dans son communiqué, la Fed décrit une activité solide, des dépenses qui résistent et un chômage presque stable. Le problème, c’est l’inflation. Elle dépasse l’objectif de 2 % depuis plus de cinq ans et, même en laissant de côté l’énergie et l’alimentation, elle atteignait encore 3,3 % sur un an en juillet 2026. Or, depuis le début de la guerre avec l’Iran, fin février 2026, la flambée de l’énergie vient s’y ajouter. La Fed a donc tranché, et elle l’a fait malgré les appels répétés du président Donald Trump à baisser les taux.</p>

<h3>Les notions en jeu</h3>
<p>Pour comprendre cette décision, il faut partir de l’outil principal d’une banque centrale, la <a href="#c-politique-monetaire">politique monétaire</a>. Son effet passe pourtant beaucoup par les <a href="#c-anticipations-rationnelles">anticipations</a>, autrement dit par ce que chacun croit de l’inflation future, un thème au cœur des travaux de <a href="#eco-lucas">Robert Lucas</a>. Dans le même registre, le choc sur le prix de l’énergie rappelle la <a href="#c-stagflation">stagflation</a> des années 1970. Enfin, la pression exercée par le président relance la question de l’indépendance des banques centrales, que la <a href="#c-choix-public">théorie des choix publics</a> a beaucoup étudiée.</p>

<h3>Le mécanisme</h3>
<p>Une hausse des taux agit comme un frein, mais un frein lent. Voyons les étapes :</p>
<ol>
<li>La Fed relève le taux auquel les banques se prêtent de l’argent pour une nuit.</li>
<li>Leur financement devient plus cher, et elles relèvent peu à peu les taux de leurs crédits.</li>
<li>Emprunter coûte donc plus cher, tandis qu’épargner rapporte un peu plus. Les ménages achètent moins à crédit ; les entreprises reportent certains investissements.</li>
<li>Mieux rémunérés, les placements en dollars attirent l’argent de l’étranger, et le dollar a tendance à monter. Les importations deviennent alors moins chères, ce qui freine aussi les prix (voir <a href="#c-taux-de-change">taux de change</a>).</li>
<li>La demande ralentit, et les entreprises ont plus de peine à augmenter leurs prix. Il faut toutefois de la patience : cet effet met souvent entre un et deux ans à se faire sentir.</li>
</ol>
<p>Le canal le plus rapide est pourtant psychologique. Si les ménages et les entreprises croient que la Fed ramènera l’inflation à 2 %, ils modèrent d’eux-mêmes leurs hausses de salaires et de prix. En d’autres termes, une partie du travail se fait avant même que les taux aient produit leur effet.</p>

<h3>Pièges de raisonnement</h3>
<ul>
<li><b>« La Fed fixe le taux des crédits immobiliers. »</b> Pas directement. Elle fixe un taux à très court terme, alors que le taux d’un crédit à trente ans dépend aussi de ce que les marchés attendent pour les années à venir. C’est ainsi qu’il peut même baisser quand la Fed monte, si les marchés prévoient un ralentissement.</li>
<li><b>« Si la Fed monte ses taux, c’est que l’économie va mal. »</b> C’est souvent l’inverse. Une banque centrale monte ses taux quand l’activité est forte et que les prix montent trop vite ; elle les baisse quand l’économie faiblit.</li>
<li><b>« Monter les taux fera baisser le prix de l’essence. »</b> Une hausse des taux ne produit pas un seul baril de pétrole. Les taux agissent sur la demande ; le prix de l’énergie, lui, se joue surtout du côté de l’offre. Ce que la Fed vise, c’est d’éviter que la hausse de l’énergie se transmette aux salaires, puis à tous les autres prix.</li>
</ul>

<h3>Ce que disent les différents camps</h3>
<p><b>Agir tôt contre l’inflation.</b> Dans la lignée de <a href="#eco-friedman">Milton Friedman</a>, beaucoup d’économistes jugent qu’une banque centrale qui tarde laisse l’inflation s’installer dans les esprits. Le jour où elle se décide, il lui faut une politique bien plus dure pour la faire reculer, comme les États-Unis l’ont vécu au début des années 1980. Pour eux, le calcul est simple : mieux vaut une hausse modérée aujourd’hui qu’une récession demain.</p>
<p><b>Ne pas surréagir à un choc d’énergie.</b> D’autres économistes, souvent d’inspiration <a href="#eco-keynes">keynésienne</a>, voient les choses autrement. La hausse vient d’abord de l’énergie, une cause que les taux ne peuvent pas corriger, et les monter risque de freiner l’emploi et l’investissement sans toucher au problème. Même l’inflation hors énergie, ajoutent-ils, est en partie gonflée par ce choc, qui renchérit les transports et la production. Mieux vaut, selon eux, attendre qu’il passe.</p>
<p><b>Qui doit décider ?</b> Reste la question du pouvoir. La Fed doit-elle écouter les élus ? Ou au contraire s’en tenir à l’écart ? Les partisans de l’indépendance rappellent qu’un gouvernement est tenté de baisser les taux avant une élection, quitte à payer ensuite le prix d’une inflation plus forte. Leurs critiques répondent que des décisions aussi lourdes pour l’emploi et la dette publique devraient rendre davantage de comptes aux élus. Certains plaident pour une coordination plus étroite entre budget et monnaie.</p>
<p>À l’heure d’écrire ces lignes, il est difficile de dire lequel de ces diagnostics les prochains mois confirmeront. Une chose est sûre, la décision du 9 décembre ne clôt pas le débat. Reste à savoir si l’inflation reculera, et à quel prix pour l’emploi.</p>

<h3>Sources</h3>
<ul>
<li>Réserve fédérale, « Federal Reserve issues FOMC statement », communiqué, 9 décembre 2026, <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm" target="_blank" rel="noopener">federalreserve.gov</a>.</li>
<li>Bureau of Economic Analysis, « Personal Income and Outlays, July 2026 », 26 août 2026, <a href="https://www.bea.gov/news/2026/personal-income-and-outlays-july-2026" target="_blank" rel="noopener">bea.gov</a> (indice des prix PCE hors énergie et alimentation, +3,3 % sur un an).</li>
<li>Euronews, « Fed raises rates for the first time since 2023 in unanimous vote, defying Trump », 16 septembre 2026, <a href="https://www.euronews.com/2026/09/16/fed-raises-rates-for-the-first-time-since-2023-in-unanimous-vote-defying-trump" target="_blank" rel="noopener">euronews.com</a>.</li>
<li>Fonds monétaire international, « The oil market absorbed the war shock, but buffers are running low », blog, 15 juillet 2026, <a href="https://www.imf.org/en/blogs/articles/2026/07/15/the-oil-market-absorbed-the-war-shock-but-buffers-are-running-low" target="_blank" rel="noopener">imf.org</a>.</li>
</ul>
`
  };
})();
