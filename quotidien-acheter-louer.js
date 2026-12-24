/* Œconomia, l’économie du quotidien : acheter son logement ou rester locataire (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif ; règles bancaires suisses usuelles et valeur locative inscrites dans DONNEES-A-RAFRAICHIR.txt. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  OEC.calculs = OEC.calculs || {};
  /* Coût annuel d’un propriétaire : intérêts, entretien (1 % du prix) et rendement perdu sur les fonds propres. L’amortissement est une épargne, pas un coût.
     Capacité financière selon la pratique bancaire suisse : intérêt théorique de 5 %, entretien 1 %, amortissement jusqu’aux deux tiers en 15 ans, au plus un tiers du revenu brut. */
  OEC.calculs.acheterlouer = (el) => {
    el.innerHTML = `<p class="vq-t">Propriétaire ou locataire ? (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqhP">Prix du logement<output id="vqhP-o"></output></label><input type="range" id="vqhP" min="400000" max="2000000" step="50000" value="1000000"></div>
        <div class="ctrl"><label for="vqhF">Fonds propres<output id="vqhF-o"></output></label><input type="range" id="vqhF" min="20" max="60" step="5" value="20"></div>
        <div class="ctrl"><label for="vqhT">Taux hypothécaire<output id="vqhT-o"></output></label><input type="range" id="vqhT" min="0.5" max="5" step="0.25" value="1.75"></div>
        <div class="ctrl"><label for="vqhR">Rendement perdu sur les fonds propres<output id="vqhR-o"></output></label><input type="range" id="vqhR" min="0" max="5" step="0.5" value="2"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Coût mensuel du propriétaire</small><b id="vqhR1"></b></div>
        <div><small>En plus, épargne forcée (amortissement)</small><b id="vqhR2"></b></div>
        <div><small>Revenu brut exigé par la banque</small><b id="vqhR3"></b></div>
      </div>
      <p class="vq-msg" id="vqhMsg"></p>`;
    const q = (s) => el.querySelector(s), P = q("#vqhP"), F = q("#vqhF"), T = q("#vqhT"), R = q("#vqhR");
    const pc = (x) => x.toLocaleString("fr-CH", { maximumFractionDigits: 2 }) + " %";
    const maj = () => {
      const p = +P.value, f = +F.value / 100, t = +T.value / 100, r = +R.value / 100, h = p * (1 - f);
      q("#vqhP-o").textContent = chf(p); q("#vqhF-o").textContent = Math.round(f * 100) + " %"; q("#vqhT-o").textContent = pc(+T.value); q("#vqhR-o").textContent = pc(+R.value);
      const amort = Math.max(0, h - p * 2 / 3) / 15, cout = h * t + p * 0.01 + p * f * r, revenu = (h * 0.05 + p * 0.01 + amort) * 3;
      q("#vqhR1").textContent = chf(cout / 12); q("#vqhR2").textContent = chf(amort / 12); q("#vqhR3").textContent = chf(revenu);
      q("#vqhMsg").textContent = t >= 0.05
        ? `Ici, vous payez vraiment le taux que la banque utilise dans ses calculs. Le logement vous coûte environ ${chf(cout / 12)} par mois, et la banque vous demande de gagner au moins ${chf(revenu)} par an.`
        : `Le logement vous coûte environ ${chf(cout / 12)} par mois. Comparez avec le loyer d’un logement semblable. Mais la banque calcule comme si le taux était de 5 %, et elle vous demande de gagner au moins ${chf(revenu)} par an.`;
    };
    [P, F, T, R].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["acheter-louer"] = {
    auteurs: ["ricardo"],
    notions: ["taux-interet", "cout-opportunite", "rente", "politique-monetaire"],
    liens: { questions: ["logement"], situations: ["loyer", "epargner", "impots"] },
    quiz: { theme: "finance", quiz: [
      { q: "Pourquoi les banques suisses calculent-elles la capacité financière avec un taux théorique de 5 % alors que les taux réels sont plus bas ?", o: ["Pour s’assurer que l’acheteur pourra payer si les taux remontent", "Parce que la loi fixe le taux hypothécaire à 5 %", "Pour augmenter le montant que l’acheteur peut emprunter", "Parce que les taux du marché ont été de 5 % en moyenne depuis 2000"], c: 0,
        e: "Une hypothèque dure souvent des dizaines d’années, et les taux peuvent remonter, comme au début des années 1990 ou en 2022. La banque veut être sûre que l’acheteur pourra encore payer. Elle se protège aussi elle-même, et tout le système financier avec elle." },
      { q: "Pourquoi l’amortissement d’une hypothèque n’est-il pas vraiment un coût pour le propriétaire ?", o: ["Parce que la banque le rembourse à la fin du prêt", "Parce qu’il est entièrement déductible des impôts", "Parce qu’il réduit la dette, ce qui revient à épargner", "Parce qu’il remplace les frais d’entretien"], c: 2,
        e: "Amortir, c’est rembourser une partie de la dette. Le propriétaire paie, mais il doit moins d’argent ensuite, et une plus grande partie du logement lui appartient. C’est une façon d’épargner. Les vrais coûts sont les intérêts, l’entretien et ce que ses fonds propres auraient rapporté ailleurs." },
      { q: "Que représente le « coût d’opportunité » des fonds propres investis dans un logement ?", o: ["Les frais de notaire et du registre foncier", "Ce que cet argent aurait rapporté ailleurs", "La perte de valeur du logement avec le temps", "Les impôts payés sur la fortune immobilière"], c: 1,
        e: "Les 200 000 francs mis dans le logement ne rapportent plus rien ailleurs. On ne reçoit pas de facture pour cela, mais c’est bien de l’argent en moins. Un locataire peut laisser son épargne sur un placement, mais il paie un loyer." },
      { q: "Qu’est-ce que la valeur locative en Suisse ?", o: ["Le loyer maximal qu’un bailleur peut demander", "La valeur du logement retenue par la banque pour le prêt", "Le prix moyen des loyers dans la commune du logement", "Un revenu fictif imposé au propriétaire occupant"], c: 3,
        e: "Le propriétaire qui habite son logement ne paie pas de loyer. Le fisc considère qu’il en tire un avantage, et l’impose sur un loyer fictif, la valeur locative. En contrepartie, il peut déduire ses intérêts et ses frais d’entretien. Sa suppression a été acceptée en votation le 28 septembre 2025, avec la fin de la plupart de ces déductions, et entrera en vigueur en 2029." },
      { q: "Pourquoi une baisse des taux d’intérêt fait-elle souvent monter les prix des logements ?", o: ["Parce que les constructeurs paient moins de salaires sur les chantiers", "Parce que les acheteurs peuvent emprunter davantage", "Parce que la baisse des taux réduit le nombre de logements", "Parce que les loyers baissent en même temps que les taux"], c: 1,
        e: "Quand les taux baissent, on peut emprunter davantage avec la même mensualité. Les acheteurs proposent donc des prix plus élevés. Comme on ne construit pas de nouveaux logements en quelques semaines, les prix montent." }
    ] },
    html: `
<h3>« Tu jettes ton argent par les fenêtres »</h3>
<p>Il y a toujours quelqu’un, dans un repas de famille, pour expliquer aux locataires qu’ils jettent leur argent par les fenêtres. L’argument fait mouche. Vous payez 2800 francs par mois pour un quatre-pièces, un appartement semblable est à vendre dans le quartier pour un million de francs, et avec les taux d’intérêt actuels, une hypothèque ne coûterait guère plus. Pourquoi continuer à « payer pour rien » ?</p>
<p>Si la réponse était aussi simple, la Suisse serait un pays de propriétaires. Or c’est tout le contraire : en 2024, seuls 36 % environ des logements étaient occupés par leur propriétaire, l’un des taux les plus bas d’Europe, alors que l’Espagne et l’Italie dépassent les 70 %. Le prix des terrains, l’exigence des banques et la bonne protection des locataires y sont pour quelque chose. Mais pour savoir si l’oncle a raison, il faut d’abord faire les comptes.</p>

<h3>Ce que coûte un logement à soi</h3>
<p>Reprenons cet appartement à un million, à titre d’exemple. Vous apportez 200 000 francs, que l’on appelle les <b>fonds propres</b>, et la banque prête les 800 000 francs restants à un taux de 1,75 %.</p>
${table(["Poste", "Par an", "Coût ou épargne ?"], [["Intérêts de l’hypothèque (1,75 % de 800 000 fr.)", "14 000 fr.", "coût"], ["Entretien et réparations (environ 1 % du prix)", "10 000 fr.", "coût"], ["Rendement perdu sur les 200 000 fr. de fonds propres (2 %)", "4 000 fr.", "coût"], ["Amortissement (remboursement d’une partie de la dette jusqu’aux deux tiers du prix en 15 ans)", "8 889 fr.", "épargne"]])}
<p>Les trois premières lignes sont de véritables coûts. Elles totalisent environ 28 000 francs par an, soit 2330 francs par mois, c’est-à-dire près de 500 francs de moins que le loyer. L’oncle semble donc marquer un point.</p>
<p>La troisième ligne étonne souvent, parce qu’elle ne correspond à aucune facture. Si vous aviez laissé vos 200 000 francs sur un placement, ils vous auraient rapporté quelque chose ; en les mettant dans des murs, vous y renoncez (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>). Quant à la dernière, elle n’est pas vraiment un coût. L’<b>amortissement</b> sert à rembourser la dette : l’argent quitte votre compte, certes, mais une plus grande partie du logement vous appartient. C’est une manière d’épargner, même si l’on n’a guère le choix. Il faudrait encore ajouter les frais d’achat, payés une seule fois, et les impôts liés au logement.</p>
<div class="vq-calc" data-calc="acheterlouer"><p>Le calculateur demande JavaScript. Coût annuel = hypothèque × taux + 1 % du prix + fonds propres × rendement perdu. Revenu exigé = 3 × (hypothèque × 5 % + 1 % du prix + amortissement).</p></div>

<h3>Pourquoi la banque dit non</h3>
<p>Voilà donc un logement moins cher que le loyer que vous payez déjà sans difficulté. Vous prenez rendez-vous à la banque en toute confiance, et vous en ressortez avec un refus. Que s’est-il passé ?</p>
<p>La banque pose en fait deux conditions. La première porte sur l’épargne, puisqu’il faut en général apporter au moins 20 % du prix. La moitié de cette somme peut provenir du 2e pilier, l’argent que la caisse de pension met de côté pour la retraite, mais le reste, au moins 10 % du prix, doit venir d’ailleurs. La seconde porte sur le revenu, et c’est elle qui fait tomber la plupart des projets. La banque ne calcule pas avec le vrai taux de 1,75 %. Elle fait comme s’il était de 5 %, ajoute l’entretien et l’amortissement, et exige que le tout ne dépasse pas un tiers du revenu brut. Pour notre appartement, elle arrive à près de 59 000 francs par an, ce qui suppose d’en gagner environ 177 000.</p>
<p>La règle paraît absurde quand on la découvre. Elle l’est moins si l’on se rappelle qu’une hypothèque dure des dizaines d’années et que les taux, eux, ne restent pas immobiles. Ils sont remontés en 2022, et ils avaient fortement grimpé au début des années 1990, lorsque la Suisse a traversé une crise immobilière. La banque veut donc être certaine que ses clients pourront encore payer les mauvaises années, et elle se protège du même coup.</p>

<h3>Quand les taux baissent, les prix montent</h3>
<p>On pourrait penser que des taux bas facilitent la vie des acheteurs. C’est vrai pour le premier qui se présente, beaucoup moins quand tout le monde a la même idée. Avec la même mensualité, chacun peut emprunter davantage et proposer un prix plus élevé, alors que le nombre de logements n’a pas changé. Entre 2015 et 2022, des taux exceptionnellement faibles ont ainsi accompagné une forte hausse des prix. Les décisions de la Banque nationale se font donc sentir jusque dans les petites annonces (voir <a href="#c-politique-monetaire">la politique monétaire</a> et <a href="#c-taux-interet">le taux d’intérêt</a>).</p>
<p>N’oublions pas non plus que l’on achète un emplacement autant qu’un appartement. Les terrains sont rares là où tout le monde veut vivre, et <a href="#eco-ricardo">David Ricardo</a> appelait <a href="#c-rente">rente</a> ce que rapporte un tel terrain, sans aucun effort de son propriétaire (voir <a href="#vq-loyer">le loyer</a>).</p>

<h3>La valeur locative, une curiosité bientôt disparue</h3>
<p>Essayez d’expliquer à un étranger qu’en Suisse, un propriétaire paie des impôts sur un loyer que personne ne lui verse. C’est pourtant le principe de la <b>valeur locative</b>. Comme il habite chez lui sans payer de loyer, le fisc estime qu’il profite d’un avantage et ajoute à son revenu une somme fictive. En échange, il peut déduire ses intérêts et ses frais d’entretien. Le système a eu un effet assez curieux : plus on avait de dettes, plus on pouvait déduire d’intérêts, si bien que beaucoup de propriétaires n’étaient pas pressés de rembourser.</p>
<p>Cette particularité vit ses dernières années. Le 28 septembre 2025, 57,7 % des votants ont accepté de la supprimer, en même temps que la plupart des déductions, et le changement est prévu pour le 1er janvier 2029. Les personnes qui achètent un premier logement pourront encore déduire une partie de leurs intérêts durant quelques années (voir <a href="#vq-impots">payer ses impôts</a>).</p>

<h3>Et si l’oncle avait tort ?</h3>
<p>Un calcul mensuel ne suffit pas à trancher, car on n’achète pas seulement un prix. Le propriétaire gagne une vraie tranquillité : personne ne lui donnera son congé, et il peut abattre un mur ou changer la cuisine sans demander la permission. En revanche, il court le risque de voir les prix baisser ou les taux monter, et revendre demande du temps et de l’argent. Le locataire dépend certes des décisions d’un autre, mais il peut partir sans trop de complications, son épargne reste disponible, et le jour où la chaudière lâche, ce n’est pas lui qui paie.</p>
<p>Une famille qui compte rester vingt ans au même endroit et une personne qui changera peut-être de ville dans deux ans n’ont donc aucune raison de faire le même choix. Cette page aide à comprendre les chiffres, sans remplacer un calcul fait pour vous. Quant à l’oncle, vous pourrez toujours lui répondre que personne ne jette son argent dans cette affaire : l’un paie pour pouvoir partir facilement, l’autre pour être certain de pouvoir rester.</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral de la statistique, statistique des bâtiments et des logements, propriétaires et locataires.</li>
<li>Association suisse des banquiers, directives relatives aux exigences minimales pour les financements hypothécaires.</li>
<li>Chancellerie fédérale, votation populaire du 28 septembre 2025 sur l’imposition de la propriété du logement.</li>
<li>Banque nationale suisse, rapports sur la stabilité financière.</li>
<li>David Ricardo, <i>Des principes de l’économie politique et de l’impôt</i>, 1817, chap. II.</li>
</ul>

${retenir([
  "Un logement à soi coûte des intérêts, de l’entretien et ce que votre épargne aurait rapporté ailleurs. Rembourser sa dette est une épargne.",
  "En Suisse, il faut en général apporter 20 % du prix. La banque calcule ensuite comme si le taux était de 5 %.",
  "Cette règle évite des problèmes quand les taux montent, mais elle empêche aussi d’acheter beaucoup de gens qui pourraient payer aujourd’hui.",
  "Quand les taux baissent, chacun peut emprunter davantage, et les prix des logements montent.",
  "La valeur locative doit disparaître en 2029, avec la plupart des déductions."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-rente">rente</a> et <a href="#c-politique-monetaire">politique monétaire</a>, et les situations <a href="#vq-loyer">sur le loyer</a>, <a href="#vq-epargner">sur l’épargne</a> et <a href="#vq-impots">sur les impôts</a>.`)}
`
  };
})();
