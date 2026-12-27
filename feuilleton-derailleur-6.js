/* Œconomia, le feuilleton « Le Dérailleur », épisode 6 (27.12.2026). Chargé à la demande (table TOURNANTS de chargement.js,
   rubrique « feuilleton »). Personnages et chiffres inventés. « avant » et « html » entourent la question ; dessin d’origine
   dans outils/feuilleton-dessins. */
OEC.tournants = OEC.tournants || {};
OEC.tournants["derailleur-6"] = {
  image: "images/feuilleton/derailleur-6.webp",
  alt: "Inès, inquiète, à côté d’un colis dont le prix est passé de 15 à 24 francs.",
  question: "Les pièces coûtent 9 francs de plus. Qui devrait payer ?",
  choix: ["Les clients", "Inès", "Un peu tout le monde"],
  retours: ["C’est le plus simple à écrire sur l’ardoise. Certains d’entre eux risquent pourtant de traverser la rue.", "Elle garderait ses clients, mais son revenu fondrait vite. Regardons de combien.", "C’est souvent ce qui arrive, sans que personne l’ait vraiment décidé. Regardons les chiffres."],
  notions: ["inflation", "theorie-quantitative"],
  auteurs: ["friedman"],
  avant: `<p>Les pièces d’une révision coûtaient 15 francs, elles en coûtent désormais 24. Au téléphone, le fournisseur est désolé. Une usine a fermé plusieurs semaines à l’autre bout du monde, les bateaux sont rares, le transport a flambé, et lui-même paie davantage. « On ne fait que répercuter », dit-il.</p>
<p>Inès raccroche et regarde l’ardoise. Elle pourrait répercuter, elle aussi.</p>`,
  html: `<h2>Neuf francs qui cherchent quelqu’un</h2>
<p>Ces neuf francs ne vont pas disparaître. Si l’atelier garde son prix, c’est Inès qui les paie. S’il passe à 99 francs, ce sont les clients, du moins ceux qui restent. Inès choisit un chemin entre les deux, 96 francs, et elle prend le reste sur ce qu’elle gagne.</p>
<div class="fe-c"><p class="fe-ct">Ce qu’il resterait à Inès selon l’ardoise</p><p class="fe-cs">En francs par mois, une fois tout payé. Exemple inventé, avec des nombres de clients estimés.</p><div class="fe-l"><div><span>À 90 francs, 130 révisions</span><span>640</span></div><div class="fe-b"><i style="width:56.5%"></i></div><div><span>À 96 francs, 126 révisions</span><span>1 132</span></div><div class="fe-b"><i class="n" style="width:100.0%"></i></div><div><span>À 99 francs, 118 révisions</span><span>910</span></div><div class="fe-b"><i style="width:80.4%"></i></div></div><div class="fe-tot">Avant la hausse, il lui restait 1 810 francs. Même avec le meilleur prix, elle y perd.</div></div>
<p>Sur le moment, une seule chose a changé, le prix d’une révision. Ce n’est pas encore de l’inflation, car ce mot désigne une hausse de l’ensemble des prix, qui dure.</p>
<h2>Quand chacun passe la facture au voisin</h2>
<p>Seulement, Inès n’est pas la seule à avoir reçu un tel courrier. Le boulanger paie plus cher sa farine et son électricité, et le pain augmente. Le bus augmente aussi. Zana voit son salaire fondre à la caisse du supermarché, et elle revient demander deux minutes. Si Inès l’augmente, elle devra revoir l’ardoise, et Zana, chez sa coiffeuse, paiera un peu plus cher à son tour.</p>
<p>Personne n’est de mauvaise foi dans cette histoire. Chacun essaie de rattraper ce qu’il a perdu et envoie la note au suivant. C’est ainsi qu’une usine fermée à l’autre bout du monde peut encore faire monter les prix un an plus tard, alors qu’elle a rouvert depuis longtemps.</p>
<div class="fe-r">Quand un coût augmente, quelqu’un finit par le payer. L’inflation s’installe quand chacun le repasse au voisin.</div>
<h2>Là où les économistes se disputent</h2>
<p>Pour Milton Friedman, cette histoire oublie l’essentiel. Il écrivait que l’inflation est « toujours et partout un phénomène monétaire ». Si les clients dépensent plus pour les vélos et le pain sans avoir plus d’argent, il leur en reste moins pour le cinéma, dont les prix devraient baisser. Pour que tout augmente longtemps, il faut qu’il y ait davantage de monnaie en circulation.</p>
<p>D’autres, comme Robert Rowthorn dans les années 1970, partent plutôt du partage. Patrons, employés et fournisseurs réclament ensemble plus que ce qu’il y a à partager, et les prix montent tant que personne ne cède. Pour beaucoup de leurs héritiers, la monnaie ne fait ensuite que suivre, parce que les entreprises empruntent pour payer des factures plus lourdes.</p>
<p>La dernière grande vague a relancé la discussion. En étudiant les États-Unis après la pandémie, Ben Bernanke et Olivier Blanchard concluent que la hausse est surtout partie de l’énergie, de l’alimentation et des pénuries, puis que les salaires ont pris le relais. Reste à savoir ce qu’il fallait faire pour l’arrêter.</p>
<div class="fe-s"><h2>La suite au prochain épisode</h2><p>À la radio de l’atelier, entre deux chansons, une voix annonce que la banque centrale relève son taux pour calmer les prix. Zana hausse les épaules. Inès, elle, avait justement rendez-vous à la banque.</p><p>Pour creuser : <a href="#c-inflation">l’inflation</a> et <a href="#c-theorie-quantitative">la théorie quantitative de la monnaie</a>.</p></div>`
};
