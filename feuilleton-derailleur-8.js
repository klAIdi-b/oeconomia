/* Œconomia, le feuilleton « Le Dérailleur », épisode 8 (27.12.2026). Chargé à la demande (table TOURNANTS de chargement.js,
   rubrique « feuilleton »). Personnages et chiffres inventés. « avant » et « html » entourent la question ; dessin d’origine
   dans outils/feuilleton-dessins. */
OEC.tournants = OEC.tournants || {};
OEC.tournants["derailleur-8"] = {
  image: "images/feuilleton/derailleur-8.webp",
  alt: "Inès, inquiète, à côté d’une grosse tirelire.",
  question: "Si tout le monde épargne davantage en même temps, le quartier devient-il plus riche ?",
  choix: ["Oui, il aura plus d’économies", "Non, les revenus vont baisser", "Cela ne change rien au total"],
  retours: ["C’est vrai pour une famille prise à part. Pour tout un quartier, il se passe quelque chose de plus étrange.", "C’est ce qui arrive ici, et cela mérite d’être suivi pas à pas.", "Ce serait logique si l’argent dormait simplement ailleurs. Mais la dépense de l’un est le revenu de l’autre."],
  notions: ["paradoxe-epargne"],
  auteurs: ["keynes", "hayek"],
  avant: `<p>On ne peut rien reprocher à personne. Sandra met de l’argent de côté parce que les intérêts de son appartement ont doublé. Le boulanger remet sa nouvelle vitrine à l’an prochain. M. Keller, dont le toit est refait, préfère garder quelques milliers de francs au cas où. Ce sont des gens raisonnables, et n’importe quel bon conseil leur dirait de continuer.</p>
<p>Au Dérailleur, on est passé de 126 révisions par mois à 95. Pour la première fois, Inès termine le mois en ayant perdu de l’argent.</p>`,
  html: `<h2>La dépense que l’on ne fait pas</h2>
<p>Supposons que les habitants, tous ensemble, dépensent 100 000 francs de moins ce mois-ci. Ils se disent qu’ils ont mis 100 000 francs de côté. Mais ces 100 000 francs auraient dû arriver dans la caisse du boulanger, du cinéma et d’Inès, qui gagnent donc 100 000 francs de moins.</p>
<p>Que font-ils à leur tour ? Ils se serrent la ceinture. S’ils réduisent leurs dépenses de 80 francs pour chaque centaine de francs perdue, voilà 80 000 francs qui manquent à d’autres. Ceux-là se restreignent aussi, et ainsi de suite.</p>
<div class="fe-c"><p class="fe-ct">Le revenu qui manque, étape après étape</p><p class="fe-cs">En francs. Exemple inventé, où chacun réduit ses dépenses de 80 francs pour 100 francs perdus.</p><div class="fe-l"><div><span>Au départ</span><span>100 000</span></div><div class="fe-b"><i class="n" style="width:100.0%"></i></div><div><span>Deuxième étape</span><span>80 000</span></div><div class="fe-b"><i style="width:80.0%"></i></div><div><span>Troisième étape</span><span>64 000</span></div><div class="fe-b"><i style="width:64.0%"></i></div><div><span>Quatrième étape</span><span>51 200</span></div><div class="fe-b"><i style="width:51.2%"></i></div></div><div class="fe-tot">En quatre étapes, 295 200 francs de revenus ont déjà disparu, presque trois fois la somme de départ.</div></div>
<p>Chacun a voulu épargner davantage, et chacun se retrouve avec un revenu plus petit, sur lequel il devient plus difficile d’épargner. C’est ce qu’on appelle le paradoxe de l’épargne. Il n’y a d’erreur nulle part : ce qui est sage pour une personne peut se retourner contre tous quand tout le monde le fait en même temps. Au concert, celui qui se lève voit mieux. Quand toute la salle se lève, on ne voit pas mieux, et on est debout.</p>
<h2>Le mauvais mois</h2>
<p>Pour Inès, le calcul est vite fait. Avec 95 révisions, il manque 1 100 francs à la fin du mois. Une seule dépense est assez grosse pour combler le trou, et c’est le salaire de Zana. Au fond de l’atelier, elle change une chaîne en sifflotant.</p>
<div class="fe-r">Épargner protège une famille. Quand tout le monde s’y met au même moment, les revenus baissent, et l’on n’épargne pas autant que prévu.</div>
<h2>Là où les économistes se disputent</h2>
<p>À l’automne 1932, en pleine crise, la dispute se tient dans le courrier des lecteurs d’un journal, le Times de Londres. Keynes, Pigou et quelques collègues y écrivent que se priver, dans un moment pareil, ne rend pas service au pays : l’argent qui n’est pas dépensé ne se change pas tout seul en usines ou en maisons.</p>
<p>Deux jours plus tard, Friedrich Hayek, Lionel Robbins et d’autres leur répondent. Cacher ses billets sous le matelas est nuisible, ils en conviennent. Mais épargner, ce n’est pas cela. L’argent placé sert à financer des entreprises, et sans épargne, pas de nouvelles machines, donc pas de progrès durable.</p>
<p>On peut trouver que les deux camps ont raison, mais pas au même moment. Quand les entreprises cherchent de l’argent pour investir, l’épargne leur est précieuse. Quand elles n’osent plus rien entreprendre, faute de clients, elle risque de rester sans emploi. Toute la difficulté est de savoir dans laquelle de ces situations on se trouve.</p>
<div class="fe-s"><h2>La suite au prochain épisode</h2><p>Inès a écrit la lettre pour Zana. Elle l’a imprimée, puis rangée dans un tiroir en se donnant jusqu’à vendredi. Jeudi, à seize heures, le téléphone sonne. C’est la mairie.</p><p>Pour creuser : <a href="#c-paradoxe-epargne">le paradoxe de l’épargne</a> et <a href="#controverse-keynes-hayek">le débat entre Keynes et Hayek</a>.</p></div>`
};
