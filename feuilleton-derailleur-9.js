/* Œconomia, le feuilleton « Le Dérailleur », épisode 9 (27.12.2026). Chargé à la demande (table TOURNANTS de chargement.js,
   rubrique « feuilleton »). Personnages et chiffres inventés. « avant » et « html » entourent la question ; dessin d’origine
   dans outils/feuilleton-dessins. */
OEC.tournants = OEC.tournants || {};
OEC.tournants["derailleur-9"] = {
  image: "images/feuilleton/derailleur-9.webp",
  alt: "Zana, souriante, devant la mairie et une rangée de vélos en libre-service.",
  question: "La commune n’a pas l’argent en caisse. Doit-elle quand même passer commande ?",
  choix: ["Oui, les ateliers en ont besoin", "Non, on ne dépense pas à crédit", "Oui, à condition que ce soit utile"],
  retours: ["C’est vrai pour Zana ce mois-ci. Il faudra toutefois rembourser. Regardons les deux côtés.", "C’est la prudence d’une famille. On vient pourtant de voir ce qu’elle donne quand tout le quartier s’y met.", "Cette condition compte beaucoup, et on l’oublie souvent. Regardons les deux côtés."],
  notions: ["multiplicateur", "dette-publique"],
  auteurs: [],
  avant: `<p>La commune a décidé d’installer des vélos en libre-service, et il faut quelqu’un pour les entretenir. Quarante révisions par mois pendant un an, au prix de l’ardoise. L’employée de la mairie s’excuse presque de demander une réponse rapide. Zana répond oui avant la fin de la phrase.</p>
<p>Le vendredi, elle déchire la lettre du tiroir. Inès n’en saura jamais rien.</p>`,
  html: `<h2>Ce que la commande change</h2>
<p>Quarante révisions de plus à 96 francs, moins les pièces, cela laisse 2 880 francs par mois. L’atelier, qui perdait 1 100 francs, en gagne de nouveau 1 780. Inès garde son salaire, elle retourne chez sa coiffeuse, et la coiffeuse fait enfin réparer ses freins.</p>
<div class="fe-c"><p class="fe-ct">Les mois de l’atelier</p><p class="fe-cs">En francs par mois, une fois tout payé. Exemple inventé.</p><div class="fe-l"><div><span>Sans la commune, 95 révisions</span><span>−1 100</span></div><div class="fe-b"><i class="m" style="width:61.8%"></i></div><div><span>Avec la commune, 135 révisions</span><span>1 780</span></div><div class="fe-b"><i class="n" style="width:100.0%"></i></div></div><div class="fe-tot">Pour la commune, la dépense est de 40 révisions à 96 francs, soit 3 840 francs par mois.</div></div>
<p>On reconnaît le mécanisme de l’épisode précédent, mais il tourne cette fois dans l’autre sens. Quand plus personne n’ose dépenser, quelqu’un qui dépense redonne du revenu aux autres, qui dépensent un peu plus à leur tour. Une partie de cet argent revient même à la commune, puisque Zana et Inès paient des impôts sur ce qu’elles gagnent.</p>
<h2>Ce qu’elle coûte</h2>
<p>Reste la facture, soit 46 080 francs sur l’année. Contrairement à la banque du premier épisode, la commune ne peut pas créer cet argent. Elle le prend sur ses impôts ou elle l’emprunte, et dans ce cas il faudra rembourser, avec des intérêts. Ce sera autant de moins pour l’école ou pour la piscine, à moins de relever les impôts.</p>
<p>Il y a aussi une question plus simple, que l’on oublie dans l’urgence : ces vélos serviront-ils ? S’ils roulent, le quartier y gagne deux fois, avec des emplois et un service. S’ils rouillent sous un abri, il ne restera que la facture.</p>
<div class="fe-r">La dépense de la commune est le revenu de l’atelier. Il reste à savoir qui la paiera, et si elle est utile.</div>
<h2>Là où les économistes se disputent</h2>
<p>Combien rapporte vraiment un franc dépensé par l’État ou par une ville ? Les économistes ont un nom pour cela, le multiplicateur, et ils se disputent sur sa taille.</p>
<p>En 1974, Robert Barro défend une idée troublante. Si l’on dépense à crédit, des ménages prévoyants devinent que les impôts augmenteront un jour. Ils mettent donc de l’argent de côté dès maintenant, et ce que la commune ajoute d’une main, les habitants le retirent de l’autre. Beaucoup lui objectent que personne ne calcule aussi loin, surtout quand les fins de mois sont difficiles.</p>
<p>En 2013, Olivier Blanchard et Daniel Leigh examinent les années qui ont suivi la crise de 2008. Ils concluent que les économistes avaient sous-estimé les dégâts causés par les coupes dans les dépenses publiques. L’effet serait donc plus fort quand l’économie va mal, et plus faible quand tout le monde travaille déjà : si l’atelier est plein, la commande de la mairie ne crée pas d’emploi, elle allonge la file.</p>
<div class="fe-s"><h2>La suite au prochain épisode</h2><p>Les affaires reprennent, d’abord doucement, puis franchement. Cinq ans passent. Le Dérailleur a maintenant deux adresses, Inès dirige la seconde, et la banque téléphone elle-même pour proposer de l’argent.</p><p>Pour creuser : <a href="#c-multiplicateur">le multiplicateur</a> et <a href="#c-dette-publique">la dette publique</a>.</p></div>`
};
