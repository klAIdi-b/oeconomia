/* Œconomia, le feuilleton « Le Dérailleur », épisode 3 (27.12.2026). Chargé à la demande (table TOURNANTS de chargement.js,
   rubrique « feuilleton »). Personnages et chiffres inventés. « avant » et « html » entourent la question ; dessin d’origine
   dans outils/feuilleton-dessins. */
OEC.tournants = OEC.tournants || {};
OEC.tournants["derailleur-3"] = {
  image: "images/feuilleton/derailleur-3.webp",
  alt: "Zana et Inès, sa future collègue, qui tient une lettre de candidature.",
  question: "À la place de Zana, engageriez-vous Inès ?",
  choix: ["Oui, puisque la file déborde", "Oui, si le salaire est assez bas", "Non, tant que rien n’est sûr"],
  retours: ["La file est un bon signe, mais elle dit ce qui se passe aujourd’hui. Un salaire, lui, se paie aussi en novembre.", "Un salaire plus bas aide, en effet. Encore faut-il que quelqu’un pousse la porte. Regardons les chiffres.", "Dans ce cas, on attend longtemps, car rien n’est jamais sûr. Et pendant ce temps, les clients vont ailleurs."],
  notions: ["demande-effective", "chomage"],
  auteurs: ["keynes"],
  avant: `<p>Le premier samedi d’avril, un monsieur a attendu quarante minutes avec un pneu à plat, et il est reparti sans rien dire. Zana l’a vu s’éloigner en poussant son vélo. Depuis, elle y pense. Elle travaille seule, elle ne peut guère dépasser 80 révisions par mois, et le carnet de rendez-vous est plein pour douze jours.</p>
<p>Le lundi suivant, une jeune femme aux mains déjà noires de cambouis dépose une lettre sur le comptoir. Elle s’appelle Inès, elle a appris le métier chez un marchand qui vient de fermer, et elle pourrait commencer tout de suite. Zana la trouve sympathique, il y a du travail pour deux, et pourtant elle lui demande quelques jours pour réfléchir.</p>`,
  html: `<h2>Soixante-quatre vélos de plus</h2>
<p>Engager Inès coûterait 4 800 francs par mois, une fois ajoutées les cotisations qu’un patron paie en plus du salaire. De son côté, chaque révision à 90 francs laisse 75 francs à l’atelier quand on a retiré les pièces. Il faut donc 64 révisions supplémentaires, chaque mois, rien que pour payer Inès. À partir de la soixante-cinquième, elle fait gagner de l’argent au Dérailleur.</p>
<p>Voilà pourquoi la file sur le trottoir ne suffit pas à décider. En avril, les 64 vélos sont là, et même davantage. Mais Zana ne signe pas un contrat pour avril : elle le signe aussi pour l’automne, quand il pleut et que les vélos dorment à la cave.</p>
<div class="fe-c"><p class="fe-ct">Ce que rapporterait l’arrivée d’Inès</p><p class="fe-cs">En francs par mois, une fois son salaire payé. Exemple inventé.</p><div class="fe-l"><div><span>40 révisions de plus</span><span>−1 800</span></div><div class="fe-b"><i class="m" style="width:100.0%"></i></div><div><span>64 révisions de plus</span><span>0</span></div><div class="fe-b"><i style="width:0.0%"></i></div><div><span>80 révisions de plus</span><span>1 200</span></div><div class="fe-b"><i class="n" style="width:66.7%"></i></div></div><div class="fe-tot">Chaque révision laisse 75 francs. Avec 40 révisions de plus, cela fait 3 000 francs, et il en manque 1 800 pour payer Inès.</div></div>
<p>Le bon vouloir d’Inès n’y change rien, pas plus que ses qualités. Son emploi dépend de personnes qu’elle n’a jamais rencontrées et qui n’ont pas encore décidé de faire réviser leur vélo. Zana finit par se fier à deux indices, une piste cyclable que l’on termine au bout de la rue et le carnet qui ne désemplit pas. Elle parie sur 80 révisions de plus, et elle rappelle Inès.</p>
<div class="fe-r">On n’embauche pas seulement parce qu’on a du travail aujourd’hui, mais parce qu’on s’attend à avoir encore des clients demain.</div>
<h2>Là où les économistes se disputent</h2>
<p>C’est l’idée que John Maynard Keynes place au centre de son grand livre, en 1936. Pour lui, le nombre d’emplois dépend d’abord de ce que les entreprises espèrent vendre. Si elles s’attendent toutes à de mauvais mois, elles n’engagent personne, et des gens compétents restent chez eux sans avoir rien fait de mal.</p>
<p>D’autres regardent plutôt le salaire. Dans son livre de 1933 sur le chômage, Arthur Pigou, collègue de Keynes à Cambridge, étudie ce qui se passe quand les salaires s’ajustent mal alors que les affaires ralentissent : des emplois disparaissent. Il est vrai que si Inès coûtait 3 600 francs, il suffirait de 48 révisions pour la payer, au lieu de 64, et Zana hésiterait moins.</p>
<p>Keynes avait une réponse toute prête. Si l’on baisse le salaire d’Inès, l’atelier s’en porte mieux ; mais si l’on baisse celui de tout le monde, qui paiera les révisions ?</p>
<div class="fe-s"><h2>La suite au prochain épisode</h2><p>Inès apprend vite, les clients l’adorent et l’atelier fait maintenant 150 révisions par mois. Un soir de novembre, elle range ses outils plus lentement que d’habitude. « Tu as deux minutes ? Je voudrais te parler de mon salaire. »</p><p>Pour creuser : <a href="#c-demande-effective">la demande effective</a>, le nom que Keynes donne à cette idée, et <a href="#q-chomage">pourquoi le chômage existe</a>.</p></div>`
};
