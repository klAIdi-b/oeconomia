/* Œconomia — page « Enseigner avec Œconomia »
   Trois séquences prêtes à l’emploi (secondaire II), des idées d’activités par outil, le mode d’emploi des exercices,
   un tableau de correspondance par thème et les règles d’usage de l’IA.
   Les fiches élèves (Word) sont dans fiches-enseignants.js, chargé au premier téléchargement. */
(function () {
  "use strict";
  const L = (href, txt, attr = "") => `<a href="${href}" ${attr}>${txt}</a>`;

  const SEQ = [
    { id: "prix", titre: "Comment se forment les prix ?", duree: "90 minutes, ou deux fois 45", fiche: "oeconomia-fiche-prix.docx",
      notions: "offre, demande, équilibre, choc d’offre et de demande, incidence d’une taxe",
      objectif: "À la fin, les élèves expliquent une variation de prix en disant quelle courbe a bougé, et pourquoi.",
      conseil: "Je ne montre jamais le graphique en premier. Je pose la question des fraises, je laisse la classe se disputer deux minutes, et seulement ensuite on ouvre le simulateur. Le graphique arrive alors comme une réponse, pas comme un objet à apprendre.",
      deroule: [
        ["10 min", "Accroche", "« Pourquoi les fraises coûtent-elles moins cher en juin ? » Chacun écrit son explication (fiche, partie 1), puis trois ou quatre élèves la lisent. Je note au tableau les mots qui reviennent, sans corriger."],
        ["30 min", "Prédire, puis tester", `Par deux, sur le ${L("#labo", "simulateur Offre et demande", 'data-lab="0"')}. Pour chacune des trois expériences guidées, les élèves écrivent leur prédiction <b>avant</b> de cliquer. C’est la règle du jeu, et c’est ce qui les fait réfléchir.`],
        ["15 min", "Mise en commun", "Qui s’est trompé, et sur quoi ? L’expérience de la taxe surprend presque toujours : la classe pense que « le vendeur la répercute entièrement ». On regarde les chiffres ensemble."],
        ["20 min", "Un cas réel", `Chaque groupe choisit un cas (loyers, billets d’avion, masques de 2020) et trace son schéma. Pour ceux qui avancent vite : la notice ${L("#c-externalite", "Externalité")}, pour voir un cas où le prix ne dit pas tout.`],
        ["15 min", "Trace écrite", `Les élèves complètent la règle de la partie 5 avec leurs mots, puis on la compare à la notice ${L("#c-offre-demande", "Offre et demande")}. Pour s’entraîner ensuite : ${L("#ex-marche-1", "exercices Marché et prix, niveau Découverte")}.`]],
      reponses: [
        "Mauvaise récolte : la droite d’offre se déplace, le prix monte (47,3 → 60,7) et la quantité baisse (53,3 → 36,7). Prix et quantité bougent en sens contraire.",
        "Produit à la mode : la droite de demande se déplace, le prix monte (47,3 → 59) et la quantité aussi (53,3 → 70). Prix et quantité bougent dans le même sens.",
        "Taxe de 25 : les acheteurs paient 13,4 de plus et les vendeurs reçoivent 11,6 de moins. Les deux côtés la supportent ; la répartition dépend de la pente des droites.",
        "Fraises de juin : c’est l’offre qui augmente (pleine saison, coûts plus bas), donc le prix baisse alors que la quantité vendue monte.",
        "Limites à faire trouver : le modèle suppose beaucoup d’acheteurs et de vendeurs, des réactions immédiates, pas de stocks ni de publicité."] },
    { id: "inflation", titre: "D’où vient l’inflation ?", duree: "90 minutes, ou deux fois 45", fiche: "oeconomia-fiche-inflation.docx",
      notions: "monnaie, théorie quantitative (M × V = P × Q), sous-emploi, nominal et réel, pouvoir d’achat",
      objectif: "À la fin, les élèves savent dire dans quels cas créer de la monnaie fait monter les prix, et calculer une hausse réelle.",
      conseil: "Le piège de cette séance, c’est de laisser croire qu’il y a une seule bonne explication. Je la construis au contraire comme une enquête à trois suspects : la monnaie, le sous-emploi, la vitesse de circulation. Friedman et Keynes deviennent alors deux enquêteurs qui ne regardent pas le même indice.",
      deroule: [
        ["10 min", "Accroche", "« Si la banque centrale doublait demain la quantité de monnaie, que se passerait-il ? » Vote à main levée : tout double, rien ne change, ça dépend. On garde le résultat du vote au tableau."],
        ["30 min", "Prédire, puis tester", `Par deux, sur le ${L("#labo", "simulateur Planche à billets", 'data-lab="5"')}. Trois situations, trois prédictions écrites avant de cliquer. Le prix du café sert de fil rouge : tout le monde comprend un café à 9 francs.`],
        ["15 min", "Mise en commun", `On revient au vote du début. La bonne réponse était « ça dépend », et les élèves savent maintenant de quoi. Je présente alors Friedman en deux phrases (${L("#eco-friedman", "sa fiche")}) et l’argument de Keynes.`],
        ["20 min", "Calculer", `Nominal ou réel : l’exercice du salaire de Léa (fiche, partie 4), avec la fiche de méthode ${L("#methode-reel", "Passer du nominal au réel")} pour ceux qui bloquent.`],
        ["15 min", "Débat et trace écrite", `Pour finir, cinq minutes sur le duel ${L("#controverses", "Summers contre Krugman", 'data-debat="summers-krugman"')} : en 2021, l’inflation serait-elle passagère ? Puis chacun complète la partie 5. Pour s’entraîner : ${L("#ex-monnaie-1", "exercices Monnaie et inflation, niveau Découverte")}.`]],
      reponses: [
        "Situation A : la monnaie passe de 200 à 450 (+125 %) et le café de 4 à 9 francs (+125 %). C’est la thèse quantitative, défendue par Friedman.",
        "Situation B : la production passe de 800 à environ 1 530 ; le café ne monte que d’environ 5,00 à 5,90 francs. C’est l’argument de Keynes : en sous-emploi, la monnaie nouvelle fait surtout produire davantage.",
        "Situation C : le prix ne bouge pas, car la monnaie supplémentaire dort sur les comptes. C’est la situation qui éclaire le mieux les années d’après 2008.",
        "M : masse monétaire ; V : vitesse de circulation ; P : niveau des prix ; Q : production réelle.",
        "Salaire de Léa : hausse nominale de 2 % (100 ÷ 5 000). Avec 2,8 % d’inflation, son pouvoir d’achat baisse d’environ 0,8 %."] },
    { id: "crises", titre: "Pourquoi les crises reviennent-elles ?", duree: "90 minutes, ou deux fois 45", fiche: "oeconomia-fiche-crises.docx",
      notions: "bulle spéculative, crédit et effet de levier, instabilité financière (Minsky), relance ou purge",
      objectif: "À la fin, les élèves reconnaissent les cinq phases d’une bulle et défendent une position sur ce qu’il faut faire après un krach.",
      conseil: "Je demande aux élèves de deviner la phase suivante avant de cliquer. Dès la deuxième crise, ils y arrivent presque tous, et c’est exactement ce que je veux qu’ils retiennent : si eux peuvent prévoir la suite, pourquoi les contemporains ne l’ont-ils pas vue ?",
      deroule: [
        ["10 min", "Accroche", "« Pourquoi des milliers de gens achètent-ils un bien dont le prix a déjà triplé ? » Réponse écrite (fiche, partie 1). En général, quelqu’un cite une cryptomonnaie ou des baskets : c’est le bon point de départ."],
        ["30 min", "Enquêter", `Sur la page ${L("#crises", "Crises", 'data-crisis="krach29"')}, les élèves suivent le krach de 1929 phase par phase, puis la ${L("#crises", "crise des subprimes", 'data-crisis="subprimes"')}. Ils résument chaque phase en une phrase dans le tableau.`],
        ["15 min", "Mise en commun", `Les points communs : une nouveauté qui justifie l’optimisme, du crédit facile, puis des ventes forcées. J’introduis ici l’idée de Minsky, « la stabilité engendre l’instabilité » (${L("#c-instabilite-financiere", "la notice")}).`],
        ["25 min", "Débattre", `La classe se sépare en deux camps et prépare ses arguments avec le duel ${L("#controverses", "Keynes contre Hayek", 'data-debat="keynes-hayek"')}, dont chaque réplique est sourcée. Dix minutes de préparation, dix de débat, puis vote.`],
        ["10 min", "Trace écrite", `Chacun écrit sa position en trois lignes (fiche, partie 4) et complète la partie 5. Pour aller plus loin : le dossier ${L("#q-crises", "Pourquoi les crises ?")}.`]],
      reponses: [
        "Points communs attendus : une innovation ou un récit qui nourrit l’optimisme, des achats à crédit avec peu d’apport, une hausse qui s’entretient elle-même, puis des ventes forcées en cascade.",
        "Le crédit : pendant l’essor, il permet d’acheter davantage et fait monter les prix ; à la panique, il oblige à vendre pour rembourser, ce qui accélère la chute.",
        "Minsky : après des années calmes, prêteurs et emprunteurs prennent plus de risques, parce que rien de grave n’est arrivé. Le système devient fragile au moment où il paraît le plus sûr.",
        "Keynes : la demande s’effondre et ne se rétablit pas seule ; l’État doit dépenser pour relancer. Hayek : la crise corrige des investissements mal orientés par un crédit trop facile ; relancer prolonge le mal.",
        "Il n’y a pas de bonne position : j’évalue l’argument, pas le camp."] },
  ];

  /* ----- Jeux en classe : la structure accueille les huit jeux du plan.
     Les règles et les calculs viennent de jeux.js (OEC.jeux) ; ici, seulement la fiche, la feuille de score et le tableau de classe. */
  const JEUX = [
    { id: "dilemme", titre: "Le dilemme du prisonnier répété", duree: "45 minutes, ou 30 minutes en une seule partie", niveau: "Dès 14 ans, sans prérequis",
      notice: "#c-dilemme-prisonnier", lab: 6, fiche: "oeconomia-fiche-dilemme.docx",
      objectif: "À la fin, les élèves expliquent pourquoi deux joueurs qui gagneraient à coopérer finissent souvent par se trahir, et ce qui permet à la coopération de tenir.",
      materiel: "Une feuille de score par paire (à imprimer ci-dessous, ou une simple feuille quadrillée). Pour chaque élève, deux petits papiers marqués « C » et « T », ou un bout de papier qu’on cache sous la main. Un vidéoprojecteur pour le tableau de classe, si vous en avez un.",
      organisation: "<b>Nombre impair.</b> L’élève qui reste tient le tableau de classe, compte les mains et saisit les chiffres. Il peut aussi jouer contre vous. Jouez alors donnant-donnant sans le dire, et révélez-le au débriefing. <b>Grande classe.</b> Au-delà de quinze paires, désignez un responsable par rangée, qui compte les mains de sa rangée et vous donne les trois nombres.",
      conseil: "Je ne dis pas combien de manches il y aura dans la première partie, et la feuille compte plus de lignes que de manches. Dans la deuxième partie, j’annonce cinq manches, et la classe voit souvent la coopération baisser à la fin. C’est la meilleure entrée dans le raisonnement à rebours.",
      consignes: [
        "Vous jouez par deux, sans vous parler pendant toute la partie.",
        "À chaque manche, chacun prépare son choix en secret, « C » pour coopérer ou « T » pour trahir, puis vous le montrez en même temps. Ensuite, vous cochez les deux choix sur la feuille.",
        "Si vous coopérez tous les deux, chacun gagne 3 points. Si vous trahissez tous les deux, chacun gagne 1 point. Si l’un trahit et l’autre coopère, le traître gagne 5 points et l’autre 0.",
        "Le but est de gagner le plus de points possible pour vous-même. Il ne s’agit pas de battre votre partenaire.",
        "Notez vos points à chaque manche. Je ne vous dis pas combien de manches il y aura. La feuille compte plus de lignes que de manches, arrêtez-vous quand je l’annonce."],
      deroule: [
        ["5 min", "Mise en place", "Les élèves se mettent par deux et reçoivent une feuille de score et leurs papiers « C » et « T ». Je lis les consignes et je projette le tableau des gains. Je vérifie avec un exemple que tout le monde a compris qui gagne quoi."],
        ["12 min", "Première partie, fin cachée", "Huit à dix manches, sans annoncer la fin. À chaque manche, les deux joueurs choisissent en secret, montrent leur choix en même temps et notent leurs points. Puis un seul joueur par paire, le joueur A, lève la main à l’appel. Combien de paires ont coopéré toutes les deux ? Combien n’ont qu’un seul coopérateur ? Combien ont trahi toutes les deux ? Je reporte ces trois nombres dans le tableau de classe."],
        ["5 min", "Regarder le graphique", "On regarde ensemble la part des coups « Coopérer », manche par manche, et le gain moyen par élève, comparé aux 3 points de la coopération générale et au point unique de la trahison générale."],
        ["8 min", "Deuxième partie, fin annoncée", "Je change les partenaires, j’annonce cinq manches et je passe le tableau de classe en « Partie 2 ». La première partie reste enregistrée. On joue et je reporte les chiffres comme avant."],
        ["10 min", "Débriefing", "Les questions ci-dessous, en commençant par « Qui a gagné le plus ? ». Le graphique montre les deux parties côte à côte."],
        ["5 min", "Trace écrite", `Chaque élève écrit en deux phrases pourquoi la coopération est fragile, et ce qui l’aide à tenir. On compare avec l’essentiel de la notice « Dilemme du prisonnier ». Pour une séance de 30 minutes, supprimez la deuxième partie et la question 4 du débriefing.`]],
      variantes: [
        ["Fin annoncée dès le début", "Annoncez dix manches dès la première partie. La coopération baisse souvent dans les dernières manches, quand une trahison ne peut plus être punie."],
        ["Le droit de parler", "Autorisez deux minutes de discussion entre la cinquième et la sixième manche. Les promesses ne coûtent rien. Sont-elles tenues ? Dans les expériences, le simple fait de se parler augmente nettement la coopération, même si rien n’oblige à tenir parole (Sally, 1995)."],
        ["Changer de partenaire", "À chaque manche, les élèves d’une rangée se décalent d’une place. Chacun sait contre qui il joue, mais ne le retrouvera plus. Le jeu ne se répète plus avec la même personne, et la coopération baisse en général nettement."]],
      debrief: [
        ["Qui a gagné le plus de points ? Était-ce en trahissant ?", "Les meilleurs totaux viennent souvent des paires qui ont coopéré longtemps. Battre son partenaire et gagner beaucoup ne vont pas ensemble. Un joueur qui trahit sans cesse face à un partenaire qui riposte gagne peu."],
        ["Pourquoi la trahison est-elle tentante à chaque manche ?", "Quoi que fasse l’autre, trahir rapporte plus sur une manche, 5 au lieu de 3 s’il coopère, 1 au lieu de 0 s’il trahit. C’est une stratégie dominante. Si les deux raisonnent ainsi, ils gagnent 1 au lieu de 3. Personne ne regrette son choix une fois celui de l’autre connu, c’est un équilibre de Nash. Pourtant, il existe une issue meilleure pour les deux. L’équilibre est inefficace."],
        ["Qu’avez-vous fait juste après une trahison de votre partenaire ?", "Beaucoup ripostent, puis reviennent à la coopération si l’autre le fait. C’est la stratégie donnant-donnant, proposée par Anatol Rapoport, qui a remporté les deux tournois de Robert Axelrod. Elle ne trahit jamais la première, elle riposte, elle pardonne, et elle est facile à comprendre pour l’autre. Sa victoire dépend toutefois des stratégies en présence."],
        ["Que s’est-il passé dans les dernières manches de la deuxième partie, quand on connaissait la fin ?", "Plus personne ne peut punir une trahison au dernier tour, et la tentation est forte. Si chacun le prévoit, le raisonnement remonte de manche en manche. En laboratoire, quand la fin est connue, la coopération chute souvent dans les derniers tours, un peu plus tôt quand on rejoue souvent, mais rarement dès le premier tour (Selten et Stoecker, 1986)."],
        ["Où retrouve-t-on ce dilemme dans la vie réelle ?", "Deux pays qui s’arment chacun par peur de l’autre, deux entreprises qui se livrent une guerre des prix ou de la publicité, les pays qui négocient sur le climat, des sportifs tentés par le dopage."],
        ["Qu’est-ce qui aide à coopérer ?", "Se retrouver souvent, sans savoir quand la relation s’arrêtera. Tant que l’avenir compte, une trahison aujourd’hui se paie demain. Les économistes parlent de « l’ombre du futur ». Une réputation à garder joue le même rôle, car les autres sauront si vous avez trahi. Pouvoir se parler aide aussi, tout comme des règles avec des sanctions décidées ensemble, ainsi que l’a montré Elinor Ostrom pour les ressources partagées."]],
      observe: "Beaucoup de paires coopèrent au début. Une trahison entraîne souvent une riposte, puis une série de trahisons, que certaines paires parviennent à interrompre. Quand le nombre de manches est connu, la coopération chute souvent dans les dernières, car une trahison ne peut plus être punie (Selten et Stoecker, 1986). Chaque classe est différente, et c’est justement ce qui rend la discussion intéressante.",
      liens: [["#c-dilemme-prisonnier", "La notice « Dilemme du prisonnier »"], ["#c-jeux-repetes", "La notice « Jeux répétés et coopération »"]],
      feuilleLabel: "Imprimer la feuille de score", ficheNote: "La fiche élève Word, modifiable, reprend les règles, les deux feuilles de score et les questions de réflexion." },

    { id: "beaute", titre: "Le concours de beauté des deux tiers", duree: "20 à 25 minutes", niveau: "Dès 14 ans, sans prérequis",
      lab: 7, fiche: "oeconomia-fiche-beaute.docx",
      objectif: "À la fin, les élèves expliquent pourquoi il faut anticiper ce que les autres anticipent, et pourquoi le résultat d’une vraie classe s’éloigne de ce que prévoit la théorie.",
      materiel: "Des bulletins à découper (à imprimer ci-dessous) ou de petits papiers, un par élève et par manche. Une page donne douze bulletins, comptez trois pages par manche pour 25 élèves. Un vidéoprojecteur pour le tableau de classe, si vous en avez un. La fiche élève Word se distribue après le jeu.",
      organisation: "<b>Nombre impair.</b> Aucun problème, chacun joue pour soi. <b>Grande classe.</b> Deux élèves ramassent les bulletins et vous dictent les nombres, ou les tapent eux-mêmes dans le tableau de classe. Une liste collée depuis un tableur fonctionne aussi.",
      conseil: "Je ne dis rien de la stratégie avant la première manche. Je projette seulement la moyenne, la cible et le nombre gagnant, puis on rejoue aussitôt. En général, les nombres descendent à la manche suivante, et la classe découvre d’elle-même qu’il faut anticiper les autres.",
      consignes: [
        "Écrivez un nombre entier entre 0 et 100, sans le montrer à personne.",
        "Je calcule la moyenne de tous les nombres de la classe, puis les deux tiers de cette moyenne. C’est la cible.",
        "Gagne celui ou celle dont le nombre est le plus près de la cible. En cas d’égalité, les gagnants se partagent la victoire.",
        "Écrivez votre prénom et votre nombre sur le bulletin, pliez-le et rendez-le."],
      deroule: [
        ["3 min", "Mise en place", "Je lis les consignes et je distribue les bulletins. Je vérifie avec un exemple que tout le monde a compris le calcul de la cible, sans rien dire de la stratégie."],
        ["6 min", "Première manche", "Chacun écrit son nombre en secret. Je ramasse les bulletins et je saisis les nombres dans le tableau de classe. J’annonce la moyenne, la cible et le nombre gagnant, sans commentaire."],
        ["5 min", "Deuxième manche", "On rejoue tout de suite, avec de nouveaux bulletins. Je saisis et j’annonce de la même façon."],
        ["4 min", "Troisième manche, si le temps le permet", "Même déroulement. Le graphique montre les manches côte à côte."],
        ["7 min", "Débriefing", "Je distribue la fiche élève maintenant, pas avant, pour que ses questions ne soufflent pas la réponse. Puis les questions ci-dessous, en commençant par « Pourquoi écrire plus de 67 ne peut-il jamais gagner ? »."]],
      variantes: [
        ["La moitié au lieu des deux tiers", "La cible devient la moitié de la moyenne. Le raisonnement mène plus vite vers 0. Comparez avec la version des deux tiers."],
        ["Par équipes", "Des groupes de trois discutent avant d’écrire un seul nombre. Comparez les nombres des équipes avec ceux des élèves seuls."],
        ["Le lien avec la Bourse", "Avant le débriefing, lisez la comparaison de Keynes entre la Bourse et un concours de beauté de journal, puis demandez ce qu’elle a de commun avec le jeu."]],
      debrief: [
        ["Pourquoi écrire plus de 67 ne peut-il jamais gagner ?", "Même si tous écrivaient 100, la moyenne serait de 100 et la cible ne dépasserait pas 67. C’est la première étape du raisonnement."],
        ["Quel nombre auriez-vous écrit si les autres choisissaient au hasard ?", "Au hasard, la moyenne serait proche de 50, et la cible de 33. C’est le raisonnement d’un joueur qui fait une étape, que les chercheurs appellent le niveau 1."],
        ["Et si tout le monde faisait ce calcul ?", "La cible tomberait à 22, puis à 15, et ainsi de suite. Poussé jusqu’au bout, le raisonnement mène à 0. C’est le seul équilibre du jeu, la seule situation où personne n’a intérêt à changer seul de nombre."],
        ["Voyez-vous des pics vers 33 et vers 22 dans le graphique ?", "Ce sont souvent les traces des joueurs qui ont fait une étape de raisonnement, puis deux. Une classe mélange en général plusieurs niveaux."],
        ["Pourquoi le gagnant n’a-t-il pas écrit 0 ?", "Parce que les autres ne raisonnent pas jusqu’au bout. Être trop malin fait perdre autant qu’être naïf. Il faut deviner jusqu’où les autres vont, ni plus ni moins."],
        ["Pourquoi les nombres baissent-ils d’une manche à l’autre ?", "Chacun voit la cible de la manche précédente et ajuste son raisonnement. Sans qu’on leur explique rien, les joueurs se rapprochent peu à peu de l’équilibre en rejouant."],
        ["Quel rapport avec la Bourse ?", "Dans la Théorie générale (1936, chapitre 12), Keynes compare l’investisseur au lecteur d’un concours de journal qui doit choisir, non les visages qu’il trouve les plus jolis, mais ceux que les autres choisiront. Acheter une action parce qu’on pense que les autres l’achèteront peut faire monter un prix bien au-delà de ce que vaut l’entreprise."]],
      observe: "La première manche est en général loin de 0, avec souvent des nombres autour de 33 et de 22 et quelques-uns au-dessus de 50. Dans les expériences de Rosemarie Nagel (1995), la moyenne de la première manche était autour de 37. Les manches suivantes descendent. Chaque classe est différente.",
      liens: [["#c-equilibre-nash", "La notice « Équilibre de Nash »"], ["#eco-keynes", "Le portrait de Keynes"]],
      feuilleLabel: "Imprimer les bulletins à découper", ficheNote: "La fiche élève Word, modifiable, reprend la règle, un tableau pour trois manches et les questions de réflexion. À distribuer après le jeu." },

    { id: "ultimatum", titre: "Le jeu de l’ultimatum", duree: "25 à 30 minutes", niveau: "Dès 14 ans, sans prérequis",
      lab: 7, fiche: "oeconomia-fiche-ultimatum.docx",
      objectif: "À la fin, les élèves expliquent pourquoi des offres basses sont refusées alors que la théorie fondée sur le seul gain prévoit le contraire, et ce que cela dit du rôle de l’équité.",
      materiel: "Une feuille de jeu par table (à imprimer ci-dessous). Un vidéoprojecteur pour le tableau de classe, si vous en avez un. La fiche élève Word se distribue après le jeu.",
      organisation: "<b>Nombre impair.</b> L’élève qui reste joue avec vous. Ne saisissez pas votre ligne dans le tableau de classe, pour ne pas fausser les chiffres. Quand vous proposez, faites une offre basse sans rien dire, et revenez-y au débriefing. <b>Grande classe.</b> Un responsable par rangée relève les offres et les réponses de sa rangée et vous les dicte.",
      conseil: "Je fais jouer une manche sans rien commenter, puis je saisis toutes les offres et les réponses. Le moment fort arrive quand la classe voit des offres de 1 ou 2 points refusées. Je demande alors qui accepterait de dire pourquoi il a préféré ne rien gagner. Si personne n’a fait d’offre basse, je demande à chacun quelle offre il aurait refusée.",
      consignes: [
        "Vous jouez par deux. L’un propose, l’autre répond. Les rôles sont tirés au sort.",
        "Pendant la manche, vous ne vous parlez pas.",
        "Le proposeur dispose de 10 points. Il écrit sur la feuille combien il en offre au répondant, de 0 à 10, et la passe au répondant sans rien dire.",
        "Le répondant coche « J’accepte » ou « Je refuse ». Si le répondant accepte, chacun garde sa part. S’il refuse, personne ne gagne rien.",
        "Le but est de gagner le plus de points possible pour vous-même.",
        "Pour la deuxième manche, chaque répondant se lève, va à la table voisine et devient proposeur. La feuille reste sur la table, on remplit la ligne 2."],
      deroule: [
        ["3 min", "Mise en place", "Les élèves se mettent par deux, tirent les rôles au sort et reçoivent une feuille par table. Je lis les consignes."],
        ["7 min", "Première manche", "Chaque proposeur écrit son offre sans parler, le répondant coche sa réponse. Puis, table par table, j’entre l’offre et la réponse dans le tableau de classe, en manche 1."],
        ["7 min", "Deuxième manche", "Les répondants changent de table et deviennent proposeurs. Je passe le tableau de classe en manche 2 et je saisis de la même façon."],
        ["3 min", "Regarder le graphique", "Pour chaque offre, combien ont été acceptées et combien refusées, manche par manche. L’offre moyenne et la part de refus des offres de 0 à 2 points."],
        ["8 min", "Débriefing", "Je distribue la fiche élève maintenant, pas avant, pour que ses questions ne soufflent pas la réponse. Puis les questions ci-dessous, en commençant par « Si le répondant ne pense qu’à son gain, que doit-il accepter ? »."]],
      variantes: [
        ["Le jeu du dictateur", "Le répondant n’a plus le droit de refuser. Les dons baissent en général, sans disparaître. En laboratoire, plus d’un tiers des dictateurs ne donnent rien, mais les autres donnent souvent quelque chose."],
        ["Le seuil écrit d’avance", "Avant de voir l’offre, chaque répondant écrit l’offre la plus basse qu’il accepterait. On découvre ainsi les exigences de toute la classe, même celles que personne n’a mises à l’épreuve."],
        ["L’anonymat", "Les feuilles passent d’une rangée à l’autre, et personne ne sait avec qui il joue. Les offres changent-elles quand on ne voit plus son partenaire ?"]],
      debrief: [
        ["Si le répondant ne pense qu’à son gain, que doit-il accepter ?", "Toute offre d’au moins 1 point, puisque c’est mieux que rien. Le proposeur, qui le sait, devrait offrir le minimum. C’est ce que prévoit la théorie qui ne retient que le gain personnel."],
        ["Qu’ont fait les répondants face aux offres basses ?", "Beaucoup refusent. Ils préfèrent ne rien gagner plutôt que d’accepter un partage qu’ils jugent injuste, et ils punissent le proposeur, même si cela leur coûte. Quand la somme en jeu devient très grande, les refus se font toutefois plus rares (Andersen et ses collègues, 2011). L’équité a un prix, que chacun ne paie pas à n’importe quel montant."],
        ["Comment les proposeurs ont-ils choisi leur offre ?", "Souvent par sens de l’équité, mais aussi par prudence, pour ne pas être refusés. Le jeu du dictateur, où le refus est impossible, aide à distinguer les deux raisons."],
        ["Où retrouve-t-on ce jeu dans la vie réelle ?", "Une négociation salariale où une grève coûte aux deux camps, un prix « à prendre ou à laisser », le partage d’une prime ou d’un héritage."],
        ["Les résultats sont-ils les mêmes partout ?", "Non. Dans l’étude de Joseph Henrich et ses collègues (2001) sur quinze petites sociétés de douze pays, les offres moyennes allaient d’environ un quart à plus de la moitié de la somme. Les normes de partage de chaque société comptent."]],
      observe: "Les offres sont souvent de 4 ou 5 points sur 10, et les offres de 1 ou 2 points sont souvent refusées. En laboratoire, les offres les plus fréquentes se situent entre 40 et 50 % de la somme, comme dans les expériences de Werner Güth et de ses collègues (1982) et de nombreuses autres depuis. Chaque classe est différente.",
      liens: [["#c-ultimatum", "La notice « Jeux de l’ultimatum et du dictateur »"]],
      feuilleLabel: "Imprimer les feuilles de jeu", ficheNote: "La fiche élève Word, modifiable, reprend la règle, un tableau pour deux manches et les questions de réflexion. À distribuer après le jeu." },

    { id: "coordination", titre: "Se retrouver sans se parler", duree: "20 minutes", niveau: "Dès 12 ans, sans prérequis",
      lab: 7, fiche: "oeconomia-fiche-coordination.docx",
      objectif: "À la fin, les élèves expliquent comment des personnes peuvent s’accorder sans se parler, et le rôle des conventions dans la vie économique.",
      materiel: "Un bulletin de réponses par élève (à imprimer ci-dessous), ou une simple feuille. Un vidéoprojecteur pour le tableau de classe, si vous en avez un. La fiche élève Word se distribue après le jeu.",
      organisation: "<b>Nombre impair.</b> Aucun problème, les bulletins font le tour de la classe. <b>Grande classe.</b> Deux élèves trient les bulletins par réponse pendant que vous commencez le débriefing, puis vous dictent les nombres.",
      conseil: "Je fais répondre chacun par écrit, sans un mot, avant tout comptage. La surprise vient quand une grande partie de la classe se retrouve sur la même réponse sans s’être concertée.",
      consignes: [
        "Pour chaque question, écrivez une seule réponse, sans parler à personne.",
        "Vous ne gagnez pas en ayant raison. Vous gagnez si vous répondez comme votre partenaire, l’élève qui recevra votre bulletin.",
        "À la question du partage des 100 points, il suffit que vos deux demandes ne dépassent pas 100.",
        "Pour l’heure et le lieu, imaginez que vous devez retrouver quelqu’un demain dans une ville que vous connaissez mal, sans pouvoir vous joindre."],
      deroule: [
        ["2 min", "Consignes", "Je lis les consignes et je distribue les bulletins."],
        ["4 min", "Réponses", "Chacun répond seul aux cinq questions, sans parler, puis plie son bulletin."],
        ["7 min", "Comptage", "Chacun passe son bulletin plié à son voisin de droite, en faisant le tour de la classe. Question par question, je lis chaque réponse possible, chacun lève la main pour le bulletin qu’il tient, puis dit s’il aurait gagné avec ce partenaire. Je reporte les nombres dans le tableau de classe."],
        ["7 min", "Débriefing", "Je distribue la fiche élève maintenant, pas avant, pour que ses questions ne soufflent pas la réponse. Puis les questions ci-dessous, en commençant par « Pourquoi tant d’élèves ont-ils donné la même réponse ? »."]],
      variantes: [
        ["Votre propre ville", "Remplacez la ville inconnue par la vôtre. Les réponses se concentrent en général encore plus, parce que la classe partage les mêmes repères."],
        ["Une question sans repère", "Ajoutez une question où aucune réponse ne saute aux yeux, par exemple choisir un mot parmi quatre mots inventés. L’accord retombe près du hasard."],
        ["Le jour où la Suède a changé de côté", "Racontez que le 3 septembre 1967, toute la Suède est passée en une nuit de la conduite à gauche à la conduite à droite. Pourquoi personne n’aurait-il eu intérêt à changer seul ?"]],
      debrief: [
        ["Pourquoi tant d’élèves ont-ils donné la même réponse ?", "Certaines réponses paraissent évidentes à tous, parce qu’elles se distinguent des autres. Thomas Schelling les appelle des points focaux (1960). Chacun choisit ce qu’il pense que les autres choisiront."],
        ["Pourquoi celle-là plutôt qu’une autre ?", "Midi est au milieu de la journée, la gare est connue de tous. Chez Schelling, qui posait la question en anglais, « face » se disait « heads » et venait en premier dans « heads or tails ». En français, on dit « pile ou face ». Une culture commune, une position remarquable ou une habitude suffisent à faire émerger un choix."],
        ["Que montre la question du partage des 100 points ?", "Demander plus que 50 est tentant, mais si l’autre fait de même, personne ne reçoit rien. Demander 30 ou 40 est plus sûr, mais rapporte moins. Le partage égal sert de point focal, parce que chacun pense que l’autre y pensera aussi. On retrouve le partage moitié-moitié du jeu de l’ultimatum, où l’équité sert aussi de repère commun."],
        ["Où trouve-t-on des problèmes de coordination ?", "Le côté de la route, les formats de prises et de chargeurs, la langue utilisée dans une réunion, la monnaie acceptée dans un pays. Une fois une convention en place, personne n’a intérêt à en changer seul."],
        ["Comment savoir si la classe a fait mieux que le hasard ?", "Le tableau de classe indique la chance que deux élèves pris au hasard soient tombés d’accord, et la compare à ce que donneraient des réponses au hasard."]],
      observe: "Une réponse domine souvent nettement, surtout pour l’heure, le lieu et le partage des 100 points. Dans les petites enquêtes de Thomas Schelling, menées en anglais, la plupart choisissaient « face », presque tous midi. Chaque classe est différente.",
      liens: [["#c-coordination", "La notice « Coordination et point focal »"]],
      feuilleLabel: "Imprimer les bulletins de réponses", ficheNote: "La fiche élève Word, modifiable, reprend les cinq questions et les questions de réflexion. À distribuer après le jeu." }
  ];

  const IDEES = [
    ["Quel économiste êtes-vous ?", "#boussole", "", "En début d’année, chacun fait le test chez soi et note son économiste. En classe, on place tout le monde sur la carte au tableau. Les élèves découvrent qu’ils ne pensent pas tous pareil, et l’économie devient d’emblée une affaire de désaccords."],
    ["Controverses", "#controverses", "", "Deux groupes défendent chacun un camp avec les répliques du site, toutes sourcées. Le reste de la classe vote avant et après : ce qui m’intéresse, ce sont ceux qui ont changé d’avis, et pourquoi."],
    ["Simulateurs", "#labo", "", "Toujours la même règle : on écrit sa prédiction avant de lancer l’expérience guidée. Une prédiction fausse apprend plus qu’une explication juste écoutée d’une oreille."],
    ["Actualité", "#actualite", "", "Un rituel de dix minutes toutes les deux semaines : un élève présente le fait, la classe répond aux trois questions (comprendre, expliquer, réfléchir)."],
    ["ŒconoChat", "#tutorat", "", "Par deux, les élèves préparent trois questions pour un économiste, les posent, puis cherchent ce qui manque ou ce qui cloche dans la réponse. C’est aussi un bon exercice d’esprit critique face à une IA."],
    ["Carte des influences", "#genealogie", "", "Je donne un nom par élève : à lui de dire en une minute de qui son économiste hérite et qui l’a contredit. Mis bout à bout, cela donne une histoire de la pensée racontée par la classe."],
  ];

  const THEMES = [
    ["Marché, prix, concurrence", [["#parcours-marche", "Comment se forment les prix"]], [["#c-offre-demande", "Offre et demande"], ["#c-surplus", "Surplus"], ["#c-externalite", "Externalité"]], "Offre et demande, Marché émergent", "#ex-marche-1"],
    ["Monnaie, inflation, banque centrale", [["#parcours-inflation", "Comprendre l’inflation"]], [["#c-fonctions-monnaie", "Fonctions de la monnaie"], ["#c-theorie-quantitative", "Théorie quantitative"]], "Planche à billets", "#ex-monnaie-1"],
    ["Crises et finance", [["#parcours-crises", "Pourquoi les crises reviennent"]], [["#c-instabilite-financiere", "Instabilité financière"], ["#c-preteur-dernier-ressort", "Prêteur en dernier ressort"]], "page Crises", [["#ex-fi3-bulle", "Reconnaître une bulle"], ["#ex-fi3-minsky", "Les trois financements de Minsky"], ["#ex-fi2-panique", "Arrêter une panique bancaire"], ["#ex-fi2-levier", "L’effet de levier"]]],
    ["Commerce international", [["#parcours-commerce", "Le commerce mondial"]], [["#c-avantage-comparatif", "Avantage comparatif"]], "Avantage comparatif", "#ex-commerce-1"],
    ["Emploi, chômage, conjoncture", [["#parcours-chomage", "Chômage et relance"]], [["#c-demande-effective", "Demande effective"], ["#c-multiplicateur", "Multiplicateur"]], "Multiplicateur", "#ex-emploi-1"],
    ["Croissance et développement", [], [["#c-destruction-creatrice", "Destruction créatrice"], ["#c-institutions-inclusives", "Institutions inclusives"]], "", "#ex-croissance-1"],
    ["Rôle de l’État, finances publiques", [], [["#c-bien-public", "Bien public"], ["#c-externalite", "Externalité"]], "Multiplicateur", "#ex-etat-1"],
    ["Inégalités et répartition", [["#parcours-inegalites", "Inégalités : mesurer et comprendre"]], [["#c-r-g", "r > g"], ["#c-capabilites", "Capabilités"]], "", "#ex-inegalites-1"],
    ["Environnement et biens communs", [["#parcours-communs", "Les communs et l’environnement"]], [["#c-biens-communs", "Biens communs"], ["#c-externalite", "Externalité"]], "Tragédie des communs", [["#ex-et1-externalite", "Une externalité négative"], ["#ex-et1-vf-biens", "Quatre types de biens"], ["#ex-et2-ostrom", "Ni le marché ni l’État ?"], ["#ex-et2-pigou", "La taxe pigouvienne"], ["#ex-et2-co2", "Faut-il une taxe carbone plus élevée ?"]]],
    ["Histoire de la pensée économique", [["#parcours-histoire", "Vingt-quatre siècles en six portraits"]], [["#histoire", `Les ${OEC.lettres(OEC.totaux().epoques)} époques`], ["#genealogie", "Qui a influencé qui ?"]], "", [["#ex-co1-mercantilisme", "La doctrine mercantiliste"], ["#ex-et1-smith", "Les devoirs du souverain selon Adam Smith"], ["#ex-em1-keynes", "Le chômage selon Keynes"], ["#ex-vi1-familles", "Orthodoxe ou hétérodoxe ?"]]],
  ];

  const css = document.createElement("style");
  css.textContent = `
.ens{max-width:980px}
.ens h3{font-size:clamp(26px,3vw,34px); margin:44px 0 12px}
.ens > p, .ens-lede{font-size:16.5px; line-height:1.65; color:var(--ink-soft); max-width:68ch}
.ens-sommaire{display:flex; flex-wrap:wrap; gap:8px; margin:18px 0 0}
.ens-seq{border:1px solid var(--line); border-radius:var(--r); background:var(--card); margin:14px 0; overflow:hidden}
.ens-seq > summary{list-style:none; cursor:pointer; padding:18px 20px; display:grid; grid-template-columns:1fr auto; gap:6px 16px; align-items:center}
.ens-seq > summary::-webkit-details-marker{display:none}
.ens-seq > summary b{font:400 26px/1.15 var(--f-display); color:var(--ink)}
.ens-seq > summary small{grid-column:1; font-size:13.5px; color:var(--ink-soft)}
.ens-seq > summary .chev{grid-row:1 / span 2; grid-column:2; font-size:13px; font-weight:700; color:var(--gold)}
.ens-seq[open] > summary .chev::after{content:"Refermer"} .ens-seq:not([open]) > summary .chev::after{content:"Voir la séance →"}
.ens-body{padding:0 20px 20px}
.ens-body p{margin:10px 0; line-height:1.6}
.ens-conseil{border-left:4px solid var(--gold); background:var(--paper-2); border-radius:0 12px 12px 0; padding:12px 16px; margin:14px 0; font-size:15px; line-height:1.6}
.ens-conseil b{display:block; font:600 11px/1 var(--f-engr); letter-spacing:.14em; text-transform:uppercase; color:var(--gold); margin-bottom:6px}
.ens table.positions td:first-child{white-space:nowrap; font-family:var(--f-mono); font-size:13px}
.ens table.positions td:nth-child(2){font-weight:700}
.ens-dl{display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin:16px 0 6px}
.ens-dl small{color:var(--ink-soft); font-size:13px}
.ens-rep{margin-top:10px; border-top:1px solid var(--line); padding-top:10px}
.ens-rep summary{cursor:pointer; font-weight:700; font-size:14.5px}
.ens-rep li{margin:6px 0; line-height:1.55; font-size:14.5px}
.ens-idees{display:grid; grid-template-columns:repeat(auto-fill, minmax(min(100%, 290px), 1fr)); gap:12px; margin-top:14px}
.ens-idee{border:1px solid var(--line); border-radius:var(--r); background:var(--card); padding:16px 18px}
.ens-idee a{font-weight:700; color:var(--ink)} .ens-idee p{margin:8px 0 0; font-size:14.5px; line-height:1.55; color:var(--ink-soft)}
.ens-steps{margin:10px 0 0; padding-left:20px} .ens-steps li{margin:8px 0; line-height:1.6}
.ens table.themes td{font-size:14px} .ens table.themes td:first-child{white-space:normal; font-family:inherit; font-weight:700; font-size:14.5px}
.ens table.themes td:nth-child(2){font-weight:400}
.foot-links{display:flex; flex-wrap:wrap; gap:6px 18px; margin-top:10px}
.ens-consignes{margin:10px 0; padding:12px 16px 12px 34px; border:1px dashed var(--line); border-radius:12px; background:var(--paper-2)}
.ens-consignes li{margin:6px 0; line-height:1.55}
.ens-var dt{font-weight:700; margin-top:10px} .ens-var dd{margin:4px 0 0; line-height:1.55; color:var(--ink-soft)}
/* Tableau de classe, plein écran, pour vidéoprojecteur : les tailles suivent la hauteur de l’écran (em) */
.jc-panel{position:fixed; inset:0; z-index:200; background:var(--paper); color:var(--ink); overflow:auto; font-size:clamp(16px,2.6vh,32px);
  padding:0 max(clamp(14px,4vw,48px), env(safe-area-inset-right)) 40px max(clamp(14px,4vw,48px), env(safe-area-inset-left))}
.jc-top{position:sticky; top:0; z-index:2; background:var(--paper); display:flex; flex-wrap:nowrap; gap:10px 16px; align-items:center; justify-content:space-between; padding:max(clamp(12px,2.4vh,28px), env(safe-area-inset-top)) 0 10px; border-bottom:1px solid var(--line)}
.jc-top h2{font:400 1.7em/1.1 var(--f-display); margin:0}
.jc-topb{display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-top:12px}
.jc-x{min-width:48px; min-height:48px; width:2.2em; height:2.2em; border-radius:12px; border:1px solid var(--line); background:var(--card); color:var(--ink); font-size:1.3em; cursor:pointer}
.jc-parts{display:flex; flex-wrap:wrap; gap:8px}
.jc-parts button{min-height:max(44px,2.2em); padding:0 .9em; border-radius:999px; border:1px solid var(--line); background:var(--card); color:var(--ink); font:600 .8em var(--f-body); cursor:pointer}
.jc-parts button[aria-pressed="true"]{background:var(--ink); color:var(--paper); border-color:var(--ink)}
.jc-grid{display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.4fr); gap:clamp(14px,3vw,32px); margin-top:18px; align-items:start}
.jc-panel.jc-grand .jc-grid{grid-template-columns:minmax(0,1fr)} .jc-panel.jc-grand .jc-saisie{display:none}
.jc-saisie{display:grid; gap:12px}
.jc-manche{font:600 1.05em var(--f-body); margin:0}
.jc-cpt{display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:10px; padding:12px 14px; border:1px solid var(--line); border-radius:14px; background:var(--card)}
.jc-cpt span{font-size:1em; line-height:1.3}
.jc-cpt span i{display:block; font-style:normal; font-size:.8em; color:var(--ink-soft)}
.jc-pm{display:flex; align-items:center; gap:8px}
.jc-pm button{width:max(52px,2.4em); height:max(52px,2.4em); border-radius:12px; border:1px solid var(--line); background:var(--paper-2); color:var(--ink); font:700 1.4em/1 var(--f-body); cursor:pointer}
.jc-pm output{min-width:2.2ch; text-align:center; font:400 2.4em/1 var(--f-display)}
.jc-etat{min-height:1.4em; margin:0; font-size:.85em; color:var(--ink-soft)}
.jc-actions{display:flex; flex-wrap:wrap; gap:10px}
.jc-actions .btn{min-height:max(48px,2.2em); font-size:max(15px,.85em)}
.jc-res{display:grid; gap:14px}
.jc-chiffres{display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%,9em),1fr)); gap:10px}
.jc-chiffres div{padding:12px 14px; border-radius:14px; background:var(--card); border:1px solid var(--line)}
.jc-chiffres b{display:block; font:400 2.4em/1 var(--f-display)}
.jc-chiffres small{font-size:max(14px,.75em); color:var(--ink-soft)}
.jc-svg{display:block; width:100%; height:auto; background:var(--card); border:1px solid var(--line); border-radius:14px}
.jc-svg text{fill:var(--ink-soft); font-family:var(--f-mono); font-weight:500}
.jc-svg .val{fill:var(--ink); font-weight:700}
.jc-leg{display:flex; flex-wrap:wrap; gap:6px 18px; font-size:.8em; color:var(--ink-soft)} .jc-leg i{display:inline-block; width:.9em; height:.9em; border-radius:3px; margin-right:6px; vertical-align:-.1em}
.jc-obs{border-left:4px solid var(--gold); background:var(--paper-2); border-radius:0 12px 12px 0; padding:12px 16px; font-size:.9em; line-height:1.55; margin:14px 0}
.jc-obs b{display:block; font:600 max(12px,.6em)/1 var(--f-engr); letter-spacing:.14em; text-transform:uppercase; color:var(--gold); margin-bottom:6px}
.jc-deb{margin-top:24px} .jc-deb ol{padding-left:1.3em} .jc-deb li{margin:14px 0; font-size:1.05em; line-height:1.5}
.jc-deb details{margin-top:6px; font-size:.85em} .jc-deb summary{cursor:pointer; color:var(--ink-soft); min-height:44px; display:flex; align-items:center; font-size:max(15px,1em)}
.jc-lab{display:grid; gap:8px; font-weight:600; font-size:1em}
.jc-txt{width:100%; min-height:5em; border:1px solid var(--line); border-radius:12px; background:var(--card); color:var(--ink); font:400 1.1em/1.4 var(--f-mono); padding:10px 12px; resize:vertical}
.jc-aide{margin:0; font-size:max(14px,.75em); color:var(--ink-soft)}
.jc-sel{width:100%; min-height:max(48px,2.2em); border:1px solid var(--line); border-radius:12px; background:var(--card); color:var(--ink); font:500 max(15px,.8em) var(--f-body); padding:0 10px}
.jc-offres{display:grid; grid-template-columns:repeat(6, minmax(0,1fr)); gap:8px}
.jc-offres button{min-height:max(52px,2.4em); border-radius:12px; border:1px solid var(--line); background:var(--card); color:var(--ink); font:700 1.2em var(--f-body); cursor:pointer}
.jc-offres button[aria-pressed="true"]{background:var(--ink); color:var(--paper); border-color:var(--ink)}
.jc-svg[hidden]{display:none}
.jc-rep{display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:10px}
.jc-rep .btn{min-height:max(52px,2.4em); font-size:max(16px,.9em); border:0; color:var(--paper)}
.jc-rep #jc-acc{background:var(--note)} .jc-rep #jc-ref{background:var(--serial)}
.jc-leg.jc-noms{display:grid; gap:2px} .jc-leg.jc-noms b{color:var(--ink)}
@media (max-width: 820px){ .jc-grid{grid-template-columns:minmax(0,1fr)} .jc-top h2{font-size:1.25em} #jc-grand{display:none} }
@media (max-width: 380px){ .jc-offres{grid-template-columns:repeat(4, minmax(0,1fr))} }
@media (max-width: 300px){ .jc-cpt{grid-template-columns:minmax(0,1fr)} .jc-panel{padding-left:10px; padding-right:10px} }`;
  document.head.appendChild(css);

  const seqHtml = (s, i) => `<details class="ens-seq" id="ens-${s.id}"${i === 0 ? " open" : ""}>
    <summary><b>${s.titre}</b><small>${s.duree} · ${s.notions}</small><span class="chev"></span></summary>
    <div class="ens-body">
      <p><b>Objectif.</b> ${s.objectif}</p>
      <div class="ens-conseil"><b>Ce qui marche en classe</b>${s.conseil}</div>
      <div class="tablewrap"><table class="positions"><thead><tr><th>Durée</th><th>Moment</th><th>Ce que font les élèves</th></tr></thead><tbody>
        ${s.deroule.map(([d, m, t]) => `<tr><td>${d}</td><td>${m}</td><td>${t}</td></tr>`).join("")}</tbody></table></div>
      <div class="ens-dl"><button type="button" class="btn small" data-fiche="${s.fiche}">Télécharger la fiche élève (Word)</button><small>Deux pages A4, modifiable : adaptez les consignes à votre classe.</small></div>
      <details class="ens-rep"><summary>Éléments de réponse pour l’enseignant</summary><ul>${s.reponses.map((r) => `<li>${r}</li>`).join("")}</ul></details>
    </div></details>`;

  const jeuHtml = (j, i) => `<details class="ens-seq" id="jeu-${j.id}"${i === 0 ? " open" : ""}>
    <summary><b>${j.titre}</b><small>${j.duree} · ${j.niveau}</small><span class="chev"></span></summary>
    <div class="ens-body">
      <p><b>Objectif.</b> ${j.objectif}</p>
      <p><b>Matériel.</b> ${j.materiel}</p>
      <p>${j.organisation}</p>
      <div class="ens-dl"><button type="button" class="btn small" data-jeu-feuille="${j.id}">${j.feuilleLabel}</button><button type="button" class="btn small" data-jeu-tableau="${j.id}">Ouvrir le tableau de classe</button>${j.fiche ? `<button type="button" class="btn small" data-fiche="${j.fiche}">Télécharger la fiche élève (Word)</button>` : ""}<small>Le tableau de classe se projette au vidéoprojecteur. Les chiffres saisis restent dans ce navigateur.${j.fiche ? " " + j.ficheNote : ""}</small></div>
      <div class="ens-conseil"><b>Ce qui marche en classe</b>${j.conseil}</div>
      <p><b>Les consignes à lire aux élèves</b></p>
      <ol class="ens-consignes">${j.consignes.map((c) => `<li>${c}</li>`).join("")}</ol>
      <div class="tablewrap"><table class="positions"><thead><tr><th>Durée</th><th>Moment</th><th>Ce que fait la classe</th></tr></thead><tbody>
        ${j.deroule.map(([d, m, t]) => `<tr><td>${d}</td><td>${m}</td><td>${t}</td></tr>`).join("")}</tbody></table></div>
      <p><b>Variantes</b></p>
      <dl class="ens-var">${j.variantes.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join("")}</dl>
      <details class="ens-rep"><summary>Questions de débriefing, avec des éléments de réponse</summary><ol>${j.debrief.map(([q, r]) => `<li><b>${q}</b> ${r}</li>`).join("")}</ol>
        <div class="ens-conseil"><b>Ce qu’on observe souvent</b>${j.observe}</div></details>
      <p class="foot-links">${j.liens.map(([h, t]) => L(h, t)).join("")}${L("#q-cooperation", "Le dossier sur la coopération")}${L("#labo", "Le simulateur, pour jouer seul", `data-lab="${j.lab}"`)}</p>
    </div></details>`;

  /* ----- Feuille de score à imprimer (une par paire). Plus de lignes que de manches, pour ne pas révéler la fin. ----- */
  function feuille(id) {
    if (id !== "dilemme") { feuilleAutre(id); return; }
    const j = JEUX.find((x) => x.id === id), D = OEC.jeux && OEC.jeux.dilemme; if (!j || !D || !OEC.print) return;
    const box = `<span style="font-size:15pt; line-height:1">☐</span>`;
    const cases = `${box} C&nbsp;&nbsp;&nbsp; ${box} T`;
    const td = `style="height:10.5mm; vertical-align:middle"`;
    const table = (n) => `<table style="width:100%"><thead><tr><th style="width:14%">Manche</th><th>Choix de A</th><th>Choix de B</th><th style="width:15%">Points de A</th><th style="width:15%">Points de B</th></tr></thead><tbody>
        ${Array.from({ length: n }, (_, k) => `<tr><td ${td}>${k + 1}</td><td ${td}>${cases}</td><td ${td}>${cases}</td><td ${td}></td><td ${td}></td></tr>`).join("")}
        <tr><th ${td}>Total</th><td ${td}></td><td ${td}></td><td ${td}></td><td ${td}></td></tr></tbody></table>`;
    const html = `<p>Joueur A : ……………………………… &nbsp;&nbsp; Joueur B : ………………………………</p>
      <table style="width:100%"><thead><tr><th></th><th>B coopère</th><th>B trahit</th></tr></thead><tbody>
        <tr><th>A coopère</th><td>A 3 points, B 3 points</td><td>A 0 point, B 5 points</td></tr>
        <tr><th>A trahit</th><td>A 5 points, B 0 point</td><td>A 1 point, B 1 point</td></tr></tbody></table>
      <p>À chaque manche, chacun prépare son choix en secret, « C » ou « T », puis vous le montrez en même temps. Ensuite, cochez les deux choix et notez vos points.</p>
      <h3>Première partie</h3>
      <p>La feuille compte plus de lignes que de manches. Arrêtez-vous quand l’enseignant l’annonce.</p>
      ${table(D.MANCHES_FEUILLE)}
      <h3>Deuxième partie, cinq manches annoncées</h3>
      ${table(D.MANCHES_PARTIE2)}`;
    OEC.print.print("Feuille de score, " + j.titre.charAt(0).toLowerCase() + j.titre.slice(1), html);
  }

  /* ----- Tableau de classe : l’enseignant saisit, le moteur calcule. Deux parties gardées côte à côte. ----- */
  const CLE = (id) => "oec-jeu-" + id + "-classe";
  const lire = (id) => { try { return JSON.parse(localStorage.getItem(CLE(id)) || "null"); } catch (e) { return null; } };
  const ecrire = (id, d) => { try { localStorage.setItem(CLE(id), JSON.stringify(d)); } catch (e) {} };
  const pct = (x) => (x == null ? "–" : Math.round(x * 100) + " %");
  const pts = (x) => (x == null ? "–" : x.toLocaleString("fr-CH", { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
  const NOMS = { cc: "Les deux coopèrent", ct: "Un seul coopère", tt: "Les deux trahissent" };
  const NOMS_BTN = { cc: "paire où les deux coopèrent", ct: "paire où un seul coopère", tt: "paire où les deux trahissent" };
  function tableau(id) {
    if (id !== "dilemme") { tableauAutre(id); return; }
    const j = JEUX.find((x) => x.id === id), D = OEC.jeux && OEC.jeux.dilemme; if (!j || !D) return;
    const retour = document.activeElement;
    let brut = lire(id);
    if (brut && Array.isArray(brut.manches)) brut = { parties: [brut, { manches: [] }], partie: 0 };   /* ancienne séance à une seule partie */
    const seance = D.seance(brut);
    const cpt = { cc: 0, ct: 0, tt: 0 };
    let dernierEnr = 0, change = true;
    const cour = () => seance.courante().donnees.manches;
    function reprendre() { const m = cour(), der = m[m.length - 1]; cpt.cc = cpt.ct = cpt.tt = 0; if (der) Object.assign(cpt, der); }
    reprendre();
    const p = document.createElement("div"); p.className = "jc-panel"; p.setAttribute("role", "dialog"); p.setAttribute("aria-modal", "true"); p.setAttribute("aria-label", "Tableau de classe, " + j.titre.toLowerCase());
    const ligne = (k, sous) => `<div class="jc-cpt"><span>${NOMS[k]}<i>${sous}</i></span><div class="jc-pm"><button type="button" data-m="${k}" aria-label="Retirer une ${NOMS_BTN[k]}">−</button><output id="jc-${k}">0</output><button type="button" data-p="${k}" aria-label="Ajouter une ${NOMS_BTN[k]}">+</button></div></div>`;
    p.innerHTML = `<div class="jc-top"><h2>${j.titre}</h2><button type="button" class="jc-x" aria-label="Fermer le tableau de classe">×</button></div>
      <div class="jc-topb"><div class="jc-parts" role="group" aria-label="Partie en cours"><button type="button" data-partie="0">Partie 1 · fin cachée</button><button type="button" data-partie="1">Partie 2 · fin annoncée</button></div><button type="button" class="btn ghost small" id="jc-grand" aria-pressed="false">Agrandir les résultats</button></div>
      <div class="jc-grid">
        <div class="jc-saisie">
          <p class="jc-manche" id="jc-num"></p>
          ${ligne("cc", "3 points chacun")}
          ${ligne("ct", "0 pour lui, 5 pour l’autre")}
          ${ligne("tt", "1 point chacun")}
          <p class="jc-etat" id="jc-etat" role="status"></p>
          <div class="jc-actions"><button type="button" class="btn" id="jc-ok">Enregistrer la manche</button><button type="button" class="btn ghost" id="jc-annul">Annuler la dernière manche</button></div>
          <div class="jc-actions"><button type="button" class="btn ghost" id="jc-deb">Débriefing</button><button type="button" class="btn ghost" id="jc-new">Nouvelle séance</button></div>
        </div>
        <div class="jc-res">
          <div class="jc-chiffres"><div><b id="jc-coop">–</b><small id="jc-coop-l">des coups étaient « Coopérer » à la dernière manche</small></div><div><b id="jc-gain">–</b><small>points en moyenne par élève et par manche dans cette partie (3 si tous coopèrent, 1 si tous trahissent)</small></div></div>
          <svg class="jc-svg" id="jc-svg" role="img" aria-label="Part des coups « Coopérer », manche par manche, dans les deux parties"></svg>
          <p class="jc-leg"><span><i style="background:var(--note)"></i>Partie 1, fin cachée</span><span><i style="background:var(--gold)"></i>Partie 2, fin annoncée</span></p>
        </div>
      </div>
      <div class="jc-deb" id="jc-debrief" hidden><h2 style="font:400 1.6em/1.1 var(--f-display)">Débriefing</h2><ol>${j.debrief.map(([q, r]) => `<li>${q}<details><summary>Éléments de réponse</summary>${r}</details></li>`).join("")}</ol>
        <div class="jc-obs"><b>Ce qu’on observe souvent</b>${j.observe}</div></div>`;
    /* le reste de la page devient inerte tant que le panneau est ouvert */
    const fond = [...document.body.children].filter((e) => e !== p && !e.inert);
    document.body.appendChild(p); document.body.style.overflow = "hidden";
    fond.forEach((e) => (e.inert = true));
    const $ = (s) => p.querySelector(s);
    const etat = (t) => ($("#jc-etat").textContent = t);
    function graphique() {
      const svg = $("#jc-svg"), fs = parseFloat(getComputedStyle(p).fontSize) || 16;
      const VW = Math.round(Math.min(1600, Math.max(280, svg.clientWidth || 600))), f = Math.max(13, fs * 0.8);
      const VH = Math.round(Math.max(220, Math.min(VW * 0.5, window.innerHeight * 0.55)));
      const M1 = seance.partie(0).stats().parManche, M2 = seance.partie(1).stats().parManche;
      const slots = Math.max(8, M1.length, M2.length);
      const X0 = Math.round(f * 3.6), X1 = VW - 10, Yb = VH - f * 3.2, H = Yb - f * 2.2, w = (X1 - X0) / slots;
      const y = (v) => Yb - v * H;
      const barre = (s, i, k, col) => {
        if (!s || !s.paires) return "";
        const bw = w * 0.36, x = X0 + i * w + w * 0.12 + k * bw, v = Math.round(s.cooperation * 100);
        return `<rect x="${x}" y="${y(s.cooperation)}" width="${bw}" height="${Math.max(1, s.cooperation * H)}" rx="3" style="fill:${col}"/>${bw > f * 1.3 ? `<text class="val" x="${x + bw / 2}" y="${y(s.cooperation) - 5}" text-anchor="middle" style="font-size:${f * 0.85}px">${v}</text>` : ""}`;
      };
      svg.setAttribute("viewBox", `0 0 ${VW} ${VH}`);
      svg.innerHTML = `${[0, 0.5, 1].map((v) => `<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" style="stroke:var(--line)${v ? "; stroke-dasharray:4 4" : ""}"/><text x="${X0 - 8}" y="${y(v) + f * 0.35}" text-anchor="end" style="font-size:${f}px">${v * 100} %</text>`).join("")}
        ${M1.map((s, i) => barre(s, i, 0, "var(--note)")).join("")}${M2.map((s, i) => barre(s, i, 1, "var(--gold)")).join("")}
        ${Array.from({ length: slots }, (_, i) => `<text x="${X0 + i * w + w / 2}" y="${Yb + f * 1.3}" text-anchor="middle" style="font-size:${f}px">${i + 1}</text>`).join("")}
        <text x="${(X0 + X1) / 2}" y="${Yb + f * 2.7}" text-anchor="middle" style="font-size:${f}px">manches</text>
        ${M1.length + M2.length ? "" : `<text x="${(X0 + X1) / 2}" y="${y(0.5)}" text-anchor="middle" style="font-size:${f}px">Les barres apparaîtront après la première manche.</text>`}`;
    }
    function dessiner() {
      const st = seance.courante().stats(), M = st.parManche, n = M.length, k = seance.donnees.partie;
      $("#jc-num").textContent = `Partie ${k + 1}, manche ${n + 1}. Combien de paires ont…`;
      ["cc", "ct", "tt"].forEach((c) => ($("#jc-" + c).textContent = cpt[c]));
      $("#jc-coop").textContent = n ? pct(M[n - 1].cooperation) : "–";
      $("#jc-coop-l").textContent = `des coups étaient « Coopérer » à la dernière manche de la partie ${k + 1}`;
      $("#jc-gain").textContent = pts(st.gainMoyen);
      $("#jc-annul").disabled = !n;
      p.querySelectorAll("[data-partie]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.partie === k)));
      graphique();
    }
    function sauver() { ecrire(id, seance.donnees); dessiner(); }
    function fermer() { p.dispatchEvent(new Event("jc-ferme")); p.remove(); document.body.style.overflow = ""; fond.forEach((e) => (e.inert = false)); document.removeEventListener("keydown", clavier); window.removeEventListener("resize", graphique); if (retour && retour.focus) retour.focus(); }
    function clavier(e) { if (e.key === "Escape") fermer(); }
    document.addEventListener("keydown", clavier);
    window.addEventListener("resize", graphique);
    p.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.classList.contains("jc-x")) { fermer(); return; }
      if (b.dataset.p || b.dataset.m) {
        const c = b.dataset.p || b.dataset.m; cpt[c] = b.dataset.p ? cpt[c] + 1 : Math.max(0, cpt[c] - 1); change = true;
        dessiner(); etat(`${NOMS[c]}, ${cpt[c]} paire${cpt[c] > 1 ? "s" : ""}`); return;
      }
      if (b.dataset.partie) { seance.changerPartie(+b.dataset.partie); reprendre(); change = true; sauver(); etat(`Partie ${+b.dataset.partie + 1} en cours. L’autre partie reste enregistrée.`); return; }
      if (b.id === "jc-ok") {
        if (!(cpt.cc + cpt.ct + cpt.tt)) { etat("Indiquez d’abord le nombre de paires."); return; }
        if (!change && Date.now() - dernierEnr < 1500) { etat("Manche déjà enregistrée. Changez un nombre pour saisir la suivante."); return; }
        seance.courante().ajouterManche(cpt); dernierEnr = Date.now(); change = false; sauver();
        etat(`Manche ${cour().length} enregistrée, ${cpt.cc}, ${cpt.ct} et ${cpt.tt} paires. Ces nombres sont repris pour la manche suivante, modifiez-les si besoin.`); return;
      }
      if (b.id === "jc-annul") { seance.courante().retirerManche(cour().length - 1); reprendre(); change = true; sauver(); etat("Dernière manche annulée."); return; }
      if (b.id === "jc-grand") { const on = p.classList.toggle("jc-grand"); b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "Revenir à la saisie" : "Agrandir les résultats"; graphique(); return; }
      if (b.id === "jc-deb") { const d = $("#jc-debrief"); d.hidden = !d.hidden; b.textContent = d.hidden ? "Débriefing" : "Masquer le débriefing"; if (!d.hidden) p.scrollTo({ top: Math.max(0, d.offsetTop - $(".jc-top").offsetHeight - 8), behavior: "instant" }); return; }
      if (b.id === "jc-new") {
        const vide = !seance.donnees.parties.some((x) => x.manches.length);
        if (!vide && !b.dataset.sur) { b.dataset.sur = "1"; b.textContent = "Confirmer l’effacement des deux parties"; return; }
        delete b.dataset.sur; b.textContent = "Nouvelle séance";
        seance.donnees.parties.forEach((x) => (x.manches.length = 0)); seance.changerPartie(0); reprendre(); change = true; sauver(); etat("Nouvelle séance. Les deux parties sont vides.");
      }
    });
    dessiner();
    $(".jc-x").focus();
  }

  /* ----- Bulletins et feuilles des autres jeux. Les choix secrets se font sur des bulletins individuels, à découper. ----- */
  function feuilleAutre(id) {
    const j = JEUX.find((x) => x.id === id), JJ = OEC.jeux || {}; if (!j || !OEC.print) return;
    const box = `<span style="font-size:14pt; line-height:1">☐</span>`;
    const coupe = "border:1.5px dashed #888; padding:4mm 5mm; vertical-align:top";
    let html = "";
    if (id === "beaute") {
      const b = `<td style="${coupe}; height:34mm; width:50%"><b>Concours des deux tiers</b><br>Manche ……<br><br>Prénom : ………………………………<br><br>Mon nombre, de 0 à 100<br><span style="display:inline-block; width:30mm; height:11mm; border:1px solid #333; margin-top:2mm"></span></td>`;
      html = `<p>Découpez les bulletins. Un bulletin par élève et par manche.</p><table class="tab-coupable" style="width:100%; border-collapse:collapse">${Array.from({ length: 6 }, () => `<tr>${b}${b}</tr>`).join("")}</table>`;
    } else if (id === "ultimatum") {
      const f = `<div style="${coupe}; margin-bottom:6mm">
        <p><b>Jeu de l’ultimatum.</b> Le proposeur partage 10 points. Si le répondant accepte, chacun garde sa part. S’il refuse, personne ne gagne rien. Pendant la manche, on ne se parle pas.</p>
        <table style="width:100%"><thead><tr><th style="width:12%">Manche</th><th>Proposeur (prénom)</th><th>Répondant (prénom)</th><th style="width:16%">Offre, sur 10</th><th>Réponse</th></tr></thead><tbody>
        ${[1, 2].map((m) => `<tr><td style="height:12mm">${m}</td><td></td><td></td><td></td><td>${box} J’accepte<br>${box} Je refuse</td></tr>`).join("")}</tbody></table></div>`;
      html = `<p>Une feuille par table. Le proposeur écrit son offre sans parler, puis passe la feuille au répondant, qui coche sa réponse. En deuxième manche, le répondant va à la table voisine et devient proposeur, la feuille reste sur la table.</p>${f}${f}`;
    } else if (id === "coordination") {
      const Q = JJ.coordination ? JJ.coordination.QUESTIONS : [];
      const b = `<div style="${coupe}; margin-bottom:6mm"><p><b>Se retrouver sans se parler.</b> Prénom : ……………………………… Une seule réponse par question, sans parler.</p>
        <ol style="margin:0; padding-left:6mm">${Q.map((q) => `<li style="margin:2mm 0">${q.q}<br>${q.o.map((o) => `<span style="white-space:nowrap">${box}&nbsp;${o}</span>`).join(" &nbsp; ")}</li>`).join("")}</ol></div>`;
      html = `<p>Un bulletin par élève. Découpez le long des pointillés. Après les réponses, chacun passe son bulletin plié à son voisin de droite, qui devient son partenaire.</p>${b}${b}`;
    }
    OEC.print.print(j.feuilleLabel.replace(/^Imprimer les? /, "").replace(/^./, (c) => c.toUpperCase()) + ", " + j.titre.charAt(0).toLowerCase() + j.titre.slice(1), html);
  }

  /* ----- Tableau de classe des autres jeux : même panneau, même accessibilité, saisie propre à chaque jeu ----- */
  function tableauAutre(id) {
    const j = JEUX.find((x) => x.id === id), JJ = OEC.jeux || {}; if (!j || !JJ[id]) return;
    const G = JJ[id], retour = document.activeElement;
    const cl = G.classe(lire(id));
    const p = document.createElement("div"); p.className = "jc-panel"; p.setAttribute("role", "dialog"); p.setAttribute("aria-modal", "true"); p.setAttribute("aria-label", "Tableau de classe, " + j.titre.toLowerCase());
    const num = (x, d) => (x == null ? "–" : x.toLocaleString("fr-CH", { maximumFractionDigits: d == null ? 1 : d }));
    let saisie = "", chiffres = "";
    if (id === "beaute") {
      saisie = `<p class="jc-manche" id="jc-num"></p>
        <label class="jc-lab" for="jc-txt">Les nombres des élèves<textarea id="jc-txt" class="jc-txt" rows="4" inputmode="numeric" placeholder="12 35 50 7 …"></textarea></label>
        <p class="jc-aide">Séparez les nombres par des espaces ou des retours à la ligne. Vous pouvez coller une colonne depuis un tableur. Une virgule entre deux chiffres, comme 33,5, fait un nombre à virgule. Vérifiez que le nombre de bulletins saisis correspond à celui de la classe.</p>
        <p class="jc-etat" id="jc-etat" role="status"></p>
        <div class="jc-actions"><button type="button" class="btn" id="jc-ok">Enregistrer la manche</button><button type="button" class="btn ghost" id="jc-annul">Annuler la dernière manche</button></div>`;
      chiffres = `<div><b id="jc-a">–</b><small>élèves dans la dernière manche</small></div><div><b id="jc-b">–</b><small>moyenne</small></div><div><b id="jc-c">–</b><small>cible, les deux tiers de la moyenne</small></div><div><b id="jc-d">–</b><small>nombre gagnant</small></div>`;
    } else if (id === "ultimatum") {
      saisie = `<div class="jc-parts" role="group" aria-label="Manche saisie"><button type="button" data-um="1" aria-pressed="true">Manche 1</button><button type="button" data-um="2" aria-pressed="false">Manche 2 · rôles inversés</button></div>
        <p class="jc-manche" id="jc-num"></p>
        <div class="jc-offres" role="group" aria-label="Offre faite par le proposeur, sur 10">${Array.from({ length: 11 }, (_, o) => `<button type="button" data-of="${o}" aria-pressed="false" aria-label="Offre de ${o} sur 10">${o}</button>`).join("")}</div>
        <div class="jc-rep"><button type="button" class="btn" id="jc-acc">Offre acceptée</button><button type="button" class="btn" id="jc-ref">Offre refusée</button></div>
        <p class="jc-etat" id="jc-etat" role="status"></p>
        <div class="jc-actions"><button type="button" class="btn ghost" id="jc-annul">Annuler la dernière paire</button></div>`;
      chiffres = `<div><b id="jc-a">–</b><small>paires saisies</small></div><div><b id="jc-b">–</b><small>offre moyenne, sur 10</small></div><div><b id="jc-c">–</b><small>offre la plus fréquente</small></div><div><b id="jc-d">–</b><small>des offres de 0 à 2 points refusées</small></div>`;
    } else if (id === "coordination") {
      saisie = `<label class="jc-lab" for="jc-q">Question<select id="jc-q" class="jc-sel">${G.QUESTIONS.map((q, i) => `<option value="${q.id}">${i + 1}. ${q.q.length > 60 ? q.q.slice(0, 57) + "…" : q.q}</option>`).join("")}</select></label>
        <div id="jc-opts" class="jc-saisie"></div>
        <p class="jc-etat" id="jc-etat" role="status"></p>
        <div class="jc-actions"><button type="button" class="btn" id="jc-ok">Enregistrer cette question</button><button type="button" class="btn ghost" id="jc-annul">Effacer cette question</button></div>`;
      chiffres = `<div><b id="jc-a">–</b><small>réponses à cette question</small></div><div><b id="jc-b">–</b><small>ont choisi la réponse la plus fréquente</small></div><div><b id="jc-c">–</b><small id="jc-cl">chance que deux élèves pris au hasard soient d’accord</small></div><div><b id="jc-d">–</b><small>la même chance si chacun répondait au hasard</small></div>`;
    }
    p.innerHTML = `<div class="jc-top"><h2>${j.titre}</h2><button type="button" class="jc-x" aria-label="Fermer le tableau de classe">×</button></div>
      <div class="jc-topb"><button type="button" class="btn ghost small" id="jc-grand" aria-pressed="false">Agrandir les résultats</button></div>
      <div class="jc-grid">
        <div class="jc-saisie">${saisie}
          <div class="jc-actions"><button type="button" class="btn ghost" id="jc-deb">Débriefing</button><button type="button" class="btn ghost" id="jc-new">Nouvelle séance</button></div>
        </div>
        <div class="jc-res">
          <div class="jc-chiffres">${chiffres}</div>
          <svg class="jc-svg" id="jc-svg" role="img"></svg>
          <svg class="jc-svg" id="jc-svg2" role="img" hidden></svg>
          <p class="jc-leg" id="jc-leg"></p>
        </div>
      </div>
      <div class="jc-deb" id="jc-debrief" hidden><h2 style="font:400 1.6em/1.1 var(--f-display)">Débriefing</h2><ol>${j.debrief.map(([q, r]) => `<li>${q}<details><summary>Éléments de réponse</summary>${r}</details></li>`).join("")}</ol>
        <div class="jc-obs"><b>Ce qu’on observe souvent</b>${j.observe}</div></div>`;
    const fond = [...document.body.children].filter((e) => e !== p && !e.inert);
    document.body.appendChild(p); document.body.style.overflow = "hidden";
    fond.forEach((e) => (e.inert = true));
    const $ = (s) => p.querySelector(s);
    const etat = (t) => ($("#jc-etat").textContent = t);
    const sauver = () => { ecrire(id, cl.donnees); dessiner(); };
    /* Repère commun des graphiques en barres : la taille du texte suit l’écran et ne descend pas sous 13 px */
    function barres(svg, items, opt) {
      const fs = parseFloat(getComputedStyle(p).fontSize) || 16;
      const VW = Math.round(Math.min(1600, Math.max(280, svg.clientWidth || 600))), f = Math.max(13, fs * 0.8);
      const haut = svg.getBoundingClientRect().top - p.getBoundingClientRect().top, reste = window.innerHeight - haut - f * 4;
      const VH = Math.round(Math.max(200, Math.min(VW * 0.5, window.innerWidth >= 900 && reste > 200 ? reste : window.innerHeight * 0.45)));
      const max = Math.max(opt.max || 0, ...items.map((it) => it.v.reduce((a, b) => a + b, 0)), 1);
      const X0 = Math.round(f * 2.4), X1 = VW - 8, Yb = VH - f * (opt.titreX ? 3.2 : 2), H = Yb - f * 1.8, w = (X1 - X0) / Math.max(1, items.length);
      const y = (v) => Yb - (v / max) * H;
      let out = `<line x1="${X0}" x2="${X1}" y1="${Yb}" y2="${Yb}" style="stroke:var(--line)"/>`;
      /* un libellé plus large que sa colonne est remplacé par son numéro, la légende donne le texte entier */
      const numeros = items.some((it) => String(it.label).length * f * 0.62 > w * 0.95);
      items.forEach((it, i) => {
        const groupe = opt.cote, n = it.v.length, bw = groupe ? (w * 0.76) / n : w * 0.6;
        let base = 0;
        it.v.forEach((v, k) => {
          const x = X0 + i * w + w * (groupe ? 0.12 : 0.2) + (groupe ? k * bw : 0), top = groupe ? y(v) : y(base + v);
          const hgt = Math.max(v ? 1 : 0, ((v / max) * H));
          out += `<rect x="${x}" y="${top}" width="${bw}" height="${hgt}" rx="3" style="fill:${opt.couleurs[k]}"/>`;
          if (v && (groupe || n === 1) && bw > f * 1.1) out += `<text class="val" x="${x + bw / 2}" y="${top - 5}" text-anchor="middle" style="font-size:${f}px">${opt.fmt ? opt.fmt(v) : v}</text>`;
          base += v;
        });
        if (!opt.cote && n > 1) { const tot = it.v.reduce((a, b) => a + b, 0); if (tot) out += `<text class="val" x="${X0 + i * w + w / 2}" y="${y(tot) - 5}" text-anchor="middle" style="font-size:${f}px">${tot}</text>`; }
        out += `<text x="${X0 + i * w + w / 2}" y="${Yb + f * 1.3}" text-anchor="middle" style="font-size:${f}px">${numeros ? i + 1 : it.label}</text>`;
      });
      if (opt.titreX) out += `<text x="${(X0 + X1) / 2}" y="${Yb + f * 2.7}" text-anchor="middle" style="font-size:${f}px">${opt.titreX}</text>`;
      if (opt.vide) out += `<text x="${(X0 + X1) / 2}" y="${Yb - H / 2}" text-anchor="middle" style="font-size:${f}px">${opt.vide}</text>`;
      svg.setAttribute("viewBox", `0 0 ${VW} ${VH}`); svg.innerHTML = out;
      return numeros;
    }
    let dessiner = () => {}, dernier = { cle: "", t: 0 };
    const doublon = (cle) => { const now = Date.now(); if (cle === dernier.cle && now - dernier.t < 1500) return true; dernier = { cle, t: now }; return false; };

    if (id === "beaute") {
      dessiner = () => {
        const M = cl.stats().parManche, n = M.length, s = M[n - 1];
        $("#jc-num").textContent = `Manche ${n + 1}. Tapez ou collez les nombres des élèves.`;
        $("#jc-a").textContent = s ? s.n : "–"; $("#jc-b").textContent = s ? num(s.moyenne) : "–"; $("#jc-c").textContent = s ? num(s.cible) : "–";
        $("#jc-d").textContent = s ? s.gagnant + (s.nbGagnants > 1 ? ` (${s.nbGagnants} élèves)` : "") : "–";
        $("#jc-annul").disabled = !n;
        const svg = $("#jc-svg"); svg.setAttribute("aria-label", "Moyenne et cible de chaque manche");
        barres(svg, Array.from({ length: Math.max(3, n) }, (_, i) => ({ label: "Manche " + (i + 1), v: M[i] ? [M[i].moyenne, M[i].cible] : [0, 0] })), { cote: true, max: 100, couleurs: ["var(--note)", "var(--gold)"], fmt: (v) => num(v), vide: n ? "" : "Les barres apparaîtront après la première manche." });
        const svg2 = $("#jc-svg2"); svg2.hidden = !s;
        if (s) { svg2.setAttribute("aria-label", "Répartition des nombres de la dernière manche, par tranches de 10"); barres(svg2, s.tranches.map((c, i) => ({ label: i * 10 + "", v: [c] })), { couleurs: ["var(--note)"], titreX: `nombres de la manche ${n}, par tranches de 10` }); }
        $("#jc-leg").innerHTML = `<span><i style="background:var(--note)"></i>Moyenne</span><span><i style="background:var(--gold)"></i>Cible, les deux tiers de la moyenne</span>`;
      };
      p.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.id === "jc-ok") {
          const t = $("#jc-txt").value, L = G.lireListe(t), l = L.nombres;
          const ign = L.ignores.length ? ` ${L.ignores.length} valeur${L.ignores.length > 1 ? "s" : ""} ignorée${L.ignores.length > 1 ? "s" : ""}, ${L.ignores.slice(0, 5).join(", ")}${L.ignores.length > 5 ? "…" : ""}, hors de 0 à 100 ou illisible${L.ignores.length > 1 ? "s" : ""}.` : "";
          if (!l.length) { etat("Tapez d’abord au moins un nombre entre 0 et 100." + ign); return; }
          if (doublon(t)) { etat("Manche déjà enregistrée."); return; }
          cl.ajouterManche(l); sauver(); $("#jc-txt").value = "";
          const s = cl.stats().parManche.slice(-1)[0];
          etat(`Manche ${cl.donnees.manches.length} enregistrée, ${s.n} nombres. Moyenne ${num(s.moyenne)}, cible ${num(s.cible)}, nombre gagnant ${num(s.gagnant)}.${ign}`);
        }
        if (b.id === "jc-annul") {
          if (!b.dataset.sur) { b.dataset.sur = "1"; b.textContent = "Confirmer l’annulation de la manche"; etat("Touchez encore une fois pour annuler la dernière manche."); return; }
          delete b.dataset.sur; b.textContent = "Annuler la dernière manche";
          cl.retirerManche(cl.donnees.manches.length - 1); sauver(); etat("Dernière manche annulée.");
        }
      });
      /* sur téléphone, garder « Enregistrer la manche » visible au-dessus du clavier */
      const garder = () => { if (document.activeElement === $("#jc-txt")) $("#jc-ok").scrollIntoView({ block: "nearest", behavior: "instant" }); };
      $("#jc-txt").addEventListener("focus", () => setTimeout(garder, 300));
      if (window.visualViewport) { window.visualViewport.addEventListener("resize", garder); p.addEventListener("jc-ferme", () => window.visualViewport.removeEventListener("resize", garder)); }
    }
    if (id === "ultimatum") {
      let offre = null, um = 1;
      dessiner = () => {
        const s = cl.stats(um), autre = cl.stats(um === 1 ? 2 : 1);
        p.querySelectorAll("[data-um]").forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.um === um)));
        $("#jc-num").textContent = `Manche ${um}, paire ${s.n + 1}. Touchez l’offre, puis la réponse.`;
        $("#jc-a").textContent = s.n || "–"; $("#jc-b").textContent = num(s.offreMoyenne); $("#jc-c").textContent = !s.offresFrequentes.length ? "–" : s.offresFrequentes.length > 3 ? "plusieurs" : (s.offresFrequentes.length > 1 ? s.offresFrequentes.slice(0, -1).join(", ") + " et " + s.offresFrequentes.slice(-1) : s.offresFrequentes[0]);
        $("#jc-d").textContent = s.refusBas == null ? "–" : Math.round(s.refusBas * 100) + " %";
        $("#jc-annul").disabled = !s.n;
        p.querySelectorAll("[data-of]").forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.of === offre)));
        const svg = $("#jc-svg"); svg.setAttribute("aria-label", "Pour chaque offre, nombre de paires où elle a été acceptée ou refusée");
        barres(svg, s.parOffre.map((x) => ({ label: x.offre + "", v: [x.n - x.refus, x.refus] })), { couleurs: ["var(--note)", "var(--serial)"], titreX: `offre faite en manche ${um}, en points sur 10`, vide: s.n ? "" : "Les barres apparaîtront après la première paire." });
        $("#jc-leg").innerHTML = `<span><i style="background:var(--note)"></i>Acceptée</span><span><i style="background:var(--serial)"></i>Refusée</span><span>Manche ${um}${autre.n ? `. Offre moyenne de l’autre manche, ${num(autre.offreMoyenne)}` : ""}</span>`;
      };
      p.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.um) { um = +b.dataset.um; offre = null; dessiner(); etat(`Manche ${um}. Les chiffres et le graphique montrent cette manche.`); return; }
        if (b.dataset.of) { offre = +b.dataset.of; dessiner(); etat(`Offre de ${offre} sur 10 choisie. Touchez « acceptée » ou « refusée ».`); return; }
        if (b.id === "jc-acc" || b.id === "jc-ref") {
          if (offre == null) { etat("Touchez d’abord l’offre faite par le proposeur."); return; }
          const acc = b.id === "jc-acc";
          cl.ajouter({ offre, accepte: acc, manche: um }); const of = offre; offre = null; sauver();
          etat(`Manche ${um}, paire ${cl.stats(um).n} enregistrée, offre de ${of}, ${acc ? "acceptée" : "refusée"}. Touchez l’offre de la paire suivante.`);
        }
        if (b.id === "jc-annul") { cl.retirerDerniere(); sauver(); etat("Dernière paire annulée."); }
      });
    }
    if (id === "coordination") {
      const cpt = {};
      const qCour = () => G.QUESTIONS.find((q) => q.id === $("#jc-q").value);
      const charger = () => { const q = qCour(), r = cl.donnees.reponses[q.id]; cpt.v = q.o.map((_, i) => (r ? r[i] : 0)); };
      const options = () => { const q = qCour(); $("#jc-opts").innerHTML = q.o.map((o, i) => `<div class="jc-cpt"><span>${o}</span><div class="jc-pm"><button type="button" data-m="${i}" aria-label="Retirer un élève qui a répondu ${o}">−</button><output id="jc-o${i}">0</output><button type="button" data-p="${i}" aria-label="Ajouter un élève qui a répondu ${o}">+</button></div></div>`).join(""); };
      dessiner = () => {
        const q = qCour(), st = cl.stats().find((x) => x.id === q.id), enr = st.n > 0;
        cpt.v.forEach((v, i) => { const o = $("#jc-o" + i); if (o) o.textContent = v; });
        const n = cpt.v.reduce((a, b) => a + b, 0), max = Math.max(...cpt.v);
        /* même calcul que le moteur : pour le partage des 100 points, il suffit que les demandes soient compatibles */
        const sim = G.classe({ reponses: {} }).fixer(q.id, cpt.v).stats().find((x) => x.id === q.id);
        const accord = sim.n > 1 ? sim.chanceAccord : null, hasard = q.compatible ? (() => { const k = q.o.length; let h = 0; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (+q.o[i] + +q.o[j] <= 100) h++; return h / (k * k); })() : 1 / q.o.length;
        $("#jc-a").textContent = n || "–"; $("#jc-b").textContent = n ? Math.round((max / n) * 100) + " %" : "–";
        $("#jc-cl").textContent = q.compatible ? "chance que deux élèves pris au hasard aient des demandes compatibles" : "chance que deux élèves pris au hasard soient d’accord";
        $("#jc-c").textContent = accord == null ? "–" : Math.round(accord * 100) + " %"; $("#jc-d").textContent = Math.round(hasard * 100) + " %";
        $("#jc-annul").disabled = !enr;
        const svg = $("#jc-svg"); svg.setAttribute("aria-label", "Nombre d’élèves par réponse, pour la question choisie");
        const nums = barres(svg, q.o.map((o) => ({ label: o, v: [cpt.v[q.o.indexOf(o)]] })), { couleurs: ["var(--note)"], vide: n ? "" : "Les barres apparaîtront dès les premières réponses." });
        const leg = $("#jc-leg"); leg.classList.toggle("jc-noms", nums);
        leg.innerHTML = (nums ? q.o.map((o, i) => `<span><b>${i + 1}.</b> ${o}</span>`).join("") : "") + `<span>${enr ? "Question enregistrée." : "Question pas encore enregistrée."}</span>`;
      };
      $("#jc-q").addEventListener("change", () => { options(); charger(); dessiner(); etat(""); });
      options(); charger();
      p.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.p || b.dataset.m) {
          const i = +(b.dataset.p || b.dataset.m); cpt.v[i] = b.dataset.p ? cpt.v[i] + 1 : Math.max(0, cpt.v[i] - 1);
          dessiner(); etat(`${qCour().o[i]}, ${cpt.v[i]} élève${cpt.v[i] > 1 ? "s" : ""}`); return;
        }
        if (b.id === "jc-ok") {
          if (!cpt.v.some(Boolean)) { etat("Comptez d’abord les réponses."); return; }
          cl.fixer(qCour().id, cpt.v); sauver(); etat(`Question enregistrée, ${cpt.v.reduce((a, x) => a + x, 0)} réponses.`);
        }
        if (b.id === "jc-annul") { cl.effacer(qCour().id); charger(); sauver(); etat("Réponses de cette question effacées."); }
      });
    }

    function fermer() { p.dispatchEvent(new Event("jc-ferme")); p.remove(); document.body.style.overflow = ""; fond.forEach((e) => (e.inert = false)); document.removeEventListener("keydown", clavier); window.removeEventListener("resize", redessiner); if (retour && retour.focus) retour.focus(); }
    function clavier(e) { if (e.key === "Escape") fermer(); }
    function redessiner() { dessiner(); }
    document.addEventListener("keydown", clavier);
    window.addEventListener("resize", redessiner);
    p.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.classList.contains("jc-x")) { fermer(); return; }
      if (b.id === "jc-grand") { const on = p.classList.toggle("jc-grand"); b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "Revenir à la saisie" : "Agrandir les résultats"; dessiner(); return; }
      if (b.id === "jc-deb") { const d = $("#jc-debrief"); d.hidden = !d.hidden; b.textContent = d.hidden ? "Débriefing" : "Masquer le débriefing"; if (!d.hidden) p.scrollTo({ top: Math.max(0, d.offsetTop - $(".jc-top").offsetHeight - 8), behavior: "instant" }); return; }
      if (b.id === "jc-new") {
        const vide = id === "beaute" ? !cl.donnees.manches.length : id === "ultimatum" ? !cl.donnees.paires.length : !Object.keys(cl.donnees.reponses).length;
        if (!vide && !b.dataset.sur) { b.dataset.sur = "1"; b.textContent = "Confirmer l’effacement de la séance"; return; }
        delete b.dataset.sur; b.textContent = "Nouvelle séance";
        if (id === "beaute") cl.donnees.manches.length = 0;
        if (id === "ultimatum") cl.donnees.paires.length = 0;
        if (id === "coordination") { Object.keys(cl.donnees.reponses).forEach((k) => delete cl.donnees.reponses[k]); $("#jc-q").dispatchEvent(new Event("change")); }
        sauver(); etat("Nouvelle séance. Le tableau est vide.");
      }
    });
    dessiner();
    $(".jc-x").focus();
  }

  function render() {
    const root = document.getElementById("enseignerRoot");
    if (!root) return;
    root.innerHTML = `<div class="ens">
      <p class="ens-lede">J’enseigne l’économie, et j’ai construit ce site d’abord pour donner envie de comprendre. Tout ce qu’il contient s’utilise en classe tel quel : pas de compte à créer, rien à installer, un simple lien à donner aux élèves. Voici trois séances que vous pouvez reprendre demain, et quelques idées qui fonctionnent avec chaque outil.</p>
      <div class="ens-sommaire">${[["ens-sequences", "Trois séances clés en main"], ["ens-jeux", "Jeux en classe"], ["ens-idees", "Une idée par outil"], ["ens-exercices", "Les exercices"], ["ens-themes", "Trouver une page par thème"], ["ens-ia", "L’IA sur le site"]].map(([id, t]) => `<button type="button" class="chip" data-vers="${id}">${t}</button>`).join("")}</div>

      <h3 id="ens-sequences">Trois séances clés en main</h3>
      <p>Chaque séance suit le même fil : une question qui intrigue, une prédiction écrite, une expérience sur le site, une mise en commun, puis une trace écrite. La fiche élève est un fichier Word de deux pages, que vous pouvez modifier.</p>
      ${SEQ.map(seqHtml).join("")}

      <h3 id="ens-jeux">Jeux en classe</h3>
      <p>Faire vivre une notion avant de la nommer. Les élèves jouent avec une feuille et un crayon, vous reportez leurs choix dans le tableau de classe, et la discussion part de ce qu’ils viennent de vivre. D’autres jeux suivront, tous sur le même modèle.</p>
      ${JEUX.map(jeuHtml).join("")}

      <h3 id="ens-idees">Une idée par outil</h3>
      <p>Pas besoin d’une séance entière. Chacun de ces outils tient en dix à vingt minutes.</p>
      <div class="ens-idees">${IDEES.map(([t, h, a, p]) => `<div class="ens-idee"><a href="${h}" ${a}>${t} →</a><p>${p}</p></div>`).join("")}</div>

      <h3 id="ens-exercices">Les exercices : imprimer, ou envoyer un lien</h3>
      <p>La page ${L("#entrainement", "Entraînement")} propose neuf thèmes sur trois niveaux. Trois choses à savoir :</p>
      <ol class="ens-steps">
        <li><b>Imprimer une série.</b> En haut de chaque série, le bouton d’impression propose « Sans corrigés » pour les élèves et « Avec corrigés » pour vous.</li>
        <li><b>Envoyer un lien direct.</b> Le bouton « Copier le lien du thème » donne une adresse qui ouvre directement le bon thème et le bon niveau. Chaque exercice a aussi son propre lien.</li>
        <li><b>Des chiffres différents pour chacun.</b> Dans les calculs, les valeurs changent à chaque essai : deux voisins n’ont pas le même énoncé, et un élève peut recommencer autant qu’il veut.</li>
        <li><b>Un bilan à la fin du cours.</b> Dans ${L("#progression", "Ma progression")}, l’élève clique sur « Commencer une séance » au début du cours ; à la fin, « Voir mon bilan » affiche les exercices faits et leur résultat, à vous montrer ou à imprimer. Rien n’est envoyé, aucun compte n’est nécessaire.</li>
        <li><b>Faits et valeurs.</b> Chaque thème comprend, au niveau Découverte, un exercice « Constat ou jugement de valeur ? », utile avant tout débat en classe.</li>
      </ol>
      <p>Les ${OEC.lettres(OEC.totaux().fiches)} fiches de la ${L("#methode", "boîte à outils")} (pourcentages, indices, lecture de graphique, argumentation) s’impriment de la même façon.</p>

      <h3 id="ens-themes">Trouver une page par thème</h3>
      <p>Les programmes varient d’un canton et d’un pays à l’autre. Ce tableau part donc des grands thèmes que l’on retrouve partout au secondaire II.</p>
      <div class="tablewrap"><table class="positions themes"><thead><tr><th>Thème</th><th>Parcours guidé</th><th>Notions</th><th>Simulateur</th><th>Exercices</th></tr></thead><tbody>
        ${THEMES.map(([t, p, n, s, e]) => `<tr><td>${t}</td><td>${p.map(([h, x]) => L(h, x)).join(", ") || "—"}</td><td>${n.map(([h, x]) => L(h, x)).join(", ")}</td><td>${s || "—"}</td><td>${!e ? "—" : Array.isArray(e) ? e.map(([h, x]) => L(h, x)).join(", ") : L(e, "Niveau Découverte")}</td></tr>`).join("")}</tbody></table></div>

      <h3 id="ens-ia">L’IA sur le site : ce que vos élèves doivent savoir</h3>
      <ol class="ens-steps">
        <li><b>Les textes.</b> Les notices, portraits et dossiers ont été rédigés avec l’aide de Claude, une intelligence artificielle, puis relus fait par fait. Une erreur reste possible : chaque page cite ses sources.</li>
        <li><b>ŒconoChat.</b> Quand un élève « interroge Keynes », c’est Claude qui répond en s’inspirant de ses écrits. Ce ne sont pas les paroles de Keynes. Je le dis aux élèves avant de commencer, et j’en fais un exercice : qu’est-ce qui, dans cette réponse, mériterait d’être vérifié ?</li>
        <li><b>La correction des rédactions.</b> Elle donne un retour immédiat sur la structure et les arguments. Elle ne remplace pas votre lecture et ne met pas de note.</li>
        <li><b>Les données personnelles.</b> Le site ne demande ni nom ni adresse. La progression d’un élève reste sur son appareil.</li>
      </ol>
      <p>Pour le détail : ${L("#sources", "Sources et méthode")}.</p>
    </div>`;
  }

  /* ----- Téléchargement des fiches Word ----- */
  let charge = null;
  const fiches = () => charge || (charge = new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "fiches-enseignants.js"; s.onload = () => ok(OEC.fichesDocx); s.onerror = ko; document.head.appendChild(s); }));
  async function telecharger(nom, btn) {
    const old = btn.textContent, dire = (t) => { btn.textContent = t; setTimeout(() => (btn.textContent = old), 2500); };
    try {
      const b64 = (await fiches())[nom], bin = atob(b64), u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      const blob = new Blob([u8], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
      let dl = null;
      try { dl = window.claude && claude.use ? await claude.use("downloads") : null; } catch (e) {}
      if (dl) { try { await dl.save({ filename: nom, data: blob }); dire("Fiche téléchargée ✓"); return; } catch (e) { if (e && e.code === "declined") return; } }
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nom; document.body.appendChild(a); a.click(); a.remove();
      dire("Fiche téléchargée ✓");
    } catch (e) { dire("Téléchargement impossible"); }
  }
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-fiche]"); if (f) { telecharger(f.dataset.fiche, f); return; }
    const jf = e.target.closest("[data-jeu-feuille]"); if (jf) { feuille(jf.dataset.jeuFeuille); return; }
    const jt = e.target.closest("[data-jeu-tableau]"); if (jt) { tableau(jt.dataset.jeuTableau); return; }
    const v = e.target.closest("[data-vers]"); if (v) { const el = document.getElementById(v.dataset.vers); if (el) el.scrollIntoView({ block: "start", behavior: "smooth" }); }
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
