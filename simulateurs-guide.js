/* Œconomia — mode d’emploi des simulateurs.
   Pour chaque simulateur (dans l’ordre de labs.js) : la question posée, comment lire l’écran, les mots à connaître,
   trois expériences guidées (qui règlent le simulateur, posent une question et donnent l’explication),
   ce qu’il faut retenir et ce que le modèle simplifie.
   Actions d’une expérience : ["set", id du curseur, valeur], ["check", id de la case, vrai/faux],
   ["click", sélecteur, nombre de fois], ["wait", millisecondes]. */
(function () {
  "use strict";
  const G = [
    /* ---------- 1. Offre et demande ---------- */
    { question: "Pourquoi le prix d’un produit monte-t-il ou baisse-t-il ?",
      intro: "Sur un marché, le prix se fixe là où ce que les acheteurs veulent acheter rencontre ce que les vendeurs veulent vendre. À vous de provoquer des événements, une mauvaise récolte, une mode, une taxe, puis de regarder comment réagissent le prix et la quantité vendue.",
      voir: [
        "<b>La droite verte (Demande)</b> : combien les acheteurs veulent acheter à chaque prix. Plus c’est cher, moins ils achètent.",
        "<b>La droite violette (Offre)</b> : combien les vendeurs veulent vendre à chaque prix. Plus c’est cher, plus ils ont intérêt à produire.",
        "<b>Le point doré</b> : l’équilibre, là où les deux droites se croisent. Il donne le prix du marché (axe vertical) et la quantité vendue (axe horizontal), dont les valeurs s’affichent en doré sur les axes.",
        "<b>Les pointillés</b> : dès qu’un événement déplace une droite, la droite de départ reste visible en pointillé, et un rond blanc marque l’équilibre de départ. On voit ainsi de combien le prix et la quantité ont bougé.",
        "<b>Les zones colorées</b> : le gain des acheteurs (vert) et celui des vendeurs (violet). Avec une taxe apparaissent la recette de l’État (doré) et la perte sèche (rouge)."],
      comment: "lancez une expérience ci-contre, ou choisissez un scénario, déplacez les curseurs, ou encore attrapez une droite avec la souris ou le doigt pour la déplacer.",
      mots: [
        ["Choc de demande", "À prix égal, les acheteurs veulent plus (valeur positive) ou moins (valeur négative) du produit, par exemple après un effet de mode, une hausse des revenus ou un produit concurrent devenu plus cher."],
        ["Choc d’offre (coûts)", "Produire coûte plus cher (valeur positive) ou moins cher (valeur négative), par exemple après une mauvaise récolte, une hausse des salaires ou de l’énergie, ou grâce au progrès technique."],
        ["Taxe par unité", "Un montant prélevé par l’État sur chaque unité vendue."],
        ["Surplus total", "Le gain total que procure l’échange, c’est-à-dire celui des acheteurs, celui des vendeurs et la recette de l’État."],
        ["Perte sèche", "Ce que tout le monde perd parce que des échanges utiles n’ont plus lieu, par exemple à cause d’une taxe."]],
      exps: [
        { titre: "Une mauvaise récolte", pred: {"q": "Que vont devenir le prix et la quantité vendue ?", "o": ["Le prix monte, la quantité vendue baisse", "Le prix et la quantité vendue montent", "Le prix baisse, la quantité vendue monte"], "c": 0}, consigne: "Un gel détruit une partie de la récolte d’oranges, et produire coûte désormais plus cher.",
          faire: [["click", '[data-sc="froid"]']],
          question: "Que deviennent le prix et la quantité vendue ?",
          reponse: "La droite d’offre monte. À chaque prix, les producteurs proposent désormais moins d’oranges. Le prix grimpe de 47,3 à 60,7, et la quantité vendue tombe de 53,3 à 36,7. Les acheteurs qui refusent de payer plus cher renoncent. Un choc d’offre fait bouger le prix et la quantité <b>en sens contraire</b>." },
        { titre: "Un produit à la mode", pred: {"q": "Que vont devenir le prix et la quantité vendue ?", "o": ["Le prix monte, la quantité vendue baisse", "Le prix et la quantité vendue montent", "Le prix baisse, la quantité vendue ne change pas"], "c": 1}, consigne: "Le quinoa devient à la mode. À prix égal, les gens en veulent davantage.",
          faire: [["click", '[data-sc="mode"]']],
          question: "Cette fois, que deviennent le prix et la quantité ?",
          reponse: "La droite de demande se déplace vers la droite. Le prix monte (de 47,3 à 59) et la quantité vendue aussi (de 53,3 à 70). Un choc de demande fait bouger le prix et la quantité <b>dans le même sens</b>. À plus long terme, ce prix élevé attire de nouveaux producteurs, ce qui peut le faire redescendre." },
        { titre: "Une taxe", pred: {"q": "Qui va payer la taxe ?", "o": ["Seulement les acheteurs, qui la paient à la caisse", "Seulement les vendeurs, qui la versent à l’État", "Les deux, chacun une partie"], "c": 2}, consigne: "L’État prélève une taxe de 25 sur chaque unité vendue, comme sur le tabac.",
          faire: [["click", '[data-sc="taxe"]']],
          question: "Qui paie vraiment la taxe, les acheteurs ou les vendeurs ?",
          reponse: "Les deux. Les acheteurs paient 60,7 au lieu de 47,3 (13,4 de plus), et les vendeurs ne touchent plus que 35,7 au lieu de 47,3 (11,6 de moins). Le rectangle doré représente la recette de l’État, et le triangle rouge la perte sèche, c’est-à-dire des ventes qui auraient profité à tous et qui n’ont plus lieu." }],
      retenir: "Le prix d’équilibre résume deux forces, ce que les acheteurs sont prêts à payer et ce que coûte la production. Un événement qui touche l’offre fait bouger le prix et la quantité en sens contraire, alors qu’un événement qui touche la demande les fait bouger dans le même sens.",
      limites: "Le modèle suppose de nombreux acheteurs et vendeurs, dont aucun ne peut fixer le prix seul, et des réactions immédiates. Il ignore les stocks, le temps d’adaptation, la publicité et les situations de monopole.",
      liens: ["c:offre-demande", "c:surplus", "eco:marshall", "parcours:marche"] },

    /* ---------- 2. Multiplicateur ---------- */
    { question: "Quand l’État dépense 50 milliards, combien l’économie gagne-t-elle au total ?",
      intro: "Chaque franc dépensé par l’État finit dans la poche de quelqu’un, sous forme de salaire ou de bénéfice. Cette personne en dépense à son tour une partie, qui devient le revenu d’une autre, et ainsi de suite. Le simulateur montre ces vagues de dépense successives et calcule leur effet total.",
      voir: [
        "<b>Chaque barre est une vague de dépense.</b> La première, dorée, est la dépense de l’État, et les suivantes, vertes, sont les dépenses qu’elle entraîne.",
        "<b>Les barres s’empilent</b> : la hauteur atteinte donne le revenu total créé jusque-là.",
        "<b>La ligne rouge pointillée</b> marque la limite, c’est-à-dire l’effet total une fois toutes les vagues passées."],
      comment: "lancez une expérience ci-contre, ou réglez les trois curseurs puis cliquez sur « Injecter la dépense » pour voir les vagues arriver une à une.",
      mots: [
        ["Dépense publique initiale", "Ce que l’État dépense au départ, par exemple pour construire des écoles ou des routes."],
        ["Part du revenu consommée", "Sur 1 franc gagné, la part que l’on dépense. 0,8 signifie 80 centimes dépensés et 20 centimes épargnés."],
        ["Part du revenu dépensée en importations", "Sur 1 franc de revenu, la part qui achète des produits étrangers. Elle fait partie de ce qui est dépensé, mais cet argent quitte le pays et n’y fait plus tourner l’économie."],
        ["Multiplicateur", "Le nombre de francs de revenu créés au total par 1 franc de dépense publique."]],
      exps: [
        { titre: "Des ménages dépensiers", pred: {"q": "Les 50 milliards vont créer au total…", "o": ["exactement 50 milliards de revenus", "un peu plus de 50 milliards de revenus", "beaucoup plus, des centaines de milliards"], "c": 2}, consigne: "Les ménages dépensent 90 % de ce qu’ils gagnent, et uniquement dans le pays.",
          faire: [["set", "muI", 50], ["set", "muC", 0.9], ["set", "muM", 0], ["click", "#muGo"]],
          question: "Combien de revenus créent les 50 milliards de départ ?",
          reponse: "Pas moins de 500 milliards, soit un multiplicateur de 10. Chaque vague ne perd que 10 % de la précédente, si bien qu’il en faut un grand nombre avant qu’elles s’épuisent. C’est un cas d’école. En réalité, une partie de chaque franc part toujours en impôts, en épargne et en achats à l’étranger." },
        { titre: "Un petit pays très ouvert", pred: {"q": "Par rapport à l’expérience précédente, l’effet de la dépense sera…", "o": ["nettement plus fort", "à peu près le même", "nettement plus faible"], "c": 2}, consigne: "Comme en Suisse, une grande partie de ce qu’on achète vient de l’étranger. Sur 80 centimes dépensés par franc gagné, 40 partent hors du pays.",
          faire: [["set", "muI", 50], ["set", "muC", 0.8], ["set", "muM", 0.4], ["click", "#muGo"]],
          question: "L’effet de la dépense publique est-il aussi fort ?",
          reponse: "Non. Le multiplicateur tombe à 1,7, et les 50 milliards n’en créent plus que 83, parce qu’à chaque vague une grande partie de l’argent s’échappe vers l’étranger. C’est pourquoi une relance a moins d’effet dans une petite économie ouverte que dans un grand pays comme les États-Unis." },
        { titre: "Des ménages qui épargnent davantage", pred: {"q": "Dans ce modèle, si les ménages dépensent une plus petite part de chaque franc gagné, l’effet de la relance…", "o": ["augmente", "ne change pas", "diminue"], "c": 2}, consigne: "Les ménages décident d’épargner davantage. Sur chaque franc de revenu supplémentaire, ils n’en dépensent plus que 50 centimes, toujours uniquement dans le pays. Comparez avec la première expérience, où ils en dépensaient 90.",
          faire: [["set", "muI", 50], ["set", "muC", 0.5], ["set", "muM", 0], ["click", "#muGo"]],
          question: "Que devient l’effet de la relance dans ce modèle ?",
          reponse: "Dans ce modèle simple, il s’effondre. Le multiplicateur tombe de 10 à 2, et les 50 milliards n’en créent plus que 100 au lieu de 500, car chaque vague ne transmet plus que la moitié de la précédente. Attention pourtant, car la réalité est plus complexe. En récession, les ménages épargnent souvent davantage, et pourtant Alan Auerbach et Yuriy Gorodnichenko (2012) y estiment un multiplicateur nettement plus élevé qu’en expansion. D’autres travaux, comme ceux de Valerie Ramey et Sarah Zubairy (2018), trouvent un écart bien plus faible. Plusieurs mécanismes peuvent l’expliquer. Des machines et des travailleurs sont inemployés, la dépense publique ne prend pas la place de l’investissement privé, la banque centrale ne relève pas ses taux, et beaucoup de ménages à court d’argent dépensent tout revenu supplémentaire. Le modèle simple ne contient aucun de ces mécanismes." }],
      retenir: "L’effet d’une dépense dépend de ce que deviennent les revenus qu’elle crée. Plus ils sont redépensés dans le pays, plus l’effet total est grand. Le multiplicateur vaut 1 ÷ (1 − c + m), où c est la part du revenu dépensée et m la part dépensée en importations. C’est la forme des manuels, celle que reprennent les exercices.",
      limites: "Le modèle ignore les impôts, la hausse possible des taux d’intérêt, la réaction de la banque centrale et le fait que l’État doit emprunter ou prélever cet argent. Les économistes débattent encore de la vraie valeur du multiplicateur, souvent estimée entre 0,5 et 2.",
      liens: ["c:multiplicateur", "c:demande-effective", "c:paradoxe-epargne", "eco:keynes", "parcours:chomage"] },

    /* ---------- 3. Avantage comparatif ---------- */
    { question: "Un pays meilleur en tout a-t-il intérêt à commercer avec un pays moins efficace ?",
      intro: "Deux pays, l’Angleterre et le Portugal, produisent deux biens, du drap et du vin, avec un nombre limité d’heures de travail. Le simulateur compare la production mondiale dans deux cas, quand chaque pays fabrique tout lui-même et quand chacun se spécialise.",
      voir: [
        "<b>Chaque case représente 10 heures de travail.</b> Les cases dorées sont les heures consacrées au drap, les violettes celles consacrées au vin.",
        "<b>À droite, la production mondiale</b> : toujours 2 draps, et une quantité de vin qui dépend de l’organisation choisie.",
        "<b>Les deux boutons au-dessus du dessin</b> : « Chacun produit tout » (sans échange) et « Chacun se spécialise »."],
      comment: "lancez une expérience ci-contre, ou passez d’un bouton à l’autre pour comparer, puis changez le nombre d’heures nécessaires dans chaque pays.",
      mots: [
        ["Heures pour 1 drap, pour 1 vin", "Le travail nécessaire pour produire une unité. Moins d’heures signifie plus efficace."],
        ["Coût relatif", "Ce à quoi on renonce pour produire un bien. Si un drap prend 100 heures et un vin 120, faire un drap coûte 100 ÷ 120 = 0,83 vin."],
        ["Autarcie", "Chaque pays produit tout lui-même, sans échanger."],
        ["Avantage comparatif", "Un pays a un avantage comparatif dans le bien qu’il produit au coût relatif le plus bas, même s’il est moins efficace que l’autre en tout."]],
      exps: [
        { titre: "L’exemple de Ricardo", pred: {"q": "Le Portugal est meilleur dans les deux productions. Si chacun se spécialise, le monde…", "o": ["ne gagne rien : le Portugal devrait tout produire", "produit davantage avec les mêmes heures", "produit moins"], "c": 1}, consigne: "Le Portugal produit le drap et le vin avec moins d’heures que l’Angleterre. Il est meilleur dans les deux.",
          faire: [["set", "rEc", 100], ["set", "rEw", 120], ["set", "rPc", 90], ["set", "rPw", 80], ["click", '[data-m="0"]'], ["wait", 900], ["click", '[data-m="1"]']],
          question: "Le monde gagne-t-il quelque chose si chacun se spécialise ?",
          reponse: "Oui. Avec les mêmes heures et toujours 2 draps, le monde obtient 2,29 vins au lieu de 2. L’Angleterre fait le drap, là où son retard est le plus faible, tandis que le Portugal se concentre sur le vin, là où son avance est la plus grande. Les deux peuvent ensuite échanger et y gagner." },
        { titre: "Mêmes coûts relatifs", pred: {"q": "Dans les deux pays, un drap coûte autant d’heures qu’un vin. Se spécialiser rapporte…", "o": ["un gain important", "un petit gain", "aucun gain"], "c": 2}, consigne: "Le Portugal est 20 % plus efficace partout : 80 heures pour chaque bien, contre 100 en Angleterre.",
          faire: [["set", "rEc", 100], ["set", "rEw", 100], ["set", "rPc", 80], ["set", "rPw", 80], ["click", '[data-m="1"]']],
          question: "Y a-t-il encore un gain à se spécialiser ?",
          reponse: "Non, car dans les deux pays un drap coûte exactement un vin. Se spécialiser ne libère donc aucune heure. Ce qui crée le gain, ce n’est pas d’être meilleur, c’est une <b>différence de coûts relatifs</b>." },
        { titre: "Chacun son point fort", pred: {"q": "Chaque pays est très bon dans un seul bien. Le gain de la spécialisation sera…", "o": ["plus grand que dans l’exemple de Ricardo", "le même que dans l’exemple de Ricardo", "plus petit que dans l’exemple de Ricardo"], "c": 0}, consigne: "L’Angleterre est très efficace pour le drap, le Portugal pour le vin.",
          faire: [["set", "rEc", 60], ["set", "rEw", 140], ["set", "rPc", 120], ["set", "rPw", 60], ["click", '[data-m="1"]']],
          question: "Le gain de la spécialisation est-il plus grand ?",
          reponse: "Beaucoup plus. Le monde obtient 3,57 vins au lieu de 2. Plus les coûts relatifs diffèrent, plus la spécialisation rapporte. C’est le cas le plus intuitif, celui de l’avantage absolu décrit par Adam Smith. L’apport de Ricardo est d’avoir montré que le gain existe aussi dans le premier cas, où un pays est meilleur en tout." }],
      retenir: "Chaque pays a intérêt à se spécialiser dans ce qu’il fait relativement le mieux, même s’il est moins efficace que l’autre en tout. Le gain vient des différences de coûts relatifs.",
      limites: "Le modèle suppose que les travailleurs passent sans frais du drap au vin et ignore les coûts de transport. Il ne dit pas comment le gain est partagé entre les pays, ni qu’à l’intérieur de chaque pays il y a des gagnants et des perdants.",
      liens: ["c:avantage-comparatif", "c:cout-opportunite", "eco:ricardo", "q:commerce", "parcours:commerce"] },

    /* ---------- 4. Marché émergent ---------- */
    { question: "Faut-il des acheteurs et des vendeurs très habiles pour qu’un marché trouve le bon prix ?",
      intro: "Quarante acheteurs et quarante vendeurs proposent des prix au hasard. Chaque acheteur a un prix maximum qu’il ne dépassera jamais, et chaque vendeur un prix minimum en dessous duquel il refuse de vendre. Personne ne connaît le prix « juste ». Que se passe-t-il ?",
      voir: [
        "<b>Chaque point violet est un échange conclu</b>, placé à son prix (axe vertical), dans l’ordre où il a eu lieu.",
        "<b>La ligne verte pointillée</b> est le prix d’équilibre théorique, celui où l’offre égale la demande.",
        "<b>Les traits verticaux</b> séparent les séances de marché. Il y en a 8, et à chaque séance tous les participants reviennent."],
      comment: "lancez une expérience ci-contre, ou cliquez sur « Ouvrir le marché » et regardez où se placent les points.",
      mots: [
        ["Prix théorique", "Le prix d’équilibre, calculé à partir des prix limites de tous les participants. Les participants, eux, ne le connaissent pas."],
        ["Dernier prix", "Le prix du dernier échange conclu."],
        ["Séance", "Une journée de marché. À la fin de chaque séance, chacun repart avec au plus un achat ou une vente."],
        ["Efficacité", "La part du gain maximal possible que les échanges ont réellement produit. À 100 %, tous les échanges utiles ont eu lieu."]],
      exps: [
        { titre: "Ouvrir le marché", pred: {"q": "Les participants font des offres au hasard. Les prix des échanges vont…", "o": ["rester dispersés au hasard, sans tendance", "se rapprocher du prix d’équilibre", "monter sans arrêt, partie après partie"], "c": 1}, consigne: "Le marché ouvre. Chacun lance des offres au hasard, sans jamais vendre à perte ni acheter au-dessus de son maximum.",
          faire: [["click", "#mkReset"], ["click", "#mkGo"]],
          question: "Où se placent les prix des échanges au fil des séances ?",
          reponse: "Les points se regroupent autour de la ligne verte, et l’efficacité dépasse souvent 90 %. Pourtant, aucun participant ne calcule rien. Ce sont les règles du marché qui font le travail, puisqu’on y garde toujours la meilleure offre d’achat et la meilleure offre de vente." },
        { titre: "Vingt acheteurs de plus", pred: {"q": "Vingt acheteurs arrivent. Les prix des échanges vont…", "o": ["monter", "baisser", "ne pas changer"], "c": 0}, consigne: "Vingt nouveaux acheteurs arrivent sur le marché, et la demande augmente d’un coup.",
          faire: [["click", "#mkReset"], ["click", "#mkShock"], ["click", "#mkGo"]],
          question: "Comment le marché réagit-il ?",
          reponse: "Le prix d’équilibre monte, et les prix des échanges suivent. Personne n’a annoncé la hausse, et pourtant le marché s’ajuste de lui-même. On parle souvent de « main invisible », mais Adam Smith n’a jamais employé l’expression à propos de la formation des prix." },
        { titre: "Recommencer", pred: {"q": "Avec d’autres participants à chaque partie, le prix d’équilibre…", "o": ["sera le même, quels que soient les participants", "changera, mais les échanges le rejoindront", "changera, et les échanges ne le rejoindront pas"], "c": 1}, consigne: "Relancez le marché plusieurs fois. Les prix limites des participants sont tirés au hasard à chaque partie.",
          faire: [["click", "#mkReset"], ["click", "#mkGo"]],
          question: "Le prix d’équilibre est-il toujours le même ? Les prix le rejoignent-ils à chaque fois ?",
          reponse: "Le prix d’équilibre change d’une partie à l’autre, mais les échanges convergent presque toujours vers lui. En 1993, des simulations de ce type ont conduit les économistes Gode et Sunder à conclure qu’une grande part de l’efficacité d’un marché tient à ses règles plutôt qu’à l’intelligence de ses participants. Vernon Smith, qui avait obtenu des résultats proches avec des étudiants dès 1956, dans des expériences publiées en 1962, a reçu le prix Nobel en 2002." }],
      retenir: "Un marché bien organisé peut trouver un prix efficace même quand ses participants sont peu informés et ne calculent rien. Une grande part de cette efficacité vient des règles de l’échange.",
      limites: "Ici, personne ne ment, ne s’entend avec les autres ni n’a de pouvoir sur le prix. Dans la réalité, les monopoles, les ententes, les bulles spéculatives et le manque d’information peuvent empêcher le marché de converger.",
      liens: ["c:offre-demande", "c:equilibre-general", "eco:smith", "eco:hayek"] },

    /* ---------- 5. Tragédie des communs ---------- */
    { question: "Pourquoi une ressource partagée, comme un lac de pêche, risque-t-elle d’être épuisée, et comment l’éviter ?",
      intro: "Vous dirigez une flotte de pêche sur un lac partagé avec trois autres flottes. À chaque saison, vous choisissez combien de bateaux envoyer. Plus vous pêchez, plus vous gagnez tout de suite, mais moins il reste de poissons pour la suite. La partie dure 12 saisons.",
      voir: [
        "<b>Le lac</b> : les petits poissons représentent le stock, et les bateaux colorés sont ceux des quatre flottes.",
        "<b>Le tableau</b> : pour chaque flotte, le nombre de bateaux, la prise de la saison et le gain cumulé depuis le début.",
        "<b>La courbe sous le lac</b> : le stock de poissons saison après saison. La ligne grise (500) marque le stock qui permet la plus grande pêche durable. La ligne dorée (650) marque celui qui rapporte le plus aux flottes, une fois le coût des bateaux payé."],
      comment: "lancez une expérience ci-contre (elle joue les 12 saisons pour vous), ou choisissez vos bateaux avec le curseur puis cliquez sur « Partir en mer », saison après saison.",
      mots: [
        ["Vos concurrents", "Sans règles, Brutus commence avec 8 bateaux et en ajoute 2 à chaque saison tant qu’un bateau lui rapporte plus qu’il ne coûte. Prudence sort toujours 4 bateaux. Le Copieur imite la moyenne des autres, mais reste dans le quota quand les règles s’appliquent."],
        ["Coût d’un bateau", "3 par saison. Quand il reste peu de poissons, un bateau rapporte à peine ce qu’il coûte."],
        ["Renouvellement du stock", "Les poissons se reproduisent, et le stock se reconstitue d’autant plus vite qu’il est proche de la moitié du maximum (500)."],
        ["Règles d’Ostrom", "Un quota de 5 bateaux par flotte (20 en tout) décidé ensemble, une surveillance mutuelle qui coûte 1 par saison à chaque flotte, et des amendes qui augmentent en cas de récidive. Les amendes sont reversées aux flottes qui respectent le quota. Le gain total serait le plus grand avec environ 16 bateaux en tout, la pêche durable la plus grande avec environ 22. Le quota se situe entre les deux."]],
      exps: [
        { titre: "Pêcher au maximum", pred: {"q": "Sans règles, avec 10 bateaux à chaque saison, le lac va…", "o": ["rester en bonne santé, les poissons se renouvelant", "être surexploité, un bateau rapportant à peine son coût", "se vider entièrement de ses poissons en quelques saisons"], "c": 1}, consigne: "Vous envoyez 10 bateaux à chaque saison, sans aucune règle commune.",
          faire: [["check", "ostrom", false], ["set", "boats", 10], ["click", "#sail", 12]],
          question: "Où finissez-vous au classement ? Qu’est devenu le lac, et combien les quatre flottes ont-elles gagné ensemble ?",
          reponse: "Vous finissez deuxième. Brutus ajoute des bateaux tant que la pêche lui rapporte, le Copieur suit, et le stock tombe de 800 à environ 160 poissons. À la fin, un bateau rapporte à peine ce qu’il coûte, et les quatre flottes n’ont gagné ensemble qu’environ 290. Chacun a intérêt à pêcher plus, et tous finissent par y perdre. C’est la « tragédie des communs » décrite par Garrett Hardin en 1968. Le lac n’est pas vide, mais il ne rapporte presque plus rien. Les économistes parlent alors de rente dissipée (Scott Gordon, 1954)." },
        { titre: "Être raisonnable, seul", pred: {"q": "Si vous êtes le seul à pêcher avec prudence, vous finirez…", "o": ["premier", "au milieu du classement", "dernier"], "c": 2}, consigne: "Vous n’envoyez que 2 bateaux par saison pour protéger le lac, mais les autres ne changent rien.",
          faire: [["check", "ostrom", false], ["set", "boats", 2], ["click", "#sail", 12]],
          question: "Votre prudence est-elle récompensée ?",
          reponse: "Non. Vous finissez dernier, et le lac tombe quand même à environ 330 poissons. Les poissons que vous épargnez finissent dans les filets de Brutus, qui ajoute des bateaux tant que cela lui rapporte. Voilà le cœur du dilemme. Ce qui est sage pour le groupe ne rapporte pas à celui qui le fait seul." },
        { titre: "Les règles d’Ostrom", pred: {"q": "Avec les règles d’Ostrom, les quatre flottes gagneront ensemble…", "o": ["moins que sans règles", "autant que sans règles", "davantage que sans règles"], "c": 2}, consigne: "Les quatre flottes adoptent ensemble un quota de 5 bateaux, surveillé, avec des amendes. Vous le respectez.",
          faire: [["check", "ostrom", true], ["set", "boats", 5], ["click", "#sail", 12]],
          question: "Que deviennent le lac et les gains ?",
          reponse: "Après une première amende, Brutus respecte le quota. Le lac garde environ 600 poissons, et les quatre flottes gagnent ensemble environ 790, contre environ 560 sans règles avec la même stratégie de votre part (5 bateaux). Vous finissez premier, à égalité avec le Copieur, qui sort lui aussi 5 bateaux. La comparaison tient avec d’autres stratégies. Avec 2 ou 10 bateaux aussi, le groupe gagne davantage avec les règles. C’est la leçon d’Elinor Ostrom. Des communautés savent gérer une ressource commune si elles fixent elles-mêmes des règles, les surveillent et les sanctionnent." }],
      retenir: "Quand une ressource est partagée sans règles, chacun a intérêt à en prendre davantage, et tous finissent par y perdre. Ce n’est pourtant pas une fatalité. Des règles décidées ensemble, contrôlées et sanctionnées, permettent de la préserver.",
      limites: "Les concurrents suivent des règles simples et ne se parlent pas. Dans la réalité, les pêcheurs discutent, négocient, trichent parfois, et l’État peut aussi intervenir avec des quotas, des permis ou des taxes. Ostrom reconnaissait que ses principes, tirés de ressources locales où les usagers se connaissent, ne s’appliquent pas tels quels à la haute mer ou au climat. Pour ces biens mondiaux, elle défendait une action menée à plusieurs niveaux, des villes aux accords internationaux, mais la logique de Hardin y reste un vrai problème.",
      liens: ["c:biens-communs", "c:externalite", "eco:ostrom", "debat:ostrom-hardin", "parcours:communs"] },

    /* ---------- 6. Planche à billets ---------- */
    { question: "Si une banque centrale crée beaucoup de monnaie, les prix montent-ils forcément ?",
      intro: "Le simulateur repose sur une égalité simple. La monnaie en circulation, multipliée par le nombre de fois qu’elle change de mains, est égale à la valeur de tout ce qui est acheté. Si la quantité de monnaie augmente sans que la production suive, ce sont les prix qui montent. Reste à savoir si c’est toujours le cas.",
      voir: [
        "<b>Le grand chiffre</b> : le prix d’un café, 4 francs au départ, avec juste en dessous sa variation depuis le début de l’expérience.",
        "<b>L’équation M × V = P × Q</b>, avec les valeurs du moment.",
        "<b>Les quatre barres</b> : la taille de chacun des quatre éléments."],
      comment: "lancez une expérience ci-contre, ou cliquez sur « Imprimer +50 % », déplacez les curseurs, et regardez le prix du café.",
      mots: [
        ["M, la masse monétaire", "La quantité de monnaie en circulation, c’est-à-dire les billets, les pièces et l’argent sur les comptes."],
        ["V, la vitesse de circulation", "Le nombre de fois qu’en moyenne un franc sert à payer quelque chose dans l’année."],
        ["P, le niveau des prix", "Le prix moyen des biens et des services."],
        ["Q, la production réelle", "La quantité de biens et de services produits."],
        ["Sous-emploi", "Des machines et des travailleurs restent inutilisés, si bien que la production peut encore augmenter. Le simulateur suppose que, tant qu’il reste des capacités, 1 % de monnaie en plus donne environ 0,8 % de production en plus, jusqu’à 1 600."]],
      exps: [
        { titre: "Imprimer de la monnaie", pred: {"q": "La monnaie va augmenter de 125 %, la production ne change pas. Le prix du café va…", "o": ["monter d’environ 125 %", "monter, mais nettement moins", "ne pas bouger du tout"], "c": 0}, consigne: "La banque centrale augmente deux fois la quantité de monnaie de 50 %. La production ne change pas.",
          faire: [["click", "#mReset"], ["click", "#print"], ["wait", 500], ["click", "#print"]],
          question: "Que devient le prix du café ?",
          reponse: "La monnaie passe de 200 à 450, soit +125 %, et le café passe de 4 à 9 francs, +125 % lui aussi. Quand la production et la vitesse ne bougent pas, les prix suivent exactement la monnaie. C’est la thèse de la théorie quantitative, défendue notamment par Milton Friedman." },
        { titre: "Une économie en sous-emploi", pred: {"q": "Avec des usines au ralenti, la même création de monnaie fera monter les prix…", "o": ["autant que dans la première expérience", "nettement moins", "davantage"], "c": 1}, consigne: "Des usines tournent au ralenti et des gens cherchent du travail. La banque centrale imprime deux fois +50 %.",
          faire: [["click", "#mReset"], ["check", "slack", true], ["wait", 400], ["click", "#print"], ["wait", 500], ["click", "#print"]],
          question: "Les prix montent-ils autant que dans la première expérience ?",
          reponse: "Non. Une bonne partie de la monnaie nouvelle sert à produire davantage, et la production passe de 800 à environ 1 530. Le café monte bien moins, de 5,00 à environ 5,90 francs, soit environ +18 %, contre +125 % dans la première expérience. S’il coûtait déjà 5 francs au départ de cette expérience, c’est que la production, réduite à 800, fait déjà monter les prix. C’est l’argument de Keynes. En période de chômage, créer de la monnaie peut relancer l’activité sans beaucoup d’inflation. Imprimez encore, et vous verrez qu’une fois les usines à plein régime (1 600), seuls les prix montent." },
        { titre: "Une monnaie qui dort", pred: {"q": "La monnaie double, mais elle circule deux fois moins vite. Le prix du café va…", "o": ["doubler", "baisser de moitié", "rester stable"], "c": 2}, consigne: "La monnaie double, mais les gens et les banques la gardent deux fois plus longtemps, si bien que la vitesse passe de 5 à 2,5.",
          faire: [["click", "#mReset"], ["set", "mM", 400], ["set", "mV", 2.5]],
          question: "Que devient le prix du café ?",
          reponse: "Il ne bouge pas, car la monnaie supplémentaire dort sur les comptes au lieu de circuler. Après la crise de 2008, quelque chose de comparable s’est produit. Les grandes banques centrales ont créé énormément de monnaie centrale, restée en bonne partie sur les comptes des banques auprès d’elles. La masse monétaire au sens large a augmenté bien moins vite, elle a circulé plus lentement, et l’inflation est restée faible pendant des années." }],
      retenir: "À production et vitesse égales, plus de monnaie signifie des prix plus élevés. Mais la production et la vitesse de circulation ne sont pas toujours fixes, et c’est précisément sur ce point que s’opposent monétaristes et keynésiens.",
      limites: "L’égalité M × V = P × Q est toujours vraie par construction. C’est l’hypothèse que V et Q ne bougent pas qui en fait une théorie de l’inflation. Le modèle ignore les anticipations, les taux d’intérêt et les délais, souvent longs, entre la création de monnaie et la hausse des prix. Hors sous-emploi, la production n’y réagit pas du tout, et en sous-emploi la règle des 0,8 % est une hypothèse simple. La plupart des économistes, monétaristes compris, admettent un effet sur la production à court terme, mais le jugent passager.",
      liens: ["c:theorie-quantitative", "c:fonctions-monnaie", "eco:friedman", "debat:summers-krugman", "parcours:inflation"] },

    /* ---------- 7. Dilemme du prisonnier ---------- */
    { question: "Pourquoi deux personnes qui gagneraient à coopérer finissent-elles souvent par se trahir, et quand la coopération résiste-t-elle ?",
      intro: "Vous jouez plusieurs tours contre un adversaire, et à chaque tour, chacun choisit en même temps de coopérer ou de trahir. Sur un tour, trahir rapporte toujours plus, quoi que fasse l’autre. Le piège, c’est que si les deux trahissent, ils gagnent moins que s’ils avaient coopéré. Votre adversaire suit une stratégie simple, que vous découvrez à la fin.",
      voir: [
        "<b>Les deux grands chiffres</b> : votre total de points et celui de votre adversaire.",
        "<b>Les cases colorées</b> : l’historique des coups, en vert « C » pour coopérer, en rouge « T » pour trahir. La ligne du haut est la vôtre.",
        "<b>Le tableau des gains</b> : le premier chiffre de chaque case est votre gain, le second le sien. Coopérer tous les deux rapporte 3 chacun, trahir tous les deux 1 chacun. Un traître face à un coopérateur empoche 5, et le coopérateur 0.",
        "<b>À la fin</b> : la stratégie de l’adversaire est révélée, avec ce que vous auriez gagné en jouant autrement face à lui.",
        "<b>Le tournoi des stratégies</b> : le second bouton du haut fait s’affronter les stratégies entre elles, et la vôtre si vous l’inscrivez. Les barres donnent le gain moyen par tour, de 0 à 5 points."],
      comment: "lancez une expérience ci-contre, ou cliquez sur « Coopérer » ou « Trahir » à chaque tour. La liste « Adversaire » permet de choisir sa stratégie pour s’entraîner. Pour finir, jouez sans annoncer le nombre de tours, contre un adversaire caché, et essayez de deviner sa stratégie. Dans le tournoi, choisissez les stratégies inscrites, composez la vôtre en quatre règles, puis lancez le tournoi.",
      mots: [
        ["Stratégie", "Une règle qui dit quoi jouer selon ce qui s’est passé avant, par exemple « je copie ton dernier coup »."],
        ["Stratégie dominante", "Un choix meilleur que les autres quoi que fasse l’adversaire. Sur un seul tour, trahir est une stratégie dominante."],
        ["Donnant-donnant", "Coopérer au premier tour, puis faire ce que l’autre a fait au tour précédent. Proposée par Anatol Rapoport, c’est la stratégie qui a remporté les deux tournois organisés par Robert Axelrod. Sa victoire dépend toutefois des stratégies en présence, et une seule erreur suffit à l’entraîner dans une suite de représailles."],
        ["Rancunier", "Coopérer jusqu’à la première trahison de l’autre, puis trahir jusqu’à la fin."],
        ["Donnant-donnant généreux", "Comme donnant-donnant, mais pardonner une trahison une fois sur trois. Une telle indulgence évite qu’une seule erreur déclenche une suite de représailles sans fin. Avec ces gains, un pardon sur trois est le plus généreux possible sans encourager la trahison (Nowak et Sigmund, 1992)."],
        ["Fin annoncée ou non", "Si l’on sait quel tour est le dernier, la tentation de trahir à ce tour-là est forte, puisque l’autre ne pourra plus répondre."],
        ["Tournoi d’Axelrod", "En 1979 et 1980, le politologue Robert Axelrod a organisé deux tournois, auxquels des chercheurs envoyaient des programmes qui jouent au dilemme répété. Chaque programme y a affronté tous les autres. Donnant-donnant a gagné les deux tournois, avec 14 puis 62 programmes."],
        ["Stratégie gentille", "Une stratégie qui ne trahit jamais la première. Dans les tournois d’Axelrod, les stratégies gentilles occupaient le haut du classement."]],
      exps: [
        { titre: "Coopérer face à donnant-donnant", pred: {"q": "Vous coopérez à chaque tour face à donnant-donnant. À la fin, vous aurez…", "o": ["moins de points que votre adversaire", "autant de points que votre adversaire", "plus de points que votre adversaire"], "c": 1},
          consigne: "Votre adversaire joue donnant-donnant. La partie dure 10 tours, et vous coopérez à chaque tour.",
          faire: [["click", '[data-pdmode="jeu"]'], ["set", "pdAdv", "donnant"], ["check", "pdAnnonce", true], ["click", "#pdC", 10]],
          question: "Combien de points chacun gagne-t-il ? Est-ce le maximum possible pour vous deux ensemble ?",
          reponse: "Chacun gagne 30 points, 3 par tour. Ensemble, vous obtenez 60 points, le maximum que deux joueurs puissent gagner à eux deux en dix tours. Personne n’a battu l’autre, et c’est pourtant le meilleur résultat collectif." },
        { titre: "Trahir face à donnant-donnant", pred: {"q": "Vous trahissez à chaque tour face à donnant-donnant. Vous gagnerez…", "o": ["plus que les 30 points de la coopération", "moins que les 30 points de la coopération", "exactement les 30 points de la coopération"], "c": 1},
          consigne: "Même adversaire, même durée. Cette fois, vous trahissez à chaque tour.",
          faire: [["click", '[data-pdmode="jeu"]'], ["set", "pdAdv", "donnant"], ["check", "pdAnnonce", true], ["click", "#pdT", 10]],
          question: "Votre trahison a-t-elle payé ?",
          reponse: "Vous gagnez 14 points, contre 9 pour votre adversaire. Vous l’avez battu, mais au prix d’un gain bien inférieur aux 30 points de la coopération. Le premier tour vous rapporte 5, puis donnant-donnant riposte, et vous ne gagnez plus que 1 par tour. Quand le jeu se répète, trahir rapporte sur le moment et coûte ensuite." },
        { titre: "Trahir au dernier tour", pred: {"q": "Vous coopérez neuf tours, puis trahissez au dixième, annoncé comme le dernier. Vous gagnerez…", "o": ["un peu plus que les 30 points de la coopération", "moins que les 30 points, car il riposte aussitôt", "beaucoup plus, environ 50 points"], "c": 0},
          consigne: "Le nombre de tours est annoncé, 10. Vous coopérez pendant neuf tours, puis vous trahissez au dernier, quand l’adversaire ne peut plus répondre.",
          faire: [["click", '[data-pdmode="jeu"]'], ["set", "pdAdv", "donnant"], ["check", "pdAnnonce", true], ["click", "#pdC", 9], ["click", "#pdT", 1]],
          question: "Pourquoi ce dernier tour pose-t-il problème à la coopération ?",
          reponse: "Vous gagnez 32 points, votre adversaire 27. Au dernier tour, plus personne ne peut punir une trahison, et trahir devient tentant. Mais si chacun le prévoit, l’avant-dernier tour devient à son tour le dernier où la coopération compte, et le raisonnement peut remonter de proche en proche jusqu’au premier tour. En laboratoire, quand la fin est connue, la coopération chute souvent dans les derniers tours, rarement dès le premier (Selten et Stoecker, 1986). C’est pourquoi la fin incertaine des relations réelles aide à coopérer." },
        { titre: "Le tournoi des six stratégies", pred: {"q": "Les six stratégies s’affrontent. « Toujours trahir » ne gagne jamais moins que son adversaire dans une rencontre. Au classement, elle finira…", "o": ["dans la seconde moitié", "première, devant toutes les autres", "deuxième, juste derrière donnant-donnant"], "c": 0},
          consigne: "Mode tournoi. Les six stratégies sont inscrites, sans la vôtre et sans erreurs. Chacune rencontre toutes les autres, et une copie d’elle-même, sur 200 tours.",
          faire: [["click", '[data-pdmode="tournoi"]'], ["click", "#tnTous"], ["check", "tnMoi", false], ["check", "tnBruit", false], ["click", "#tnGo"]],
          question: "Qui gagne le tournoi ? Pourquoi « toujours trahir », qui bat chacun de ses adversaires, finit-elle si loin ?",
          reponse: "Rancunier gagne avec 2,66 points par tour, devant donnant-donnant (2,54), donnant-donnant généreux (2,45) et toujours coopérer (2,25). Ces quatre premières ont un point commun, elles ne trahissent jamais les premières. Toujours trahir finit cinquième, avec 2,23. Elle gagne 5 points par tour contre toujours coopérer, mais à peine 1 contre les stratégies qui ripostent, alors que les stratégies gentilles gagnent 3 points par tour entre elles. Battre l’autre et gagner beaucoup, ce n’est donc pas la même chose. Ici, rancunier devance donnant-donnant parce qu’il trahit pour toujours le joueur au hasard. Dans les tournois d’Axelrod, avec bien plus de programmes, c’est donnant-donnant qui avait gagné, signe que le classement dépend des stratégies en présence." },
        { titre: "Commencer par trahir", pred: {"q": "Vous inscrivez une stratégie qui copie le dernier coup de l’autre, mais trahit au premier tour. Elle finira…", "o": ["parmi les premières, comme donnant-donnant", "à peu près au milieu du classement", "dernière, derrière toujours trahir"], "c": 2},
          consigne: "Mode tournoi. Votre stratégie trahit au premier tour, puis coopère si l’autre vient de coopérer et trahit s’il vient de trahir. Elle rejoint les six autres.",
          faire: [["click", '[data-pdmode="tournoi"]'], ["click", "#tnTous"], ["click", '[data-r="debut"][data-v="T"]'], ["click", '[data-r="siC"][data-v="C"]'], ["click", '[data-r="siT"][data-v="T"]'], ["check", "tnRanc", false], ["check", "tnMoi", true], ["check", "tnBruit", false], ["click", "#tnGo"]],
          question: "Que coûte une seule trahison au premier tour ?",
          reponse: "Votre stratégie finit dernière, avec 1,97 point par tour. Face à donnant-donnant, chacune copie l’autre avec un tour de décalage, et elles alternent trahison et coopération jusqu’au bout, pour 2,5 points par tour au lieu de 3. Face à rancunier, la première trahison déclenche des représailles jusqu’à la fin, à 1 point par tour. Face à une copie d’elle-même, personne ne coopère jamais. Ne jamais trahir le premier était la première qualité des stratégies gagnantes chez Axelrod." }],
      retenir: "Sur un seul tour, trahir rapporte toujours plus, et deux joueurs qui raisonnent ainsi finissent moins bien lotis que s’ils avaient coopéré. Quand le jeu se répète sans fin connue, coopérer peut devenir rentable si la relation a de bonnes chances de continuer, car une trahison appelle des représailles. Dans un tournoi, les stratégies qui ne trahissent jamais les premières, mais ripostent, réussissent souvent le mieux, même si elles battent rarement leur adversaire. Donnant-donnant, lui, ne le bat jamais.",
      limites: "Les adversaires suivent des règles fixes et ne se parlent pas. Les gains sont des points, pas de l’argent ni de la prison. Dans la réalité, on choisit aussi avec qui jouer, on peut se parler, se promettre, se fâcher ou pardonner, et la confiance compte autant que le calcul.",
      liens: ["c:dilemme-prisonnier", "c:jeux-repetes", "c:equilibre-nash", "q:cooperation"] },

    /* ---------- 8. Jeux de stratégie : concours de beauté, ultimatum, coordination, bien public, poule mouillée, enchère du dollar ---------- */
    { question: "Comment décide-t-on quand le bon choix dépend de ce que les autres vont choisir ?",
      intro: "Six petits jeux, qui se jouent chacun en quelques minutes. Dans le concours de beauté, il faut deviner ce que les autres devinent. Dans l’ultimatum, il faut partager sans se faire refuser. Dans le jeu de coordination, il faut se retrouver sans se parler. Dans le bien public, chacun décide combien verser au pot commun. À la poule mouillée, il faut céder ou foncer. À l’enchère du dollar, il faut savoir s’arrêter. Les autres joueurs sont simulés et suivent des règles fixes, pour que chaque expérience puisse être refaite à l’identique.",
      voir: [
        "<b>Les six boutons du haut</b> : ils choisissent le jeu. Chaque jeu repart de zéro.",
        "<b>Les deux grands chiffres</b> : la manche ou la question en cours, et votre résultat jusque-là.",
        "<b>Le concours de beauté</b> : la règle de 0 à 100 montre les nombres des joueurs simulés en gris, le vôtre en vert et la cible en or.",
        "<b>L’ultimatum</b> : comme proposeur, vous voyez combien de 10 répondants simulés acceptent votre offre. Comme répondant, vous acceptez ou refusez les offres qu’on vous fait.",
        "<b>Le bien public</b> : les barres donnent le versement moyen des trois autres joueurs, manche par manche. Le trait pointillé sépare les manches sans sanctions de celles avec sanctions.",
        "<b>La poule mouillée et l’enchère du dollar</b> : comme au dilemme du prisonnier, la liste « Adversaire » permet de choisir son adversaire pour s’entraîner. Sinon, il reste caché jusqu’à la fin.",
        "<b>À la fin de chaque jeu</b> : un bilan explique ce que la théorie prévoit et ce qu’on observe en général."],
      comment: "lancez une expérience ci-contre, ou choisissez un jeu et jouez. Au concours de beauté, tapez un nombre puis « Jouer ». À l’ultimatum, choisissez votre rôle, puis une offre ou une réponse. Au jeu de coordination, touchez une réponse. Au bien public, touchez votre versement, puis, dès la manche 6, vos sanctions. À la poule mouillée, cédez ou foncez. À l’enchère du dollar, misez ou abandonnez.",
      mots: [
        ["Concours de beauté", "Le nom vient de Keynes (1936), qui comparait la Bourse à un concours où l’on gagne en choisissant le visage que les autres trouveront le plus joli, pas celui qu’on préfère soi-même."],
        ["Niveau de raisonnement", "Le nombre d’étapes « je pense que tu penses que… » qu’un joueur fait avant de choisir. Au niveau 0, il ne pense pas aux autres. Au niveau 1, il suppose que les autres sont de niveau 0, et ainsi de suite."],
        ["Équilibre", "Une situation où personne n’a intérêt à changer seul de choix. Au concours de beauté des deux tiers, le seul équilibre est que tout le monde écrive 0."],
        ["Jeu de l’ultimatum", "Un joueur propose un partage, l’autre accepte ou refuse. S’il refuse, personne ne gagne rien."],
        ["Point focal", "Une réponse qui paraît évidente à tous, et qui permet de s’accorder sans se parler. L’idée vient de Thomas Schelling (1960)."],
        ["Passager clandestin", "Celui qui profite d’un bien public ou d’un effort collectif sans payer sa part. Dans le jeu du bien public, c’est celui qui ne verse rien et touche quand même sa part du pot."],
        ["Engagement", "Une promesse ou une menace rendue impossible ou très coûteuse à retirer, et visible par l’autre. À la poule mouillée, s’engager à foncer pousse l’autre à céder."],
        ["Coût irrécupérable", "Une dépense déjà faite, qu’on ne récupère pas quoi qu’on décide ensuite. En bonne logique, elle ne devrait pas peser sur la décision suivante, mais en pratique elle pèse souvent."]],
      exps: [
        { titre: "Écrire 50 au concours de beauté", pred: {"q": "Vous écrivez 50, le nombre du milieu. La cible des deux tiers de la moyenne sera…", "o": ["nettement en dessous de 50", "proche de 50, à quelques points", "au-dessus de 50"], "c": 0},
          consigne: "Concours de beauté, première manche. Vous écrivez 50.",
          faire: [["click", '[data-sg="beaute"]'], ["set", "sgNum", 50], ["click", "#sgGo"]],
          question: "Pourquoi 50 ne peut-il presque jamais gagner ?",
          reponse: "La moyenne tourne autour de 32, et la cible autour de 21. Même si tout le monde écrivait 100, la cible ne dépasserait pas 67, si bien qu’écrire davantage ne sert à rien. Qui pense que les autres écriront 50 en moyenne vise 33, puis 22 s’il pense que les autres font ce calcul, et ainsi de suite. En laboratoire, la première manche reste pourtant loin de 0, avec une moyenne autour de 37 dans les expériences de Rosemarie Nagel (1995)." },
        { titre: "Offrir très peu à l’ultimatum", pred: {"q": "Vous offrez 1 point sur 10. En moyenne, vous gagnerez…", "o": ["plus qu’en offrant la moitié", "moins qu’en offrant la moitié", "autant qu’en offrant la moitié"], "c": 1},
          consigne: "Ultimatum, vous proposez. Vous offrez 1 point et gardez 9 pour vous.",
          faire: [["click", '[data-sg="ultimatum"]'], ["click", '[data-role="proposeur"]'], ["click", '[data-offre="1"]']],
          question: "Pourquoi garder 9 points rapporte-t-il moins, en moyenne, que garder 5 ?",
          reponse: "Seuls 5 répondants simulés sur 10 acceptent, et votre gain moyen tombe à 4,5 points. En offrant 5, tous acceptent, et vous gagnez 5. Un répondant qui ne pense qu’à son gain accepterait 1 point, mais beaucoup de vrais répondants refusent une offre qu’ils jugent injuste, quitte à tout perdre. Face à ces répondants simulés, l’offre la plus rentable se situe pourtant entre les deux, autour de 4 points. Ces répondants simulés reprennent des ordres de grandeur observés en laboratoire, sans être des mesures." },
        { titre: "Refuser une offre basse à l’ultimatum", pred: {"q": "Vous acceptez une offre de 5, puis vous refusez une offre de 2. Au refus, qui perd le plus de points ?", "o": ["le proposeur, qui perd 8 points", "vous, qui renoncez à 2 points", "personne, les points sont rendus"], "c": 0},
          consigne: "Ultimatum, vous répondez. Vous acceptez l’offre de 5, puis vous refusez l’offre de 2.",
          faire: [["click", '[data-sg="ultimatum"]'], ["click", '[data-role="repondant"]'], ["click", "#sgOui"], ["click", "#sgNon"]],
          question: "Pourquoi refuser une offre basse peut-il avoir du sens ?",
          reponse: "En refusant, vous renoncez à 2 points, mais le proposeur, lui, perd les 8 qu’il voulait garder. Le refus punit le proposeur, à vos frais. Beaucoup de répondants le font devant une offre jugée injuste, et les proposeurs le savent, ce qui les pousse à offrir davantage. Quand la somme en jeu devient très grande, les refus se font toutefois plus rares (Andersen et ses collègues, 2011)." },
        { titre: "Se retrouver sans se parler", pred: {"q": "Vous répondez « face », puis « midi » pour l’heure du rendez-vous. Pour midi, combien de partenaires simulés sur 30 feront pareil ?", "o": ["environ 6, comme au hasard", "environ la moitié", "presque tous les trente"], "c": 1},
          consigne: "Jeu de coordination. Vous répondez « face », puis « midi ».",
          faire: [["click", '[data-sg="coordination"]'], ["click", '[data-opt="1"]'], ["click", '[data-opt="2"]']],
          question: "Pourquoi s’accorde-t-on plus souvent que le hasard ?",
          reponse: "18 partenaires sur 30 ont choisi « face », et 16 ont choisi midi, alors que le hasard en donnerait 6 parmi cinq heures possibles. Certaines réponses paraissent évidentes à tous, comme midi ou la gare, et Thomas Schelling les appelle des points focaux. Les conventions, comme le côté de la route, jouent le même rôle à l’échelle d’un pays." },
        { titre: "Ne rien verser au pot commun", pred: {"q": "Vous ne versez rien pendant les cinq manches sans sanctions. Le versement moyen des trois autres va…", "o": ["baisser de manche en manche", "rester à peu près stable", "monter, pour compenser"], "c": 0},
          consigne: "Bien public. Pendant les cinq manches sans sanctions, vous gardez vos 10 points.",
          faire: [["click", '[data-sg="bienpublic"]'], ["click", '[data-bp="0"]', 5]],
          question: "Que font les autres joueurs face à un passager clandestin ?",
          reponse: "Le versement moyen des trois autres passe de 5,3 points à la première manche à 0,7 à la cinquième. À chaque manche, vous gagnez autant que le joueur B, qui ne verse rien non plus, et plus que A et C, avec 18 points à la première. Mais le pot fond, et votre gain avec lui, jusqu’à 11 points à la cinquième. Le joueur réciproque verse chaque fois un point de moins que ce que les autres ont versé en moyenne à la manche précédente, et tombe de 6 à 0. Le généreux, parti de 10, se décourage et finit à 2. En laboratoire aussi, les versements s’érodent de manche en manche (Ledyard, 1995), en partie parce que beaucoup de joueurs coopèrent à condition que les autres le fassent (Fischbacher, Gächter et Fehr, 2001). Ces joueurs simulés sont une illustration, pas une mesure." },
        { titre: "Quand on peut sanctionner", pred: {"q": "Vous continuez à ne rien verser dans les manches avec sanctions. Sur ces cinq manches, vous gagnerez…", "o": ["plus qu’en y versant 10 à chaque fois", "à peu près autant qu’en y versant 10", "moins qu’en y versant 10 à chaque fois"], "c": 2},
          consigne: "Bien public. Vous ne versez rien pendant toute la partie, et vous ne sanctionnez personne.",
          faire: [["click", '[data-sg="bienpublic"]'], ["click", '[data-bp="0"]', 5], ["click", '[data-bp="0"]'], ["click", "#bpValider"], ["click", '[data-bp="0"]'], ["click", "#bpValider"], ["click", '[data-bp="0"]'], ["click", "#bpValider"], ["click", '[data-bp="0"]'], ["click", "#bpValider"], ["click", '[data-bp="0"]'], ["click", "#bpValider"]],
          question: "Que changent les sanctions, pour vous et pour le groupe ?",
          reponse: "Sur les cinq manches avec sanctions, vous gagnez 48 points, contre 80 si vous y aviez versé 10 à chaque fois. Le joueur C vous retire 6 points à chaque manche, le joueur A souvent 3. Sanctionner coûte à celui qui le fait, et pourtant le versement moyen des autres remonte, de 0,7 à 7,3. Le passager clandestin lui-même, sanctionné, passe de 0 à 4, puis à 8. Un joueur qui ne pense qu’à son gain ne sanctionnerait jamais, puisque cela lui coûte. En laboratoire, quand on peut sanctionner, même à ses frais, les versements remontent nettement (Fehr et Gächter, 2000)." },
        { titre: "Foncer face au têtu", pred: {"q": "Votre adversaire, têtu, fonce à chaque manche. Vous foncez aussi, à chaque manche. Vous finirez avec…", "o": ["un gain de 30 points", "une perte, comme lui", "un point de moins que lui"], "c": 1},
          consigne: "Poule mouillée, sans engagement. Votre adversaire est le têtu. Vous foncez pendant les six manches.",
          faire: [["click", '[data-sg="poule"]'], ["set", "pgAdv", "tetu"], ["check", "pgEng", false], ["click", "#pgF", 6]],
          question: "Pourquoi personne ne gagne-t-il ?",
          reponse: "Chacun perd 4 points par manche, soit 24 points chacun sur la partie. Personne n’a cédé, et c’est la pire issue pour les deux. Face à quelqu’un qui fonce quoi qu’il arrive, céder limite la perte. En cédant à chaque manche, vous auriez gagné 6 points, et lui 30. Le jeu a deux équilibres où chacun joue toujours le même coup, l’un cède et l’autre fonce. Toute la question est de savoir qui cédera." },
        { titre: "S’engager le premier", pred: {"q": "Face à l’imitateur, vous annoncez à chaque manche, avant de jouer et sans retour possible, que vous foncez. Vous gagnerez…", "o": ["30 points, le plus possible", "moins qu’en fonçant sans prévenir", "autant qu’en cédant à chaque fois"], "c": 0},
          consigne: "Poule mouillée, avec engagement. Votre adversaire est l’imitateur. À chaque manche, vous vous engagez à foncer.",
          faire: [["click", '[data-sg="poule"]'], ["set", "pgAdv", "imitateur"], ["check", "pgEng", true], ["click", "#pgE", 6]],
          question: "Pourquoi l’engagement vous fait-il gagner ?",
          reponse: "Vous gagnez 30 points, lui 6. Votre annonce est visible et ne peut plus être retirée, alors il cède, puisque céder lui rapporte 1 point et foncer lui en ferait perdre 4. Sans annonce, foncer à chaque manche vous aurait coûté 15 points, car l’imitateur refait votre dernier coup. Thomas Schelling (1960) a montré que se lier les mains peut donner un avantage, à condition que l’autre le voie et y croie. Face au têtu, qui s’engage avant vous, c’est à vous de céder." },
        { titre: "Miser jusqu’au bout", pred: {"q": "Face à l’obstiné, vous misez jusqu’à ce qu’il abandonne. Pour son billet de 10 points, le vendeur encaissera au total…", "o": ["plus de 30 points", "moins de 10 points", "un peu plus de 10 points"], "c": 0},
          consigne: "Enchère du dollar. Votre adversaire est l’obstiné. Vous relancez jusqu’à ce qu’il abandonne.",
          faire: [["click", '[data-sg="enchere"]'], ["set", "enAdv", "obstine"], ["click", "#enPlus", 12]],
          question: "Qui gagne vraiment à cette enchère ?",
          reponse: "Vous emportez le billet pour 19 points, soit une perte de 9 points. Votre adversaire, lui, paie 18 points pour rien, et le vendeur encaisse 37 points pour un billet qui en vaut 10. À chaque relance, miser 1 point de plus semblait mieux que perdre toute sa mise. Mais les mises déjà engagées sont des coûts irrécupérables. La meilleure défense est de fixer sa limite avant de commencer, ou de ne pas entrer dans le jeu." }],
      retenir: "Quand le bon choix dépend de celui des autres, il faut deviner ce qu’ils vont faire, et ce qu’ils pensent que vous allez faire. La théorie trouve des équilibres, mais les vrais joueurs raisonnent rarement jusqu’au bout, tiennent à l’équité et s’accordent souvent sur une réponse qui saute aux yeux. Des sanctions, même coûteuses pour qui les donne, soutiennent souvent la coopération. Un engagement crédible peut faire céder l’autre, et une mise déjà engagée ne devrait jamais justifier la suivante.",
      limites: "Les joueurs simulés suivent des règles fixes, inspirées d’ordres de grandeur observés en laboratoire, mais ils ne réagissent pas comme de vraies personnes. Les gains sont des points, pas de l’argent. En classe, avec de vrais élèves, les résultats changent d’un groupe à l’autre.",
      liens: ["c:coordination", "c:ultimatum", "c:bien-public", "c:menace-credible", "c:encheres", "q:cooperation"] }
  ];

  /* ---------- Affichage ---------- */
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  function lien(code) {
    const [t, id] = code.split(":"), A = window.OECAPP || {}, ECO = A.ECO || {};
    if (t === "c") { const c = (OEC.concepts || []).find((x) => x.id === id); return c ? `<a href="#c-${id}">Notion · ${c.nom}</a>` : ""; }
    if (t === "q") { const q = (OEC.questions || []).find((x) => x.id === id); return q ? `<a href="#q-${id}">Grande question · ${q.court || q.titre}</a>` : ""; }
    if (t === "eco") return ECO[id] ? `<a href="#eco-${id}">Portrait · ${ECO[id].nom}</a>` : "";
    if (t === "debat") { const d = (OEC.debates || []).find((x) => x.id === id); return d ? `<a href="#controverses" data-debat="${id}">Controverse · ${d.titre}</a>` : ""; }
    if (t === "parcours") { const p = OEC.parcours && OEC.parcours.list.find((x) => x.id === id); return p ? `<a href="#parcours-${id}">Parcours guidé · ${p.titre}</a>` : ""; }
    return "";
  }
  function top(g) {
    return `<div class="lg">
      <div class="lg-head"><p class="eyebrow">La question</p><h3>${g.question}</h3><p class="lg-intro">${g.intro}</p></div>
      <div class="lg-help">
        <details class="lg-box"><summary>Comment lire le simulateur</summary><ul>${g.voir.map((v) => `<li>${v}</li>`).join("")}</ul><p><b>Comment faire :</b> ${g.comment}</p></details>
        <details class="lg-box"><summary>Les mots à connaître</summary><dl>${g.mots.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join("")}</dl></details>
      </div></div>`;
  }
  function end(g) {
    return `<div class="lg-fin">
      <div><p class="eyebrow">À retenir</p><p>${g.retenir}</p></div>
      <div><p class="eyebrow">Ce que le modèle simplifie</p><p>${g.limites}</p></div>
      <div><p class="eyebrow">Pour aller plus loin</p><p class="lg-liens">${g.liens.map(lien).filter(Boolean).join("")}</p></div></div>`;
  }
  function expBody(g, j) {
    const e = g.exps[j];
    return `<p class="lg-et-t"><span>Expérience ${j + 1} sur ${g.exps.length}</span>${e.titre}</p><p class="lg-cons">${e.consigne}</p>
      ${e.pred ? `<div class="lg-pred"><p class="lg-pred-q"><b>Avant de lancer, prédisez :</b> ${e.pred.q}</p><div class="lg-pred-o" role="group" aria-label="Votre prédiction">${e.pred.o.map((o, i) => `<button type="button" class="lg-po" data-po="${i}" aria-pressed="false">${o}</button>`).join("")}</div><p class="lg-pred-res" role="status" hidden></p></div>` : ""}
      <button type="button" class="btn small lg-go">▶ Lancer l’expérience</button>
      <p class="lg-q"><b>Observez :</b> ${e.question}</p>
      <button type="button" class="btn small ghost lg-rep" aria-expanded="false">Voir l’explication</button>
      <div class="lg-r" hidden><p>${e.reponse}</p>${j + 1 < g.exps.length ? `<button type="button" class="btn small ghost lg-next">Expérience suivante →</button>` : `<p class="lg-fin-x">Vous avez fait toutes les expériences. À vous de jouer librement avec les réglages !</p>`}</div>`;
  }
  function mount(body, g) {
    const side = body.querySelector(".side"); if (!side) return;
    const box = document.createElement("div"); box.className = "lg-exp";
    box.innerHTML = `<div class="lg-exp-top"><p class="lg-exp-k">Expériences guidées</p><div class="lg-tabs">${g.exps.map((e, j) => `<button type="button" class="lg-t${j ? "" : " on"}" data-j="${j}" title="${e.titre}">${j + 1}</button>`).join("")}</div></div><div class="lg-exp-b">${expBody(g, 0)}</div>`;
    (side.firstElementChild || side).insertAdjacentElement("afterend", box);
    let j = 0, busy = false, choix = null;
    const pick = (k) => { j = k; choix = null; box.querySelectorAll(".lg-t").forEach((b, i) => b.classList.toggle("on", i === k)); box.querySelector(".lg-exp-b").innerHTML = expBody(g, k); };
    box.addEventListener("click", async (ev) => {
      const t = ev.target.closest(".lg-t"); if (t) { pick(+t.dataset.j); return; }
      const po = ev.target.closest(".lg-po");
      if (po) { choix = +po.dataset.po; box.querySelectorAll(".lg-po").forEach((b) => { b.classList.toggle("on", b === po); b.setAttribute("aria-pressed", String(b === po)); }); const g0 = box.querySelector(".lg-go"); if (g0) g0.focus(); return; }
      if (ev.target.closest(".lg-next")) { pick(j + 1); return; }
      const rep = ev.target.closest(".lg-rep");
      if (rep) { const r = box.querySelector(".lg-r"); r.hidden = !r.hidden; rep.setAttribute("aria-expanded", String(!r.hidden)); rep.textContent = r.hidden ? "Voir l’explication" : "Masquer l’explication"; if (!r.hidden) box.querySelectorAll(".lg-t")[j].classList.add("vu"); return; }
      const go = ev.target.closest(".lg-go"); if (!go || busy) return;
      busy = true; go.disabled = true; go.textContent = "Expérience en cours…";
      /* garder le graphique en vue : sur petit écran, il est au-dessus des expériences */
      const target = window.innerWidth < 900 ? body.querySelector(".stage") : body.querySelector(".lab");
      if (target) { const r = target.getBoundingClientRect(), h = (window.OECAPP && OECAPP.headH) ? OECAPP.headH() : 80; if (r.top < h - 10 || r.top > window.innerHeight * 0.45) window.scrollTo({ top: r.top + window.scrollY - h, behavior: "instant" }); }
      try {
        for (const [k, a, b] of g.exps[j].faire) {
          if (k === "wait") { await wait(a); continue; }
          const el = body.querySelector(k === "click" ? a : "#" + a); if (!el) continue;
          if (k === "set") { el.value = b; el.dispatchEvent(new Event("input", { bubbles: true })); }
          if (k === "check") { el.checked = b; el.dispatchEvent(new Event("change", { bubbles: true })); }
          if (k === "click") { const n = b || 1; for (let i = 0; i < n; i++) { const c = i ? body.querySelector(a) : el; if (!c) break; c.click(); if (n > 1) await wait(140); } }
        }
      } finally {
        busy = false; if (go.isConnected) { go.disabled = false; go.textContent = "↻ Relancer l’expérience"; }
        /* comparer la prédiction au résultat */
        const e = g.exps[j], res = box.querySelector(".lg-pred-res");
        const lc = (x) => x.charAt(0).toLowerCase() + x.slice(1);
        if (e.pred && res) {
          res.hidden = false;
          res.className = "lg-pred-res" + (choix == null ? "" : choix === e.pred.c ? " ok" : " ko");
          res.innerHTML = choix == null ? `Résultat attendu : <b>${lc(e.pred.o[e.pred.c])}</b>. La prochaine fois, essayez de prédire avant de lancer.`
            : choix === e.pred.c ? `Bien vu : <b>${lc(e.pred.o[e.pred.c])}</b>. Lisez l’explication pour vérifier votre raisonnement.`
            : `Pas tout à fait : <b>${lc(e.pred.o[e.pred.c])}</b>. Regardez le graphique, puis l’explication : qu’est-ce qui vous a surpris ?`;
          box.querySelectorAll(".lg-po").forEach((b) => b.classList.toggle("bon", +b.dataset.po === e.pred.c));
        }
      }
    });
  }

  const css = document.createElement("style");
  css.textContent = `
.lg{margin-bottom:16px}
.lg-head{max-width:860px}
.lg-head h3{font:400 clamp(26px, 3.2vw, 36px)/1.12 var(--f-display); margin:6px 0 8px}
.lg-intro{font-size:16.5px; line-height:1.6; color:var(--ink-soft); margin:0 0 14px}
.lg-help{display:grid; grid-template-columns:minmax(0,1.3fr) minmax(0,1fr); gap:12px; align-items:start}
.lg-box{border:1px solid var(--line); border-radius:var(--r); background:var(--card); padding:0 16px}
.lg-box summary{cursor:pointer; padding:12px 0; font-weight:700; font-size:15px}
.lg-box[open] summary{border-bottom:1px solid var(--line); margin-bottom:10px}
.lg-box ul{margin:0 0 10px; padding-left:18px; display:grid; gap:6px; font-size:14.5px; line-height:1.5}
.lg-box > p{font-size:14.5px; margin:0 0 14px}
.lg-box dl{margin:0 0 14px; font-size:14.5px; line-height:1.5}
.lg-box dt{font-weight:700; margin-top:8px} .lg-box dd{margin:2px 0 0; color:var(--ink-soft)}
.lg-exp{border:1.5px solid var(--note); border-radius:var(--r); background:var(--note-soft); padding:14px 16px; display:grid; gap:10px}
.lg-exp-top{display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px}
.lg-exp-k{margin:0; font:600 11px/1 var(--f-engr); letter-spacing:.08em; text-transform:uppercase; color:var(--note)}
.lg-tabs{display:flex; flex-wrap:wrap; gap:6px}
.lg-t{width:44px; height:44px; border-radius:50%; border:1.5px solid var(--note); background:transparent; color:var(--note); font-weight:700; cursor:pointer}
.lg-t.on{background:var(--note); color:var(--paper)}
.lg-t.vu:not(.on)::after{content:"✓"; font-size:11px; margin-left:1px}
.lg-exp-b{display:grid; gap:10px; justify-items:start}
.lg-exp-b p{margin:0}
.lg-et-t{font-weight:700; font-size:17px} .lg-et-t span{display:block; font-weight:600; font-size:12px; color:var(--ink-soft); margin-bottom:2px}
.lg-cons, .lg-q{font-size:14.5px; line-height:1.5}
.lg-r{padding:10px 12px; border-radius:10px; background:var(--card); font-size:14.5px; line-height:1.55; display:grid; gap:10px; justify-items:start}
.lg-r[hidden]{display:none}
.lg-pred{display:grid; gap:8px; width:100%}
.lg-pred-q{font-size:14.5px; line-height:1.5}
.lg-pred-o{display:flex; flex-wrap:wrap; gap:6px}
.lg-po{font:600 13.5px var(--f-body); padding:7px 11px; min-height:44px; border-radius:999px; border:1.5px solid var(--note); background:var(--card); color:var(--ink); cursor:pointer; text-align:left}
.lg-po.on{background:var(--note); color:var(--paper)}
.lg-po.bon:not(.on){border-style:dashed}
.lg-pred-res{font-size:14.5px; line-height:1.5; padding:8px 10px; border-radius:8px; background:var(--card)}
.lg-pred-res.ok{border-left:3px solid var(--note)} .lg-pred-res.ko{border-left:3px solid var(--serial)}
.lg-pred-res[hidden]{display:none}
.lg-fin-x{color:var(--ink-soft); font-size:13.5px}
.lg-fin{display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:14px; margin-top:16px}
.lg-fin > div{padding:14px 16px; border:1px solid var(--line); border-radius:var(--r); background:var(--card)}
.lg-fin p{margin:6px 0 0; font-size:14.5px; line-height:1.55}
.lg-liens{display:grid; gap:6px} .lg-liens a{color:var(--note); font-weight:600; text-decoration:none} .lg-liens a:hover{text-decoration:underline}
@media (max-width: 900px){ .lg-help, .lg-fin{grid-template-columns:minmax(0,1fr)} }
@media print{ .lg-exp{display:none} }`;
  document.head.appendChild(css);

  OEC.labGuide = { list: G, top, end, mount };
})();
