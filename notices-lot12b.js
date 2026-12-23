/* Œconomia — notices longues, lot 12 (b) : chômage */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;
  const arrow = (x1, y1, x2, y2, col = "var(--ink-soft)") => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${col}; stroke-width:1.8"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.4)},${y2 - h * Math.sin(a - 0.4)} ${x2 - h * Math.cos(a + 0.4)},${y2 - h * Math.sin(a + 0.4)}" style="fill:${col}"/>`;
  };
  const box = (x, y, w, h, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + h / 2 - 3}" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">${t}</text><text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle" ${S}>${sub}</text>`;

  /* =====================================================================
     CHÔMAGE
     ===================================================================== */
  /* un village de 1000 habitants de 15 ans et plus */
  const village = fig(210, (() => {
    const X = 20, E = 0.6;
    let s = `<text x="20" y="22" ${T}>Un village de 1000 habitants de 15 ans et plus</text>`;
    s += `<rect x="${X}" y="72" width="${570 * E}" height="44" style="fill:var(--gold)"/><rect x="${X + 570 * E}" y="72" width="${30 * E}" height="44" style="fill:var(--plum)"/><rect x="${X + 600 * E}" y="72" width="${400 * E}" height="44" style="fill:var(--line)"/>`;
    s += `<text x="${X}" y="140" ${T}>570 ont un emploi</text>`;
    s += `<text x="${X + 600 * E}" y="140" text-anchor="end" ${T}>30 au chômage</text>`;
    s += `<text x="${X + 600 * E + 14}" y="140" ${T}>400 sont inactifs</text>`;
    s += `<line x1="${X}" y1="58" x2="${X + 600 * E}" y2="58" style="stroke:var(--ink-soft); stroke-width:1.5"/><line x1="${X}" y1="54" x2="${X}" y2="66" style="stroke:var(--ink-soft); stroke-width:1.5"/><line x1="${X + 600 * E}" y1="54" x2="${X + 600 * E}" y2="66" style="stroke:var(--ink-soft); stroke-width:1.5"/>`;
    s += `<text x="${X + 300 * E}" y="50" text-anchor="middle" ${S}>population active : 600 personnes</text>`;
    s += `<text x="20" y="182" ${T}>Taux de chômage : 30 ÷ 600 = 5 %</text>`;
    return s;
  })(), "Exemple imaginaire. On compare le nombre de chômeurs à la population active, et non à l’ensemble des habitants.", "Barre de 1000 habitants : 570 ont un emploi, 30 sont au chômage et 400 sont inactifs ; le taux de chômage est de 5 % de la population active");

  /* comment une récession fait monter le chômage */
  const boucle = fig(270, (() => {
    let s = `<text x="20" y="22" ${T}>Comment le chômage augmente pendant une crise</text>`;
    s += box(30, 48, 240, 60, "Les clients achètent moins", "ils craignent pour l’avenir", "var(--plum)");
    s += box(370, 48, 240, 60, "Les entreprises vendent moins", "elles produisent moins", "var(--plum)");
    s += box(370, 186, 240, 60, "Elles suppriment des emplois", "ou cessent d’embaucher", "var(--plum)");
    s += box(30, 186, 240, 60, "Des ménages gagnent moins", "ils réduisent leurs dépenses", "var(--plum)");
    s += arrow(272, 78, 366, 78, "var(--plum)") + arrow(490, 110, 490, 182, "var(--plum)") + arrow(368, 216, 274, 216, "var(--plum)") + arrow(150, 184, 150, 112, "var(--plum)");
    return s;
  })(), "Schéma simplifié. Chaque étape entraîne la suivante, et les licenciements d’aujourd’hui peuvent provoquer ceux de demain.", "Schéma en boucle : les clients achètent moins, les entreprises vendent moins, elles suppriment des emplois, des ménages gagnent moins et achètent moins à leur tour");

  OEC.notices["chomage"] = {
    essentiel: [
      "Une personne est au chômage quand elle n’a pas d’emploi, qu’elle en cherche un et qu’elle est prête à commencer rapidement. Un retraité ou une étudiante qui ne cherche pas de travail n’est donc pas au chômage.",
      "Il y a du chômage même quand l’économie va bien, parce qu’il faut du temps pour trouver un poste et que les offres ne correspondent pas toujours aux candidats. Pendant une crise, le chômage augmente fortement, car les entreprises vendent moins et suppriment des emplois.",
      "Perdre son emploi, ce n’est pas seulement perdre un salaire. On peut aussi perdre confiance en soi, voir moins de monde et tomber malade. Et plus le chômage dure, plus il est difficile de retrouver du travail."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : pourquoi cherche-t-on du travail sans en trouver ?", html: `
<p>Un restaurateur se plaint de ne pas trouver de cuisinier. Dans la même rue, une vendeuse envoie des dizaines de candidatures et ne reçoit que des refus. Comment peut-on manquer de travailleurs et manquer de travail au même endroit ?</p>
<p>Cette situation n’a rien d’exceptionnel. Le Bureau international du travail prévoit environ 186 millions de chômeurs dans le monde en 2026, soit près de 5 % des personnes qui travaillent ou qui cherchent un emploi. Pourtant, il y a presque partout des entreprises qui recrutent.</p>
<p>Quand on parle du chômage, les explications se contredisent souvent. Pour certains, les salaires sont trop élevés. Pour d’autres, les entreprises n’ont pas assez de clients. On accuse aussi les machines, les étrangers, les aides sociales ou l’école. Avant de discuter de ces explications, il faut savoir qui est au chômage et comment on le compte.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Qui est au chômage ?</h4>
<p>Dans la vie courante, on dit souvent qu’un chômeur est une personne sans travail. Les statisticiens sont plus précis. Selon la définition internationale, une personne est au <b>chômage</b> si elle remplit trois conditions à la fois. Elle n’a pas d’emploi, elle en cherche un, et elle peut commencer à travailler rapidement.</p>
<p>Un retraité n’a pas d’emploi, mais il n’en cherche pas. Il n’est donc pas au chômage. On dit qu’il est <b>inactif</b>. C’est aussi le cas d’une étudiante qui ne cherche pas de travail, ou d’un père qui s’occupe de ses enfants à plein temps. Le mot est trompeur, car on peut être très occupé sans avoir d’emploi (voir <a href="#c-travail-non-remunere">le travail non rémunéré</a>).</p>
<h4>2. Comment calcule-t-on le taux de chômage ?</h4>
<p>Prenons un village où vivent 1000 personnes de 15 ans et plus. Parmi elles, 570 ont un emploi et 30 en cherchent un. Les 400 autres ne travaillent pas et ne cherchent pas de travail.</p>
<p>Les personnes qui ont un emploi et celles qui en cherchent un forment ensemble la <b>population active</b>. Elle compte ici 600 personnes. Le <b>taux de chômage</b> est la part des chômeurs dans cette population active. On divise 30 par 600, et l’on obtient 5 %.</p>
${village}
<p>Beaucoup de gens pensent qu’un taux de 5 % signifie que 5 habitants sur 100 sont au chômage. Ce n’est pas le cas, puisque les enfants, les retraités et les autres inactifs ne sont pas comptés. Dans notre village, il y a 3 chômeurs pour 100 habitants de 15 ans et plus.</p>
<h4>3. Ce que ce chiffre ne montre pas</h4>
<p>Imaginons maintenant que 10 des 30 chômeurs du village se découragent et arrêtent de chercher. Ils n’ont toujours pas d’emploi, mais ils ne sont plus comptés comme chômeurs. Le taux passe de 5 % à environ 3,4 %. On pourrait croire que la situation s’améliore, alors que personne n’a trouvé de travail.</p>
<p>Le taux de chômage ne dit rien non plus de la qualité des emplois. Une personne qui travaille dix heures par semaine est comptée comme ayant un emploi, même si elle voudrait travailler à plein temps. Dans les pays pauvres, le problème est encore plus visible. Sans allocations de chômage, beaucoup de gens ne peuvent pas se permettre d’attendre un bon poste. Ils vendent quelques produits dans la rue ou travaillent à la journée. Le taux de chômage peut donc être faible dans un pays où beaucoup de gens vivent très mal de leur travail.</p>
<p>Il faut enfin vérifier comment le chiffre a été obtenu. En Suisse, le taux publié chaque mois compte les personnes inscrites dans un office régional de placement. Il était de 2,8 % en moyenne en 2025. Avec la définition internationale, qui tient aussi compte des personnes non inscrites, on arrive à près de 5 %. Pour comparer deux pays, il faut donc utiliser la même définition.</p>
<h4>4. Pourquoi y a-t-il du chômage même quand tout va bien ?</h4>
<p><b>Il faut du temps pour trouver un emploi.</b> Un étudiant termine ses études, une employée quitte une entreprise, un couple déménage dans une autre ville. Chacun doit lire des annonces, envoyer des candidatures et passer des entretiens. L’employeur a lui aussi besoin de temps pour choisir. Pendant ces semaines ou ces mois, la personne est au chômage, même s’il existe un poste pour elle. On parle de <b>chômage frictionnel</b>.</p>
<p><b>Les postes ne correspondent pas toujours aux candidats.</b> Quand une mine ferme, un hôpital situé à 200 kilomètres peut manquer d’infirmiers. Mais un mineur ne devient pas infirmier en quelques semaines, et il n’a pas forcément envie de quitter la région où vit sa famille. Il faut du temps, de l’argent et une formation pour passer d’un métier à l’autre. Ce <b>chômage structurel</b> dure souvent beaucoup plus longtemps.</p>
<p>Ces deux formes de chômage expliquent pourquoi le taux ne tombe jamais à zéro (voir <a href="#c-taux-naturel">le taux de chômage naturel</a>). Elles expliquent aussi pourquoi notre restaurateur cherche un cuisinier pendant que la vendeuse cherche un emploi.</p>
<h4>5. Pourquoi le chômage augmente-t-il pendant les crises ?</h4>
<p>Supposons que les habitants d’un pays s’inquiètent pour l’avenir. Ils reportent l’achat d’une voiture, vont moins au restaurant et mettent de l’argent de côté. Les garages et les restaurants ont moins de clients. Ils arrêtent d’embaucher, puis licencient une partie de leur personnel. Les personnes licenciées dépensent moins à leur tour, et d’autres entreprises perdent des clients.</p>
${boucle}
<p>On parle de <b>chômage conjoncturel</b>, car il dépend de la situation de l’économie à un moment donné. L’économiste britannique John Maynard <a href="#eco-keynes">Keynes</a> a insisté sur ce point dans les années 1930. Dans une telle situation, une personne peut être compétente, motivée et prête à gagner moins, et ne rien trouver quand même. Le problème ne vient pas d’elle, mais du manque de clients dans les entreprises (voir <a href="#c-demande-effective">la demande effective</a>).</p>
<h4>6. Suffirait-il de baisser les salaires ?</h4>
<p>Quand un magasin n’arrive pas à vendre un produit, il baisse son prix. Certains économistes appliquent le même raisonnement au travail. Si un employé coûte moins cher, les entreprises peuvent en embaucher davantage. Selon eux, une partie du chômage vient donc de salaires ou de cotisations trop élevés, surtout pour les personnes peu qualifiées.</p>
<p>Mais un salaire n’est pas un prix comme un autre, car il est aussi le revenu de quelqu’un. Si toutes les entreprises baissent les salaires en même temps, leurs clients ont moins d’argent à dépenser, et elles risquent de vendre encore moins. Les deux effets existent. Le résultat dépend du pays, du métier et du moment, et c’est pourquoi le sujet reste discuté (voir <a href="#vq-salaire-minimum">le salaire minimum</a>).</p>
<h4>7. Que peut faire un État ?</h4>
<p>Il n’y a pas de solution unique, parce qu’il n’y a pas un seul chômage.</p>
<ul>
<li>Si les entreprises manquent de clients, l’État peut dépenser davantage ou baisser les impôts, et la banque centrale peut baisser les taux d’intérêt. C’est ce que l’on appelle une relance (voir <a href="#c-multiplicateur">le multiplicateur</a>).</li>
<li>Si les candidats n’ont pas les compétences demandées, il peut financer des formations ou aider les gens à déménager.</li>
<li>S’il leur faut trop de temps pour trouver un poste, il peut améliorer les services qui mettent en relation les candidats et les employeurs.</li>
</ul>
<p>Chaque solution a ses limites. Une relance coûte cher, et elle risque surtout de faire monter les prix si les entreprises produisent déjà autant qu’elles le peuvent (voir <a href="#c-courbe-phillips">la courbe de Phillips</a>). Une formation demande du temps, et elle ne sert à rien si personne n’embauche ensuite. Avant de choisir, il faut donc savoir de quel chômage on parle.</p>
<p class="ex-revoir">Pour aller plus loin : <a href="#q-chomage">le dossier « Pourquoi y a-t-il du chômage ? »</a>. Fiche méthode : <a href="#methode-proportions">Parts, moyennes et médianes</a></p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Chaque mois, des millions de personnes changent de situation</h4>
<p>Quand le nombre d’emplois augmente un peu, on pourrait croire que presque rien n’a bougé. C’est tout le contraire. En 2024, les entreprises et les administrations américaines ont procédé à environ 65 millions d’embauches. La même année, environ 63 millions de contrats ont pris fin, parce que la personne avait démissionné, été licenciée ou pris sa retraite.</p>
<p>Les chômeurs ne forment donc pas un groupe fixe. Beaucoup retrouvent un emploi en quelques semaines, pendant que d’autres perdent le leur. Le problème le plus grave concerne ceux qui restent au chômage pendant des mois ou des années.</p>
<h4>Perdre son emploi peut coûter cher pendant vingt ans</h4>
<p>On pourrait penser que tout rentre dans l’ordre dès que l’on retrouve du travail. Steven Davis et Till von Wachter ont voulu le vérifier. Ils ont suivi des salariés américains qui avaient perdu un emploi stable lors d’un licenciement collectif. Beaucoup ont retrouvé un poste moins bien payé, et l’écart ne s’est réduit que très lentement.</p>
<p>Les chercheurs ont additionné ce que des hommes avaient perdu en vingt ans. Quand le licenciement avait lieu alors que le chômage était inférieur à 6 %, la perte représentait environ 1,4 année de salaire. Quand il avait lieu en pleine crise, avec un taux de chômage de plus de 8 %, elle atteignait 2,8 années. Deux personnes aussi compétentes l’une que l’autre peuvent donc avoir des parcours très différents, selon le moment où elles perdent leur emploi.</p>
<h4>Les allocations prolongent-elles le chômage ?</h4>
<p>Les économistes ont comparé des personnes très semblables, dont certaines avaient droit à des allocations pendant plus longtemps que d’autres. En général, celles qui y ont droit plus longtemps mettent aussi plus de temps à reprendre un emploi. L’importance de cet effet varie beaucoup d’une étude à l’autre.</p>
<p>Faut-il en conclure que les allocations sont mauvaises ? Pas forcément. Elles permettent de payer son loyer et de ne pas accepter n’importe quel poste. De plus, elles aident les ménages à continuer leurs achats pendant une crise, ce qui soutient les entreprises. La question est donc de trouver une durée qui protège les gens sans trop retarder leur retour à l’emploi.</p>` }
    ],
    cas: [
      { titre: "Marienthal, le village où presque tout le monde avait perdu son travail", html: `
<p>Au début des années 1930, Marienthal est un village autrichien de près de 1500 habitants, situé non loin de Vienne. Presque tout le monde y dépend d’une usine textile. Elle ferme à partir de l’été 1929. À la fin de 1931, dans 367 familles sur 478, plus personne n’a d’emploi.</p>
<p>Une équipe de chercheurs s’installe alors dans le village, avec Marie Jahoda, Paul Lazarsfeld et Hans Zeisel. Ils veulent comprendre ce que le chômage change dans la vie de tous les jours. On pourrait imaginer que les habitants profitent de leur temps libre pour lire ou voir leurs amis. C’est l’inverse qui se produit. En deux ans, le nombre de livres empruntés à la bibliothèque baisse de moitié, alors que l’emprunt est devenu gratuit. Les habitants lisent moins les journaux et participent moins à la vie politique.</p>
<p>Les chercheurs observent aussi la rue principale depuis une fenêtre, une montre à la main. Les hommes marchent lentement et s’arrêtent sans cesse. Sur cent hommes, quatre-vingt-huit ne portent pas de montre, car ils n’ont plus d’heure à respecter. Les femmes marchent plus vite. Beaucoup ont perdu leur emploi elles aussi, mais elles doivent encore s’occuper de la maison et des enfants.</p>
<p>Le livre tiré de cette enquête paraît en 1933. Il montre qu’un emploi n’apporte pas seulement un salaire. Il organise aussi les journées, permet de rencontrer d’autres personnes et donne le sentiment d’être utile.</p>` },
      { titre: "En 2020, l’Allemagne et les États-Unis ne protègent pas les salariés de la même façon", html: `
<p>Au printemps 2020, la pandémie oblige des milliers d’entreprises à fermer pendant plusieurs semaines. Partout, la même question se pose. Que faire des salariés qui n’ont plus de travail ?</p>
<p>Aux États-Unis, beaucoup d’entreprises se séparent de leur personnel, et l’État verse des allocations plus élevées aux chômeurs. Le taux de chômage passe de 4,4 % en mars à 14,8 % en avril. En un mois, plus de 20 millions d’emplois disparaissent.</p>
<p>L’Allemagne utilise surtout le <b>chômage partiel</b>, appelé <i>Kurzarbeit</i>. L’entreprise réduit les heures de travail, parfois jusqu’à zéro, mais elle garde ses salariés. L’État remplace une partie du salaire perdu. En avril 2020, près de 6 millions de personnes sont dans cette situation. Sur l’ensemble de l’année, le taux de chômage n’augmente que de 3,2 % à 3,9 %.</p>
<p>Quel système est le meilleur ? En Allemagne, les salariés ont gardé leur contrat et ont pu reprendre rapidement leur travail. Aux États-Unis, le choc a été beaucoup plus brutal, mais le chômage est redescendu à 3,7 % dès 2022. Le chômage partiel a aussi un inconvénient. S’il dure trop longtemps, il maintient des emplois dans des entreprises qui n’ont plus d’avenir, alors que d’autres cherchent du personnel.</p>` },
      { titre: "L’Espagne, de 8 % à 26 % de chômage en quelques années", html: `
<p>Avant la crise de 2008, l’Espagne semble avoir presque résolu son problème de chômage. Le taux est descendu à environ 8 %, à peu près comme en France. On construit alors énormément de logements, et ce secteur emploie beaucoup de monde. Quand les prix de l’immobilier s’effondrent, les chantiers s’arrêtent. En 2013, le taux de chômage atteint 26,1 %. Chez les moins de 25 ans qui travaillent ou qui cherchent un emploi, il dépasse 55 %.</p>
<p>Pourquoi la hausse a-t-elle été beaucoup plus forte qu’en France ? La construction n’explique pas tout. En Espagne, de nombreux salariés avaient un contrat temporaire. Quand la crise est arrivée, il suffisait de ne pas renouveler ces contrats. Les salariés permanents étaient bien protégés, et ce sont donc surtout les jeunes et les nouveaux arrivés qui ont perdu leur emploi. Selon une étude de quatre économistes, dont Samuel Bentolila et Pierre Cahuc, environ 40 % de la hausse aurait pu être évitée avec les règles françaises.</p>
<p>À la fin de 2021, une réforme limite le recours aux contrats temporaires. Ils concernaient plus d’un quart des salariés en 2019, et ils n’en concernent plus que 15 % environ en 2025. Le taux de chômage est descendu à 10,5 % cette année-là. Il reste l’un des plus élevés d’Europe. De plus, il est difficile de savoir ce qui vient de la réforme et ce qui vient de la bonne santé de l’économie.</p>` }
    ],
    objections: `
<h4>1. Les machines vont-elles supprimer tous les emplois ?</h4>
<p>Cette crainte est ancienne. Au début du XIXe siècle, des ouvriers anglais, les luddites, détruisaient déjà des machines textiles qui menaçaient leur travail. Depuis, les machines ont fait disparaître d’innombrables métiers, et pourtant le chômage n’a pas augmenté sans fin.</p>
<p>De nouveaux métiers sont en effet apparus. Selon une étude de David Autor et de ses collègues, la majorité des Américains travaillent aujourd’hui dans des spécialités qui n’existaient pas en 1940. Une machine peut aussi faire baisser le prix d’un produit, et les clients dépensent alors ailleurs l’argent économisé.</p>
<p>Cela ne veut pas dire que tout se passe bien pour tout le monde. La personne qui perd son emploi n’est pas toujours celle qui obtient le nouveau. De plus, rien ne garantit que l’intelligence artificielle aura les mêmes effets que les machines du passé (voir <a href="#q-ia-emploi">le dossier sur l’intelligence artificielle et l’emploi</a>).</p>
<h4>2. Les immigrés prennent-ils le travail des autres ?</h4>
<p>Le raisonnement paraît simple. S’il y a un nombre fixe d’emplois, chaque nouvel arrivant prend la place de quelqu’un. Mais ce nombre n’est pas fixe. Les nouveaux habitants se logent, mangent et s’habillent, et leurs dépenses créent aussi du travail.</p>
<p>L’économiste David Card a étudié un cas célèbre. En 1980, des dizaines de milliers de Cubains s’installent à Miami en quelques mois, et le nombre de travailleurs de la ville augmente de 7 %. Card ne trouve presque aucun effet sur le chômage ou sur les salaires des travailleurs peu qualifiés. En 2017, George Borjas a repris les données et conclut au contraire que les salaires des personnes sans diplôme ont nettement baissé. D’autres chercheurs contestent sa méthode. La discussion porte donc surtout sur les salaires de certains groupes, et beaucoup moins sur un effet général sur le chômage.</p>
<h4>3. Quand on veut travailler, trouve-t-on toujours ?</h4>
<p>On entend souvent que les chômeurs n’ont qu’à accepter les postes disponibles. Il arrive que des offres restent sans candidat, et certaines personnes cherchent moins activement que d’autres. Mais il faut comparer le nombre de chômeurs au nombre de postes.</p>
<p>Aux États-Unis, en juillet 2009, il y avait plus de six chômeurs pour chaque emploi à pourvoir. Même si tous les postes avaient été occupés le lendemain, cinq chômeurs sur six seraient restés sans travail. À la fin de 2022, il y avait au contraire deux postes pour chaque chômeur. Les gens n’étaient pas devenus plus courageux entre-temps. C’est la situation de l’économie qui avait changé.</p>
<h4>4. Peut-on partager le travail ?</h4>
<p>Si chacun travaille un peu moins, les entreprises pourraient embaucher ceux qui n’ont pas d’emploi. C’est l’une des idées qui ont conduit la France à réduire la durée légale du travail de 39 à 35 heures par semaine, avec deux lois votées en 1998 et en 2000.</p>
<p>Selon une évaluation menée par des économistes du ministère du Travail, près de 350 000 emplois ont été créés entre 1998 et 2002. Mais les entreprises concernées ont aussi payé moins de cotisations. D’autres chercheurs estiment donc que la réduction du temps de travail n’explique pas ce résultat. Ils rappellent aussi que l’on ne peut pas toujours remplacer les heures d’un ingénieur ou d’un boulanger par celles d’une autre personne.</p>`,
    ecoles: `
<p><b>Les classiques et les néoclassiques</b>, comme Arthur Pigou, pensent que le chômage durable vient surtout de salaires trop élevés ou de règles trop rigides. Si les salaires peuvent s’ajuster, les entreprises finissent selon eux par embaucher.</p>
<p><b>Karl <a href="#eco-marx">Marx</a></b> voit dans les chômeurs une « armée de réserve » utile aux employeurs. Un salarié hésite à demander une augmentation quand il sait que d’autres attendent sa place.</p>
<p><b>John Maynard <a href="#eco-keynes">Keynes</a></b> répond aux classiques que les entreprises n’embauchent pas si elles n’ont pas de clients, même quand les salaires baissent. Pour lui, l’État doit alors soutenir les dépenses.</p>
<p><b>Milton <a href="#eco-friedman">Friedman</a></b> et Edmund Phelps estiment qu’il existe un taux de chômage dit « naturel ». Une relance peut faire descendre le chômage en dessous pendant quelque temps, mais les prix augmentent alors de plus en plus vite.</p>
<p><b>Peter Diamond, Dale Mortensen et Christopher Pissarides</b>, prix Nobel en 2010, étudient la manière dont les candidats et les employeurs se rencontrent. Ils expliquent pourquoi il peut y avoir en même temps des chômeurs et des postes libres.</p>
<p><b>Amartya <a href="#eco-sen">Sen</a></b> rappelle que le chômage ne se résume pas à une perte d’argent. Même avec une allocation, une personne sans emploi peut perdre sa confiance, ses contacts et une partie de sa liberté.</p>
<p><b>Stephanie <a href="#eco-kelton">Kelton</a></b> et la théorie monétaire moderne proposent que l’État offre un emploi à toute personne qui en cherche un. Leurs critiques craignent un coût élevé et des emplois peu utiles.</p>`,
    source: {
      titre: "John Maynard Keynes et Hubert Henderson, Can Lloyd George Do It?, 1929, chapitre 2 (notre traduction)",
      texte: "La politique des libéraux relève du simple bon sens. Les conservateurs croient qu’une loi de la nature empêche les hommes d’avoir un emploi, qu’il est « imprudent » d’employer des hommes, et qu’il est financièrement « sain » de maintenir un dixième de la population dans l’oisiveté pendant une durée indéfinie. C’est follement improbable.",
      notes: `
<p><b>Pourquoi ce texte a-t-il été écrit ?</b> Nous sommes en mai 1929, quelques mois avant la grande crise. Le Royaume-Uni connaît déjà un chômage élevé depuis des années. Pendant la campagne électorale, le parti libéral de David Lloyd George promet de construire des routes, des logements et des lignes de téléphone pour créer des emplois. Keynes et Henderson écrivent une brochure pour défendre ce programme.</p>
<p><b>Que répondent leurs adversaires ?</b> Pour le gouvernement conservateur, l’argent emprunté par l’État manquera aux entreprises privées. Les emplois créés d’un côté seraient alors perdus de l’autre. Selon cette vision, la prudence consiste à ne rien dépenser de plus.</p>
<p><b>Où est l’argument ?</b> Keynes et Henderson retournent le mot « imprudent ». Des ouvriers sans travail pourraient construire des logements dont le pays a besoin. Pour eux, ce qui coûte cher, c’est de les laisser sans rien faire. Il s’agit d’un texte de campagne, qui cherche à convaincre et qui simplifie la position adverse. Les libéraux perdent d’ailleurs l’élection.</p>`
    },
    quiz: [
      { q: "Laquelle de ces personnes est au chômage selon la définition internationale ?",
        o: ["Un retraité qui n’a plus d’emploi depuis deux ans", "Une étudiante qui se consacre à ses examens", "Une vendeuse licenciée qui passe des entretiens", "Un serveur qui voudrait travailler plus d’heures"], c: 2,
        e: "Elle n’a pas d’emploi, elle en cherche un et elle peut commencer rapidement. Le retraité et l’étudiante ne cherchent pas de travail. Le serveur a déjà un emploi, même s’il aimerait travailler davantage." },
      { q: "Dans une ville, 9000 personnes ont un emploi et 1000 sont au chômage. Quel est le taux de chômage ?",
        o: ["Environ 1 %", "10 %", "Environ 11 %", "90 %"], c: 1,
        e: "La population active compte 9000 + 1000 = 10 000 personnes. On divise 1000 par 10 000, ce qui donne 10 %. Si l’on divise par 9000, on oublie de compter les chômeurs dans la population active." },
      { q: "Des chômeurs découragés arrêtent de chercher un emploi. Que devient le taux de chômage ?",
        o: ["Il baisse, alors que personne n’a trouvé de travail", "Il monte, car ces personnes restent sans emploi", "Il ne change pas, car le nombre d’emplois est le même", "Il devient impossible à calculer pendant un an"], c: 0,
        e: "Une personne qui ne cherche plus d’emploi est comptée comme inactive. Le taux baisse donc, même si la situation ne s’est pas améliorée." },
      { q: "Pourquoi une baisse générale des salaires peut-elle ne pas réduire le chômage ?",
        o: ["Parce que les machines coûtent toujours moins cher", "Parce que les entreprises n’ont pas le droit d’embaucher", "Parce que les chômeurs perdent alors leurs allocations", "Parce que les salariés sont aussi les clients des entreprises"], c: 3,
        e: "Si tous les salaires baissent en même temps, les ménages dépensent moins. Les entreprises paient moins leurs salariés, mais elles vendent moins aussi." },
      { q: "Qu’ont observé les chercheurs à Marienthal après la fermeture de l’usine ?",
        o: ["Les habitants lisaient plus, car ils avaient du temps", "Les habitants lisaient moins, malgré leur temps libre", "Les habitants avaient presque tous quitté le village", "Les habitants avaient vite retrouvé un autre emploi"], c: 1,
        e: "Le nombre de livres empruntés a baissé de moitié en deux ans. Le chômage avait aussi fait perdre aux habitants leur rythme et une partie de leur envie d’agir." }
    ],
    transfert: { q: "Une région perd sa seule usine automobile. Dans la même région, les hôpitaux n’arrivent pas à recruter d’infirmiers. Quelle mesure répond le mieux à ce chômage ?",
      o: ["Baisser les taux d’intérêt dans tout le pays", "Attendre que les ventes de voitures repartent", "Former des ouvriers licenciés à d’autres métiers", "Publier plus souvent les annonces des hôpitaux"], c: 2,
      e: "Il y a des postes, mais ils demandent d’autres compétences. C’est un chômage structurel. Une formation prend du temps et ne convient pas à tout le monde, mais elle s’attaque à la cause du problème. Une annonce de plus ne transforme pas un ouvrier en infirmier." },
    ouverte: {
      q: "Faut-il verser des allocations élevées et longues aux personnes qui perdent leur emploi ?",
      r: "Plusieurs arguments vont dans ce sens. Une personne qui perd son emploi n’en est souvent pas responsable, surtout pendant une crise. L’allocation lui permet de payer son loyer et de chercher un poste qui correspond à ses compétences. Elle soutient aussi les magasins et les entreprises, puisque les chômeurs continuent d’acheter. D’autres arguments invitent à fixer des limites. En général, les personnes qui ont droit à des allocations plus longtemps mettent plus de temps à reprendre un emploi. Or, plus le chômage dure, plus il devient difficile d’être embauché. Il faut aussi payer ces allocations, le plus souvent avec des cotisations sur les salaires. On peut chercher un équilibre, par exemple en versant des allocations pendant plus longtemps quand les emplois sont rares, ou en les accompagnant d’une formation. La réponse dépend des faits, mais aussi de la part du risque que l’on veut partager entre tous."
    },
    lectures: [
      ["Accessible", "Paul Lazarsfeld, Marie Jahoda et Hans Zeisel, Les Chômeurs de Marienthal, Éditions de Minuit, 1981 (édition originale 1933)."],
      ["Accessible", "John Maynard Keynes et Hubert Henderson, Can Lloyd George Do It?, 1929, brochure courte."],
      ["Intermédiaire", "Bureau international du travail, Employment and Social Trends 2026, janvier 2026."],
      ["Recherche", "Steven Davis et Till von Wachter, « Recessions and the Costs of Job Loss », Brookings Papers on Economic Activity, 2011."],
      ["Recherche", "Johannes Schmieder et Till von Wachter, « The Effects of Unemployment Insurance Benefits: New Evidence and Interpretation », Annual Review of Economics, 2016."],
      ["Recherche", "David Card, « The Impact of the Mariel Boatlift on the Miami Labor Market », Industrial and Labor Relations Review, 1990 ; George Borjas, « The Wage Impact of the Marielitos: A Reappraisal », ILR Review, 2017."],
      ["Recherche", "Samuel Bentolila, Pierre Cahuc, Juan Dolado et Thomas Le Barbanchon, « Two-Tier Labour Markets in the Great Recession: France versus Spain », Economic Journal, 2012."],
      ["Recherche", "David Autor, Caroline Chin, Anna Salomons et Bryan Seegmiller, « New Frontiers: The Origins and Content of New Work, 1940-2018 », Quarterly Journal of Economics, 2024."]
    ],
    decouvrir: {
      questions: [
        { q: "Un village compte 570 personnes avec un emploi, 30 chômeurs et 400 inactifs. Quel est le taux de chômage ?",
          o: ["3 %, soit 30 sur 1000", "5 %, soit 30 sur 600", "7,5 %, soit 30 sur 400", "43 %, soit 430 sur 1000"], c: 1,
          e: "On compare les chômeurs à la population active, c’est-à-dire aux personnes qui ont un emploi ou qui en cherchent un. Cela fait 570 + 30 = 600 personnes." },
        { q: "Pourquoi le chômage augmente-t-il pendant une crise ?",
          o: ["Parce que les gens préfèrent alors rester chez eux", "Parce que les entreprises ont alors trop de clients", "Parce que les entreprises vendent moins et licencient", "Parce que l’État interdit alors les nouveaux contrats"], c: 2,
          e: "Quand les clients achètent moins, les entreprises ont besoin de moins de personnel. Les personnes licenciées dépensent moins à leur tour, ce qui touche d’autres entreprises." }
      ],
      duree: 5,
      html: `
<h3>Qui est vraiment au chômage ?</h3>
<p>Paul est retraité. Lina prépare ses examens. Marc a perdu son emploi de vendeur le mois dernier et envoie des candidatures tous les jours. Aucun des trois ne travaille, mais seul Marc est au chômage.</p>
<p>En effet, pour être compté comme chômeur, il faut remplir trois conditions. Il faut être sans emploi, en chercher un et pouvoir commencer rapidement. Paul et Lina ne cherchent pas de travail. On dit qu’ils sont inactifs, même si Lina a des journées bien remplies.</p>
<h3>Que veut dire un taux de chômage de 5 % ?</h3>
<p>Prenons un village de 1000 habitants de 15 ans et plus. Il y a 570 personnes qui travaillent, 30 qui cherchent un emploi et 400 inactifs. Pour calculer le <b>taux de chômage</b>, on laisse les inactifs de côté. On compare les 30 chômeurs aux 600 personnes qui travaillent ou qui cherchent un emploi. Le taux est donc de 5 %.</p>
${village}
<p>Ce chiffre est utile, mais il peut tromper. Si 10 chômeurs se découragent et arrêtent de chercher, ils ne sont plus comptés. Le taux baisse, alors que personne n’a trouvé de travail.</p>
<h3>Pourquoi y a-t-il du chômage ?</h3>
<p>Même quand tout va bien, il faut du temps pour trouver un poste. Marc doit repérer les annonces, écrire ses candidatures et passer des entretiens. Il se peut aussi que les entreprises de sa région cherchent des infirmiers ou des informaticiens. Pour occuper ces postes, il devrait d’abord suivre une formation.</p>
<p>Pendant une crise, le problème est différent. Les gens achètent moins, et les entreprises n’ont plus besoin d’autant de personnel. Elles licencient. Les personnes licenciées dépensent moins à leur tour, et d’autres entreprises perdent des clients. Marc peut alors faire tous les efforts possibles sans rien trouver, parce qu’il y a beaucoup plus de candidats que de postes.</p>
<h3>Qu’est-ce que l’on perd avec son emploi ?</h3>
<p>On perd d’abord un salaire, que les allocations ne remplacent qu’en partie et pour un temps limité. Mais on perd aussi des collègues, des horaires et le sentiment d’être utile. Dans les années 1930, des chercheurs se sont installés dans un village autrichien dont l’usine avait fermé. Les habitants avaient beaucoup de temps libre, et pourtant ils lisaient deux fois moins de livres qu’avant.</p>
<h3>À retenir</h3>
<p>Être au chômage, c’est ne pas avoir d’emploi, en chercher un et pouvoir commencer rapidement. Pour réduire le chômage, il faut d’abord savoir d’où il vient. Une formation aide quand les compétences manquent, mais elle ne suffit pas quand les entreprises n’embauchent plus.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Un restaurateur cherche un cuisinier, sa voisine cherche un emploi, et aucun des deux ne trouve.",
      raisonnement: "Sept questions, du calcul du taux de chômage aux solutions possibles.",
      preuves: "Les embauches et les départs, le coût d’un licenciement, l’effet des allocations.",
      cas: "Marienthal en 1931, l’Allemagne et les États-Unis en 2020, l’Espagne après 2008.",
      objections: "Les machines, l’immigration, les postes vacants et le partage du travail.",
      ecoles: "Pigou, Marx, Keynes, Friedman, Diamond, Sen et Kelton.",
      source: "En 1929, Keynes et Henderson défendent un programme de grands travaux.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Huit lectures classées par niveau."
    }
  };
})();
