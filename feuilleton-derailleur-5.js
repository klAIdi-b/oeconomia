/* Œconomia, le feuilleton « Le Dérailleur », épisode 5 (27.12.2026). Chargé à la demande (table TOURNANTS de chargement.js,
   rubrique « feuilleton »). Personnages et chiffres inventés. « avant » et « html » entourent la question ; dessin d’origine
   dans outils/feuilleton-dessins. */
OEC.tournants = OEC.tournants || {};
OEC.tournants["derailleur-5"] = {
  image: "images/feuilleton/derailleur-5.webp",
  alt: "Deux magasins face à face : Le Dérailleur à 90 francs et VéloPresto à 75 francs.",
  question: "Que feriez-vous à la place de Zana ?",
  choix: ["Baisser le prix à 75 francs", "Garder 90 francs sans rien changer", "Garder 90 francs, mais faire mieux"],
  retours: ["C’est le réflexe le plus naturel. Le voisin a toutefois quarante magasins, et Zana n’en a qu’un. Faisons le compte.", "Des clients fidèles resteront, d’autres traverseront la rue. Faisons le compte.", "Encore faut-il trouver ce que l’autre ne propose pas, et le payer. Faisons le compte."],
  notions: ["concurrence-imparfaite"],
  auteurs: ["smith"],
  avant: `<p>VéloPresto a ouvert un jeudi, avec des ballons, du café gratuit et une révision à 75 francs. La chaîne possède quarante magasins. Elle achète ses pièces par camions entiers, donc moins cher, et son affiche se lit depuis le comptoir de Zana, ce qui est probablement voulu.</p>
<p>« On s’aligne ? » demande Inès. Zana ne répond pas. Elle a sorti la feuille du premier jour, celle où elle avait calculé son prix à la craie.</p>`,
  html: `<h2>Trois façons de répondre</h2>
<p>Jusqu’ici, l’atelier faisait 150 révisions par mois. Une fois tout payé, y compris Inès, il restait 3 810 francs à Zana. Si elle passe à 75 francs, elle garde presque tous ses clients, mais chaque vélo lui laisse beaucoup moins. Si elle ne bouge pas, elle conserve son prix et regarde une partie de la file changer de trottoir.</p>
<p>Il existe une troisième voie. VéloPresto est moins cher, cependant il faut y laisser son vélo trois jours. Zana achète donc quelques bicyclettes d’occasion, qu’elle prêtera à ses clients pendant la réparation. Cela lui coûte 500 francs par mois, et personne ne rentre plus à pied.</p>
<div class="fe-c"><p class="fe-ct">Ce qu’il resterait à Zana</p><p class="fe-cs">En francs par mois, une fois tout payé. Exemple inventé, avec des nombres de clients estimés.</p><div class="fe-l"><div><span>Avant VéloPresto</span><span>3 810</span></div><div class="fe-b"><i class="n" style="width:100.0%"></i></div><div><span>À 75 francs, 140 révisions</span><span>960</span></div><div class="fe-b"><i style="width:25.2%"></i></div><div><span>À 90 francs, 110 révisions</span><span>810</span></div><div class="fe-b"><i style="width:21.3%"></i></div><div><span>À 90 francs avec vélo prêté, 130 révisions</span><span>1 810</span></div><div class="fe-b"><i style="width:47.5%"></i></div></div><div class="fe-tot">Il faut payer chaque mois 2 400 francs de charges et 5 040 francs pour Inès, soit 7 440 francs, plus 500 francs pour les vélos prêtés.</div></div>
<p>Le meilleur choix est donc le troisième, si l’estimation de Zana est bonne. Remarquons tout de même une chose : quoi qu’elle fasse, elle gagne moins qu’avant. La concurrence a bel et bien coûté quelque chose à l’atelier.</p>
<p>À qui cela profite-t-il ? À ceux qui font réparer leur vélo. Le mois précédent, ils n’avaient qu’un prix et qu’une façon de faire. Ils ont désormais le choix entre une révision à 75 francs et une révision à 90 francs avec un vélo prêté, et personne n’a eu besoin de l’ordonner. C’est ce qu’Adam Smith admirait déjà en 1776 dans les marchés.</p>
<div class="fe-r">La concurrence oblige chaque magasin à devenir moins cher ou différent, et ce sont d’abord les clients qui en profitent.</div>
<h2>Là où les économistes se disputent</h2>
<p>Et si VéloPresto travaillait à perte ? Avec quarante magasins, la chaîne pourrait vendre trop bon marché dans cette rue, attendre que Zana ferme, puis remonter ses prix. Un géant a-t-il vraiment intérêt à faire cela ?</p>
<p>En 1958, John McGee, un économiste proche de l’école de Chicago, répond que non, en relisant le procès de la Standard Oil, la compagnie pétrolière de Rockefeller. Vendre à perte coûte bien plus cher au géant qu’au petit, puisqu’il vend davantage, et rien n’empêche un nouveau venu de s’installer une fois les prix remontés. Mieux vaut encore racheter le voisin.</p>
<p>Près de cinquante ans plus tard, James Dalton et Louis Esposito relisent le même procès, et ils y trouvent au contraire de nombreux signes de prix cassés pour éliminer des rivaux. L’affaire n’est donc pas classée. C’est aussi pour cela que des autorités surveillent les grandes entreprises, avec une question délicate : comment distinguer un prix bas qui sert les clients d’un prix bas qui prépare le suivant ?</p>
<div class="fe-s"><h2>La suite au prochain épisode</h2><p>Les vélos prêtés plaisent, et l’atelier tient bon. Puis une facture arrive du fournisseur. C’est le même carton, avec les mêmes câbles et les mêmes patins. Zana relit pourtant le total deux fois.</p><p>Pour creuser : <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a> et <a href="#eco-smith">Adam Smith</a>.</p></div>`
};
