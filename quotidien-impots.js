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
<p>Chaque printemps, vous rassemblez vos papiers et vous remplissez votre déclaration d’impôt. Quelques mois plus tard, la facture arrive, et elle est parfois plus élevée que prévu.</p>
<p>Dans beaucoup de pays, l’impôt est retiré du salaire avant même que vous le receviez. En Suisse, la plupart des habitants reçoivent leur salaire et paient ensuite. On retient seulement l’impôt de certains travailleurs étrangers à la source.</p>
<p>Votre facture dépend de votre revenu et de votre famille, mais aussi de l’endroit où vous habitez. Voyons où va cet argent, et comment on le calcule.</p>

<h3>À quoi servent vos impôts ?</h3>
<p>Imaginez que l’éclairage de votre rue soit payé par des dons. Vous profiteriez de la lumière, même sans rien donner. Vos voisins aussi. Beaucoup attendraient que les autres paient, et la rue resterait dans le noir. C’est pour cela que l’on rend la contribution obligatoire. Les économistes parlent de <a href="#c-bien-public">biens publics</a>.</p>
<p>Les impôts paient aussi une grande partie des écoles, des hôpitaux et de la recherche. Ils servent encore à deux choses. Ils permettent de <b>redistribuer</b> une partie des revenus, des plus riches vers les plus pauvres. Ils peuvent aussi changer nos habitudes. Une taxe sur le CO<sub>2</sub>, par exemple, fait payer une pollution qui touche tout le monde (voir <a href="#c-externalite">les externalités</a>).</p>
<p>En 1776 déjà, <a href="#eco-smith">Adam Smith</a> se demandait ce qu’est un bon impôt. Pour lui, chacun doit payer selon ses moyens. On doit savoir à l’avance combien on paiera. On doit pouvoir payer au moment le plus pratique. Et il ne faut pas dépenser trop d’argent pour récolter l’impôt.</p>

<h3>Pourquoi paie-t-on moins dans la commune d’à côté ?</h3>
<p>En Suisse, trois autorités reçoivent une partie de votre impôt.</p>
<ul>
<li><b>La Confédération.</b> L’impôt fédéral direct est le même dans tout le pays. Même pour les très hauts revenus, il ne peut pas dépasser 11,5 %. C’est écrit dans la Constitution.</li>
<li><b>Le canton.</b> Il y en a 26, et chacun a ses propres règles.</li>
<li><b>La commune.</b> Elle ajoute sa part, souvent calculée à partir de l’impôt du canton.</li>
</ul>
<p>Avec le même revenu, vous pouvez donc payer deux fois plus dans une commune que dans une autre, et parfois davantage.</p>
<p>Est-ce une bonne chose ? Certains pensent que oui. En 1956, l’économiste Charles Tiebout a expliqué que les habitants choisissent leur commune selon les impôts et les services. Ils votent avec leurs pieds, et les communes doivent bien utiliser l’argent. D’autres répondent que ce sont surtout les personnes aisées qui déménagent pour payer moins. Les cantons baissent alors leurs impôts pour les attirer, et il reste moins d’argent pour les services.</p>
<p>Pour réduire ces différences, la Confédération et les cantons riches aident les cantons plus pauvres. C’est la <b>péréquation financière</b>. Les économistes qui étudient les <a href="#c-choix-public">choix publics</a> cherchent à comprendre comment les électeurs et les élus prennent ce genre de décisions.</p>

<h3>Si vous gagnez plus, pouvez-vous perdre de l’argent ?</h3>
<p>On vous propose une augmentation, et un collègue vous met en garde. « Attention, tu vas passer dans la tranche supérieure, et il te restera moins qu’avant. » Beaucoup de gens le croient. Avec un barème par tranches, c’est faux.</p>
<p>L’impôt sur le revenu est <b>progressif</b>. On découpe votre revenu en tranches, un peu comme une série de seaux que l’on remplit l’un après l’autre. Chaque seau a son propre taux. Quand vous passez au seau suivant, le taux des premiers ne change pas.</p>
<p>Voici un barème imaginaire, qui réunit la Confédération, le canton et la commune. On l’applique au <b>revenu imposable</b>, c’est-à-dire à ce qui reste après les déductions, comme certains frais professionnels.</p>
${table(["Tranche de revenu imposable", "Taux de la tranche"], [["Jusqu’à 20 000 fr.", "0 %"], ["De 20 000 à 50 000 fr.", "8 %"], ["De 50 000 à 90 000 fr.", "16 %"], ["De 90 000 à 150 000 fr.", "24 %"], ["Au-delà de 150 000 fr.", "30 %"]])}
<p>Supposons que votre revenu imposable soit de 80 000 francs.</p>
<ul>
<li>Sur les premiers 20 000 francs, vous ne payez rien.</li>
<li>Sur les 30 000 francs suivants, vous payez 8 %, soit 2400 francs.</li>
<li>Sur les derniers 30 000 francs, vous payez 16 %, soit 4800 francs.</li>
</ul>
<p>En tout, vous payez 7200 francs. C’est 9 % de votre revenu. On appelle ce chiffre le <b>taux moyen</b>. Mais si vous gagnez 100 francs de plus, vous en donnez 16. C’est votre <b>taux marginal</b>.</p>
<div class="vq-calc" data-calc="impots"><p>Le calculateur demande JavaScript. L’impôt est la somme, pour chaque tranche, de la part du revenu comprise dans la tranche multipliée par son taux.</p></div>
<p>Votre collègue a tout de même raison sur un point. Quand on gagne plus, on perd parfois une aide, par exemple un subside pour la caisse maladie. Dans ce cas, une petite augmentation peut vraiment vous coûter de l’argent. Mais cela ne vient pas des tranches.</p>

<h3>Les impôts nous découragent-ils de travailler ?</h3>
<p>Imaginez que l’on vous propose des heures supplémentaires. Pour décider, vous ne regardez pas votre taux moyen. Vous vous demandez combien il vous restera sur ces heures en plus. C’est le taux marginal qui compte.</p>
<p>S’il est très élevé, vous préférerez peut-être rentrer chez vous. Mais dans quelle mesure ? Les économistes en discutent (voir <a href="#c-elasticite">l’élasticité</a>). Selon <a href="#eco-piketty">Thomas Piketty</a>, des taux élevés sur les très hauts revenus changent peu l’activité. Martin Feldstein pensait au contraire que les gens déclarent nettement moins de revenus quand les taux montent. Certains travaillent moins, et d’autres trouvent un moyen de payer moins d’impôts.</p>

<h3>Votre salaire suit les prix, et vous payez plus d’impôts</h3>
<p>Supposons que tous les prix augmentent de 3 %, et votre salaire aussi. Vous ne pouvez pas acheter plus de choses qu’avant. Pourtant, vous montez un peu dans les tranches, et vous payez une plus grande part d’impôt. Vous êtes donc un peu plus pauvre, sans que personne ait voté une hausse.</p>
<p>On appelle cela la <b>progression à froid</b>. Pour l’éviter, la Confédération relève chaque année les tranches de l’impôt fédéral direct. Beaucoup de cantons font la même chose. En France, le Parlement le fait aussi presque chaque année.</p>

<h3>Et les impôts que vous ne voyez pas ?</h3>
<p>Quand vous achetez une chaise, vous payez aussi un impôt, la TVA. Elle est comprise dans le prix. Son taux normal est de 8,1 % depuis 2024. Le Parlement veut le faire passer à 8,5 % pour payer la 13e rente AVS. Le peuple doit encore voter, et le changement n’arriverait pas avant 2028.</p>
<p>Les cantons prélèvent aussi un impôt sur la fortune, c’est-à-dire sur ce que l’on possède. Peu de pays en ont encore un.</p>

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
