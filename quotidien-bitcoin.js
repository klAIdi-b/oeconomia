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
        e: "Une monnaie sert à payer, à afficher les prix et à garder de la valeur. Or le prix du bitcoin change souvent de plusieurs pour cent en un jour, ce qui obligerait un magasin à modifier ses étiquettes sans arrêt. Presque partout, les prix restent donc en monnaie officielle, et l’on fait la conversion au moment de payer." },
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
<h3>Les pizzas les plus chères du monde</h3>
<p>Le 22 mai 2010, un programmeur américain a faim. Il propose 10 000 bitcoins à qui voudra bien lui faire livrer deux pizzas, quelqu’un accepte, et tout le monde est content : à l’époque, ces bitcoins ne valent presque rien. Quinze ans plus tard, la même somme a dépassé par moments le milliard de dollars.</p>
<p>Ce genre d’histoire explique une bonne partie de la fascination pour le bitcoin. Chacun connaît quelqu’un qui en a gagné, ou qui aurait pu, et parfois quelqu’un d’autre qui préfère ne plus en parler. Derrière ces récits se cache pourtant une question que les économistes se posent depuis très longtemps : qu’est-ce qui fait qu’une chose est une monnaie ?</p>

<h3>Un grand cahier que personne ne possède</h3>
<p>Quand on paie par carte, une banque note que nous avons un peu moins d’argent et que le magasin en a un peu plus. Le bitcoin a été imaginé pour se passer de cette banque. Il a été décrit en 2008 par une personne, ou un groupe, qui signe Satoshi Nakamoto et dont on ignore toujours l’identité, et il fonctionne depuis janvier 2009. Tous les paiements sont inscrits dans une sorte de grand cahier public, la <b>blockchain</b>, dont des milliers d’ordinateurs gardent chacun une copie. Si quelqu’un essaie de tricher, les autres s’en aperçoivent.</p>
<p>Les personnes qui prêtent leurs ordinateurs au réseau, que l’on appelle des « mineurs », reçoivent en échange de nouveaux bitcoins. Cette récompense est divisée par deux environ tous les quatre ans, et il n’y aura jamais plus de 21 millions de bitcoins, parce que c’est écrit dans le programme. C’est là toute la différence avec le franc, dont la quantité varie selon les décisions de la Banque nationale et les crédits accordés par les banques (voir <a href="#c-monnaie-endogene">la monnaie endogène</a>). Le bitcoin, lui, ne s’adapte à rien ni à personne.</p>

<h3>Une monnaie, vraiment ?</h3>
<p>On attend d’une monnaie qu’elle nous rende trois services, dont Aristote parlait déjà (voir <a href="#c-fonctions-monnaie">les fonctions de la monnaie</a>). Elle doit d’abord servir à <b>payer</b>. Sur ce point, le bitcoin s’en sort à moitié : quelques commerces l’acceptent, en ligne surtout, mais la plupart l’ignorent.</p>
<p>Elle doit aussi permettre d’<b>afficher des prix</b>, et là, les choses se gâtent. Le cours du bitcoin change souvent de plusieurs pour cent en une seule journée. Imaginons un café dont le prix ne serait plus le même au petit déjeuner et à l’heure de l’apéritif : le patron passerait son temps à refaire ses étiquettes. C’est pour cette raison que presque personne n’affiche ses prix en bitcoins. Le calculateur ci-dessous permet de s’en rendre compte ; il compte en satoshis, dont il faut cent millions pour faire un bitcoin.</p>
<div class="vq-calc" data-calc="bitcoin"><p>Le calculateur demande JavaScript. Un café de 5 francs affiché 10 000 satoshis le matin, à un cours fictif de 50 000 francs le bitcoin (un satoshi est un cent-millionième de bitcoin). Valeur le soir = 5 × (1 + variation du cours).</p></div>
<p>Enfin, une monnaie doit <b>garder de la valeur</b> pour plus tard, et c’est ici que les avis se séparent vraiment. Ses partisans y voient un « or numérique », que personne ne peut fabriquer en trop grande quantité. Ses critiques leur rappellent qu’entre novembre 2021 et la fin de 2022, il a perdu environ les trois quarts de sa valeur. Pour quelqu’un qui aurait eu besoin de ses économies à ce moment-là, l’or numérique avait un goût assez amer.</p>

<h3>Que vaut une chose qui ne rapporte rien ?</h3>
<p>Un immeuble rapporte des loyers, une entreprise des bénéfices. Un bitcoin, lui, ne rapporte rien tant qu’on ne l’a pas vendu. Ses critiques en concluent qu’il vaut seulement ce que le prochain acheteur voudra bien payer. Ses défenseurs répondent que sa rareté et l’utilité de son réseau suffisent à lui donner de la valeur.</p>
<p>Son histoire ressemble en tout cas à un tour de montagnes russes. Le bitcoin a dépassé 60 000 dollars en 2021, est retombé vers 16 000 à la fin de 2022, puis a franchi les 100 000 dollars en décembre 2024. L’économiste <a href="#eco-minsky">Hyman Minsky</a> avait décrit ce genre d’emballement bien avant l’invention du bitcoin. Le prix monte, on en parle partout, et de nouveaux acheteurs se précipitent de peur de rater une occasion, quitte à emprunter. Puis quelqu’un s’inquiète et vend, d’autres l’imitent, et tout le monde cherche la sortie en même temps (voir <a href="#c-instabilite-financiere">l’instabilité financière</a>).</p>

<h3>Et quand la plateforme disparaît ?</h3>
<p>La plupart des gens n’ont pas de blockchain sur leur bureau. Ils achètent leurs bitcoins sur un site spécialisé et les y laissent, un peu comme on laisse de l’argent à la banque. La ressemblance est trompeuse, car ces plateformes n’offrent pas les mêmes protections. Les clients de FTX l’ont appris à leurs dépens en 2022, quand la société a fait faillite avec une partie de leur argent.</p>
<p>Les autorités ont commencé à réagir. L’Union européenne a adopté en 2023 des règles pour ce secteur, sous le nom de MiCA, et en Suisse, l’Autorité fédérale de surveillance des marchés financiers (FINMA) surveille les activités liées aux cryptomonnaies. Le pays y est d’ailleurs bien représenté, puisque de nombreuses entreprises du domaine se sont installées dans la région de Zoug, surnommée la « Crypto Valley ».</p>

<h3>Des économistes partagés</h3>
<p>En 1976, <a href="#eco-hayek">Friedrich Hayek</a> proposait déjà de retirer aux États le monopole de la monnaie et de laisser des entreprises privées se faire concurrence. Les amateurs de bitcoin citent volontiers ce livre. Ils oublient parfois de préciser que Hayek pensait à des monnaies stables, ce que le bitcoin n’est justement pas.</p>
<p>D’autres le jugent surtout inutile et gourmand. D’après l’Université de Cambridge, son réseau a consommé entre 140 et 190 térawattheures d’électricité en 2025, plus que toute la Suède. Le Salvador, qui en avait fait une monnaie officielle en 2021, a dû rendre son acceptation facultative en 2025 pour obtenir l’accord du Fonds monétaire international.</p>
<p>Il serait pourtant injuste d’en rester là, car le bitcoin a donné des idées à beaucoup de monde. Des banques centrales étudient leur propre monnaie numérique, qui serait aussi stable que celle que nous connaissons, et des entreprises ont créé des « stablecoins », dont la valeur suit celle du dollar ou de l’euro. Cette page ne conseille ni d’acheter des bitcoins, ni de s’en passer. Mais si l’on vous en propose un jour contre une pizza, vous saurez au moins pourquoi la question mérite réflexion.</p>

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
