/* Œconomia, l’économie du quotidien : payer ses impôts, taux marginal et taux moyen (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »).
   Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (TVA, plafond de l’impôt fédéral direct). */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  /* Barème fictif par tranches, à visée pédagogique : [seuil, taux de la tranche] */
  const BAREME = [[0, 0], [20000, 0.08], [50000, 0.16], [90000, 0.24], [150000, 0.3]];
  const impot = (R) => BAREME.reduce((a, [s, t], k) => { const fin = k + 1 < BAREME.length ? BAREME[k + 1][0] : Infinity; return a + Math.max(0, Math.min(R, fin) - s) * t; }, 0);
  const marginal = (R) => BAREME.filter(([s]) => R >= s).pop()[1];

  OEC.calculs = OEC.calculs || {};
  OEC.calculs.impots = (el) => {
    el.innerHTML = `<p class="vq-t">Taux moyen et taux marginal (barème fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqtR">Revenu imposable annuel<output id="vqtR-o"></output></label><input type="range" id="vqtR" min="0" max="250000" step="1000" value="80000"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Impôt de l’année</small><b id="vqtR1"></b></div>
        <div><small>Taux moyen</small><b id="vqtR2"></b></div>
        <div><small>Taux marginal</small><b id="vqtR3"></b></div>
      </div>
      <p class="vq-msg" id="vqtMsg"></p>`;
    const r = el.querySelector("#vqtR");
    const maj = () => {
      const R = +r.value, I = impot(R), m = marginal(R);
      el.querySelector("#vqtR-o").textContent = chf(R);
      el.querySelector("#vqtR1").textContent = chf(I);
      el.querySelector("#vqtR2").textContent = (R ? (I / R) * 100 : 0).toFixed(1).replace(".", ",") + " %";
      el.querySelector("#vqtR3").textContent = Math.round(m * 100) + " %";
      el.querySelector("#vqtMsg").textContent = `Sur 1 000 francs de revenu en plus, ${chf(1000 * m)} partent en impôt et ${chf(1000 * (1 - m))} restent dans la poche du contribuable. Le taux moyen (${(R ? (I / R) * 100 : 0).toFixed(1).replace(".", ",")} %) reste toujours inférieur ou égal au taux marginal.`;
    };
    r.addEventListener("input", maj);
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["impots"] = {
    auteurs: ["smith", "piketty"],
    notions: ["bien-public", "externalite", "choix-public", "elasticite"],
    liens: { questions: ["etat", "inegalites"], situations: ["assurance", "loyer", "temps-partiel"] },
    quiz: { theme: "etat", quiz: [
      { q: "Avec un barème progressif, que se passe-t-il quand un revenu passe dans la tranche supérieure ?", o: ["Tout le revenu est désormais imposé au taux le plus élevé", "Le contribuable doit remplir une nouvelle déclaration", "Seuls les francs au-dessus du seuil sont imposés au taux plus élevé", "Le contribuable change de commune d’imposition"], c: 2,
        e: "Un barème progressif applique chaque taux à une tranche de revenu. Franchir un seuil ne change rien aux francs gagnés en dessous. Seuls les francs supplémentaires paient le taux plus élevé. En s’en tenant au barème, gagner plus fait donc toujours gagner plus après impôt, même si une part plus grande de chaque franc supplémentaire est prélevée. La perte de certaines aides liées au revenu peut toutefois créer des effets de seuil." },
      { q: "Quels sont les trois niveaux qui prélèvent l’impôt sur le revenu en Suisse ?", o: ["La Confédération, le canton et la commune", "La Confédération, la Banque nationale et le canton", "Le canton, la commune et la paroisse seulement", "La Confédération seule, qui reverse aux cantons"], c: 0,
        e: "La Confédération prélève l’impôt fédéral direct, avec le même barème dans tout le pays. Chaque canton a sa propre loi et son propre barème, et les communes ajoutent leur part, souvent par un coefficient appliqué à l’impôt cantonal. Les membres d’une Église reconnue paient en outre un impôt ecclésiastique dans la plupart des cantons." },
      { q: "Qu’est-ce que le taux marginal d’imposition ?", o: ["La part de l’impôt payé dans le revenu total", "La part prélevée sur le dernier franc gagné", "Le taux de l’impôt pour les plus bas revenus", "La différence entre l’impôt cantonal et l’impôt fédéral"], c: 1,
        e: "Le taux marginal est la part prélevée sur un franc de revenu supplémentaire. Le taux moyen est l’impôt total divisé par le revenu. Avec un barème progressif, le taux marginal est toujours plus élevé que le taux moyen, sauf tout en bas du barème. C’est lui qui compte quand on se demande si travailler davantage en vaut la peine." },
      { q: "Pourquoi la Confédération corrige-t-elle chaque année son barème pour l’inflation ?", o: ["Pour augmenter discrètement ses recettes fiscales chaque année", "Pour suivre les décisions de la Banque nationale sur les taux", "Pour que les cantons puissent garder le même barème", "Pour qu’un salaire qui suit les prix ne paie pas plus d’impôt"], c: 3,
        e: "Sans correction, un salaire qui augmente seulement au rythme des prix monte dans les tranches du barème. L’impôt augmente alors plus vite que le pouvoir d’achat, alors que le contribuable n’est pas plus riche. C’est la progression à froid. La Confédération la compense chaque année pour l’impôt fédéral direct, et beaucoup de cantons le font aussi." },
      { q: "Quel argument avancent les défenseurs de la concurrence fiscale entre cantons ?", o: ["Elle pousse les cantons à bien gérer l’argent public", "Elle garantit que les cantons ont les mêmes recettes", "Elle oblige la Confédération à financer les écoles", "Elle supprime la nécessité de la péréquation financière"], c: 0,
        e: "Pour ses défenseurs, la possibilité de déménager vers un canton moins cher pousse les autorités à bien gérer l’argent public. Charles Tiebout a développé cette idée en 1956, et Geoffrey Brennan et James Buchanan y ont ajouté en 1980 qu’elle freine la tendance des États à trop prélever. Ses critiques y voient une course à la baisse qui avantage les contribuables les plus mobiles, souvent les plus aisés. La péréquation financière corrige une partie des écarts de ressources entre cantons." }
    ] },
    html: `
<h3>La déclaration d’impôt</h3>
<p>Chaque printemps, des millions de ménages en Suisse remplissent leur déclaration d’impôt. Quelques mois plus tard arrive la facture, souvent réglée par acomptes. Contrairement à beaucoup d’autres pays, la Suisse ne retient pas l’impôt directement sur le salaire de ses résidents, sauf pour certains travailleurs étrangers imposés à la source. Le montant surprend parfois. Il dépend du revenu et de la situation familiale, mais aussi du canton et de la commune où l’on vit. Pour comprendre cette facture, il faut savoir à quoi sert l’impôt, qui le prélève et comment fonctionne un barème progressif.</p>

<h3>À quoi sert l’impôt</h3>
<p>L’impôt finance d’abord ce que le marché fournit mal ou pas du tout, les <a href="#c-bien-public">biens publics</a>. Un phare, l’éclairage public ou la défense profitent à tous, et personne ne peut en être exclu. Sans contribution obligatoire, chacun serait donc tenté de laisser payer les autres. L’impôt finance aussi l’école, la santé, la sécurité sociale et la recherche.</p>
<p>Il sert enfin à <b>redistribuer</b> une partie des revenus et à corriger certains comportements. Une taxe sur le CO<sub>2</sub>, par exemple, fait payer une pollution que d’autres subissaient sans compensation, ce que les économistes appellent une <a href="#c-externalite">externalité</a> négative.</p>
<p>La réflexion ne date pas d’hier. En 1776 déjà, <a href="#eco-smith">Adam Smith</a> posait quatre maximes pour un bon impôt. Il doit être proportionné aux facultés de chacun, connu à l’avance plutôt qu’arbitraire, perçu au moment le plus commode et coûter le moins possible à lever. Ces principes nourrissent encore les débats d’aujourd’hui.</p>

<h3>Trois niveaux, vingt-six systèmes</h3>
<p>En Suisse, l’impôt sur le revenu est prélevé à trois étages. La Confédération perçoit l’<b>impôt fédéral direct</b>, avec le même barème dans tout le pays. Pour les très hauts revenus, il prend au plus 11,5 % du revenu imposable, un plafond inscrit dans la Constitution. Chaque canton a ensuite sa propre loi fiscale et son propre barème, et les communes ajoutent leur part, souvent par un coefficient appliqué à l’impôt cantonal. Pour un même revenu, la facture totale peut ainsi varier du simple au double, voire davantage, d’une commune à l’autre.</p>
<p>Ce système met cantons et communes en <b>concurrence fiscale</b>. Pour ses défenseurs, cette concurrence pousse les collectivités à offrir de bons services à un coût raisonnable. L’économiste Charles Tiebout a montré en 1956 qu’en choisissant leur commune, les habitants révèlent quels impôts et quels services ils préfèrent, un peu comme s’ils votaient avec leurs pieds. Pour ses critiques, elle profite surtout aux contribuables mobiles et aisés, et oblige les cantons à baisser leurs impôts au détriment des services.</p>
<p>La <b>péréquation financière</b> entre la Confédération et les cantons réduit une partie des écarts de ressources. L’analyse du <a href="#c-choix-public">choix public</a>, elle, étudie comment les électeurs et les élus décident de ces impôts.</p>
<p>À côté de l’impôt sur le revenu, chacun paie aussi des impôts indirects, souvent sans y penser. La taxe sur la valeur ajoutée, de 8,1 % au taux normal depuis 2024, est ainsi comprise dans le prix des achats. La fortune, enfin, est imposée par les cantons, une particularité suisse que peu de pays connaissent encore.</p>

<h3>Taux moyen et taux marginal</h3>
<p>L’impôt sur le revenu est <b>progressif</b>. Plus le revenu est élevé, plus la part prélevée augmente. Concrètement, le barème découpe le revenu en tranches, et chaque tranche a son propre taux. Une idée reçue tenace veut qu’en passant dans la tranche supérieure, tout le revenu soit imposé au taux plus élevé. C’est faux. Seuls les francs situés au-dessus du seuil paient le nouveau taux.</p>
<p>Le barème s’applique au <b>revenu imposable</b>, c’est-à-dire à ce qui reste du revenu après les déductions admises, comme certains frais professionnels ou les cotisations de prévoyance. Deux taux permettent alors d’y voir clair. Le <b>taux moyen</b> est l’impôt total divisé par le revenu. Le <b>taux marginal</b> est la part prélevée sur le dernier franc gagné. Pour l’exemple, le barème fictif ci-dessous regroupe les trois niveaux.</p>
${table(["Tranche de revenu imposable", "Taux de la tranche"], [["Jusqu’à 20 000 fr.", "0 %"], ["De 20 000 à 50 000 fr.", "8 %"], ["De 50 000 à 90 000 fr.", "16 %"], ["De 90 000 à 150 000 fr.", "24 %"], ["Au-delà de 150 000 fr.", "30 %"]])}
<p>Prenons un revenu imposable de 80 000 francs. Les premiers 20 000 francs ne paient rien. Les 30 000 suivants paient 8 %, soit 2 400 francs, et les 30 000 derniers 16 %, soit 4 800 francs. Au total, l’impôt atteint 7 200 francs. Le taux moyen est donc de 9 %, alors que le taux marginal est de 16 %.</p>
<div class="vq-calc" data-calc="impots"><p>Le calculateur demande JavaScript. L’impôt est la somme, pour chaque tranche, de la part du revenu comprise dans la tranche multipliée par son taux.</p></div>
<p>C’est le taux marginal qui compte pour les décisions. Il indique ce que rapporte réellement une heure de travail en plus, une augmentation ou un second revenu dans le ménage.</p>
<p>Quand il est élevé, l’envie de travailler davantage peut s’émousser. Reste à savoir dans quelle mesure. L’ampleur de cet effet dépend de l’<a href="#c-elasticite">élasticité</a> de l’offre de travail, et elle fait débat. Certains économistes, comme <a href="#eco-piketty">Thomas Piketty</a>, pensent que des taux élevés sur les très hauts revenus freinent peu l’activité. D’autres, comme Martin Feldstein, observent que le revenu déclaré baisse nettement quand les taux montent, parce que les contribuables travaillent moins ou cherchent à réduire leur impôt.</p>

<h3>La progression à froid</h3>
<p>Un barème progressif a un effet discret. Si les salaires augmentent seulement au rythme des prix, les contribuables grimpent dans les tranches et paient plus d’impôt, alors que leur pouvoir d’achat n’a pas bougé. L’impôt augmente sans que personne ne se soit enrichi. C’est la <b>progression à froid</b>. La Confédération la compense chaque année en adaptant à l’inflation le barème de l’impôt fédéral direct, et beaucoup de cantons font de même. En France, le Parlement revalorise en général les tranches chaque année.</p>

<h3>Sources</h3>
<ul>
<li>Administration fédérale des contributions, « Le système fiscal suisse » et barèmes de l’impôt fédéral direct (${src("https://www.estv.admin.ch/fr", "lire")}).</li>
<li>Loi fédérale sur l’impôt fédéral direct (LIFD, RS 642.11) et loi sur l’harmonisation des impôts directs des cantons et des communes (LHID, RS 642.14).</li>
<li>Loi fédérale régissant la taxe sur la valeur ajoutée (LTVA, RS 641.20), taux en vigueur depuis le 1er janvier 2024.</li>
<li>Adam Smith, <i>Recherches sur la nature et les causes de la richesse des nations</i>, 1776, livre V, chapitre II.</li>
<li>Geoffrey Brennan et James M. Buchanan, <i>The Power to Tax</i>, Cambridge University Press, 1980.</li>
<li>Martin Feldstein, « The Effect of Marginal Tax Rates on Taxable Income », <i>Journal of Political Economy</i>, 103 (3), 1995.</li>
<li>Constitution fédérale, art. 128 (impôts directs de la Confédération).</li>
<li>Charles M. Tiebout, « A Pure Theory of Local Expenditures », <i>Journal of Political Economy</i>, 64 (5), 1956.</li>
<li>Thomas Piketty, Emmanuel Saez et Stefanie Stantcheva, « Optimal Taxation of Top Labor Incomes: A Tale of Three Elasticities », <i>American Economic Journal: Economic Policy</i>, 6 (1), 2014.</li>
</ul>

${retenir([
  "L’impôt finance les biens publics et les services collectifs, redistribue une partie des revenus et peut corriger des comportements.",
  "En Suisse, l’impôt sur le revenu est prélevé par la Confédération, le canton et la commune, et sa charge varie fortement selon le lieu de domicile.",
  "Avec un barème progressif, seuls les francs au-dessus d’un seuil paient le taux plus élevé. Le barème seul ne fait jamais perdre d’argent à qui gagne plus.",
  "Le taux moyen est l’impôt divisé par le revenu, le taux marginal la part prélevée sur le dernier franc. C’est le second qui compte pour les décisions.",
  "La progression à froid fait payer plus d’impôt sans enrichissement réel. La Confédération la compense chaque année."
], `les notions <a href="#c-bien-public">bien public</a>, <a href="#c-externalite">externalité</a>, <a href="#c-choix-public">choix public</a> et <a href="#c-elasticite">élasticité</a>, et les dossiers <a href="#q-etat">sur l’État</a> et <a href="#q-inegalites">sur les inégalités</a>.`)}
`
  };
})();
