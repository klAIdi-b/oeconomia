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
          ? `Le cafetier qui a accepté 10 000 satoshis le matin ne détient plus que ${soir.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} francs le soir. Pour garder un prix de 5 francs, il lui faudrait changer son prix en bitcoin plusieurs fois par jour.`
          : `Le cafetier y gagne cette fois, ses 10 000 satoshis valent ${soir.toLocaleString("fr-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} francs le soir. Le client, lui, aurait payé le même café avec moins de satoshis le soir. Un prix qui change sans cesse rend le bitcoin peu pratique comme unité de compte.`;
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
        e: "Une monnaie sert d’intermédiaire des échanges, d’unité de compte et de réserve de valeur. Le cours du bitcoin varie souvent de plusieurs pour cent en un jour. Un commerçant qui afficherait ses prix en bitcoin devrait donc les changer sans cesse. Presque partout, les prix restent ainsi fixés en monnaie officielle, et le bitcoin n’est converti qu’au moment du paiement." },
      { q: "Pourquoi le nombre de bitcoins ne peut-il pas dépasser 21 millions ?", o: ["Parce que la Banque des règlements internationaux l’a décidé", "Parce que les mineurs ont voté cette limite en 2017", "Parce que cette limite est inscrite dans les règles du logiciel", "Parce qu’il n’existe pas assez d’électricité pour en créer plus"], c: 2,
        e: "Les règles du logiciel, lancé en janvier 2009 par Satoshi Nakamoto, prévoient que la création de nouveaux bitcoins diminue de moitié environ tous les quatre ans, jusqu’à un total de 21 millions. Aucune banque centrale ne peut en créer davantage. Ses partisans y voient une protection contre l’inflation, ses critiques une source d’instabilité." },
      { q: "Quelle différence principale sépare le bitcoin du franc détenu sur un compte bancaire ?", o: ["Le bitcoin est garanti par la Banque nationale suisse", "Le bitcoin n’a pas d’autorité centrale qui l’émet", "Le franc n’existe que sous forme de billets et de pièces", "Le bitcoin ne peut être échangé qu’entre banques agréées"], c: 1,
        e: "Le franc est émis par la Banque nationale suisse, et l’argent des comptes est créé par les banques quand elles accordent des crédits. Le bitcoin est enregistré dans un registre public, la blockchain, tenu par un réseau d’ordinateurs sans autorité centrale. Personne ne garantit sa valeur." },
      { q: "Selon l’économiste Hyman Minsky, comment se forment souvent les bulles financières ?", o: ["Par une hausse régulière des salaires et des prix", "Par une décision coordonnée des banques centrales", "Par une baisse durable des prix de l’énergie", "Par un excès de confiance pendant la hausse"], c: 3,
        e: "Pour Minsky, les périodes calmes encouragent la prise de risque. La hausse des prix attire de nouveaux acheteurs, qui empruntent ou parient sur la poursuite de la hausse. Quand la confiance se retourne, les ventes s’enchaînent et les prix chutent. Le bitcoin a connu plusieurs cycles de ce type, dont une baisse d’environ trois quarts entre novembre 2021 et la fin de 2022." },
      { q: "Que proposait Friedrich Hayek dans son livre de 1976 sur la monnaie ?", o: ["Remplacer toutes les monnaies par l’or", "Mettre des monnaies privées en concurrence", "Créer une monnaie unique mondiale", "Interdire les billets de banque au profit des chèques"], c: 1,
        e: "Dans « Pour une vraie concurrence des monnaies », Hayek proposait de retirer aux États le monopole de la monnaie. Des émetteurs privés se feraient concurrence, et les utilisateurs choisiraient la monnaie la plus stable. Les défenseurs des cryptomonnaies citent souvent ce livre, même si Hayek pensait à des monnaies dont la valeur serait stable, ce que le bitcoin n’est pas." }
    ] },
    html: `
<h3>Une pizza à 10 000 bitcoins</h3>
<p>Le 22 mai 2010, un programmeur américain achète deux pizzas pour 10 000 bitcoins. C’est l’un des premiers achats connus avec cette monnaie numérique, qui ne valait alors presque rien. Quinze ans plus tard, ces 10 000 bitcoins ont valu à certains moments plus d’un milliard de dollars, soit plus d’un demi-milliard par pizza. Le bitcoin fait rêver les uns et inquiète les autres. Il pose surtout une question que les économistes se posent depuis Aristote, celle de savoir ce qui fait qu’une chose est une monnaie.</p>

<h3>Comment fonctionne le bitcoin</h3>
<p>Le bitcoin a été décrit en 2008 dans un court texte signé d’un pseudonyme, Satoshi Nakamoto, dont l’identité reste inconnue, et il fonctionne depuis janvier 2009. Les bitcoins n’existent que sous forme numérique. Toutes les transactions sont inscrites dans un registre public, la <b>blockchain</b>, que des milliers d’ordinateurs tiennent à jour et vérifient, un peu comme un grand livre de comptes recopié en milliers d’exemplaires. Aucune banque ni aucun État ne le contrôle.</p>
<p>De nouveaux bitcoins sont créés pour récompenser les « mineurs », qui mettent leurs ordinateurs au service du réseau. Cette récompense diminue de moitié environ tous les quatre ans, et le total ne pourra jamais dépasser 21 millions. Cette règle d’émission, fixée dans le logiciel, est au cœur du projet, et elle marque la grande différence avec le franc. La quantité de francs dépend des décisions de la Banque nationale et des crédits accordés par les banques. L’offre de bitcoins, elle, ne réagit à aucune politique (voir la notion <a href="#c-monnaie-endogene">monnaie endogène</a>).</p>

<h3>Est-ce une monnaie ?</h3>
<p>Aristote distinguait déjà plusieurs rôles de la monnaie, et on lui reconnaît aujourd’hui trois <a href="#c-fonctions-monnaie">fonctions</a>. Elle sert d’<b>intermédiaire des échanges</b>, d’<b>unité de compte</b> pour exprimer les prix, et de <b>réserve de valeur</b> pour conserver du pouvoir d’achat. Le bitcoin remplit la première de façon limitée, puisqu’il permet de payer en ligne et que quelques commerces l’acceptent. Il remplit mal la deuxième. Son cours varie souvent de plusieurs pour cent en un jour, si bien que presque personne n’affiche ses prix en bitcoin. Le calculateur ci-dessous montre pourquoi. Il compte en satoshis, un satoshi étant un cent-millionième de bitcoin.</p>
<div class="vq-calc" data-calc="bitcoin"><p>Le calculateur demande JavaScript. Un café de 5 francs affiché 10 000 satoshis le matin, à un cours fictif de 50 000 francs le bitcoin (un satoshi est un cent-millionième de bitcoin). Valeur le soir = 5 × (1 + variation du cours).</p></div>
<p>La troisième fonction fait débat. Ses partisans voient dans le bitcoin un « or numérique », protégé de l’inflation par son offre limitée. Ses critiques rappellent que sa valeur a chuté d’environ trois quarts entre novembre 2021 et la fin de 2022, et qu’un bien aussi instable conserve mal le pouvoir d’achat à court terme. Reste à savoir sur quoi repose cette valeur. Elle ne s’appuie sur aucun revenu, comme les loyers d’un immeuble ou les bénéfices d’une entreprise. Pour ses critiques, elle dépend seulement de ce que d’autres accepteront de payer. Ses partisans l’expliquent plutôt par sa rareté programmée et par l’usage de son réseau.</p>

<h3>Bulles et confiance</h3>
<p>L’histoire du bitcoin est faite de flambées et d’effondrements. Le cours a dépassé 60 000 dollars en 2021, est retombé vers 16 000 dollars fin 2022, puis a dépassé 100 000 dollars en décembre 2024, plus de six fois son point bas. Ces montagnes russes ressemblent aux cycles que décrivait l’économiste <a href="#eco-minsky">Hyman Minsky</a>. La hausse attire de nouveaux acheteurs, qui parient sur sa poursuite, parfois en empruntant. Quand la confiance se retourne, les ventes s’enchaînent et les prix chutent. C’est l’<a href="#c-instabilite-financiere">instabilité financière</a> qu’il voyait au cœur des marchés.</p>
<p>Des plateformes d’échange ont aussi fait faillite, comme FTX en 2022, et des clients y ont perdu leurs avoirs. Ces plateformes jouent le rôle de banques sans en avoir les protections. Du côté des autorités, l’Union européenne a adopté en 2023 un règlement sur les crypto-actifs, appelé MiCA. En Suisse, l’Autorité fédérale de surveillance des marchés financiers, la FINMA, encadre les activités liées aux cryptomonnaies, et la région de Zoug s’est fait connaître sous le nom de « Crypto Valley ».</p>

<h3>Le débat des économistes</h3>
<p>En 1976, l’économiste autrichien <a href="#eco-hayek">Friedrich Hayek</a> proposait de retirer aux États le monopole de la monnaie et de laisser des émetteurs privés se faire concurrence. Les défenseurs des cryptomonnaies citent souvent ce livre. Hayek pensait pourtant à des monnaies dont la valeur resterait stable, ce que le bitcoin n’est pas.</p>
<p>D’autres économistes jugent au contraire le bitcoin coûteux et inutile. Son réseau consomme beaucoup d’électricité, entre 140 et 190 térawattheures par an en 2025, davantage que la Suède entière, selon les estimations de l’Université de Cambridge. Le Salvador en a fait une monnaie légale en 2021, mais il a dû rendre son acceptation facultative en 2025, dans le cadre d’un accord avec le Fonds monétaire international.</p>
<p>Les technologies nées du bitcoin intéressent pourtant les banques centrales. Beaucoup étudient une monnaie numérique de banque centrale, qui garderait la stabilité de la monnaie officielle. D’autres acteurs ont créé des « stablecoins », des jetons dont la valeur est liée au dollar ou à l’euro. Cette fiche décrit des mécanismes et ne donne aucun conseil de placement.</p>

<h3>Sources</h3>
<ul>
<li>Satoshi Nakamoto, « Bitcoin: A Peer-to-Peer Electronic Cash System », 2008.</li>
<li>Friedrich A. Hayek, <i>Denationalisation of Money</i>, Institute of Economic Affairs, 1976.</li>
<li>Hyman P. Minsky, <i>Stabilizing an Unstable Economy</i>, Yale University Press, 1986.</li>
<li>Université de Cambridge, Cambridge Bitcoin Electricity Consumption Index.</li>
<li>Règlement (UE) 2023/1114 sur les marchés de crypto-actifs (MiCA) ; FINMA, informations sur les crypto-actifs.</li>
</ul>

${retenir([
  "Le bitcoin est une monnaie numérique sans autorité centrale, dont le nombre est limité à 21 millions par les règles du logiciel.",
  "Il remplit mal la fonction d’unité de compte, car son cours varie beaucoup, même en un jour.",
  "Sa valeur ne repose sur aucun revenu. Pour ses critiques, elle dépend seulement de ce que d’autres accepteront de payer. Elle a connu plusieurs bulles et effondrements.",
  "Ses partisans y voient un « or numérique », ses critiques un actif instable et gourmand en énergie.",
  "Cette fiche décrit des mécanismes et ne donne aucun conseil de placement."
], `les notions <a href="#c-fonctions-monnaie">fonctions de la monnaie</a>, <a href="#c-monnaie-endogene">monnaie endogène</a> et <a href="#c-instabilite-financiere">instabilité financière</a>, et les situations <a href="#vq-epargner">sur l’épargne</a> et <a href="#vq-mon-inflation">sur l’inflation</a>.`)}
`
  };
})();
