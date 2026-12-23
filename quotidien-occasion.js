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
        e: "L’acheteur ne sait pas reconnaître un citron. Il propose donc un prix moyen. Ce prix est trop bas pour le propriétaire d’une bonne voiture, qui préfère la garder. Il reste alors plus de citrons, les acheteurs proposent encore moins, et les bonnes voitures finissent par disparaître des annonces." },
      { q: "Quelle solution réduit le plus directement l’asymétrie d’information lors de l’achat d’une voiture d’occasion ?", o: ["Demander au vendeur si la voiture a eu des problèmes", "Comparer le prix avec d’autres annonces", "Faire contrôler la voiture par un expert", "Acheter la voiture la plus chère de l’annonce"], c: 2,
        e: "Un expert indépendant vous apprend ce que seul le vendeur savait. Le vendeur, lui, peut vous cacher un défaut. Les autres annonces vous indiquent le prix moyen, mais rien sur cette voiture. Un prix élevé ne prouve rien non plus, car on peut aussi demander cher pour un citron." },
      { q: "Pourquoi un garage qui vend des voitures d’occasion depuis vingt ans offre-t-il souvent une garantie ?", o: ["Parce que sa réputation compte pour ses ventes futures", "Parce que la loi oblige les garages à garantir dix ans", "Parce que ses clients connaissent mieux que lui l’état des voitures", "Parce qu’une garantie le dispense de faire contrôler les voitures"], c: 0,
        e: "Un garage revend des voitures toute l’année. S’il trompait ses clients, sa réputation en souffrirait, et ses ventes futures avec elle. Les économistes parlent de jeux répétés. La garantie envoie aussi un message. Un vendeur qui sait que sa voiture est en mauvais état n’a pas envie de payer les réparations." },
      { q: "En Suisse, qu’arrive-t-il souvent à la garantie légale lors d’une vente de voiture d’occasion entre particuliers ?", o: ["Elle est automatiquement prolongée à cinq ans", "Elle est reprise par l’assurance du véhicule", "Elle ne peut jamais être modifiée par contrat", "Elle est exclue par une clause « en l’état »"], c: 3,
        e: "Le Code des obligations prévoit une garantie contre les défauts, mais les parties peuvent l’exclure par contrat. Beaucoup de ventes entre particuliers se font « en l’état », sans garantie. Cette clause ne protège pas le vendeur qui cache volontairement un défaut. Pour le reste, l’acheteur prend un risque, et il a intérêt à faire contrôler la voiture." },
      { q: "Quel autre marché souffre du même problème que celui des voitures d’occasion ?", o: ["Les voitures neuves avec garantie d’usine", "L’assurance maladie facultative", "Les fruits et légumes vendus au poids", "Les billets de train à prix fixe"], c: 1,
        e: "Dans une assurance facultative où chacun connaît mieux que l’assureur sa propre santé, les personnes en bonne santé risquent de partir, comme les vendeurs de bonnes voitures. Il ne reste alors que les plus risqués. C’est la sélection adverse, décrite par Akerlof dans le même article de 1970." }
    ] },
    html: `
<h3>Une affaire trop belle</h3>
<p>En cherchant une voiture d’occasion, vous tombez sur une annonce qui attire l’œil. La voiture a huit ans, peu de kilomètres, elle n’a « jamais eu d’accident », et elle coûte bien moins cher que les autres. Il peut s’agir d’une bonne affaire comme d’un piège, et vous n’avez aucun moyen de savoir si le moteur a été bien entretenu ou si la boîte de vitesses cassera dans six mois. Le vendeur, lui, le sait probablement.</p>
<p>Cette situation très ordinaire a inspiré un article célèbre, qui a valu à George Akerlof une part du prix Nobel d’économie.</p>

<h3>Pourquoi les bonnes voitures disparaissent-elles ?</h3>
<p>En 1970, Akerlof écrit « Le marché des citrons ». Aux États-Unis, on appelle « citron » une voiture qui a l’air bien, mais qui n’arrête pas de tomber en panne.</p>
<p>Un acheteur sait qu’il y a des citrons parmi les annonces, sans pouvoir les reconnaître. Il propose donc un prix moyen, pour ne pas trop perdre s’il tombe mal. Mais ce prix ne suffit pas à la personne qui vend une très bonne voiture, et qui préfère alors la garder. Il reste ainsi plus de citrons parmi les annonces, les acheteurs s’en rendent compte et proposent encore moins, ce qui fait partir d’autres bons vendeurs. À la fin, il peut ne rester que des citrons, alors que beaucoup de gens auraient aimé acheter ou vendre une bonne voiture.</p>
<p>Tout vient du fait que le vendeur en sait plus que l’acheteur, ce que les économistes appellent une <a href="#c-asymetrie-information">asymétrie d’information</a>.</p>

<h3>Un exemple avec des chiffres</h3>
<p>Admettons qu’une bonne voiture vaille pour vous 12 000 francs, et que son propriétaire ne la vende pas à moins de 10 000 francs. Un citron, lui, ne vaut que 5000 francs à vos yeux, et son vendeur en accepte 4000.</p>
${table(["", "Valeur pour l’acheteur", "Prix minimum du vendeur"], [["Bonne voiture", "12 000 fr.", "10 000 fr."], ["Citron", "5 000 fr.", "4 000 fr."]])}
<p>Si une voiture sur cinq est un citron, une voiture prise au hasard vaut pour vous 0,2 × 5000 + 0,8 × 12 000, soit 10 600 francs. Ce prix convient aux bons vendeurs, et tout se passe bien. Mais plus il y a de citrons, plus cette moyenne baisse, et quand ils dépassent environ 28,6 % des annonces, elle tombe sous 10 000 francs. Les bons vendeurs retirent alors leurs voitures, et il ne reste que les citrons. Une petite différence a suffi pour tout changer.</p>
<div class="vq-calc" data-calc="citrons"><p>Le calculateur demande JavaScript. Prix accepté = part de citrons × 5 000 + part de bonnes voitures × 12 000. Si ce prix est inférieur à 10 000 francs, les bonnes voitures quittent le marché.</p></div>

<h3>Ce qui rétablit la confiance</h3>
<p>Heureusement, on vend encore beaucoup de bonnes voitures d’occasion, parce que les acheteurs et les vendeurs ont trouvé des parades.</p>
<p>La plus directe est le <b>contrôle par un expert</b>. Un garagiste indépendant ou un club automobile peut examiner la voiture avant l’achat. En Suisse, les véhicules passent aussi un contrôle régulier au service cantonal des automobiles, et il est utile de demander la date du dernier.</p>
<p>La <b>garantie</b> joue un rôle un peu différent. Un vendeur qui la propose montre qu’il croit en sa voiture, car s’il vendait un citron, elle lui coûterait trop cher. En 1973, Michael Spence a étudié ce genre de <b>signaux</b> avec l’exemple des diplômes. Il a partagé le prix Nobel 2001 avec Akerlof et <a href="#eco-stiglitz">Joseph Stiglitz</a>.</p>
<p>Reste enfin la <b>réputation</b>. Un garage installé depuis vingt ans a besoin que ses clients reviennent et parlent de lui en bien, si bien qu’il aurait beaucoup à perdre en les trompant (voir <a href="#c-jeux-repetes">les jeux répétés</a>). Les notes et les avis en ligne remplissent la même fonction.</p>

<h3>Et si la voiture tombe en panne après l’achat ?</h3>
<p>En Suisse, la loi protège l’acheteur quand la chose achetée a un défaut. Mais entre particuliers, le contrat précise souvent que la voiture est vendue « en l’état », c’est-à-dire sans garantie. Si elle tombe en panne le mois suivant, c’est donc à l’acheteur de payer la réparation.</p>
<p>Il existe une exception importante, car cette phrase ne protège pas un vendeur qui connaissait le défaut et l’a caché volontairement. Mieux vaut donc lire le contrat avant de signer et poser ses questions par écrit.</p>

<h3>Le même problème se pose ailleurs</h3>
<p>Une personne qui prend une assurance connaît sa santé mieux que l’assureur (voir <a href="#vq-assurance">l’assurance maladie</a>). Quand elle demande un crédit, elle sait mieux que la banque si elle pourra le rembourser (voir <a href="#vq-credit">le crédit</a>). Et quand elle cherche un emploi, le patron ne sait pas encore ce qu’elle vaut, ce qui explique l’importance des diplômes et des références.</p>
<p>Un autre problème peut apparaître une fois le contrat signé. Une personne bien assurée fait par exemple parfois moins attention, ce que les économistes appellent l’<a href="#c-alea-moral">aléa moral</a>.</p>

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
