/* Œconomia, le feuilleton « Le Dérailleur », épisode 2 (27.12.2026). Chargé à la demande (table TOURNANTS de chargement.js,
   rubrique « feuilleton »). Personnages et chiffres inventés. « avant » et « html » entourent la question ; dessin d’origine
   dans outils/feuilleton-dessins. */
OEC.tournants = OEC.tournants || {};
OEC.tournants["derailleur-2"] = {
  image: "images/feuilleton/derailleur-2.webp",
  alt: "Zana hésite devant son ardoise, où sont écrits trois prix, 60, 90 et 120 francs, suivis d’un point d’interrogation.",
  question: "Et vous, quel prix écririez-vous sur l’ardoise ?",
  choix: ["60 francs, pour remplir l’atelier", "90 francs, entre les deux", "120 francs, pour bien gagner sa vie"],
  retours: ["L’atelier serait plein, c’est vrai. Reste à savoir ce qu’il resterait dans la caisse à la fin du mois. Faisons le compte.", "C’est le choix prudent, mais couper la poire en deux ne prouve rien. Faisons le compte pour voir s’il tient.", "Chaque vélo rapporterait beaucoup. Encore faut-il que les clients viennent. Faisons le compte."],
  notions: ["offre-demande", "elasticite"],
  auteurs: ["friedman"],
  avant: `<p>Vendredi soir, l’atelier sent la peinture fraîche, les outils sont accrochés au mur et le premier client doit passer demain à neuf heures. Il ne manque plus qu’un nombre. Sur l’ardoise de l’entrée, Zana a écrit « Révision complète », puis 60, puis 120, puis 90. Elle a tout effacé, et elle recommence.</p>
<p>Sa sœur, venue aider à balayer, trouve qu’à 60 francs tout le quartier accourrait. Son ancien patron lui a pourtant glissé ce conseil : « Ne te brade pas, tu ne pourras plus jamais remonter. » Le problème, c’est qu’ils ont l’air d’avoir raison tous les deux.</p>`,
  html: `<h2>Le plancher, pour ne pas travailler à perte</h2>
<p>Zana prend une feuille et commence par ce qu’elle connaît, ses dépenses. Chaque révision use pour 15 francs de câbles, de patins et de graisse. À cela s’ajoute ce qu’il faut payer quoi qu’il arrive, même si personne ne pousse la porte : le loyer, l’électricité, l’assurance et le prêt de la banque, soit 2 400 francs par mois.</p>
<p>Avec 70 révisions dans le mois, ces 2 400 francs représentent environ 34 francs par vélo. En ajoutant les pièces, elle arrive à 49 francs, et elle n’a encore rien gagné. Voilà son plancher. Au-dessous, elle réparerait des vélos toute la journée pour le plaisir d’y perdre de l’argent.</p>
<h2>Le plafond, dans la tête des clients</h2>
<p>Le plafond, lui, n’est écrit sur aucune facture, puisqu’il se trouve dans la tête des clients. À 60 francs, on fait réviser son vélo sans trop réfléchir. À 120, certains se disent que les freins tiendront bien encore une saison, d’autres se souviennent qu’un magasin, à l’autre bout de la ville, demande 95 francs. Zana ne peut pas savoir combien ils seront. Elle peut seulement l’estimer, et c’est ce qu’elle fait.</p>
<div class="fe-c"><p class="fe-ct">Ce qu’il resterait à Zana à la fin du mois</p><p class="fe-cs">En francs, une fois payés les pièces et les 2 400 francs de charges. Exemple inventé ; le nombre de clients est une estimation de Zana.</p><div class="fe-l"><div><span>À 60 francs, environ 80 révisions</span><span>1 200</span></div><div class="fe-b"><i style="width:42%"></i></div><div><span>À 90 francs, environ 70 révisions</span><span>2 850</span></div><div class="fe-b"><i class="n" style="width:100%"></i></div><div><span>À 120 francs, environ 35 révisions</span><span>1 275</span></div><div class="fe-b"><i style="width:45%"></i></div></div>
<div class="fe-tot">Le calcul à 90 francs : 70 révisions rapportent 6 300 francs. On retire 1 050 francs de pièces et 2 400 francs de charges, et il reste 2 850 francs.</div></div>
<p>Le résultat a de quoi surprendre. À 60 francs, l’atelier ne désemplit pas, mais Zana s’épuise pour 1 200 francs. À 120 francs, chaque vélo rapporte beaucoup, cependant ils sont si peu nombreux qu’elle ne gagne guère plus. C’est à 90 francs qu’elle s’en sort le mieux, du moins si elle a bien deviné. Elle reprend la craie.</p>
<div class="fe-r">Un prix se cherche entre un plancher, ce que le travail coûte, et un plafond, ce que les clients acceptent de payer.</div>
<h2>Là où les économistes se disputent</h2>
<p>Les entreprises font-elles vraiment ce calcul ? En 1939, deux économistes d’Oxford, Robert Hall et Charles Hitch, publient les réponses de trente-huit d’entre elles. La plupart ne cherchent pas le prix idéal : elles comptent ce que le produit leur coûte, puis elles ajoutent une marge. En 2005, une enquête menée auprès d’environ 11 000 entreprises de la zone euro trouve que cette habitude est toujours la plus répandue. Pour les économistes post-keynésiens, c’est donc d’abord dans les coûts, et dans la marge que l’entreprise peut se permettre, qu’il faut chercher l’explication des prix.</p>
<p>Milton Friedman n’est pas convaincu. Un bon joueur de billard, répond-il en substance, ne résout aucune équation avant de jouer, et pourtant ses boules roulent comme s’il l’avait fait. Il en irait de même des entreprises : celles qui restent sont celles dont les prix tombent à peu près juste, quoi qu’elles racontent de leur méthode. Dans ce cas, ce sont bien les clients et les concurrents qui finissent par décider, avec l’offre et la demande.</p>
<p>Zana, elle, a fait un peu des deux. Elle est partie de ses coûts, puis elle a pensé à ses clients.</p>
<div class="fe-s"><h2>La suite au prochain épisode</h2><p>Trois semaines plus tard, la file déborde sur le trottoir et il faut attendre douze jours pour un rendez-vous. Zana aurait bien besoin de quelqu’un. Mais si tous ces clients n’étaient venus que pour le printemps ?</p>
<p>Pour creuser : <a href="#c-offre-demande">l’offre et la demande</a> et <a href="#c-elasticite">l’élasticité</a>, c’est-à-dire la façon dont les clients réagissent à un prix.</p></div>`
};
