/* Œconomia, l’économie du quotidien : la voiture d’occasion et le marché des « citrons » (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  OEC.calculs = OEC.calculs || {};
  /* Modèle d’Akerlof à deux qualités (chiffres fictifs). Bonne voiture : 12 000 fr. pour l’acheteur, 10 000 fr. au moins pour le vendeur.
     Citron : 5 000 fr. pour l’acheteur, 4 000 fr. pour le vendeur. Sans information, l’acheteur paie la valeur moyenne attendue. */
  OEC.calculs.citrons = (el) => {
    el.innerHTML = `<p class="vq-t">Le marché des citrons (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqoS">Part de citrons parmi les voitures à vendre<output id="vqoS-o"></output></label><input type="range" id="vqoS" min="0" max="100" step="5" value="20"></div>
        <div class="ctrl"><label for="vqoE"><span>Une expertise révèle l’état de chaque voiture</span></label><select id="vqoE"><option value="0">Non</option><option value="1">Oui</option></select></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Prix qu’un acheteur accepte</small><b id="vqoR1"></b></div>
        <div><small>Bonnes voitures en vente</small><b id="vqoR2"></b></div>
      </div>
      <p class="vq-msg" id="vqoMsg"></p>`;
    const sl = el.querySelector("#vqoS"), ex = el.querySelector("#vqoE");
    const maj = () => {
      const s = +sl.value / 100, info = ex.value === "1";
      el.querySelector("#vqoS-o").textContent = Math.round(s * 100) + " %";
      let prix, restent, msg;
      if (info) { prix = "12 000 ou 5 000 fr."; restent = "Oui"; msg = "Grâce au contrôle, vous savez ce que vous achetez. Chaque voiture se vend à son juste prix, et les bons vendeurs restent."; }
      else {
        const p = s * 5000 + (1 - s) * 12000;
        if (s === 0) { prix = chf(12000); restent = "Oui"; msg = "Sans citron, il n’y a pas de doute sur la qualité. Les bonnes voitures se vendent normalement."; }
        else if (p >= 10000) { prix = chf(p); restent = "Oui"; msg = `Vous ne savez pas reconnaître un citron. Vous proposez donc un prix moyen, soit ${Math.round(p).toLocaleString("fr-CH")} francs. Les vendeurs de bonnes voitures acceptent encore. Mais si vous tombez sur un citron, vous le payez bien trop cher.`; }
        else { prix = chf(5000); restent = "Non"; msg = `Votre prix moyen (${chf(p)}) ne suffit plus aux vendeurs de bonnes voitures, qui veulent au moins 10 000 francs. Ils retirent leurs annonces. Il ne reste que des citrons, et le prix tombe à 5 000 francs.`; }
      }
      el.querySelector("#vqoR1").textContent = prix; el.querySelector("#vqoR2").textContent = restent; el.querySelector("#vqoMsg").textContent = msg;
    };
    sl.addEventListener("input", maj); ex.addEventListener("change", maj);
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["occasion"] = {
    auteurs: ["stiglitz"],
    notions: ["asymetrie-information", "jeux-repetes", "alea-moral"],
    liens: { situations: ["assurance", "credit"] },
    quiz: { theme: "marche", quiz: [
      { q: "Dans le modèle d’Akerlof, pourquoi les vendeurs de bonnes voitures quittent-ils le marché ?", o: ["Parce que la loi leur interdit de vendre entre particuliers", "Parce que le prix moyen proposé est trop bas pour une bonne voiture", "Parce que les acheteurs préfèrent les voitures neuves", "Parce que les garagistes rachètent les bonnes voitures"], c: 1,
        e: "L’acheteur ne sait pas reconnaître un citron et propose donc un prix moyen. Or ce prix est trop bas pour le propriétaire d’une bonne voiture, qui préfère la garder. Il reste alors plus de citrons, les acheteurs proposent encore moins, et les bonnes voitures finissent par disparaître des annonces." },
      { q: "Quelle solution réduit le plus directement l’asymétrie d’information lors de l’achat d’une voiture d’occasion ?", o: ["Demander au vendeur si la voiture a eu des problèmes", "Comparer le prix avec d’autres annonces", "Faire contrôler la voiture par un expert", "Acheter la voiture la plus chère de l’annonce"], c: 2,
        e: "Un expert indépendant vous apprend ce que seul le vendeur savait. Le vendeur, lui, peut vous cacher un défaut. Les autres annonces vous indiquent le prix moyen, mais rien sur cette voiture. Un prix élevé ne prouve rien non plus, car on peut aussi demander cher pour un citron." },
      { q: "Pourquoi un garage qui vend des voitures d’occasion depuis vingt ans offre-t-il souvent une garantie ?", o: ["Parce que sa réputation compte pour ses ventes futures", "Parce que la loi oblige les garages à garantir dix ans", "Parce que ses clients connaissent mieux que lui l’état des voitures", "Parce qu’une garantie le dispense de faire contrôler les voitures"], c: 0,
        e: "Un garage revend des voitures toute l’année. S’il trompait ses clients, sa réputation en souffrirait, et ses ventes futures avec elle. Les économistes parlent de jeux répétés. La garantie envoie aussi un message, car un vendeur qui sait que sa voiture est en mauvais état n’a pas envie de payer les réparations." },
      { q: "En Suisse, qu’arrive-t-il souvent à la garantie légale lors d’une vente de voiture d’occasion entre particuliers ?", o: ["Elle est automatiquement prolongée à cinq ans", "Elle est reprise par l’assurance du véhicule", "Elle ne peut jamais être modifiée par contrat", "Elle est exclue par une clause « en l’état »"], c: 3,
        e: "Le Code des obligations prévoit une garantie contre les défauts, mais les parties peuvent l’exclure par contrat. Beaucoup de ventes entre particuliers se font « en l’état », sans garantie. Cette clause ne protège pas le vendeur qui cache volontairement un défaut. Pour le reste, l’acheteur prend un risque, et il a intérêt à faire contrôler la voiture." },
      { q: "Quel autre marché souffre du même problème que celui des voitures d’occasion ?", o: ["Les voitures neuves avec garantie d’usine", "L’assurance maladie facultative", "Les fruits et légumes vendus au poids", "Les billets de train à prix fixe"], c: 1,
        e: "Dans une assurance facultative où chacun connaît mieux que l’assureur sa propre santé, les personnes en bonne santé risquent de partir, comme les vendeurs de bonnes voitures. Il ne reste alors que les plus risqués. C’est la sélection adverse, décrite par Akerlof dans le même article de 1970." }
    ] },
    html: `
<h3>Une affaire trop belle</h3>
<p>L’annonce est parfaite. La voiture a huit ans, peu de kilomètres, elle n’a « jamais eu d’accident », et elle coûte bien moins cher que toutes les autres. On devrait se réjouir, et l’on se méfie. Pourquoi la vend-on si bon marché ? Le moteur a-t-il été entretenu ? La boîte de vitesses tiendra-t-elle encore six mois ?</p>
<p>Le vendeur connaît sans doute la réponse, mais il n’est pas sûr qu’il nous la donne. Cette situation banale, que tout acheteur de voiture a vécue un jour, a inspiré un article devenu célèbre, et elle a valu à son auteur, George Akerlof, une part du prix Nobel d’économie.</p>

<h3>Le marché des citrons</h3>
<p>Aux États-Unis, on appelle « citron » une voiture qui a belle allure et qui passe sa vie au garage. En 1970, Akerlof s’est demandé ce qui arrive à un marché où circulent des citrons que personne ne sait reconnaître.</p>
<p>Mettons-nous d’abord à la place de l’acheteur. Comme il ne peut pas distinguer une bonne voiture d’une mauvaise, il propose un prix moyen, histoire de ne pas trop perdre s’il tombe mal. Passons maintenant de l’autre côté. La personne qui vend une excellente voiture trouve ce prix beaucoup trop bas, et elle préfère la garder. Il reste donc une proportion plus grande de citrons parmi les annonces, les acheteurs s’en aperçoivent, ils baissent encore leur prix, et d’autres bons vendeurs s’en vont à leur tour.</p>
<p>Le cercle vicieux est en place. À la fin, il peut ne rester que des citrons, alors que bien des gens auraient été heureux d’acheter ou de vendre une bonne voiture. Personne n’a rien fait de mal ; il a suffi que l’un en sache plus que l’autre. C’est ce que les économistes appellent une <a href="#c-asymetrie-information">asymétrie d’information</a>.</p>

<h3>Le moment où tout bascule</h3>
<p>Quelques chiffres imaginaires permettent de voir à quel point l’équilibre est fragile. Supposons qu’une bonne voiture vaille 12 000 francs pour l’acheteur, et que son propriétaire n’accepte pas moins de 10 000 francs. Un citron, lui, ne vaut que 5000 francs, et son vendeur s’en débarrasse volontiers pour 4000.</p>
${table(["", "Valeur pour l’acheteur", "Prix minimum du vendeur"], [["Bonne voiture", "12 000 fr.", "10 000 fr."], ["Citron", "5 000 fr.", "4 000 fr."]])}
<p>Si une voiture sur cinq est un citron, une voiture prise au hasard vaut en moyenne 0,2 × 5000 + 0,8 × 12 000, soit 10 600 francs. L’acheteur veut bien payer cette somme, elle suffit aux bons vendeurs, et le marché fonctionne. Mais si la part des citrons dépasse environ 28,6 %, la moyenne passe sous la barre des 10 000 francs. D’un coup, les bons vendeurs retirent leurs annonces, et il ne reste que les citrons. Une différence de quelques points a tout fait basculer.</p>
<div class="vq-calc" data-calc="citrons"><p>Le calculateur demande JavaScript. Prix accepté = part de citrons × 5 000 + part de bonnes voitures × 12 000. Si ce prix est inférieur à 10 000 francs, les bonnes voitures quittent le marché.</p></div>

<h3>Comment on retrouve la confiance</h3>
<p>Dans la réalité, on vend heureusement beaucoup de bonnes voitures d’occasion, parce que les acheteurs et les vendeurs ont trouvé des parades. La plus directe est de faire examiner la voiture par un garagiste indépendant ou un club automobile  ; on apprend ainsi ce que seul le vendeur savait. En Suisse, les véhicules passent également un contrôle régulier au service cantonal des automobiles, et la date du dernier en dit déjà long.</p>
<p>La <b>garantie</b> joue un rôle plus subtil. Un vendeur qui la propose montre qu’il croit en sa voiture, car s’il s’agissait d’un citron, les réparations lui coûteraient bien trop cher. Michael Spence a étudié en 1973 ce genre de <b>signaux</b> à partir d’un tout autre exemple, celui des diplômes que l’on présente à un employeur. Il a partagé le prix Nobel 2001 avec Akerlof et <a href="#eco-stiglitz">Joseph Stiglitz</a>.</p>
<p>Reste la <b>réputation</b>. Un garage installé depuis vingt ans dans la même commune a besoin que ses clients reviennent et qu’ils parlent de lui en bien ; vendre un citron lui coûterait bien plus qu’il n’y gagnerait (voir <a href="#c-jeux-repetes">les jeux répétés</a>). Les notes et les avis laissés sur internet font à peu près le même travail entre des gens qui ne se reverront jamais.</p>

<h3>« Vendue en l’état »</h3>
<p>Ces trois petits mots méritent que l’on s’y arrête. En Suisse, la loi protège l’acheteur lorsque la chose achetée présente un défaut. Entre particuliers, pourtant, le contrat précise très souvent que la voiture est vendue « en l’état », autrement dit sans garantie. Si elle rend l’âme le mois suivant, l’acheteur paie la réparation.</p>
<p>Il existe une exception importante : cette formule ne protège pas un vendeur qui connaissait le défaut et l’a volontairement caché. Encore faut-il pouvoir le montrer, et c’est une bonne raison de poser ses questions par écrit avant de signer.</p>

<h3>Des citrons un peu partout</h3>
<p>Le raisonnement d’Akerlof ne s’arrête pas aux voitures. Une personne qui s’assure connaît sa santé mieux que son assureur (voir <a href="#vq-assurance">l’assurance maladie</a>), et celle qui demande un crédit sait mieux que la banque si elle pourra le rembourser (voir <a href="#vq-credit">le crédit</a>). Quant à l’employeur qui engage quelqu’un, il ne découvrira ses vraies qualités qu’après coup, d’où l’importance qu’il accorde aux diplômes et aux références.</p>
<p>Et l’affaire ne se termine pas toujours à la signature. Une fois le contrat conclu, certains font moins attention, comme un conducteur bien assuré qui se gare un peu plus près du mur. Les économistes parlent alors d’<a href="#c-alea-moral">aléa moral</a>, mais c’est déjà une autre histoire.</p>

<h3>Sources</h3>
<ul>
<li>George A. Akerlof, « The Market for “Lemons”: Quality Uncertainty and the Market Mechanism », <i>Quarterly Journal of Economics</i>, 84 (3), 1970.</li>
<li>Michael Spence, « Job Market Signaling », <i>Quarterly Journal of Economics</i>, 87 (3), 1973.</li>
<li>Académie royale des sciences de Suède, prix de la Banque de Suède en sciences économiques en mémoire d’Alfred Nobel 2001, présentation des travaux d’Akerlof, Spence et Stiglitz.</li>
<li>Code des obligations, art. 197 à 210 (garantie en raison des défauts de la chose vendue).</li>
</ul>

${retenir([
  "Le vendeur d’une voiture d’occasion en sait plus que l’acheteur. C’est une asymétrie d’information.",
  "Un acheteur méfiant propose un prix moyen. Les vendeurs de bonnes voitures le trouvent trop bas et s’en vont, comme l’a montré Akerlof en 1970.",
  "Un contrôle par un expert, une garantie et une bonne réputation aident à retrouver la confiance.",
  "En Suisse, une voiture vendue « en l’état » entre particuliers n’a en général pas de garantie. Le risque est pour l’acheteur.",
  "On retrouve le même problème dans l’assurance, le crédit et la recherche d’un emploi."
], `les notions <a href="#c-asymetrie-information">asymétrie d’information</a>, <a href="#c-jeux-repetes">jeux répétés</a> et <a href="#c-alea-moral">aléa moral</a>, et les situations <a href="#vq-assurance">sur l’assurance maladie</a> et <a href="#vq-credit">sur le crédit</a>.`)}
`
  };
})();
