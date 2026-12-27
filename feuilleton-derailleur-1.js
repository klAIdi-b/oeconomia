/* Œconomia, le feuilleton « Le Dérailleur », épisode 1 (27.12.2026). Chargé à la demande (table TOURNANTS de chargement.js,
   rubrique « feuilleton »). Personnages et chiffres inventés. « avant » et « html » entourent la question ; dessin d’origine
   dans outils/feuilleton-dessins. */
OEC.tournants = OEC.tournants || {};
OEC.tournants["derailleur-1"] = {
  image: "images/feuilleton/derailleur-1.webp",
  alt: "Zana, devant un vélo, tient son téléphone, qui affiche 30 412 francs.",
  question: "À votre avis, d’où vient l’argent de Zana ?",
  choix: ["Des économies d’autres clients", "D’une écriture de la banque", "D’un fonds de la banque centrale"],
  retours: ["C’est la réponse la plus courante, et elle paraît logique. Pourtant, aucun autre client n’a vu son compte baisser. Voyons pourquoi.", "Oui, aussi étrange que cela paraisse. La banque ajoute la somme sur le compte, et cet argent est nouveau. Voyons comment c’est possible.", "La banque centrale joue un rôle, mais elle n’a pas versé cet argent à Zana, et elle ne la connaît même pas. Voyons ce qui s’est passé."],
  notions: ["monnaie-endogene", "fonctions-monnaie"],
  auteurs: ["friedman"],
  avant: `<p>Il est dix heures, un mardi, et Zana n’a toujours pas touché à son café. De l’autre côté du bureau, la conseillère de la banque relit une dernière fois son dossier : un local au coin de la rue, deux pieds d’atelier, une enseigne déjà dessinée, « Le Dérailleur », et l’envie de réparer les vélos de tout le quartier. Puis elle tourne son écran. « C’est accordé. Vous aurez les 30 000 francs sur votre compte dans la journée. »</p>
<p>À midi, dans le tram, Zana ouvre l’application de sa banque. Hier soir, son compte affichait 412 francs. Il en affiche maintenant 30 412. On a beau s’y attendre, cela fait quelque chose.</p>
<p>Il reste une question que l’on se pose rarement dans ces moments-là, sans doute parce que l’on a déjà la tête aux travaux. D’où viennent ces 30 000 francs ?</p>`,
  html: `<h2>Personne n’a rien perdu</h2>
<p>Prenons M. Keller, client de la même agence, qui a mis 12 000 francs de côté pour refaire son toit. Si la banque avait prêté ses économies à Zana, il devrait lui manquer quelque chose. Or son compte affiche toujours 12 000 francs, et il peut les dépenser demain matin s’il en a envie. Il en va de même pour tous les autres clients : personne n’a rien perdu, et pourtant Zana a 30 000 francs de plus.</p>
<p>C’est que la banque n’a pas déplacé de l’argent, elle en a écrit. Au moment où elle accorde le prêt, elle inscrit deux lignes à la fois. La première dit que Zana lui doit 30 000 francs ; la seconde ajoute 30 000 francs sur le compte de Zana. Et comme on paie son loyer, ses outils et son café avec l’argent de son compte, c’est bel et bien de la monnaie. Elle n’existait pas la veille.</p>
<div class="fe-c"><p class="fe-ct">Les deux comptes, avant et après le prêt</p><p class="fe-cs">En francs. Exemple inventé.</p>
<div class="fe-l"><div><span>M. Keller, lundi</span><span>12 000</span></div><div class="fe-b"><i style="width:39.5%"></i></div><div><span>M. Keller, mardi</span><span>12 000</span></div><div class="fe-b"><i style="width:39.5%"></i></div></div>
<div class="fe-l"><div><span>Zana, lundi</span><span>412</span></div><div class="fe-b"><i style="width:1.4%"></i></div><div><span>Zana, mardi</span><span>30 412</span></div><div class="fe-b"><i class="n" style="width:100%"></i></div></div>
<div class="fe-tot">À eux deux, ils avaient 12 412 francs. Ils en ont maintenant 42 412. En échange, Zana doit 30 000 francs à la banque.</div></div>
<h2>Et quand Zana rembourse ?</h2>
<p>Le film passe à l’envers. Chaque mois, la part qui rembourse le prêt quitte le compte de Zana, mais elle n’arrive chez personne : elle s’efface, en même temps qu’un morceau de la dette. Les intérêts, eux, reviennent à la banque, qui s’en sert notamment pour payer ses employés et couvrir les prêts qu’on ne lui rembourse pas.</p>
<p>On pourrait en conclure qu’une banque fabrique autant d’argent qu’elle le souhaite. Ce serait commode, mais ce n’est pas le cas. Si le magasin fait faillite, la perte est pour la banque, et la loi oblige celle-ci à avoir assez de fonds pour encaisser ce genre de coup. De plus, dès que Zana paie un fournisseur qui a son compte ailleurs, sa banque doit régler l’autre banque, avec une monnaie qu’elle ne peut pas créer elle-même, celle de la banque centrale. Voilà pourquoi la conseillère a relu le dossier trois fois.</p>
<div class="fe-r">Quand une banque accorde un prêt, elle ne prend pas l’argent d’un autre client : elle en crée, et le remboursement l’efface.</div>
<h2>Là où les économistes se disputent</h2>
<p>Sur le mécanisme, la discussion s’est beaucoup calmée : la Banque d’Angleterre l’a elle-même expliqué ainsi en 2014. La question qui divise, c’est de savoir qui tient le guidon.</p>
<p>Pour Nicholas Kaldor et les économistes post-keynésiens, ce sont ceux qui empruntent. Quand les projets comme celui de Zana se multiplient, la monnaie suit, et la banque centrale peut seulement rendre le crédit plus cher ou moins cher. Pour Milton Friedman, au contraire, la banque centrale peut maîtriser la quantité de monnaie, et elle doit le faire, faute de quoi les prix finissent par s’emballer. Le débat paraît lointain, mais il revient chaque fois que l’on se demande comment calmer l’inflation.</p>
<div class="fe-s"><h2>La suite au prochain épisode</h2><p>Le Dérailleur ouvre samedi. Il reste à afficher le prix d’une révision, et Zana hésite depuis deux jours devant son ardoise : 60, 90 ou 120 francs ?</p>
<p>Pour creuser : <a href="#c-monnaie-endogene">la monnaie endogène</a> et <a href="#c-fonctions-monnaie">à quoi sert la monnaie</a>.</p></div>`
};
