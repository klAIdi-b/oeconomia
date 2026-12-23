/* Œconomia, l’économie du quotidien : le bitcoin est-il une monnaie ? (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Mécanismes seulement, aucun conseil de placement ; exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const nb = (x) => Math.round(x).toLocaleString("fr-CH");

  OEC.calculs = OEC.calculs || {};
  /* Un café affiché en bitcoin le matin : ce que vaut ce prix en francs le soir, selon la variation du cours dans la journée. */
  OEC.calculs.bitcoin = (el) => {
    el.innerHTML = `<p class="vq-t">Un café payé en bitcoin (exemple fictif, 1 bitcoin = 50 000 fr.)</p>
      <p>Un satoshi est un cent-millionième de bitcoin.</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqbV">Variation du cours du bitcoin dans la journée<output id="vqbV-o"></output></label><input type="range" id="vqbV" min="-15" max="15" step="1" value="-5"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Prix du café affiché le matin</small><b>5 fr. = 10 000 satoshis</b></div>
        <div><small>Valeur de ces satoshis le soir</small><b id="vqbR1"></b></div>
        <div><small>Satoshis nécessaires le soir pour 5 fr.</small><b id="vqbR2"></b></div>
      </div>
      <p class="vq-msg" id="vqbMsg"></p>`;
    const q = (s) => el.querySelector(s), V = q("#vqbV");
    const maj = () => {
      const v = +V.value / 100, soir = 5 * (1 + v), sats = 10000 / (1 + v);
      q("#vqbV-o").textContent = (v > 0 ? "+" : "") + Math.round(v * 100) + " %";
      q("#vqbR1").textContent = soir.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " fr.";
      q("#vqbR2").textContent = nb(sats);
      q("#vqbMsg").textContent = v === 0
        ? "Si le cours ne bouge pas, le prix en bitcoin reste valable toute la journée. Sur plusieurs jours, c’est rarement le cas."
        : v < 0
          ? `Le cafetier a accepté 10 000 satoshis le matin. Le soir, ils ne valent plus que ${soir.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} francs. S’il veut toujours gagner 5 francs par café, il doit changer son prix en bitcoins plusieurs fois par jour.`
          : `Cette fois, le cafetier y gagne. Ses 10 000 satoshis valent ${soir.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} francs le soir. Mais en venant le soir, vous auriez payé le même café avec moins de satoshis. Avec un prix qui change sans arrêt, personne ne s’y retrouve.`;
    };
    V.addEventListener("input", maj);
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["bitcoin"] = {
    auteurs: ["hayek", "minsky"],
    notions: ["fonctions-monnaie", "instabilite-financiere", "monnaie-endogene"],
    liens: { questions: ["monnaie", "finance"], situations: ["epargner", "mon-inflation"] },
    quiz: { theme: "monnaie", quiz: [
      { q: "Parmi les trois fonctions classiques de la monnaie, laquelle le bitcoin remplit-il le plus mal ?", o: ["Servir d’unité de compte pour fixer les prix", "Servir d’intermédiaire dans les échanges", "Servir de réserve de valeur pour plus tard", "Aucune, il les remplit aussi bien que le franc"], c: 0,
        e: "Une monnaie sert à payer, à afficher les prix et à garder de la valeur. Or le prix du bitcoin change souvent de plusieurs pour cent en un jour. Un magasin devrait modifier ses étiquettes sans arrêt. Presque partout, les prix restent donc en monnaie officielle, et l’on fait la conversion au moment de payer." },
      { q: "Pourquoi le nombre de bitcoins ne peut-il pas dépasser 21 millions ?", o: ["Parce que la Banque des règlements internationaux l’a décidé", "Parce que les mineurs ont voté cette limite en 2017", "Parce que cette limite est inscrite dans les règles du logiciel", "Parce qu’il n’existe pas assez d’électricité pour en créer plus"], c: 2,
        e: "Les règles du logiciel, lancé en janvier 2009 par Satoshi Nakamoto, prévoient que la création de nouveaux bitcoins diminue de moitié environ tous les quatre ans, jusqu’à un total de 21 millions. Aucune banque centrale ne peut en créer davantage. Pour ses partisans, cela protège contre l’inflation. Pour ses critiques, cela rend son prix encore plus instable." },
      { q: "Quelle différence principale sépare le bitcoin du franc détenu sur un compte bancaire ?", o: ["Le bitcoin est garanti par la Banque nationale suisse", "Le bitcoin n’a pas d’autorité centrale qui l’émet", "Le franc n’existe que sous forme de billets et de pièces", "Le bitcoin ne peut être échangé qu’entre banques agréées"], c: 1,
        e: "Le franc est émis par la Banque nationale suisse, et l’argent des comptes est créé par les banques quand elles accordent des crédits. Le bitcoin est enregistré dans un registre public, la blockchain, tenu par un réseau d’ordinateurs sans autorité centrale. Personne ne garantit sa valeur." },
      { q: "Selon l’économiste Hyman Minsky, comment se forment souvent les bulles financières ?", o: ["Par une hausse régulière des salaires et des prix", "Par une décision coordonnée des banques centrales", "Par une baisse durable des prix de l’énergie", "Par un excès de confiance pendant la hausse"], c: 3,
        e: "Pour Minsky, on prend plus de risques quand tout va bien. Les prix montent, de nouveaux acheteurs arrivent, et certains empruntent pour acheter. Puis on commence à douter, beaucoup vendent en même temps, et les prix chutent. Le bitcoin a connu plusieurs cycles de ce type, dont une baisse d’environ trois quarts entre novembre 2021 et la fin de 2022." },
      { q: "Que proposait Friedrich Hayek dans son livre de 1976 sur la monnaie ?", o: ["Remplacer toutes les monnaies par l’or", "Mettre des monnaies privées en concurrence", "Créer une monnaie unique mondiale", "Interdire les billets de banque au profit des chèques"], c: 1,
        e: "Dans « Pour une vraie concurrence des monnaies », Hayek proposait de retirer aux États le monopole de la monnaie. Des émetteurs privés se feraient concurrence, et les utilisateurs choisiraient la monnaie la plus stable. Les défenseurs des cryptomonnaies citent souvent ce livre, même si Hayek pensait à des monnaies dont la valeur serait stable, ce que le bitcoin n’est pas." }
    ] },
    html: `
<h3>Deux pizzas à 10 000 bitcoins</h3>
<p>Le 22 mai 2010, un programmeur américain qui avait faim a acheté deux pizzas et les a payées 10 000 bitcoins. À ce moment-là, ils ne valaient presque rien. Quinze ans plus tard, ces 10 000 bitcoins ont valu par moments plus d’un milliard de dollars.</p>
<p>Ce genre d’histoire fait rêver, et chacun connaît quelqu’un qui a gagné de l’argent avec le bitcoin, ou quelqu’un qui en a perdu. Mais peut-on vraiment s’en servir comme des francs que l’on a dans la poche ?</p>

<h3>Qu’est-ce qu’un bitcoin ?</h3>
<p>C’est une monnaie qui n’existe que sur des ordinateurs. Elle a été décrite en 2008 par une personne, ou un groupe, qui signe Satoshi Nakamoto et dont on ignore toujours l’identité. Le système fonctionne depuis janvier 2009.</p>
<p>Quand on paie avec une carte, la banque note que l’on a moins d’argent et que le magasin en a plus. Avec le bitcoin, il n’y a pas de banque. Tous les paiements sont inscrits dans une sorte de grand cahier public, la <b>blockchain</b>, dont des milliers d’ordinateurs gardent une copie et vérifient le contenu.</p>
<p>Les personnes qui prêtent leurs ordinateurs au réseau, que l’on appelle des « mineurs », reçoivent de nouveaux bitcoins en échange. Cette récompense est divisée par deux environ tous les quatre ans, et il n’y aura jamais plus de 21 millions de bitcoins, car c’est écrit dans le programme. Avec le franc, c’est différent, puisque la Banque nationale et les banques peuvent en créer plus ou moins selon les besoins de l’économie (voir <a href="#c-monnaie-endogene">la monnaie endogène</a>).</p>

<h3>Une monnaie doit rendre trois services</h3>
<p>Aristote distinguait déjà plusieurs rôles de la monnaie. Elle sert à payer, à afficher les prix et à garder de la valeur pour plus tard (voir <a href="#c-fonctions-monnaie">les fonctions de la monnaie</a>).</p>
<p>On peut <b>payer</b> avec des bitcoins, en ligne et dans quelques magasins, même si la plupart des commerces ne les acceptent pas. Pour <b>afficher les prix</b>, en revanche, le bitcoin pose problème. Son cours change souvent de plusieurs pour cent en une journée, et l’on imagine mal un café dont le prix ne serait plus le même le matin et le soir. Presque personne n’affiche donc ses prix en bitcoins. Le calculateur permet de s’en rendre compte. Il compte en satoshis, dont il faut cent millions pour faire un bitcoin.</p>
<div class="vq-calc" data-calc="bitcoin"><p>Le calculateur demande JavaScript. Un café de 5 francs affiché 10 000 satoshis le matin, à un cours fictif de 50 000 francs le bitcoin (un satoshi est un cent-millionième de bitcoin). Valeur le soir = 5 × (1 + variation du cours).</p></div>
<p>Pour <b>garder de la valeur</b>, les avis divergent. Ses partisans parlent d’« or numérique », parce que son nombre limité empêche quiconque d’en fabriquer trop. Ses critiques rappellent qu’il a perdu environ trois quarts de sa valeur entre novembre 2021 et la fin de 2022. Une personne qui aurait eu besoin de son argent à ce moment-là en aurait perdu une grande partie.</p>

<h3>Pourquoi vaut-il quelque chose ?</h3>
<p>Un immeuble rapporte des loyers et une entreprise fait des bénéfices, alors qu’un bitcoin ne rapporte rien tant qu’on ne le vend pas. Pour ses critiques, il vaut donc seulement ce que la prochaine personne voudra bien payer. Ses partisans répondent qu’il est rare et que son réseau est utile.</p>

<h3>Des hausses et des chutes spectaculaires</h3>
<p>En 2021, un bitcoin a dépassé 60 000 dollars. À la fin de 2022, il n’en valait plus que 16 000 environ, avant de passer au-dessus de 100 000 dollars en décembre 2024.</p>
<p>L’économiste <a href="#eco-minsky">Hyman Minsky</a> avait décrit ce genre de mouvement bien avant l’invention du bitcoin. Le prix monte, tout le monde en parle, et de nouvelles personnes achètent de peur de rater une occasion, parfois en empruntant. Puis quelqu’un s’inquiète et vend, d’autres le suivent, et le prix s’effondre (voir <a href="#c-instabilite-financiere">l’instabilité financière</a>).</p>

<h3>Et si la plateforme fait faillite ?</h3>
<p>Beaucoup de gens achètent leurs bitcoins sur un site spécialisé et les y laissent. Ces sites ressemblent à des banques, sans offrir les mêmes protections. En 2022, la plateforme FTX a fait faillite, et des clients ont perdu leur argent.</p>
<p>L’Union européenne a adopté en 2023 des règles pour ce secteur, sous le nom de MiCA. En Suisse, c’est l’Autorité fédérale de surveillance des marchés financiers (FINMA) qui surveille les activités liées aux cryptomonnaies. Beaucoup d’entreprises du domaine se sont installées dans la région de Zoug, que l’on surnomme la « Crypto Valley ».</p>

<h3>Les économistes ne sont pas d’accord</h3>
<p>En 1976, <a href="#eco-hayek">Friedrich Hayek</a> proposait que des entreprises privées créent leur propre monnaie et que chacun choisisse la meilleure. Les défenseurs du bitcoin aiment citer ce livre, en oubliant parfois que Hayek pensait à des monnaies stables, ce que le bitcoin n’est pas.</p>
<p>D’autres le trouvent inutile et trop gourmand en électricité. Selon l’Université de Cambridge, son réseau en a consommé entre 140 et 190 térawattheures en 2025, plus que toute la Suède. Le Salvador en a fait une monnaie officielle en 2021, mais en 2025, il a dû laisser les commerces libres de le refuser pour obtenir l’accord du Fonds monétaire international.</p>
<p>Le bitcoin a tout de même donné des idées. Des banques centrales étudient leur propre monnaie numérique, qui serait aussi stable que la monnaie actuelle, et des entreprises ont créé des « stablecoins », dont la valeur suit celle du dollar ou de l’euro.</p>
<p>Cette page explique comment fonctionne le bitcoin. Elle ne conseille ni d’en acheter, ni de ne pas en acheter.</p>

<h3>Sources</h3>
<ul>
<li>Satoshi Nakamoto, « Bitcoin: A Peer-to-Peer Electronic Cash System », 2008.</li>
<li>Friedrich A. Hayek, <i>Denationalisation of Money</i>, Institute of Economic Affairs, 1976.</li>
<li>Hyman P. Minsky, <i>Stabilizing an Unstable Economy</i>, Yale University Press, 1986.</li>
<li>Université de Cambridge, Cambridge Bitcoin Electricity Consumption Index.</li>
<li>Règlement (UE) 2023/1114 sur les marchés de crypto-actifs (MiCA) ; FINMA, informations sur les crypto-actifs.</li>
</ul>

${retenir([
  "Le bitcoin existe seulement sur des ordinateurs. Aucune banque ne le contrôle, et il n’y en aura jamais plus de 21 millions.",
  "Son prix change trop vite pour que l’on puisse afficher des prix en bitcoins.",
  "Il ne rapporte rien tant qu’on ne le vend pas. Pour ses critiques, il vaut seulement ce que quelqu’un d’autre veut bien payer.",
  "Son prix a déjà connu de très fortes hausses et de très fortes chutes.",
  "Cette page ne donne aucun conseil de placement."
], `les notions <a href="#c-fonctions-monnaie">fonctions de la monnaie</a>, <a href="#c-monnaie-endogene">monnaie endogène</a> et <a href="#c-instabilite-financiere">instabilité financière</a>, et les situations <a href="#vq-epargner">sur l’épargne</a> et <a href="#vq-mon-inflation">sur l’inflation</a>.`)}
`
  };
})();
