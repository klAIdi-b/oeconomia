/* Œconomia, le feuilleton « Le Dérailleur », épisode 7 (27.12.2026). Chargé à la demande (table TOURNANTS de chargement.js,
   rubrique « feuilleton »). Personnages et chiffres inventés. « avant » et « html » entourent la question ; dessin d’origine
   dans outils/feuilleton-dessins. */
OEC.tournants = OEC.tournants || {};
OEC.tournants["derailleur-7"] = {
  image: "images/feuilleton/derailleur-7.webp",
  alt: "Zana devant une banque, sur laquelle le taux passe de 4 à 7 pour cent.",
  question: "Pourquoi rendre les prêts plus chers quand tout est déjà cher ?",
  choix: ["Pour enrichir les banques", "Pour que les gens dépensent moins", "Pour payer les dettes de l’État"],
  retours: ["Elles y gagnent parfois, mais ce n’est pas le but recherché. Il se trouve du côté des dépenses.", "Oui, c’est bien l’idée, même si elle est désagréable à entendre. Voyons comment cela passe d’une radio à un atelier.", "C’est plutôt l’inverse : un taux plus élevé alourdit la dette de l’État. Le but est ailleurs."],
  notions: ["taux-interet", "politique-monetaire"],
  auteurs: ["summers"],
  avant: `<p>La conseillère de la banque n’a pas changé, le café non plus. Zana vient demander 20 000 francs sur cinq ans pour un vélo-cargo, qui permettrait d’aller chercher les bicyclettes en panne chez les clients. Son dossier est bon. L’an dernier, elle aurait payé un intérêt de 4 % par an. Aujourd’hui, c’est 7 %.</p>
<p>« Ce n’est pas contre vous, dit la conseillère. Le taux de la banque centrale a monté, alors les nôtres suivent. »</p>`,
  html: `<h2>Trente francs, ou six cents</h2>
<p>Zana s’attendait à pire. À 4 %, elle aurait remboursé 368 francs par mois ; à 7 %, ce sera 396 francs. Moins de trente francs d’écart, cela ne devrait arrêter personne.</p>
<p>Pour Sandra, l’infirmière qui laisse son vélo au Dérailleur chaque printemps, l’affaire est plus sérieuse. Elle doit renouveler le prêt de son appartement, 500 000 francs. L’intérêt passe de 1,5 % à 3 %, et la voilà avec 625 francs de moins chaque mois. Elle continuera de manger et de prendre le bus. La révision du vélo, en revanche, attendra.</p>
<div class="fe-c"><p class="fe-ct">Ce que la hausse du taux coûte en plus</p><p class="fe-cs">En francs par mois. Exemple inventé.</p><div class="fe-l"><div><span>Zana, 20 000 francs sur cinq ans</span><span>28</span></div><div class="fe-b"><i style="width:4.5%"></i></div><div><span>Sandra, 500 000 francs pour son logement</span><span>625</span></div><div class="fe-b"><i class="n" style="width:100.0%"></i></div></div><div class="fe-tot">Pour Sandra, on compte seulement les intérêts : ils passent de 625 à 1 250 francs par mois.</div></div>
<h2>Un frein qui agit de loin</h2>
<p>La banque centrale ne fixe pas le prix du pain ni celui des révisions. Elle agit sur le prix de l’argent que l’on emprunte. Quand il monte, on repousse une cuisine, un agrandissement, une machine. Les magasins voient venir moins de monde, ils hésitent avant d’augmenter leurs prix, et l’inflation finit par ralentir.</p>
<p>Le mot « finit » a son importance, car il faut souvent plus d’un an pour que l’effet se fasse pleinement sentir. Et le remède ne tombe pas sur tout le monde de la même façon : Sandra le sent tout de suite, tandis que son voisin, qui a des économies et aucune dette, touche davantage d’intérêts.</p>
<p>Zana range son dossier. Ce ne sont pas les vingt-huit francs qui la retiennent, c’est l’idée que toutes les Sandra du quartier sont en train de faire le même calcul. Le vélo-cargo attendra, lui aussi.</p>
<div class="fe-r">En relevant son taux, la banque centrale rend les emprunts plus chers. On dépense moins, et les prix finissent par monter moins vite.</div>
<h2>Là où les économistes se disputent</h2>
<p>Faut-il en passer par là, et jusqu’où ? En juin 2022, alors que les prix américains augmentent de 9 % en un an, Larry Summers estime qu’il faudrait par exemple cinq ans de chômage au-dessus de 5 % pour en venir à bout. Son raisonnement est ancien : tant que les gens gardent leur emploi et dépensent, les prix ne se calment pas.</p>
<p>Or, un an plus tard, l’inflation est retombée autour de 3 %, et le chômage reste sous les 4 %. Pour certains économistes, c’est la preuve que la hausse venait surtout des pénuries et de l’énergie : les usines ont rouvert, les bateaux sont repartis, et les prix se seraient calmés de toute façon, ou presque.</p>
<p>D’autres répondent que la banque centrale y est pour beaucoup. En montrant qu’elle ne laisserait pas filer les prix, elle aurait convaincu chacun de ne pas les augmenter à l’avance. Les deux explications peuvent d’ailleurs être vraies ensemble, ce qui n’aide pas à les départager.</p>
<div class="fe-s"><h2>La suite au prochain épisode</h2><p>En janvier, le carnet de rendez-vous a des trous. Personne n’est fâché, personne n’est parti en face. Les clients disent tous la même chose, avec le même sourire un peu gêné : « On fait attention, en ce moment. »</p><p>Pour creuser : <a href="#c-taux-interet">le taux d’intérêt</a> et <a href="#c-politique-monetaire">la politique monétaire</a>.</p></div>`
};
