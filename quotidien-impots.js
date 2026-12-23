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
      el.querySelector("#vqtMsg").textContent = `Si vous gagnez 1 000 francs de plus, ${chf(1000 * m)} partent en impôts et ${chf(1000 * (1 - m))} vous restent. Votre taux moyen (${(R ? (I / R) * 100 : 0).toFixed(1).replace(".", ",")} %) n’est jamais plus élevé que votre taux marginal.`;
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
        e: "Chaque tranche a son propre taux. Quand on passe dans la suivante, rien ne change pour les francs d’avant. Seuls les francs au-dessus de la limite sont plus imposés. Il reste donc toujours plus d’argent après impôt quand on gagne plus. On peut en revanche perdre certaines aides, ce qui est un autre problème." },
      { q: "Quels sont les trois niveaux qui prélèvent l’impôt sur le revenu en Suisse ?", o: ["La Confédération, le canton et la commune", "La Confédération, la Banque nationale et le canton", "Le canton, la commune et la paroisse seulement", "La Confédération seule, qui reverse aux cantons"], c: 0,
        e: "La Confédération prélève l’impôt fédéral direct, avec le même barème dans tout le pays. Chaque canton a sa propre loi et son propre barème, et les communes ajoutent leur part, souvent par un coefficient appliqué à l’impôt cantonal. Les membres d’une Église reconnue paient en outre un impôt ecclésiastique dans la plupart des cantons." },
      { q: "Qu’est-ce que le taux marginal d’imposition ?", o: ["La part de l’impôt payé dans le revenu total", "La part prélevée sur le dernier franc gagné", "Le taux de l’impôt pour les plus bas revenus", "La différence entre l’impôt cantonal et l’impôt fédéral"], c: 1,
        e: "Le taux marginal est la part prélevée sur un franc de revenu supplémentaire. Le taux moyen est l’impôt total divisé par le revenu. Avec un barème progressif, le taux marginal est toujours plus élevé que le taux moyen, sauf tout en bas du barème. C’est lui qu’il faut regarder pour savoir combien rapporte une heure de travail en plus." },
      { q: "Pourquoi la Confédération corrige-t-elle chaque année son barème pour l’inflation ?", o: ["Pour augmenter discrètement ses recettes fiscales chaque année", "Pour suivre les décisions de la Banque nationale sur les taux", "Pour que les cantons puissent garder le même barème", "Pour qu’un salaire qui suit les prix ne paie pas plus d’impôt"], c: 3,
        e: "Supposons qu’un salaire augmente seulement comme les prix. On ne peut pas acheter plus de choses, mais on monte dans les tranches et l’on paie plus d’impôt. C’est la progression à froid. La Confédération la corrige chaque année pour l’impôt fédéral direct, et beaucoup de cantons le font aussi." },
      { q: "Quel argument avancent les défenseurs de la concurrence fiscale entre cantons ?", o: ["Elle pousse les cantons à bien gérer l’argent public", "Elle garantit que les cantons ont les mêmes recettes", "Elle oblige la Confédération à financer les écoles", "Elle supprime la nécessité de la péréquation financière"], c: 0,
        e: "Pour ses défenseurs, les habitants peuvent déménager si leur canton gère mal l’argent, et les autorités font donc attention. Charles Tiebout a développé cette idée en 1956, et Geoffrey Brennan et James Buchanan y ont ajouté en 1980 qu’elle freine la tendance des États à trop prélever. Selon ses critiques, elle avantage surtout les personnes aisées, qui déménagent plus facilement. La péréquation financière réduit une partie des différences entre cantons." }
    ] },
    html: `
<h3>La déclaration du printemps</h3>
<p>Chaque printemps, il faut rassembler ses papiers et remplir sa déclaration d’impôt. Quelques mois plus tard, la facture arrive, parfois plus élevée que prévu. Dans beaucoup de pays, l’impôt est retiré du salaire avant même qu’on le reçoive. En Suisse, la plupart des habitants touchent leur salaire et paient ensuite, à l’exception de certains travailleurs étrangers imposés à la source.</p>
<p>Le montant dépend du revenu et de la famille, mais aussi de l’endroit où l’on habite. Avant de voir comment on le calcule, il vaut la peine de regarder où va cet argent.</p>

<h3>À quoi servent les impôts ?</h3>
<p>Imaginons que l’éclairage de votre rue soit payé par des dons. Tout le monde profiterait de la lumière, même sans rien donner, si bien que beaucoup attendraient que les autres paient, et la rue resterait dans le noir. C’est pour cette raison que l’on rend la contribution obligatoire quand il s’agit de <a href="#c-bien-public">biens publics</a>.</p>
<p>Les impôts financent aussi une grande partie des écoles, des hôpitaux et de la recherche. Ils permettent en outre de <b>redistribuer</b> une partie des revenus, des plus riches vers les plus pauvres, et parfois de changer nos habitudes. Une taxe sur le CO2, par exemple, fait payer une pollution qui touche tout le monde (voir <a href="#c-externalite">les externalités</a>).</p>
<p>En 1776 déjà, <a href="#eco-smith">Adam Smith</a> se demandait ce qu’est un bon impôt. Pour lui, chacun doit payer selon ses moyens, savoir à l’avance combien il paiera et pouvoir le faire au moment le plus pratique. Il ne faut pas non plus dépenser trop d’argent pour récolter l’impôt.</p>

<h3>Pourquoi paie-t-on moins dans la commune d’à côté ?</h3>
<p>En Suisse, l’impôt sur le revenu est partagé entre trois autorités. La <b>Confédération</b> prélève l’impôt fédéral direct, qui est le même dans tout le pays et qui ne peut pas dépasser 11,5 %, même pour les très hauts revenus, car c’est écrit dans la Constitution. Chacun des 26 <b>cantons</b> a ensuite ses propres règles, et la <b>commune</b> ajoute sa part, souvent calculée à partir de l’impôt du canton. Avec le même revenu, on peut donc payer deux fois plus dans une commune que dans une autre, et parfois davantage.</p>
<p>Cette concurrence a ses défenseurs. En 1956, l’économiste Charles Tiebout a expliqué que les habitants choisissent leur commune selon les impôts et les services, un peu comme s’ils votaient avec leurs pieds, ce qui oblige les communes à bien utiliser l’argent. D’autres répondent que ce sont surtout les personnes aisées qui déménagent pour payer moins. Les cantons baissent alors leurs impôts pour les attirer, et il reste moins d’argent pour les services.</p>
<p>Pour réduire ces différences, la Confédération et les cantons riches aident les cantons plus pauvres, un mécanisme que l’on appelle la <b>péréquation financière</b>. Les économistes qui étudient les <a href="#c-choix-public">choix publics</a> cherchent justement à comprendre comment les électeurs et les élus prennent ce genre de décisions.</p>

<h3>Peut-on perdre de l’argent en gagnant plus ?</h3>
<p>On vous propose une augmentation, et un collègue vous met en garde. « Attention, tu vas passer dans la tranche supérieure, et il te restera moins qu’avant. » Beaucoup de gens le croient, mais avec un barème par tranches, c’est faux.</p>
<p>L’impôt sur le revenu est <b>progressif</b>. On découpe le revenu en tranches, un peu comme une série de seaux que l’on remplit l’un après l’autre, et chaque seau a son propre taux. Quand on passe au suivant, le taux des premiers ne change pas.</p>
<p>Voici un barème imaginaire, qui réunit la Confédération, le canton et la commune. Il s’applique au <b>revenu imposable</b>, c’est-à-dire à ce qui reste après les déductions, comme certains frais professionnels.</p>
${table(["Tranche de revenu imposable", "Taux de la tranche"], [["Jusqu’à 20 000 fr.", "0 %"], ["De 20 000 à 50 000 fr.", "8 %"], ["De 50 000 à 90 000 fr.", "16 %"], ["De 90 000 à 150 000 fr.", "24 %"], ["Au-delà de 150 000 fr.", "30 %"]])}
<p>Supposons un revenu imposable de 80 000 francs. Sur les premiers 20 000 francs, on ne paie rien. Sur les 30 000 francs suivants, on paie 8 %, soit 2400 francs, et sur les derniers 30 000 francs, 16 %, soit 4800 francs. Cela fait 7200 francs en tout, c’est-à-dire 9 % du revenu, et ce chiffre s’appelle le <b>taux moyen</b>. Mais sur 100 francs gagnés en plus, il faudrait en donner 16. C’est le <b>taux marginal</b>.</p>
<div class="vq-calc" data-calc="impots"><p>Le calculateur demande JavaScript. L’impôt est la somme, pour chaque tranche, de la part du revenu comprise dans la tranche multipliée par son taux.</p></div>
<p>Votre collègue a tout de même raison sur un point. Quand on gagne plus, on perd parfois une aide, par exemple un subside pour la caisse maladie, et une petite augmentation peut alors vraiment coûter de l’argent. Mais cela ne vient pas des tranches.</p>

<h3>Les impôts découragent-ils de travailler ?</h3>
<p>Une personne à qui l’on propose des heures supplémentaires ne regarde pas son taux moyen. Elle se demande combien il lui restera sur ces heures en plus, et c’est donc le taux marginal qui compte. S’il est très élevé, elle préférera peut-être rentrer chez elle.</p>
<p>Les économistes discutent de l’importance de cet effet (voir <a href="#c-elasticite">l’élasticité</a>). Selon <a href="#eco-piketty">Thomas Piketty</a>, des taux élevés sur les très hauts revenus changent peu l’activité. Martin Feldstein pensait au contraire que les gens déclarent nettement moins de revenus quand les taux montent, parce que certains travaillent moins et que d’autres trouvent un moyen de payer moins d’impôts.</p>

<h3>Quand le salaire suit les prix, on paie plus d’impôts</h3>
<p>Supposons que tous les prix augmentent de 3 %, et votre salaire aussi. Vous ne pouvez pas acheter plus de choses qu’avant, et pourtant, vous montez un peu dans les tranches et payez une plus grande part d’impôt. Vous voilà donc un peu plus pauvre, sans que personne ait voté une hausse.</p>
<p>On appelle cela la <b>progression à froid</b>. Pour l’éviter, la Confédération relève chaque année les tranches de l’impôt fédéral direct, et beaucoup de cantons font la même chose. En France, le Parlement le fait aussi presque chaque année.</p>

<h3>Les impôts que l’on ne voit pas</h3>
<p>En achetant une chaise, on paie aussi un impôt, la TVA, qui est comprise dans le prix. Son taux normal est de 8,1 % depuis 2024. Le Parlement veut le faire passer à 8,5 % pour payer la 13e rente AVS, mais le peuple doit encore voter, et le changement n’arriverait pas avant 2028.</p>
<p>Les cantons prélèvent également un impôt sur la fortune, c’est-à-dire sur ce que l’on possède. Peu de pays en ont encore un.</p>

<h3>Sources</h3>
<ul>
<li>Administration fédérale des contributions, « Le système fiscal suisse » et barèmes de l’impôt fédéral direct (${src("https://www.estv.admin.ch/fr", "lire")}).</li>
<li>Loi fédérale sur l’impôt fédéral direct (LIFD, RS 642.11) et loi sur l’harmonisation des impôts directs des cantons et des communes (LHID, RS 642.14).</li>
<li>Loi fédérale régissant la taxe sur la valeur ajoutée (LTVA, RS 641.20), taux en vigueur depuis le 1er janvier 2024 ; décision du Parlement de juin 2026 sur le financement de la 13e rente AVS.</li>
<li>Adam Smith, <i>Recherches sur la nature et les causes de la richesse des nations</i>, 1776, livre V, chapitre II.</li>
<li>Geoffrey Brennan et James M. Buchanan, <i>The Power to Tax</i>, Cambridge University Press, 1980.</li>
<li>Martin Feldstein, « The Effect of Marginal Tax Rates on Taxable Income », <i>Journal of Political Economy</i>, 103 (3), 1995.</li>
<li>Constitution fédérale, art. 128 (impôts directs de la Confédération).</li>
<li>Charles M. Tiebout, « A Pure Theory of Local Expenditures », <i>Journal of Political Economy</i>, 64 (5), 1956.</li>
<li>Thomas Piketty, Emmanuel Saez et Stefanie Stantcheva, « Optimal Taxation of Top Labor Incomes: A Tale of Three Elasticities », <i>American Economic Journal: Economic Policy</i>, 6 (1), 2014.</li>
</ul>

${retenir([
  "Les impôts paient des services dont tout le monde profite, comme l’éclairage des rues ou les écoles. Ils réduisent aussi une partie des inégalités.",
  "En Suisse, vous payez à la Confédération, au canton et à la commune. Pour un même revenu, la facture change beaucoup selon l’endroit.",
  "Passer dans la tranche supérieure ne vous fait pas perdre d’argent. Seuls les francs au-dessus de la limite sont plus imposés.",
  "Le taux moyen est la part de tout votre revenu qui part en impôts. Le taux marginal est la part de vos derniers francs.",
  "Quand votre salaire suit seulement les prix, vous pouvez payer plus d’impôts sans être plus riche. La Confédération corrige cet effet chaque année."
], `les notions <a href="#c-bien-public">bien public</a>, <a href="#c-externalite">externalité</a>, <a href="#c-choix-public">choix public</a> et <a href="#c-elasticite">élasticité</a>, et les dossiers <a href="#q-etat">sur l’État</a> et <a href="#q-inegalites">sur les inégalités</a>.`)}
`
  };
})();
