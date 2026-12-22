// French content overlay. Lists mirror the order of lib/content.js and carry
// only the translatable fields; case studies are keyed by slug. Structural
// data (slugs, stacks, images, links) lives once, in lib/content.js.

const fr = {
  values: [
    { title: 'Pas de chargé de compte', description: 'Vous parlez aux ingénieurs qui écrivent le code.' },
    { title: 'Documenté', description: 'Chaque mission livre une architecture documentée et un runbook.' },
    { title: 'Joignable après le lancement', description: 'Un ingénieur reste joignable après la mise en ligne, sans renvoi vers une file de support.' },
  ],

  // Roles and one-line summaries; names, links and photos come from lib/content.js.
  team: [
    { role: 'Fondateur et Tech Lead', line: 'Cadre et dirige chaque mission THODZ ; titulaire d’un master en cryptographie et sécurité de l’information.' },
    { role: 'Cofondateur et Lead Engineer mobile', line: 'Dirige l’architecture mobile et les fonctionnalités clés, et publie nos packages Flutter sur pub.dev.' },
    { role: 'Responsable des opérations commerciales et développeur blockchain', line: 'Dirige les opérations depuis 2024 et construit des systèmes blockchain respectueux de la vie privée, en Rust et en Move.' },
    { role: 'Lead backend et DevOps', line: 'Dirige le backend et le DevOps, et a participé à la livraison de THODZ Drop.' },
    { role: 'Responsable des opérations de sécurité' },
    { role: 'Data analyst et spécialiste IA', line: 'Vision par ordinateur et données chez THODZ depuis 2022.' },
    { role: 'Développeur full-stack', line: 'A construit DentiDZ, la plateforme de triage du chirurgien et la plateforme des centres de formation.' },
  ],

  engagements: [
    { name: 'Périmètre fixe', line: 'Un périmètre écrit et un prix, réalisés en sprints avec une démo après chacun.' },
    { name: 'Équipe dédiée', line: 'Des ingénieurs et des designers qui travaillent uniquement sur votre produit.' },
    { name: 'Extension d’équipe', line: 'Nos ingénieurs rejoignent votre équipe et travaillent dans vos outils.' },
    { name: 'Forfait mensuel', line: 'Un volume d’heures chaque mois pour les évolutions, les correctifs et le support.' },
  ],

  faq: [
    { q: 'Comment démarre un projet ?', a: 'Par un appel découverte gratuit, puis un périmètre, une équipe et un devis écrits.' },
    { q: 'Combien coûte un projet ?', a: 'Les projets commencent à partir de 200 $. Paiement par carte, PayPal ou virement bancaire.' },
    { q: 'À qui appartient ce que vous développez ?', a: 'L’hébergement, les domaines et les comptes sont à vous ; la propriété du code dépend du mode de collaboration. NDA sur demande.' },
    { q: 'En combien de temps répondez-vous ?', a: 'Dans l’heure en heures ouvrées, et toujours sous 24 heures.' },
    { q: 'Que se passe-t-il après le lancement ?', a: 'Le premier mois de support est offert, puis il est à moitié prix.' },
  ],

  timeline: [
    { title: 'Un appel découverte gratuit.', text: 'Nous faisons le point sur ce que vous voulez faire développer.' },
    { title: 'Un périmètre, une équipe et un devis écrits.', text: 'Vous savez ce qui sera construit, par qui, et à quel prix.' },
    { title: 'Nous développons en sprints.', text: 'Le travail avance en sprints, avec des démos régulières en cours de route.' },
    { title: 'Nous mettons en ligne.', text: 'Le projet est lancé, et l’hébergement, les domaines et les comptes restent à vous.' },
    { title: 'Un support continu.', text: 'Le premier mois de support est offert. Les mois suivants, le support bénéficie de 50 % de remise.' },
  ],

  // Package names and links are not translated; only the line under each.
  openSource: [
    { line: 'Retient le défilement, les onglets et les pages d’un redémarrage à l’autre.' },
    { line: 'L’effet de pression Material 3 Expressive sur n’importe quel widget.' },
    { line: 'Des toasts construits à partir de données REST et WebSocket.' },
    { line: 'Garde les brouillons de formulaire quand l’application est fermée de force.' },
    { line: 'Dates de l’hégire, en arabe ou en anglais.' },
    { line: 'Génère des fonctionnalités Clean Architecture et BLoC.' },
    { line: 'Détecte les problèmes de configuration Android et iOS.' },
    { line: 'Sélectionne les tests concernés par une branche.' },
    { line: 'Repère les fuites de mémoire sur l’appareil.' },
    { line: 'Reprend les opérations dont l’issue est incertaine.' },
    { line: 'Regroupe sans risque les invalidations par clé.' },
    { line: 'Un parcours d’autorisation des notifications, testable.' },
  ],

  servicePages: {
    'web-development': {
      metaTitle: 'Agence de développement web à Alger',
      metaDescription: 'Agence de développement web à Alger : front-ends React et Next.js sur des API PostgreSQL, conçus pour être repris par votre équipe. Réservez un appel.',
      title: 'Développement web',
      summary:
        'Des applications full-stack et des sites qui tiennent sous une vraie charge, bâtis sur la stack que nous devrons maintenir ensuite.',
      problem:
        'La plupart des projets web échouent deux fois. D’abord quand le prestataire construit pour la démo plutôt que pour la charge, puis un an plus tard quand plus personne dans l’entreprise ne peut rien changer sans casser quelque chose. Le code se lit comme un prototype parce qu’il en était un, et les décisions d’architecture qui comptent — comment l’état circule, où les données sont validées, ce qui se passe quand une requête est rejouée — n’ont jamais été prises.',
      approach:
        'Nous construisons avec React et Next.js côté interface et Node contre PostgreSQL derrière, rendu côté serveur là où les moteurs de recherche doivent lire la page, et côté client seulement là où l’interaction l’exige vraiment. La validation vit à un seul endroit, sur le serveur, et le client partage son schéma plutôt que de le dupliquer. Chaque projet reçoit des frontières typées entre les couches, pour qu’un changement de schéma échoue au build et non à deux heures du matin.',
      delivery:
        'Vous recevez le dépôt, le document d’architecture, un runbook couvrant les déploiements et les retours arrière, et une session de passation avec vos propres ingénieurs. La stack est volontairement ordinaire — React, Postgres, un hébergeur géré — parce que les choix exotiques sont la façon la plus sûre de rendre un code inmaintenable dès que ceux qui les ont faits sont partis.',
      outcomes: [
        'Pages rendues côté serveur là où les moteurs doivent les lire',
        'Un seul schéma de validation, partagé entre client et serveur',
        'Des frontières typées : un changement de schéma échoue au build',
        'Dépôt, document d’architecture et runbook remis à la livraison',
      ],
    },
    'mobile-app-development': {
      metaTitle: 'Développement d’application mobile Flutter',
      metaDescription: 'Développement d’application mobile Flutter pour iOS et Android, hors ligne d’abord pour de vrais réseaux, publiée sur les deux stores. Réservez un appel.',
      title: 'Développement d’applications mobiles',
      summary:
        'Des applications natives et cross-platform qui arrivent sur le store, fonctionnent sur une mauvaise connexion et passent la revue.',
      problem:
        'Une application qui suppose une bonne connexion est une application qui ne marche pas dans la plus grande partie du monde. L’échec habituel ne vient pas du code : il vient d’une conception qui traite le réseau comme fiable, perd ce que l’utilisateur a saisi quand une requête expire, et ne révèle le problème qu’une fois de vraies personnes sur de vrais réseaux. Reste la partie que personne ne chiffre : la revue du store, la signature, les canaux de publication et la deuxième soumission après le premier refus.',
      approach:
        'Nous développons en Flutter depuis une seule base de code pour iOS et Android, et traitons la base locale comme la source de vérité plutôt que comme un cache. Les écritures atterrissent d’abord sur l’appareil et se synchronisent au retour du réseau : une coupure ne coûte rien à l’utilisateur. Là où une plateforme a réellement besoin de code natif — un service en arrière-plan, une intégration matérielle — nous l’écrivons en natif et faisons le pont, plutôt que de lutter contre le framework.',
      delivery:
        'Livrer veut dire soumis, revu et en ligne, avec les clés de signature entre vos mains et un processus de publication que votre équipe peut répéter. Nous publions des paquets Flutter sur pub.dev : l’outillage sous votre application est celui sur lequel d’autres développeurs s’appuient.',
      outcomes: [
        'Une seule base de code Flutter pour iOS et Android',
        'Hors-ligne d’abord : l’appareil écrit, la synchro suit',
        'Du code natif là où la plateforme l’exige vraiment',
        'Soumis, revu et en ligne, les clés de signature chez vous',
      ],
    },
    'desktop-software': {
      metaTitle: 'Développement de logiciel de bureau sur mesure',
      metaDescription: 'Développement de logiciel de bureau sur mesure : Windows, macOS et Linux, hors ligne d’abord, pour les comptoirs, ateliers et environnements réglementés.',
      title: 'Logiciels desktop',
      summary:
        'Des outils desktop multiplateformes pour les opérations internes, quand les données doivent rester sur une machine que vous contrôlez.',
      problem:
        'Beaucoup d’entreprises tournent sur un comptoir, pas sur un cloud. Une agence de location, un atelier, un cabinet : le logiciel doit s’ouvrir instantanément, continuer quand la ligne tombe, et garder les dossiers clients sur une machine que le propriétaire contrôle plutôt que sur le serveur d’un tiers. Une application web derrière un login échoue sur les trois points, et l’alternative SaaS échoue souvent sur un quatrième : elle facture par poste et à vie quelque chose qui aurait dû s’acheter une fois.',
      approach:
        'Nous construisons avec Electron et une base SQLite locale, accessible via une couche IPC typée, pour que l’interface ne touche jamais la base directement. Les règles métier qui ne doivent pas être violées sont appliquées à l’intérieur de la transaction d’écriture, pas seulement dans le formulaire : une vérification qui ne tourne que dans l’interface est une vérification qui saute dès que deux personnes agissent en même temps. Les sauvegardes tournent en local selon un calendrier et, si le client le souhaite, chiffrées vers un stockage objet avant de quitter la machine.',
      delivery:
        'Un installeur signé par utilisateur, sans droits administrateur, des mises à jour automatiques en arrière-plan qui prennent une sauvegarde avant de migrer, et un fichier de log que le propriétaire peut ouvrir et vous envoyer. Les migrations s’exécutent après une copie de sécurité et reviennent en arrière plutôt que de laisser une base à moitié migrée.',
      outcomes: [
        'Fonctionne hors ligne sur une base locale, chez le propriétaire',
        'Règles appliquées dans la transaction, pas seulement au formulaire',
        'Sauvegardes locales planifiées, chiffrées avant toute sortie',
        'Installeur signé par utilisateur, mises à jour en arrière-plan',
      ],
    },
    devops: {
      metaTitle: 'DevOps et infrastructure cloud',
      metaDescription: 'DevOps et infrastructure cloud : CI/CD, conteneurs et infrastructure-as-code, des déploiements en minutes et un retour arrière testé. Réservez un appel.',
      title: 'DevOps et infrastructure',
      summary:
        'Pipelines, conteneurs et infrastructure définie en code, pour qu’un déploiement redevienne un geste ordinaire.',
      problem:
        'L’angoisse du déploiement est un défaut de conception, pas un trait de caractère. Elle vient des mêmes causes à chaque fois : un processus de livraison qui vit dans la tête d’une seule personne, une infrastructure configurée à la main dont personne ne peut décrire l’état réel, et un plan de retour arrière jamais répété. Le coût apparaît en équipes qui livrent une fois par mois parce que livrer fait peur.',
      approach:
        'L’infrastructure est définie en code et relue comme du code : la configuration devient lisible et reproductible au lieu d’être mémorisée. Les builds tournent en CI à chaque changement, l’artefact qui a passé les tests est celui qui part en production, et le pipeline échoue bruyamment plutôt que de déployer quelque chose de non vérifié. Le retour arrière est un chemin testé, avec une durée connue, pas un espoir.',
      delivery:
        'Un runbook que votre équipe possède, couvrant le déploiement, le retour arrière et la conduite à tenir à trois heures du matin devant ce que vous n’aviez pas prévu. Une supervision qui réveille un humain pour les conditions qui le méritent, et se tait le reste du temps.',
      outcomes: [
        'Infrastructure définie en code et relue comme du code',
        'Un artefact construit une fois, promu d’un environnement à l’autre',
        'Un retour arrière répété, à la durée connue',
        'Des alertes réglées pour ne réveiller personne sans raison',
      ],
    },
    cybersecurity: {
      metaTitle: 'Audit cybersécurité et architecture sécurisée',
      metaDescription: 'Audit cybersécurité, modélisation des menaces et durcissement, menés par un ingénieur diplômé d’un master en cryptographie et sécurité. Réservez un appel.',
      title: 'Cybersécurité',
      summary:
        'Modélisation des menaces, durcissement et architecture sécurisée par défaut, pour ceux qui ne peuvent s’offrir ni une fuite ni du théâtre.',
      problem:
        'La sécurité arrive presque toujours trop tard pour être bon marché. Un test d’intrusion deux semaines avant le lancement trouve des problèmes architecturaux, et un problème architectural ne se corrige pas dans un délai. Pendant ce temps, les choses réellement dangereuses sont rarement exotiques : un identifiant commité dans un dépôt public, un mot de passe haché avec une fonction rapide, une route d’administration protégée par rien d’autre qu’une URL difficile à deviner.',
      approach:
        'Nous modélisons les menaces avant que l’architecture ne soit figée, parce que c’est le seul moment où la réponse est encore peu coûteuse. Les secrets n’atteignent jamais le bundle client ni le dépôt. Les mots de passe sont hachés avec une fonction coûteuse en mémoire, Argon2 plutôt que quoi que ce soit de rapide. Les données qui quittent une machine sont chiffrées avant de partir. L’autorisation est vérifiée côté serveur à chaque requête, jamais déduite de ce que l’interface a choisi d’afficher.',
      delivery:
        'Un modèle de menaces écrit, que vous pouvez remettre à un client ou à un auditeur, le durcissement réellement appliqué plutôt que recommandé, et la courte liste des risques acceptés sciemment avec le raisonnement joint. THODZ est dirigé par un ingénieur titulaire d’un master en cryptographie et sécurité de l’information : c’est la discipline fondatrice du studio.',
      outcomes: [
        'Modélisation des menaces tant que l’architecture peut changer',
        'Hachage coûteux en mémoire, jamais une empreinte rapide',
        'Secrets tenus hors du bundle client et du dépôt',
        'Autorisation vérifiée côté serveur à chaque requête',
      ],
    },
    'ai-ml': {
      metaTitle: 'Intelligence artificielle pour l’entreprise',
      metaDescription: 'Intelligence artificielle en entreprise, en production : vision par ordinateur, prévision, workflows LLM et modèles sur l’appareil. Réservez un appel.',
      title: 'IA et apprentissage automatique',
      summary:
        'De l’apprentissage automatique qui atteint la production : recommandation, prévision, vision par ordinateur et workflows adossés aux LLM.',
      problem:
        'Ce qui manque à la plupart des projets d’IA, ce n’est pas le modèle. C’est tout ce qui l’entoure : d’où viennent les données, ce qu’on fait d’une prédiction dont le modèle n’est pas sûr, comment savoir six mois plus tard s’il fonctionne encore, et ce que cela coûte par appel une fois le vrai volume arrivé. Un notebook avec une bonne précision n’est pas un système, et une surcouche sur l’API d’un autre n’est pas un avantage.',
      approach:
        'Nous partons de la décision que le modèle doit soutenir, et remontons jusqu’à la question de savoir si l’apprentissage automatique est le bon outil : souvent une règle est meilleure, moins chère et auditable. Quand un modèle s’impose, nous l’exportons là où il doit tourner — ONNX ou TFLite sur l’appareil quand la latence, le coût ou la confidentialité l’exigent — plutôt qu’une facture par appel pour ce qui pouvait tourner en local. Les seuils de confiance renvoient les cas incertains vers un humain au lieu de deviner.',
      delivery:
        'Un jeu d’évaluation reflétant vos données réelles plutôt qu’un benchmark public, un pipeline supervisé, et un énoncé honnête de ce que le système fait mal. Nous avons livré un pipeline de vérification de documents d’identité faisant tourner YOLOv8 sur l’appareil via Flutter : l’étude de cas ci-dessous en donne le détail.',
      outcomes: [
        'La décision d’abord, puis la question de savoir si le ML s’impose',
        'Inférence sur l’appareil quand latence, coût ou vie privée l’exigent',
        'Les prédictions incertaines vont à un humain, pas à une devinette',
        'Évaluation sur vos données, pas sur un benchmark public',
      ],
    },
    automation: {
      metaTitle: 'Automatisation des processus métier',
      metaDescription: 'Automatisation des processus : synchronisation de données, reporting et outils internes qui réessaient et alertent au lieu de se taire. Réservez un appel.',
      title: 'Automatisation des processus',
      summary:
        'Des opérations manuelles remplacées par des pipelines qui rejouent, journalisent et préviennent quand ils s’arrêtent.',
      problem:
        'Le tableur que trois personnes mettent à jour à la main n’est pas le problème. Le problème, c’est que personne ne sait quelle copie fait foi, que le rapport mensuel prend une journée à assembler, et que le travail s’arrête dès que la personne qui le comprend part en congé. Une automatisation qui échoue en silence est pire encore : une synchronisation cassée depuis quinze jours sans que personne ne l’ait vu coûte plus cher que le processus manuel qu’elle remplaçait.',
      approach:
        'Nous cartographions le processus tel qu’il se déroule vraiment, exceptions comprises — celles que les gens traitent sans y penser — parce que c’est précisément là qu’une automatisation naïve se casse. Puis nous construisons des pipelines idempotents, qu’on peut relancer sans risque, avec des reprises explicites, des logs structurés et une file d’échec pour les enregistrements qui ne passent pas. Un traitement qui échoue fait du bruit.',
      delivery:
        'L’automatisation, un tableau de bord indiquant ce qui a tourné et ce qui n’a pas tourné, et la documentation des cas particuliers pour que la personne suivante comprenne pourquoi une règle existe. Quand un processus ne devrait pas être automatisé, nous le disons : certaines exceptions méritent un humain.',
      outcomes: [
        'Le processus réel cartographié d’abord, exceptions comprises',
        'Des traitements idempotents, qu’on peut relancer sans risque',
        'Reprises explicites et file d’échec pour les enregistrements fautifs',
        'Une panne qui fait du bruit au lieu de passer inaperçue',
      ],
    },
    'ui-ux-design': {
      metaTitle: 'Conception UI/UX pour produits logiciels',
      metaDescription: 'Conception UI/UX pour ceux qui s’en servent chaque jour : design system en tokens, accessible, vraie mise en page de droite à gauche. Réservez un appel.',
      title: 'Design UI et UX',
      summary:
        'Des interfaces conçues pour les gens qui les utiliseront tous les jours, pas pour la capture d’écran du deck.',
      problem:
        'Un design optimisé pour la démo est optimisé pour le mauvais utilisateur. La personne qui compte voit cet écran quarante fois par jour, sait exactement où se trouve chaque chose, et se fait ralentir par l’animation qui avait impressionné le client. Par ailleurs, une interface livrée en images plutôt qu’en système dérive en un mois, parce que chaque nouvel écran est une interprétation de plus.',
      approach:
        'Nous concevons en tokens — couleur, échelle typographique, espacement — pour que le système soit le livrable et qu’un nouvel écran hérite des décisions au lieu de les réinventer. Le contraste et les états de focus font partie du design, pas d’une passe d’accessibilité ajoutée ensuite. L’arabe reçoit une vraie mise en page de droite à gauche, bâtie sur des propriétés logiques, pas un miroir après coup.',
      delivery:
        'Un système de design que vos développeurs peuvent implémenter sans deviner, y compris les états que personne ne pense à dessiner : vide, chargement, erreur, et trop de données. Quand nous construisons aussi le produit, les tokens du design et ceux du code sont le même fichier.',
      outcomes: [
        'Un système en tokens : les nouveaux écrans héritent des décisions',
        'Contraste et états de focus conçus d’emblée, pas ajoutés après',
        'Un vrai RTL pour l’arabe, via les propriétés logiques',
        'États vide, chargement, erreur et débordement spécifiés',
      ],
    },
    'technical-consulting': {
      metaTitle: 'Conseil technique en développement logiciel',
      metaDescription: 'Conseil technique en développement logiciel : revue d’architecture, audit de code et due diligence, avec une réponse écrite exploitable. Réservez un appel.',
      title: 'Conseil technique',
      summary:
        'Due diligence, revue d’architecture et planification de feuille de route pour les dirigeants qui hésitent entre construire, acheter ou sauver.',
      problem:
        'Les décisions techniques les plus coûteuses se prennent avec le moins d’information : réécrire ou refactorer, savoir si l’équipe que vous vous apprêtez à racheter a un code ou un passif, savoir si le chiffrage qu’on vous a donné tient. Ceux qui pourraient répondre honnêtement ont en général un intérêt dans la réponse.',
      approach:
        'Nous lisons le code, lançons le build et parlons aux ingénieurs plutôt qu’aux dirigeants. Le livrable est une évaluation écrite, preuves jointes : ce que nous avons regardé, ce que nous avons trouvé, ce que nous n’avons pas pu vérifier dans le temps imparti, et ce que nous ferions pour chaque point, dans quel ordre. Quand la réponse est que le système existant va bien et que le problème est ailleurs, c’est la réponse.',
      delivery:
        'Un rapport écrit que vous pouvez remettre à un conseil ou à un investisseur, une liste priorisée de ce qu’il faut corriger en premier, et un énoncé clair de ce qui est resté inconnu. Aucun forfait n’est requis pour le recevoir, et nous vous dirons quand le travail que vous décrivez n’a pas besoin de nous.',
      outcomes: [
        'Le code lu et le build lancé, pas seulement des entretiens',
        'Des preuves jointes à chaque constat',
        'Ce qui n’a pas pu être vérifié, dit clairement',
        'Une liste priorisée, pas une liste de tout',
      ],
    },
  },

  caseStudies: {
    'dentidz-dental-booking': {
      name: 'DentiDZ',
      metaDescription: 'Plateforme de rendez-vous dentaires multi-cabinets en Algérie : app patient Flutter, back-office arabe, acomptes contre les absences. Lisez l’étude de cas.',
      tag: 'Santé · SaaS',
      title: 'DentiDZ : prise de rendez-vous dentaires en Algérie',
      metaTitle: 'DentiDZ : rendez-vous dentaires en Algérie',
      summary: 'Une plateforme multi-cabinets de rendez-vous dentaires pour l’Algérie : les patients réservent depuis une app Flutter, les cabinets gèrent leur journée depuis un tableau de bord en arabe, et un acompte de réservation donne une raison d’honorer le créneau.',
      metric: '5 rôles · 3 apps · 1 backend',
      before: 'Les patients réservaient par téléphone, et un rendez-vous manqué coûtait au cabinet tout le créneau.',
      after: 'Les patients réservent et versent un acompte dans l’app ; le cabinet voit chaque créneau et chaque paiement au même endroit.',
      challenge: 'Les cabinets dentaires en Algérie perdent des heures chaque semaine à cause de rendez-vous où personne ne vient. La réservation se fait par téléphone, le patient n’a rien en jeu, et le cabinet découvre que le créneau est vide quand le fauteuil l’est. Un outil de réservation seul ne règle pas cela, et un outil mono-cabinet ne passe pas à l’échelle : la plateforme devait héberger de nombreux cabinets indépendants, séparer strictement leurs patients et leur argent, et laisser malgré tout un patient chercher parmi tous par wilaya, service et disponibilité.',
      approach: 'Nous avons construit un seul backend FastAPI sur PostgreSQL, avec trois clients : une app Flutter pour les patients, un tableau de bord Next.js pour le personnel du cabinet et une console Super Admin pour la plateforme. Chaque requête porte son cabinet, et un contrôle d’accès par rôle sépare propriétaire, dentiste, secrétaire, patient et administrateur, si bien que l’isolation est garantie côté serveur au lieu d’être confiée à l’interface. Les créneaux sont verrouillés contre la double réservation, et chaque rendez-vous suit un cycle de vie explicite : paiement en attente, confirmé, terminé, annulé, absence, remboursé ou expiré. Une couche de paiement encaisse l’acompte, BaridiMob étant confirmé manuellement tant que la carte n’est pas branchée. Les cabinets paient un abonnement, appliqué par la plateforme. Toute l’interface est en arabe, de droite à gauche.',
      result: 'La plateforme est prête pour la démonstration et préparée pour le déploiement : les tests du backend passent, migrations et données initiales tournent sur Supabase, et la configuration de production est validée par un test de fumée avant toute mise en ligne. Le parcours d’acompte, le cycle de vie des rendez-vous et les abonnements ont été recettés de bout en bout. Reste ce qui dépend de contrats externes plutôt que de code : les paiements CIB et Edahabia réels, les rappels SMS et WhatsApp, les vraies cartes et la publication sur les stores.',
      outcomes: [
        'Cabinets multiples, isolés côté serveur par appartenance au cabinet',
        'Cinq rôles : Super Admin, propriétaire, dentiste, secrétaire et patient',
        'Recherche patient par wilaya, dentiste, service et disponibilité',
        'Double réservation bloquée et cycle de vie du rendez-vous à sept états',
        'Acomptes via une couche de paiement, BaridiMob confirmé manuellement',
        'Offres SaaS et abonnement appliqué par cabinet',
        'Authentification JWT avec rotation des jetons de rafraîchissement',
        'Tableau de bord web et app mobile en arabe, de droite à gauche',
      ],
      images: [
        { alt: 'Tableau de bord DentiDZ en arabe avec les rendez-vous du jour, les réservations confirmées, le chiffre d’affaires et le taux d’absence', caption: 'Le tableau de bord du cabinet : rendez-vous du jour, recettes et taux d’absence' },
        { alt: 'Trois écrans de l’app patient Flutter de DentiDZ : recherche par wilaya et service, liste de dentistes proches et choix du créneau', caption: 'L’app patient : chercher, choisir un dentiste, choisir un créneau' },
        { alt: 'Profil d’un dentiste, écran de paiement de l’acompte avec CIB, Edahabia, BaridiMob ou paiement au cabinet, et rendez-vous à venir du patient', caption: 'Profil, acompte et rendez-vous du patient' },
        { alt: 'Liste de gestion des rendez-vous DentiDZ avec statut de paiement, actions accepter et refuser, et présence pour chaque réservation', caption: 'Rendez-vous : accepter ou refuser, et noter la présence' },
        { alt: 'Tableau de bord Super Admin de DentiDZ avec le chiffre d’affaires de la plateforme, les cabinets, les réservations et les offres', caption: 'Super Admin : cabinets, offres et revenus de la plateforme' },
      ],
    },
    'education-centre-management': {
      name: 'Plateforme pour centres de formation',
      metaDescription: 'Plateforme pour centres de soutien et de formation : cours, enseignants, actualités et site public, depuis une seule administration. Lisez l’étude de cas.',
      tag: 'Éducation · Web',
      title: 'Une plateforme pour centres de formation',
      summary: 'Une plateforme de gestion pour centres de soutien scolaire et de formation : un site public qui présente cours et actualités, une administration pour les cours, les enseignants et les contenus, et un espace où chaque enseignant gère son profil.',
      metric: 'Site public + admin + espace enseignant',
      before: 'Cours, enseignants et avis vivaient dans des tableurs, des groupes WhatsApp et sur papier.',
      after: 'Une seule administration publie cours et actualités, et le site public suit.',
      challenge: 'Un centre de soutien ou de formation vit d’informations qui changent chaque semaine : quels cours ouvrent, à quel prix, avec quel enseignant, combien de places restent, et quel avis les élèves ne doivent pas manquer. La plupart des centres répartissent tout cela entre tableurs, groupes WhatsApp et une page Facebook jamais tout à fait à jour, si bien que les parents appellent pour demander ce que le site devrait déjà dire. Le centre avait besoin d’un site public toujours juste parce qu’il est alimenté par les mêmes données que l’équipe, et d’une administration assez simple pour publier un cours sans développeur.',
      approach: 'Nous avons construit une application React et TypeScript sur Vite, avec Tailwind et shadcn/ui pour l’interface et Supabase pour la base de données et le stockage des fichiers. Le site public liste les cours avec prix, horaires, salle, enseignant et statut, publie des annonces à quatre niveaux de priorité et à public ciblé, et héberge un blog pour les articles du centre. L’administration crée, modifie et retire cours, enseignants, annonces et articles, et résume inscriptions, recettes et taux de remplissage d’un coup d’œil. Les enseignants disposent de leur propre espace pour tenir leur profil à jour et publier pour leurs élèves. L’interface est d’abord en arabe, avec l’anglais et un thème sombre, et chaque table est protégée par la sécurité au niveau des lignes de Supabase.',
      result: 'Le centre publie depuis un seul endroit, et le site le reflète dès l’enregistrement : un nouveau cours, un prix modifié ou un avis urgent arrive aux parents sans que personne ne retouche une page. Les enseignants tiennent eux-mêmes leur profil au lieu d’envoyer leurs mises à jour au secrétariat. Les captures présentées ici proviennent d’une version chargée de données de démonstration : les chiffres affichés sont illustratifs, pas les résultats d’un client.',
      outcomes: [
        'Catalogue public avec prix, horaires, salle, enseignant et places restantes',
        'Annonces à quatre niveaux de priorité et à public ciblé',
        'Un blog avec vues, mentions j’aime et temps de lecture par article',
        'Administration des cours, enseignants, annonces et articles',
        'Inscriptions, recettes et taux de remplissage résumés sur le tableau de bord',
        'Espace enseignant pour les profils et les annonces',
        'Arabe et anglais, de droite à gauche, thèmes clair et sombre',
      ],
      images: [
        { alt: 'Tableau de bord d’administration en arabe avec recettes, élèves inscrits, taux de remplissage et activité récente', caption: 'Le tableau de bord d’administration, avec des données de démonstration' },
        { alt: 'Catalogue public des cours avec recherche, filtres et fiches affichant prix, horaires, salle et enseignant', caption: 'Le catalogue public : prix, horaires et enseignant sur chaque cours' },
        { alt: 'Trois écrans mobiles du site du centre : liste des cours, annonces avec un avis urgent, et blog', caption: 'Sur téléphone : cours, annonces et blog' },
        { alt: 'Gestion des cours avec inscriptions par rapport à la capacité et prix de chaque cours', caption: 'Gestion des cours : inscriptions face à la capacité, cours par cours' },
        { alt: 'Gestion des annonces avec priorité, public, vues, commentaires et mentions j’aime pour chaque avis', caption: 'Annonces : priorité, public et engagement' },
      ],
    },
    'surgeon-digital-clinic': {
      name: 'Clinique numérique d’un chirurgien',
      metaDescription: 'Le site d’un chirurgien digestif en Algérie : prise de rendez-vous, assistant IA qui oriente les patients et tableau de bord privé. Lisez l’étude de cas.',
      tag: 'Santé · Web',
      title: 'La clinique numérique d’un chirurgien, avec triage IA',
      metaTitle: 'Clinique numérique d’un chirurgien, triage IA',
      summary: 'Un site et une plateforme patients pour un chirurgien digestif en Algérie : qualifications et pédagogie chirurgicale en avant, un assistant IA qui oriente les questions, la prise de rendez-vous en ligne et un tableau de bord privé pour le cabinet.',
      client: 'Un chirurgien digestif, Algérie',
      metric: 'Site, triage IA et tableau de bord en un',
      before: 'Les patients trouvaient le chirurgien par le bouche-à-oreille et posaient chaque question par téléphone.',
      after: 'Ils lisent, interrogent l’assistant et réservent en ligne ; le chirurgien travaille depuis un seul tableau de bord.',
      challenge: 'Les patients choisissent désormais leur chirurgien en ligne, souvent avant d’appeler, et arrivent avec des questions auxquelles l’accueil ne peut pas répondre et pour lesquelles le chirurgien n’a pas le temps. Un site vitrine n’y change rien. Le cabinet avait besoin d’un site qui inspire confiance dès le premier écran, réponde sans risque aux questions courantes, reconnaisse celles qui ne le sont pas, et transforme une visite en rendez-vous. Les données étant médicales, noms, numéros et messages devaient aussi rester illisibles pour quiconque d’autre que le chirurgien.',
      approach: 'Nous l’avons construit sur Next.js 14 avec TypeScript et Tailwind, avec Framer Motion pour une sensation haut de gamme et maîtrisée, en bleu nuit et or. La partie publique présente qualifications, hôpitaux et spécialités, une vidéothèque chirurgicale, un guide d’anatomie interactif, des résultats avant/après et des guides pré- et post-opératoires. Un assistant fondé sur Google Gemini dialogue avec les patients, répond aux questions générales et oriente tout ce qui semble urgent vers les urgences plutôt que vers une réservation. Rendez-vous, messages, avis et vidéos vivent dans Supabase derrière la sécurité au niveau des lignes ; noms, téléphones et messages des patients sont chiffrés en AES-256-GCM avant stockage, les formulaires sont assainis et les envois répétés limités. Le site s’installe comme une application sur Android et iPhone.',
      result: 'Le chirurgien pilote toute la partie en ligne du cabinet depuis un seul tableau de bord privé : rendez-vous à confirmer, annuler ou exporter vers Excel, messages des patients, avis à approuver, et les vidéos et cas présentés sur le site. Les patients obtiennent des réponses à toute heure et réservent sans téléphoner. Les pages publiques de ces captures sont le site en ligne ; le tableau de bord est montré avec des données de démonstration, car le vrai contient des dossiers patients.',
      outcomes: [
        'Site haut de gamme, d’abord en arabe, avec qualifications, hôpitaux et spécialités',
        'Assistant IA qui oriente les questions et renvoie les cas urgents vers les urgences',
        'Prise de rendez-vous en ligne, disponibilité vérifiée côté serveur',
        'Vidéothèque chirurgicale, anatomie interactive et guides pré- et post-opératoires',
        'Données patients chiffrées en AES-256-GCM avant stockage',
        'Assainissement des entrées et limitation de débit sur chaque formulaire public',
        'Installable comme une application sur Android et iPhone',
        'Tableau de bord privé pour rendez-vous, messages, avis et contenus',
      ],
      images: [
        { alt: 'Page d’accueil du site du chirurgien en bleu nuit et or, avec monogramme, spécialité, années d’expérience et boutons de réservation', caption: 'La page d’accueil en ligne : qualifications et réservation dès le premier écran' },
        { alt: 'Trois écrans mobiles du site : accueil, vidéothèque chirurgicale et page de contact', caption: 'Sur téléphone : accueil, vidéothèque et contact' },
        { alt: 'Tableau de bord privé du chirurgien avec rendez-vous en attente, confirmés et du jour, export Excel et actions confirmer ou annuler', caption: 'Le tableau de bord privé, avec des données de démonstration' },
        { alt: 'Guide pré-opératoire sur le jeûne, les médicaments et les examens requis, avec téléchargement PDF et lien vers la discussion médicale', caption: 'Guide patient : que faire avant l’opération' },
        { alt: 'Boîte de réception du tableau de bord listant les messages des patients avec objet et date', caption: 'Les messages des patients, dans une seule boîte' },
      ],
    },
    'sadjia-ceram': {
      name: 'SADJIA CERAM',
      metaDescription: 'Catalogue et estimateur de prix en temps réel pour un vendeur de carrelage à Oran : le client chiffre seul, sans devis au téléphone. Lisez l’étude de cas.',
      before: 'Les clients appelaient la boutique pour obtenir un prix, carreau par carreau et projet par projet.',
      after: 'Ils parcourent le catalogue et obtiennent seuls une estimation en DZD en temps réel pour leur pièce.',
      tag: 'Retail · Web',
      title: 'SADJIA CERAM : showroom digital',
      client: 'SADJIA CERAM, Es Senia, Oran',
      summary: 'Un catalogue produit digital et un estimateur de prix en temps réel pour un détaillant de carrelage à Oran, remplaçant les devis par téléphone par une consultation et un chiffrage en libre-service.',
      metric: 'Catalogue + estimateur + admin, en un seul développement',
      challenge: 'SADJIA CERAM vend du carrelage haut de gamme pour sols et murs depuis un showroom à Es Senia, Oran. Chaque demande passait par le même goulot d’étranglement : un client voyait un carreau quelque part, appelait le showroom, le décrivait, et attendait qu’on lui calcule le prix d’une pièce entière. Rien du catalogue ni des prix n’existait à un endroit accessible au client, si bien que l’équipe passait ses journées à chiffrer par téléphone au lieu de vendre, et que les clients arrivaient sans aucune idée de budget.',
      approach: 'Nous avons fait du showroom un produit que les clients utilisent avant d’appeler. Le catalogue se filtre par collection, dimension et type de carreau, pour passer de la liste complète aux quatre références qui comptent. Chaque fiche produit affiche les vraies dimensions et le vrai prix au mètre carré. L’estimateur vient par-dessus : saisissez une surface, ajoutez plusieurs carreaux à un projet, et il renvoie un total formaté en dinars algériens, calculé avec les mêmes règles de prix que le showroom applique à la main. Derrière, un tableau de bord d’administration permet à l’équipe d’ajouter des produits, de téléverser des visuels, et de modifier dimensions et prix sans toucher au code ni nous attendre. WhatsApp, Instagram et la fiche Google Maps du showroom sont reliés à chaque page, parce que sur ce marché la demande finit sur WhatsApp, qu’on l’ait prévu ou non.',
      result: 'Le showroom dispose désormais d’un catalogue en ligne et d’un outil de chiffrage que les clients utilisent avant même de décrocher le téléphone, et d’un tableau de bord que l’équipe opère au quotidien. Un changement de prix prend une minute à une personne, au lieu d’un appel à un développeur, ce qui compte dans une catégorie où le prix au mètre carré bouge avec le taux de change.',
      outcomes: [
        'Catalogue en libre-service filtrable par dimension, type et collection',
        'Estimateur de projet en temps réel au m², formaté en DZD',
        'Tableau de bord admin pour produits, visuels, dimensions et prix',
        'WhatsApp, réseaux sociaux et Maps vers le showroom sur chaque page',
        'Responsive sur mobile, tablette et desktop',
      ],
      images: [
        { alt: 'Page d’accueil SADJIA CERAM : hero, collections et produits phares avec prix au mètre carré', caption: 'Accueil : collections et produits phares, prix au m²' },
        { alt: 'Catalogue produit filtré par dimension et type de carreau', caption: 'Filtrage du catalogue par dimension et type' },
        { alt: 'Fiche produit d’un carreau avec dimensions et prix', caption: 'Fiche produit avec dimensions et prix' },
        { alt: 'Tableau de bord admin pour gérer produits, dimensions et prix', caption: 'Le tableau de bord que l’équipe du showroom opère au quotidien' },
      ],
    },

    'logistics-dashboard': {
      name: 'Tableau de bord logistique',
      metaDescription: 'Un tableau de bord de transport et de distribution, en application de bureau et sur le web (Supabase) : trajets, coûts et soldes. Lisez l’étude de cas.',
      before: 'Transport et distribution suivis entre des outils séparés et des tableurs.',
      after: 'Une application native, plus une version web issue du même codebase, suit l’ensemble.',
      tag: 'Logistique · Desktop',
      title: 'Tableau de bord de gestion logistique et distribution',
      metaTitle: 'Tableau de bord logistique et distribution',
      summary: 'Un tableau de bord desktop et web pour suivre les opérations de transport et de distribution, packagé en application native avec un déploiement web sur Supabase.',
      metric: 'Desktop + web depuis un seul codebase',
      challenge:
        'Une activité de transport et de distribution avait besoin d’un seul système pour suivre la flotte, les livraisons et le volet financier, déployable à la fois en outil de bureau installé et en application web hébergée. Le volet financier est celui qui échappe d’habitude : les courses sont réparties à un endroit, les avances aux chauffeurs réglées à un autre, les factures fournisseurs arrivent sur papier, et ce qu’un client doit réellement est reconstitué en fin de mois à partir de plusieurs tableurs qui se contredisent. Personne ne peut répondre à la seule question qui compte — combien de trésorerie l’entreprise a-t-elle maintenant, et qui détient le reste. La flotte est visible ; l’argent ne l’est pas.',
      approach:
        'Nous avons construit le tableau de bord une fois en Vite et TypeScript et l’avons livré de deux façons : une version Electron pour un usage installé et tolérant à l’absence de réseau, et un déploiement web adossé à Supabase, depuis la même base de code et la même couche de données. L’argent est modélisé comme une réconciliation et non comme un rapport : la trésorerie est dérivée des encaissements clients, moins les paiements aux chauffeurs, moins les paiements aux fournisseurs, moins les charges d’exploitation, et le montant est affiché sous forme d’équation plutôt que de total, de sorte qu’un chiffre qui semble faux se remonte jusqu’au côté qui a bougé. Autour viennent des comptes clients portant le facturé, l’encaissé, le restant dû et les avances ; le règlement des comptes chauffeurs ; les comptes fournisseurs ; et les autres charges de flotte, chacun filtrable sur une plage de dates. L’interface est entièrement en arabe, disposée de droite à gauche.',
      result:
        'Un tableau de bord unique couvrant les opérations de distribution et les finances qui les sous-tendent, empaqueté pour l’installation comme pour le web, où la position de trésorerie est un chiffre dérivé qu’un responsable peut auditer plutôt qu’un nombre saisi par quelqu’un. Avances et dettes vivent sur la fiche client et non dans un carnet séparé : la question « que nous doit ce client » a une seule réponse, et c’est la même sur les deux versions. La fin de mois cesse d’être une reconstitution.',
      outcomes: [
        'Une base de code TypeScript, deux cibles de livraison',
        'Version Electron pour un usage installé, local d’abord',
        'Déploiement web sur Supabase partageant la même couche de données',
        'Trésorerie dérivée d’une équation, traçable jusqu’à l’écriture qui l’a fait bouger',
        'Comptes clients : facturé, encaissé, restant dû et avances',
        'Règlement chauffeurs et comptes fournisseurs dans le même filtre de période',
        'Interface en arabe, de droite à gauche de bout en bout',
      ],
      images: [
        { alt: 'Tableau de bord financier unifié montrant la trésorerie, les soldes clients et le règlement des chauffeurs', caption: 'Le tableau de bord unifié : trésorerie, comptes clients, règlement des chauffeurs' },
      ],
    },

    'ability-beyond-disability': {
      name: 'Ability Beyond Disability',
      metaDescription: 'Une landing page bilingue arabe et anglais qui met en valeur les talents et les réalisations des personnes handicapées en Algérie. Lisez l’étude de cas.',
      before: 'Des personnes talentueuses en situation de handicap n’avaient aucune vitrine commune en Algérie.',
      after: 'Une page bilingue arabe / anglais présentant leurs talents et réalisations à l’échelle nationale.',
      tag: 'Impact social · Web',
      title: 'Ability Beyond Disability',
      // The project name is the same in every language; this keeps the
      // <title> distinct from the other locales' versions of the page.
      metaTitle: 'Ability Beyond Disability : plateforme de talents',
      client: 'رغم إعاقتي أبدع : vitrine nationale des talents, Algérie',
      summary: 'Une landing page bilingue (arabe/anglais) mettant en valeur les talents et réalisations de personnes en situation de handicap à travers l’Algérie.',
      metric: 'Vitrine nationale des talents',
      challenge:
        'Les personnes en situation de handicap en Algérie avaient besoin d’une plateforme publique pour montrer leur travail créatif et professionnel : une plateforme qui se lise comme une vitrine soignée et non comme une page caritative. Cette distinction est tout le cahier des charges, et elle se joue surtout dans les choix de conception, pas dans les mots. Une page caritative met le besoin en avant, emploie des couleurs douces et des photos de banque d’images, et place un bouton de don là où devrait être le travail. Une vitrine met le travail en avant, nomme la personne et sa spécialité comme le ferait un portfolio, et traite le lecteur comme quelqu’un qui pourrait l’embaucher. La seconde est plus difficile : il faut que la matière se porte toute seule.',
      approach:
        'Nous avons conçu un site statique accessible et visuellement engageant : une galerie de talents avec la spécialité et la localisation de chaque personne, des statistiques nationales sur les talents inscrits et les wilayas représentées, une section événements pour les ateliers et expositions, et une inscription à la newsletter. La galerie est la page : chaque carte porte un nom, une spécialité, une wilaya et des étiquettes, soit l’information dont un visiteur a besoin pour prendre quelqu’un au sérieux plutôt qu’en pitié. Les compteurs nationaux se placent sous l’en-tête comme contexte, pas comme argument. Le site est construit pour charger vite sans dépendance serveur, et écrit en arabe et en anglais pour se lire nativement dans sa langue plutôt que comme la traduction de l’autre.',
      result:
        'Un site vitrine en ligne et accessible, mettant en avant des talents de toutes les wilayas d’Algérie. Sans backend, il n’y a rien à maintenir en marche et rien qui puisse tomber le jour où une exposition y envoie du trafic — ce qui compte pour une plateforme dont les moments les plus chargés sont ceux qu’elle ne peut pas programmer. Le site est aussi assez peu coûteux à héberger indéfiniment, ce qui pour un projet associatif n’est pas un détail : ceux qui disparaissent le font généralement parce que quelqu’un a cessé de payer un serveur, pas parce que la matière s’est épuisée.',
      outcomes: [
        'Galerie de talents avec spécialité, localisation et étiquettes par personne',
        'Statistiques nationales : talents inscrits, wilayas, œuvres, événements',
        'Section événements pour ateliers, expositions et concours',
        'Écrit nativement en arabe et en anglais, pas traduit de l’un vers l’autre',
        'Build statique : rien à exploiter, rien qui tombe un jour de forte affluence',
        'Bilingue arabe/anglais, sans dépendance backend',
      ],
      images: [
        { alt: 'Page d’accueil d’Ability Beyond Disability : héros, talent de la semaine et statistiques nationales', caption: 'Accueil : le talent de la semaine, et les compteurs nationaux en dessous' },
        { alt: 'Cartes de la galerie de talents indiquant la spécialisation, la wilaya et les étiquettes de chaque personne', caption: 'La galerie : spécialisation, wilaya et étiquettes par personne' },
        { alt: 'Section événements listant ateliers, expositions et concours', caption: 'Événements : ateliers, expositions et concours' },
      ],
    },

    'little-hafiz': {
      name: 'Little Hafiz',
      metaDescription: 'Application Flutter de mémorisation du Coran pour enfants et adultes : écoute verset par verset, suivi des progrès, web hors ligne. Lisez l’étude de cas.',
      before: 'La mémorisation dépendait de la présence d’un enseignant ou d’un exemplaire imprimé.',
      after: 'Écoute verset par verset et suivi de progression sur n’importe quel téléphone, même hors ligne.',
      tag: 'EdTech · Mobile',
      title: 'Little Hafiz : application de mémorisation du Coran',
      summary: 'Une application Flutter de mémorisation du Coran pour enfants et adultes, avec écoute verset par verset, suivi de progression, et un build web installable utilisable hors ligne.',
      metric: 'Web, iOS & Android depuis un seul codebase',
      challenge:
        'Les applications de mémorisation du Coran sont nombreuses, mais peu sont conçues spécifiquement pour les enfants, avec une progression que les parents peuvent réellement suivre. Une application pour enfant a des contraintes que celle d’un adulte n’a pas : l’écran d’accueil doit offrir des destinations et non un menu, les cibles doivent convenir à une main de six ans, et rien ne doit sanctionner une mauvaise touche. Le parent a besoin d’une porte d’entrée où l’enfant ne s’égare pas. Et l’audio n’est pas une fonctionnalité ici, c’est le produit : la mémorisation passe par l’écoute et la répétition, donc un verset qui s’arrête pour se mettre en mémoire tampon ne dégrade pas la séance, il y met fin — et les lieux où ces applications servent ne sont pas toujours connectés. Un enfant ne réessaie pas un chargement raté ; il repose le téléphone.',
      approach:
        'Une seule base de code Flutter couvre l’ensemble : écoute verset par verset, plusieurs méthodes de mémorisation, suivi de progression, et des versions iOS, Android et web issues de la même source. L’écran d’accueil propose quatre destinations plutôt qu’un menu — mémoriser une sourate, écouter et répéter, jeux, et mode parent derrière un verrou — en arabe, de droite à gauche, avec des cibles dimensionnées pour un enfant et non réduites depuis une mise en page de bureau. L’audio est mis en cache pour que la boucle écoute-répétition continue sans connexion, parce que la boucle est la méthode. La progression est enregistrée par sourate, ce sur quoi un parent peut agir ; le temps passé dans l’application, non.',
      result:
        'Une application de mémorisation multiplateforme installable directement depuis le navigateur, sans passage obligé par un magasin d’applications. Cela compte plus qu’il n’y paraît pour la portée : un parent peut l’utiliser une minute après avoir suivi un lien partagé, sans compte à créer, sans file de validation entre un correctif et l’enfant qui en a besoin, et sans gros téléchargement sur une connexion peut-être facturée au volume. La même source produit toujours les versions iOS et Android pour les familles qui préfèrent installer depuis un magasin.',
      outcomes: [
        'Écoute verset par verset avec navigation par sourate',
        'Plusieurs méthodes de mémorisation et suivi de progression',
        'Quatre destinations sur l’écran d’accueil, pas un menu',
        'Audio mis en cache : la boucle écoute-répétition fonctionne hors ligne',
        'Mode parent derrière un verrou, progression enregistrée par sourate',
        'Interface en arabe, de droite à gauche, dimensionnée pour une main d’enfant',
        'PWA installable et utilisable hors ligne, plus les versions iOS et Android',
      ],
      images: [
        { alt: 'Écran d’accueil de Little Hafiz avec mémoriser, écouter et répéter, jeux, et mode parent', caption: 'Accueil : mémoriser, écouter et répéter, jeux, et mode parent' },
        { alt: 'Écran du mode parent sur téléphone, protégé par un verrou', caption: 'Le mode parent sur la version mobile' },
      ],
    },

    sahafood: {
      name: 'SahaFood',
      metaDescription: 'Livraison de repas : une application Flutter pour les clients, les chefs et les livreurs, sur une API NestJS, PostgreSQL et Redis. Lisez l’étude de cas.',
      tag: "Foodtech · Mobile",
      title: "SahaFood : plateforme de livraison de repas",
      summary: "Une plateforme de livraison de repas avec une seule application Flutter pour les clients, les chefs des restaurants et les livreurs, adossée à une API NestJS, PostgreSQL et Redis.",
      metric: "Clients, chefs et livreurs dans une seule app",
      before: "Les commandes arrivaient par téléphone ou via des plateformes qui prélèvent une commission sur chaque vente.",
      after: "Les clients commandent dans l’app, les chefs gèrent la file de la cuisine et les livreurs livrent, sur une seule plateforme.",
      challenge: "Dans le marché visé, la livraison de repas passe par des commandes téléphoniques et des applications tierces qui prélèvent une commission sur chaque vente et gardent la relation client. SahaFood avait besoin de son propre canal : une application que les clients utilisent vraiment, et les outils dont les restaurants et les livreurs ont besoin derrière, sans trois produits séparés à maintenir.",
      approach: "Une seule application Flutter sert les trois rôles ; les comptes du personnel choisissent leur rôle après la connexion. Les clients s’inscrivent avec un numéro algérien et un code OTP, parcourent les restaurants proches sur OpenStreetMap, commandent, paient par carte ou en espèces à la livraison et suivent la commande jusqu’à leur porte. Derrière, une API NestJS sur PostgreSQL et Redis gère le cycle de vie de la commande, de « en attente » à « livrée », avec un contrôle de rôle à chaque étape, un journal de chaque changement de statut et des notifications pour le client.",
      result: "L’application client fonctionne de bout en bout avec l’API : navigation, panier, paiement, bons de réduction, avis, favoris, notifications et suivi de commande. Les applications chef et livreur sont construites et en cours de connexion à la même API.",
      outcomes: [
        "Une seule application Flutter pour clients, chefs et livreurs",
        "Inscription par téléphone avec OTP, jetons JWT d’accès et de rafraîchissement",
        "Cycle de vie des commandes avec contrôle des rôles et journal de chaque changement de statut",
        "Restaurants proches sur OpenStreetMap, carte ou espèces à la livraison",
        "API NestJS, Prisma, PostgreSQL et Redis documentée avec Swagger",
      ],
    },

    'id-verification-pipeline': {
      name: 'Détection de cartes d’identité',
      metaDescription: 'Pipeline de vision par ordinateur : détecte, segmente et redresse les cartes d’identité algériennes filmées au téléphone, pour l’OCR. Lisez l’étude de cas.',
      tag: 'Vision par ordinateur · IA/ML',
      title: 'Pipeline de détection et segmentation de cartes d’identité',
      metaTitle: 'Détection et segmentation de cartes d’identité',
      summary: 'Un pipeline de vision par ordinateur qui détecte, segmente et corrige la perspective des cartes d’identité algériennes depuis la caméra d’un téléphone, produisant un recadrage prêt pour l’OCR.',
      metric: 'De l’image caméra au recadrage prêt pour l’OCR, sur l’appareil',
      challenge:
        'Lire une carte d’identité de façon fiable depuis une photo de téléphone suppose de gérer la rotation, le cadrage partiel et un éclairage inconstant avant même que l’OCR ne tourne. La photo prise au comptoir n’est jamais celle sur laquelle un jeu de données a été construit : la carte est posée de biais sur un bureau, un coin sort du cadre, une fenêtre jette un reflet sur le lamifié, et la main qui tient le téléphone bouge au déclenchement. Donnez cela tel quel à un moteur d’OCR et il n’échoue pas — il renvoie une absurdité plausible, des caractères qui ressemblent à un nom et à un numéro sans être ni l’un ni l’autre. C’est pire que ne rien renvoyer : une absence est manifestement un échec, une absurdité plausible finit en base de données.',
      approach:
        'Nous avons entraîné un modèle de segmentation YOLOv8 sur le jeu de données MIDV-500 pour localiser et masquer la carte, associé à un détecteur léger à boîtes orientées pour le cadrage en direct sur une caméra qui bouge. La détection passe en premier et porte un score de confiance : une image dont le modèle n’est pas sûr est rejetée plutôt que transmise à la suite — l’endroit le moins coûteux pour arrêter une mauvaise lecture est avant qu’elle ne commence. La segmentation donne ensuite le masque de la carte et, à partir de lui, les quatre coins. Ces coins sont tout l’intérêt de la deuxième étape : ils permettent à la troisième d’appliquer une correction de perspective qui projette la carte sur un rectangle, si bien qu’un document photographié de biais ressort plat et non trapézoïdal. La sortie est un recadrage fixe de 1024 × 646, redressé et contrôlé contre les reflets avant de quitter la chaîne. Les deux modèles s’exportent en ONNX et TFLite : l’inférence tourne sur le téléphone.',
      result:
        'Une chaîne caméra-vers-recadrage — détecter, segmenter, redresser — qui remet au moteur d’OCR une image plate et de taille constante plutôt qu’une photographie, ce qui fait la différence entre un OCR qui marche et un OCR qui marche à peu près. Tourner sur l’appareil compte pour deux raisons distinctes : pas de facture à l’appel auprès d’une API de vision quand le volume monte, et un document d’identité ne quitte jamais le téléphone sur lequel il a été photographié — une réponse nettement plus courte à donner à un régulateur qu’un contrat de sous-traitance.',
      outcomes: [
        'Segmentation YOLOv8 entraînée sur le jeu de données MIDV-500',
        'Détecteur à boîtes orientées pour le cadrage mobile en direct',
        'Seuil de confiance : une image incertaine est rejetée, pas transmise à l’OCR',
        'Extraction des quatre coins alimentant une correction de perspective : les cartes de biais ressortent plates',
        'Sortie fixe 1024 × 646, redressée et contrôlée contre les reflets',
        'Exports ONNX et TFLite : inférence sur l’appareil, documents jamais téléversés',
      ],
      images: [
        { alt: 'Pipeline en trois étapes sur une carte spécimen : la carte détectée dans l’image de la caméra du téléphone, segmentée avec ses quatre coins, puis redressée en un recadrage plat prêt pour l’OCR', caption: 'Détecter, segmenter, redresser : de l’image caméra au recadrage prêt pour l’OCR' },
      ],
    },

    tradevirtual: {
      name: 'TradeVirtual',
      metaDescription: 'Plateforme ludique pour s’entraîner au trading crypto avec des fonds simulés : cours en direct, XP, classements, sans argent réel. Lisez l’étude de cas.',
      tag: 'Fintech · Web',
      title: 'TradeVirtual : plateforme de paper trading crypto',
      summary: 'Une plateforme gamifiée pour s’entraîner au trading de cryptomonnaies avec des fonds simulés : prix en direct, XP et classements, sans argent réel en jeu.',
      metric: '6 actifs suivis · prix en direct',
      challenge: 'Les nouveaux traders veulent ressentir ce qu’est vraiment le trading crypto sans risquer d’argent réel, et la plupart des outils de paper trading ressemblent à des tableurs, pas à des produits.',
      approach: 'Nous avons construit un simulateur de trading complet sur Next.js et Prisma : des prix en direct tirés de Binance toutes les cinq secondes sur BTC, ETH, BNB, SOL, ADA et DOGE, un vrai flux d’achat/vente avec historique complet des transactions, et une couche de gamification (XP par trade, niveaux, classement mondial et échange XP-contre-solde) pour maintenir l’engagement. La connexion passe par l’authentification Telegram plutôt qu’un mot de passe de plus à oublier.',
      result: 'Une plateforme de trading simulé en direct avec prix en temps réel et classement compétitif, pas une simple démo statique.',
      outcomes: [
        'Prix en direct sur six actifs, rafraîchis toutes les cinq secondes depuis Binance',
        'Flux d’achat/vente complet avec portefeuille et historique des transactions',
        'XP, niveaux, classement mondial et échange XP-contre-solde',
        'Authentification Telegram plutôt qu’un mot de passe de plus',
      ],
    },

    'smart-hunter': {
      name: 'SMART-HUNTER',
      metaDescription: 'Scanner de vulnérabilités web guidé par le ML pour pentests autorisés : cartographie l’application, prédit les failles, les confirme. Lisez l’étude de cas.',
      metaTitle: "SMART-HUNTER : scanner web guidé par le ML",
      tag: "Cybersécurité · IA/ML",
      title: "SMART-HUNTER : scanner de vulnérabilités web guidé par le ML",
      summary: "Un scanner automatisé de vulnérabilités web pour les tests d’intrusion autorisés : il cartographie l’application, prédit les faiblesses probables avec un modèle entraîné, puis les confirme avec des scanners ciblés.",
      metric: "De la reconnaissance au rapport noté en une seule passe",
      before: "Un audit impliquait de lancer une douzaine d’outils à la main et de recoller leurs résultats.",
      after: "Une seule passe cartographie la cible, prédit ses faiblesses, confirme les vulnérabilités et note le risque.",
      challenge: "Un audit web consiste en général à enchaîner un crawler, un fuzzer, sqlmap, un scanner XSS et quelques scripts, puis à réconcilier leurs résultats à la main. L’essentiel du temps part dans des charges envoyées là où elles ne pourraient jamais fonctionner. Nous voulions un outil qui observe d’abord l’application et concentre ses efforts là où les indices pointent.",
      approach: "SMART-HUNTER explore les pages, les formulaires et les paramètres, détecte le framework et un éventuel WAF, et extrait 36 caractéristiques de ce qu’il observe. Un modèle de gradient boosting entraîné sur nos propres jeux de données de scans prédit les classes de vulnérabilités les plus probables, et les scanners s’exécutent avec cette orientation : injection SQL (par erreur, UNION, booléenne, temporelle et hors bande), XSS, injection de commandes, CSRF avec pages de preuve de concept, IDOR, XXE, SSRF et traversée de répertoires. Une seconde prédiction après les tests combine les caractéristiques observées et les résultats confirmés. Des outils de référence comme sqlmap, nmap, ffuf et Commix s’y branchent là où ils apportent de la profondeur.",
      result: "Un seul flux de travail en terminal qui va d’une URL à des vulnérabilités confirmées et à un rapport noté par niveau de risque, chaque scanner restant utilisable seul. Chaque passe enrichit les jeux de données dont le modèle apprend. Il est conçu uniquement pour des tests autorisés.",
      outcomes: [
        "Reconnaissance : exploration, découverte de paramètres, détection du framework et du WAF",
        "Prédiction ML en deux phases à partir de 36 caractéristiques, avant et après les tests",
        "Scanners pour SQLi, XSS, injection de commandes, CSRF, IDOR, XXE, SSRF et traversée de répertoires",
        "Vulnérabilités confirmées et rapport d’évaluation noté à chaque passe",
        "Intègre sqlmap, nmap, ffuf, Commix et Metasploit",
      ],
    },

    'thodz-builder': {
      name: 'THODZ Builder',
      metaDescription: 'Un créateur de sites en glisser-déposer pour assembler un portfolio professionnel à partir de templates personnalisables, sans code. Lisez l’étude de cas.',
      before: 'Un site portfolio professionnel supposait d’embaucher un développeur.',
      after: 'On choisit un modèle, on glisse des blocs, on publie, sans écrire de code.',
      tag: 'SaaS · Web',
      title: 'THODZ Builder : créateur de portfolios no-code',
      client: 'THODZ SOLUTIONS (produit interne)',
      summary: 'Un créateur de sites en glisser-déposer qui permet à chacun d’assembler un portfolio professionnel à partir de templates personnalisables, sans écrire de code.',
      metric: '5 templates · éditeur en glisser-déposer',
      challenge:
        'Les indépendants qui ont besoin d’un site portfolio veulent rarement le coder à la main, et souvent ne le peuvent pas. Les outils qui leur sont destinés se divisent en deux moitiés décevantes : des constructeurs si génériques que tous les résultats se ressemblent, et des constructeurs si verrouillés que la première chose que l’on veut changer est justement celle qu’on ne peut pas. Nous voulions le milieu : de vrais templates réellement modifiables, sans jamais plonger qui que ce soit dans un éditeur de code. Le plus difficile n’est pas le glisser-déposer. C’est que « modifiable » et « interchangeable » tirent en sens contraire : plus un template laisse changer de choses, plus votre travail est lié à ce template, et moins vous pouvez en essayer un autre sans tout recommencer.',
      approach:
        'Nous avons construit l’éditeur autour de la manipulation directe. Les sections se réordonnent par glisser-déposer (@dnd-kit), et chaque élément se modifie sur place : cliquez le texte et tapez, cliquez l’image et remplacez-la, ouvrez le panneau de style et changez couleurs, polices et espacements. Cinq templates sont livrés avec de vrais partis pris plutôt que des variations de couleur d’une même mise en page : Modern Minimal, Creative Bold, Developer Tech, Designer Elegant et Business Professional, et passer de l’un à l’autre conserve votre contenu intact. Cette dernière propriété est la raison d’être du modèle de données : le contenu vit séparément de la présentation qui l’affiche, de sorte qu’un template est une façon de montrer ce que vous avez écrit et non l’endroit où c’est rangé. Tout s’enregistre automatiquement. Comptes, persistance et stockage des médias tournent sur Supabase avec Prisma au-dessus de Postgres, pour qu’un site à moitié fait soit encore là demain.',
      result:
        'Un constructeur sans code opérationnel, couvrant le choix du template, l’édition par glisser-déposer, la personnalisation du style et l’inscription jusqu’à la gestion de compte, de bout en bout. « De bout en bout » est l’affirmation à vérifier dans un constructeur, parce que la démonstration montre toujours l’éditeur alors que ce qui décide si quelqu’un termine son site, c’est tout le reste : s’inscrire, revenir une semaine plus tard à un brouillon exactement là où on l’avait laissé, et changer d’avis sur le template sans perdre une soirée d’écriture.',
      outcomes: [
        'Réordonnancement des sections par glisser-déposer, sur @dnd-kit',
        'Cinq templates distincts, interchangeables sans perdre le contenu',
        'Contenu stocké séparément de la présentation : c’est ce qui rend le changement sûr',
        'Édition sur place du texte, des images, des couleurs, des polices et des espacements',
        'Ajouter, supprimer, réordonner et masquer des sections',
        'Enregistrement automatique, comptes Supabase sur Prisma + Postgres',
      ],
      images: [
        { alt: 'Éditeur THODZ Builder montrant le template Developer Tech avec le panneau de style ouvert', caption: 'Éditeur : le template Developer Tech avec le panneau de style ouvert' },
        { alt: 'Écran de sélection montrant les cinq templates disponibles', caption: 'Sélection de template : cinq points de départ distincts' },
        { alt: 'Écran d’inscription du système de comptes du builder', caption: 'Inscription et création de compte' },
      ],
    },

    'chronic-disease-monitoring': {
      name: 'Suivi des maladies chroniques',
      metaDescription: 'Application web à rôles : les patients notent leurs mesures et reçoivent des recommandations écrites par IA, validées par un médecin. Lisez l’étude de cas.',
      before: 'Les mesures des patients et les consignes de suivi vivaient dans des notes éparpillées.',
      after: 'Les patients saisissent leurs mesures ; l’IA rédige des consignes qu’un médecin relit avant envoi.',
      tag: 'Healthtech · Web',
      title: 'Plateforme de suivi des maladies chroniques',
      summary: 'Une application web à rôles où les patients enregistrent leurs mesures de santé et reçoivent des recommandations rédigées par IA puis validées par un médecin.',
      metric: 'Rôles patient + médecin · sortie validée par un médecin',
      challenge:
        'Les patients qui gèrent une maladie chronique ont besoin d’un moyen simple de consigner leurs mesures et de recevoir des conseils en retour. Un modèle d’IA peut rédiger ces conseils en quelques secondes, et c’est précisément le problème : des suggestions médicales non relues, livrées directement au patient, sont un risque, pas une fonctionnalité. Le système devait être assez utile pour que les patients continuent de saisir, et assez sûr pour que rien ne leur parvienne sans qu’un clinicien l’ait lu. C’est la seconde exigence qui décide de l’architecture, parce qu’une règle ne suffit pas. Une consigne disant qu’un médecin doit valider avant diffusion est une consigne que quelqu’un saute un soir chargé ; la garantie ne tient que si sauter l’étape est quelque chose que le système ne sait pas exprimer.',
      approach: 'Nous avons intégré l’étape de validation clinique dans le modèle de données plutôt que de l’ajouter après coup. Les patients soumettent leurs mesures, issues de capteurs médicaux, via un parcours mobile-first et consultent tout leur historique. Chaque soumission génère un rapport rédigé par IA côté backend uniquement, jamais dans le navigateur, et ce brouillon atterrit dans la file d’un médecin, pas dans la boîte du patient. Le compte médecin relit, modifie et approuve chaque rapport et chaque prescription avant que le patient ne voie quoi que ce soit ; un brouillon non validé n’a aucun chemin vers le patient. L’authentification tourne sur Firebase avec vérification d’e-mail par OTP et connexion Google, sur une Realtime Database qui garde les deux historiques synchronisés.',
      result:
        'Une boucle patient/médecin opérationnelle (saisie, rédaction par l’IA, relecture clinique, diffusion), avec un historique complet des deux côtés et aucun chemin permettant à une sortie non relue d’atteindre un patient. Cette dernière clause est la conception même : la relecture clinique n’est pas une étape d’un flux que l’on pourrait réordonner ou sauter sous pression, c’est la seule arête entre un brouillon et la vue du patient. La différence compte précisément quand le système est chargé, pas quand on en fait la démonstration — et c’est le seul moment où une propriété de sûreté est réellement mise à l’épreuve.',
      outcomes: [
        'Deux rôles dans un même système : saisie patient, relecture médecin',
        'Rédaction par l’IA confinée au backend, derrière une validation clinique',
        'Le médecin modifie et valide chaque rapport et ordonnance avant diffusion',
        'Relecture imposée par le modèle de données, pas par une procédure qu’on peut sauter',
        'Historique complet des mesures et des traitements pour les deux rôles',
        'Firebase Auth avec vérification d’e-mail par code et connexion Google',
        'Responsive mobile-first sur tous les écrans',
      ],
      images: [
        { alt: 'Tableau de bord patient affichant les mesures de santé enregistrées et l’historique', caption: 'Tableau de bord patient : mesures et historique' },
        { alt: 'Formulaire de nouveau bilan où un patient soumet ses mesures de santé', caption: 'Soumission d’une nouvelle série de mesures' },
        { alt: 'Écran de validation médecin pour modifier et approuver un rapport rédigé par IA', caption: 'Validation médecin : chaque brouillon est relu et approuvé avant publication' },
      ],
    },

    'onyxia-jewelry': {
      name: 'Onyxia',
      metaDescription: 'Boutique en arabe pour une marque de bijoux : panier, paiement, livraison par wilaya et administration pour traiter les commandes. Lisez l’étude de cas.',
      tag: 'Commerce · Web',
      title: 'Onyxia : boutique de bijoux et poste de commandes',
      summary: 'Une boutique arabophone pour une marque de bijoux, avec panier, paiement, livraison par wilaya et une administration depuis laquelle l’équipe traite les commandes.',
      metric: 'Boutique + admin + tarifs de livraison',
      challenge:
        'Vendre des bijoux en ligne en Algérie, c’est traiter ce qu’un panier hébergé ne traite pas : une livraison tarifée par wilaya, des commandes confirmées par téléphone, et une équipe de boutique qui doit gérer stock et commandes sans toucher au code. Une plateforme hébergée suppose un tarif d’expédition unique, un paiement par carte et un client qui ne parle à personne. Rien de tout cela ne tient ici : le coût de livraison diffère entre quarante-huit wilayas, la plupart des commandes se règlent à la livraison après un appel de confirmation, et la personne qui tient la boutique est bijoutière, pas exploitante de logiciel. Tout ce qui exige un développeur pour changer un prix ou un tarif de livraison est un système que la boutique cessera d’utiliser.',
      approach:
        'La vitrine est volontairement sans dépendance côté front : HTML, CSS et JavaScript écrits à la main pour que les pages restent rapides sur des connexions mobiles, avec une mise en page arabe de droite à gauche de bout en bout et un sélecteur de langue dans l’en-tête. Ce choix n’est pas stylistique. Le bijou se vend par la photographie, donc les pages sont construites autour de grandes images, et le budget que ces images consomment sur une connexion mobile est un budget qu’un framework ne peut pas prendre en plus. Derrière se trouve un service Express et MongoDB couvrant produits, commandes, villes et langue, avec le téléversement d’images traité côté serveur. L’administration fait partie du même build : création et édition de produits, liste des commandes, et une vue par commande que la boutique utilise pour avancer dans sa journée, derrière une connexion à session.',
      result:
        'Une boucle de vente complète que la boutique exploite elle-même, du client qui parcourt le catalogue à l’équipe qui marque une commande comme honorée. Les parties qui réclament d’habitude un développeur — ajouter un produit, remplacer ses photos, changer le coût de livraison vers une wilaya, faire avancer une commande dans ses états — sont toutes des choses que la bijoutière fait depuis l’administration, ce qui fait la différence entre une vitrine à jour et une vitrine exacte pendant un mois puis discrètement fausse. La boutique n’attend pas un développeur pour mettre quelque chose de nouveau en vente, et rien ne se périme en attendant.',
      outcomes: [
        'Catalogue, pages produit, panier et commande en arabe',
        'Livraison traitée par ville plutôt qu’un tarif unique',
        'Catalogue porté par l’image, sans framework front qui dispute la bande passante',
        'Arabe et anglais, avec un sélecteur dans l’en-tête',
        'Administration des produits, des images et du statut des commandes',
        'Connexion à session pour l’équipe de la boutique',
      ],
      images: [
        { alt: 'Page d’accueil Onyxia avec le logo de la marque sur un ciel étoilé sombre', caption: 'La page d’accueil' },
      ],
    },
    'sotex': {
      name: 'Sotex',
      metaDescription: 'Boutique en arabe pour un seul produit, relancée à chaque article, du coffret beauté à l’isolation de véhicules, commandes suivies. Lisez l’étude de cas.',
      tag: 'Commerce · Web',
      title: 'Sotex : une boutique, n’importe quel produit, chaque commande suivie',
      metaTitle: 'Sotex : une boutique, n’importe quel produit',
      summary: 'Une boutique arabophone mono-produit relancée pour ce qui est en vente, d’un coffret beauté à l’isolation de véhicules, avec chaque commande dans un tableau de bord.',
      metric: 'Même boutique, tout produit · 58 wilayas',
      challenge:
        'Les petits vendeurs en Algérie poussent souvent un produit à la fois et changent quand arrive le suivant. Reconstruire une boutique à chaque lancement est lent, et les commandes qui arrivent par message ou par e-mail se perdent avant que quelqu’un ne rappelle le client. Le vendeur ne tiendra pas non plus un catalogue : il y a un produit, il est toute la page, et quand le produit change la page change avec lui. Ce qui varie d’un lancement à l’autre, ce n’est pas la mise en page mais les conditions commerciales — ce que coûte la chose, comment ce coût se calcule, et quelle livraison est incluse — donc ce sont ces parties-là qui doivent être de la configuration et non du code.',
      approach: 'La boutique est pensée pour un produit à la fois : une galerie, un bloc prix et un formulaire de commande côte à côte sur ordinateur, empilés sur mobile. Le produit, sa règle de prix et l’offre de livraison changent à chaque lancement : la même page a vendu un coffret beauté à 5 900 DA avec livraison offerte, et une isolation de véhicule à 750 DA le mètre carré, 700 DA au-delà de dix, livraison au bureau ou à domicile en plus. L’étape adresse couvre les 58 wilayas et leurs baladiyat, et le téléphone est validé au format algérien avant d’accepter la commande. Les commandes sont enregistrées dans Firestore, et une page d’administration protégée par Firebase Auth les liste avec les commandes en attente, terminées et le total des ventes.',
      result:
        'Une boutique que l’on peut pointer rapidement vers un nouveau produit, avec toutes les commandes au même endroit plutôt que dispersées dans des messages. Parce que la tarification est une règle et non un nombre, la même page a déjà vendu un article au prix unitaire et un autre au mètre carré avec un palier de volume, sans qu’aucun des deux soit un cas particulier écrit pour lui. Pointer la boutique vers le produit suivant est un changement de contenu : c’est la différence entre un lancement qui a lieu cette semaine et un lancement qui attend qu’un développeur se libère.',
      outcomes: [
        'Une vitrine réutilisée pour des produits et des règles de prix différents',
        'Prix forfaitaire et prix au mètre carré, avec un palier de volume',
        'Tarification exprimée comme une règle : un nouveau lancement est de la configuration, pas du code',
        'Sélection complète de la wilaya et de la baladiya sur les 58 wilayas',
        'Validation des numéros de téléphone algériens à l’envoi',
        'Tableau de bord d’administration avec statut des commandes et total des ventes',
        'Mise en page mobile-first de droite à gauche',
      ],
      images: [
        { alt: 'Boutique Sotex configurée pour un coffret beauté et soin à 5 900 DA avec livraison offerte partout en Algérie', caption: 'Premier lancement : un coffret beauté à prix fixe, livré gratuitement' },
        { alt: 'La même boutique Sotex configurée pour l’isolation de véhicules à 750 DA le mètre carré, livraison au bureau ou à domicile', caption: 'Deuxième lancement : la même page vend de l’isolation au mètre carré' },
        { alt: 'Formulaire de commande Sotex rempli : téléphone validé, wilaya et baladiya choisies, récapitulatif calculé', caption: 'Commande : 12 m² passent au palier de 700 DA, livraison ajoutée au total' },
        { alt: 'Tableau de bord Sotex avec totaux des commandes, en attente, terminées et ventes au-dessus de la liste des commandes', caption: 'Admin : chaque commande avec son statut, et le total des ventes' },
        { alt: 'Écran de connexion à l’administration Sotex', caption: 'Connexion admin via Firebase Auth' },
      ],
    },
    'gensior': {
      name: 'Gensior',
      metaDescription: 'Site en allemand pour un cabinet de conseil pharmaceutique spécialisé en gestion des eaux thermales, catalogue et contact inclus. Lisez l’étude de cas.',
      tag: 'Santé · Web',
      title: 'Gensior : un site de services pharmaceutiques en allemand',
      metaTitle: 'Gensior : services pharmaceutiques en allemand',
      summary: 'Un site germanophone pour un cabinet de conseil pharmaceutique spécialisé dans la gestion des eaux thermales, avec catalogue produits et prise de contact.',
      metric: 'Catalogue + contact, sans serveur',
      challenge:
        'Un cabinet de conseil en environnement réglementé a besoin d’un site qui inspire confiance à des pharmaciens et à des communes, présente une gamme de produits et reçoit les demandes, sans monter un backend à maintenir. L’audience est étroite et experte : embouteilleurs, sources thermales et services des eaux municipaux, qui jugeront le cabinet dès le premier paragraphe à la justesse du vocabulaire de la personne qualifiée et de l’audit BPF, en allemand. Une prose d’agence générique échoue immédiatement à ce test. La seconde contrainte est plus discrète : le cabinet, c’est une consultante, donc ce qui est construit doit continuer de fonctionner des années sans personne pour l’exploiter — ce qui écarte la réponse habituelle, un CMS avec une administration à corriger et une base à sauvegarder.',
      approach:
        'Construit comme une application React monopage sur Vite, avec les pages de services, le catalogue produit et le panier en composants distincts et Framer Motion pour les transitions : passer d’une section à l’autre ne coûte aucun aller-retour et se lit comme un geste voulu plutôt que comme des pages qui se rechargent. Le chemin de contact et de commande passe par une fonction Netlify plutôt que par un serveur, et elle existe pour une seule raison : la clé d’API du service d’e-mail doit vivre ailleurs que dans le navigateur, et une fonction est la plus petite chose qui convienne. Tout le reste est du fichier statique sur un CDN. Le texte allemand est organisé autour de la promesse réelle du cabinet — sécurité, conformité et qualité, de la source jusqu’à la libération — et non autour d’une liste de fonctionnalités.',
      result:
        'Un site qui présente le cabinet et ses produits en allemand et achemine les demandes vers l’équipe, déployé sans infrastructure à exploiter. Toute la surface dont un mainteneur doit se soucier est un dépôt Git et une variable d’environnement. Il n’y a pas de serveur qui puisse rester sans correctif, pas d’administration à compromettre, pas de base à restaurer — ce qui, pour un cabinet d’une personne, n’est pas tant une économie que la différence entre un site qui fonctionne encore dans trois ans et un site qui s’est arrêté sans bruit.',
      outcomes: [
        'Sections services, à propos et produits en allemand',
        'Catalogue produit avec un parcours de panier',
        'Application monopage : changer de section ne coûte aucun aller-retour',
        'Demandes traitées par une fonction serverless, seul endroit où une clé d’API peut vivre',
        'Pas de base de données, pas d’administration, rien à corriger périodiquement',
        'Déploiement statique, aucun serveur à maintenir',
      ],
      images: [
        { alt: 'Page d’accueil Gensior : accroche services pharmaceutiques sur une image d’eau', caption: 'Accueil : positionnement sur la gestion des eaux thermales' },
      ],
    },
    'thodz-drop': {
      name: 'THODZ Drop',
      metaTitle: 'THODZ Drop : conversion de fichiers sous Windows',
      metaDescription: 'Une application Windows en Rust qui convertit photos, vidéos et audio pendant le glisser : appuyez sur Alt, déposez sur un format. Sur le Microsoft Store.',
      tag: 'Utilitaires · Desktop',
      title: 'THODZ Drop : convertir un fichier pendant le glisser-déposer',
      summary: 'Notre application Windows, logée dans la barre des tâches, qui convertit un fichier pendant qu’on le fait glisser : on appuie sur Alt, on dépose le fichier sur une part de la roue, et le nouveau fichier apparaît à côté de l’original. Écrite en Rust et publiée sur le Microsoft Store.',
      metric: 'Glisser, Alt, déposer',
      before: 'Passer une photo HEIC en JPG ou couper une vidéo obligeait à ouvrir un logiciel, retrouver le fichier et l’exporter.',
      after: 'On fait glisser le fichier, on appuie sur Alt, on le dépose sur un format : le résultat est enregistré à côté de l’original.',
      challenge: 'La plupart des conversions de fichiers sont de petites corvées avec un grand détour : une photo de téléphone qu’un formulaire refuse, une vidéo trop lourde à envoyer, un enregistrement dont il faut couper la première minute. Chaque fois, il faut ouvrir un logiciel ou un site d’envoi, retrouver le fichier et choisir où enregistrer le résultat. Nous voulions que la conversion se fasse dans le geste qu’on utilise déjà pour déplacer un fichier, sur son propre PC, sans rien envoyer en ligne et sans compte.',
      approach: 'THODZ Drop attend dans la barre des tâches de Windows. On commence à faire glisser un fichier, ou cinquante, depuis l’Explorateur ou le bureau, on appuie sur Alt, et une roue s’ouvre sous le curseur avec les options qui conviennent à ces fichiers ; un deuxième Alt ouvre les Outils, un troisième les Actions. Chaque roue contient six favoris modifiables dans les réglages. Les outils qui demandent un choix, comme couper ou découper, ouvrent d’abord une petite fenêtre, avec un aperçu vidéo image par image et une forme d’onde pour placer les coupes. Les mêmes options sont dans le menu clic droit de l’Explorateur et sur un raccourci clavier, Ctrl+Alt+Espace. C’est une application Tauri au cœur en Rust : les images passent par une version figée de libvips, la vidéo et l’audio par une version LGPL figée de FFmpeg, et le fichier d’origine n’est jamais modifié.',
      result: 'La version 0.7 est sur le Microsoft Store pour Windows 10 et 11, avec son propre site, drop.thodz.com, où une copie fonctionnelle de la roue s’essaie dans le navigateur. Elle convertit, compresse, redimensionne et coupe images, vidéos et fichiers audio, et gère les sous-titres et les actions courantes sur les fichiers. L’intégration continue lance sous Windows, à chaque push, les tests de conversion, de nommage et de géométrie de la roue, ainsi qu’une mesure de vitesse sur une image de 12 mégapixels.',
      outcomes: [
        'Trois roues sous le curseur : Convertir, Outils et Actions',
        'Images, vidéos, audio et sous-titres convertis sans ouvrir de logiciel',
        'Couper et découper avec un aperçu image par image et une forme d’onde',
        'Menu clic droit de l’Explorateur et raccourci clavier Ctrl+Alt+Espace',
        'Tout se passe sur le PC : rien n’est envoyé, aucun compte, l’original intact',
        'Rust et Tauri, avec des versions figées de libvips et FFmpeg',
        'Publiée sur le Microsoft Store, testée sous Windows en intégration continue',
      ],
      images: [
        { alt: 'La roue Convertir sur drop.thodz.com : une photo choisie, PNG en surbrillance et le nom du fichier converti', caption: 'La roue Convertir, telle qu’elle tourne dans la démo de drop.thodz.com' },
        { alt: 'La fenêtre Couper avec l’aperçu vidéo, les boutons image par image, une forme d’onde orange et les temps de début et de fin', caption: 'Couper : un aperçu, une forme d’onde et des temps exacts' },
        { alt: 'La recherche d’options avec les formats de Convertir, de PNG à PDF, et des outils comme Compresser et redimensionner à 50 %', caption: 'Toutes les options, consultables quand la roue ne suffit pas' },
        { alt: 'Réglages de THODZ Drop : les formats de la roue Convertir pour les images, le raccourci clavier et le dossier de sortie', caption: 'Réglages : le contenu de chaque roue et le raccourci' },
        { alt: 'La fenêtre Copier vers avec trois dossiers enregistrés pour une photo', caption: 'Actions : copier un fichier vers un dossier enregistré en un dépôt' },
        { alt: 'La page d’accueil de drop.thodz.com : Drag. Tap Alt. Drop., avec une fenêtre de fichiers pour essayer la roue', caption: 'drop.thodz.com, où l’on essaie la roue avant d’installer' },
      ],
    },
    'destrukauto': {
      name: 'Destruk-Auto',
      metaTitle: 'Destruk-Auto : site démo pour un épaviste agréé',
      metaDescription: 'Un site démo pensé pour mobile pour un centre VHU agréé en Île-de-France : un appel ou un devis en 30 secondes, dès le premier écran. Lisez l’étude de cas.',
      tag: 'Automobile · Web',
      title: 'Destruk-Auto : un site démo pour un centre VHU',
      summary: 'Un site d’une page que nous avons conçu et développé pour proposer une refonte à Destruk-Auto, centre VHU agréé en Île-de-France. Il commence par ce que le visiteur est venu chercher : le prix de rachat, le numéro de téléphone et un devis en 30 secondes.',
      metric: 'Appel ou devis dès le premier écran',
      before: 'Un site WordPress, et des visiteurs qui veulent surtout deux réponses : prenez-vous ma voiture, et combien m’en donnez-vous ?',
      after: 'Une page pensée d’abord pour le mobile, qui s’ouvre sur la fourchette de prix, le numéro et un formulaire de devis en quelques champs.',
      challenge: 'Quand une voiture ne roule plus, son propriétaire veut savoir vite trois choses : le centre vient-il la chercher, combien sera-t-il payé, et les papiers sont-ils en règle. Il pose souvent la question depuis son téléphone, parfois au bord de la route. La page devait répondre aux trois dès le premier écran et mener à l’une de deux actions, un appel ou une demande de rappel, sans photos de banque d’images ni chiffres invérifiables.',
      approach: 'Nous l’avons construite en un seul fichier HTML statique, CSS et JavaScript intégrés : aucune compilation, un chargement rapide et une remise simple. Le premier écran porte l’offre (enlèvement gratuit, rachat entre 50 et 150 euros selon l’état), un bouton d’appel et un formulaire qui ne demande que l’immatriculation, l’état du véhicule, le code postal et un téléphone. Viennent ensuite les trois étapes, les services, le numéro d’agrément VHU et le certificat de destruction, les départements couverts, une FAQ et les avis. Sur mobile, une barre d’appel reste en bas de l’écran. Le style associe anthracite et jaune haute visibilité, avec une dépanneuse dessinée plutôt que des photos de stock, en thème clair et sombre. Les contenus viennent du site actuel du centre, et les chiffres et avis sont signalés pour validation par le client.',
      result: 'La démo est en ligne sur un lien Cloudflare Pages privé pour que le client la consulte, exclue des moteurs de recherche par noindex. Le formulaire n’a pas encore de backend ; il en aura un, avec les chiffres confirmés, si le client donne suite.',
      outcomes: [
        'Offre, numéro et formulaire de devis dès le premier écran',
        'Un devis en quatre champs : immatriculation, état, code postal, téléphone',
        'Une barre d’appel qui reste à l’écran sur mobile',
        'Agrément VHU et certificat de destruction mis en avant',
        'Thèmes clair et sombre, textes en français, aucune photo de stock',
        'Un seul fichier statique, sans compilation, hébergé sur Cloudflare Pages',
      ],
      images: [
        { alt: 'Accueil de la démo Destruk-Auto : épave enlevée gratuitement et jusqu’à 150 euros, un bouton d’appel et une dépanneuse dessinée', caption: 'Le premier écran : l’offre, le numéro et le bouton d’appel' },
        { alt: 'La page démo Destruk-Auto, du formulaire de devis aux étapes, aux services et à l’agrément', caption: 'La page : devis, trois étapes, services et agrément' },
        { alt: 'Le même premier écran en thème sombre', caption: 'Le thème sombre' },
      ],
    },
    'social-publishing': {
      name: 'Publication sociale THODZ',
      metaTitle: 'Publication automatisée sur les réseaux sociaux',
      metaDescription: 'Comment THODZ publie sur YouTube, X, Instagram, Facebook, Threads, Bluesky, Mastodon et DEV depuis un seul calendrier auto-hébergé. Lisez l’étude de cas.',
      tag: 'Marketing · Automatisation',
      title: 'Publier sur huit réseaux sociaux depuis un seul calendrier',
      summary: 'Notre propre outil de publication, sur social.thodz.com : un planificateur open source que nous hébergeons nous-mêmes, relié à huit plateformes. Un post est écrit une fois et part sur chaque canal qui lui convient, à l’heure prévue.',
      metric: 'Un calendrier, huit plateformes',
      before: 'La même actualité publiée à la main, une plateforme après l’autre.',
      after: 'Les posts sont programmés une fois dans un seul calendrier et publiés sur chaque canal adapté au format.',
      challenge: 'Une petite équipe qui développe des logiciels doit aussi les montrer. Publier la même actualité à la main sur YouTube, X, Instagram, Facebook, Threads, Bluesky, Mastodon et DEV prend plus de temps que de l’écrire, et chaque plateforme attend un format différent. Les planificateurs hébergés facturent par canal et gardent les connexions aux comptes. Nous voulions un seul endroit pour préparer la semaine, notre propre serveur pour garder ces connexions, et une vue claire de ce qui est parti et de ce qui a échoué.',
      approach: 'Nous hébergeons un planificateur open source sur social.thodz.com et y avons relié les comptes de THODZ. Les canaux sont regroupés selon le type de post : les captures d’écran vont sur Bluesky, Mastodon, Threads et X ; les vidéos courtes sur Facebook et Instagram ; YouTube reçoit les vidéos ; les articles techniques partent sur DEV. Un post est écrit une fois, rattaché à un groupe et programmé. Le calendrier affiche chaque post par jour et par semaine, avec une marque pour chaque publication réussie et une alerte sur celles qui ont échoué.',
      result: 'Les posts de THODZ passent par ce calendrier : en décembre 2026, il a publié des captures de projets, des annonces de cours et des articles sur Flutter sur l’ensemble des canaux. Nous pouvons mettre en place le même outil pour un client, sur une infrastructure qu’il contrôle.',
      outcomes: [
        'Huit plateformes depuis un seul calendrier : YouTube, X, Instagram, Facebook, Threads, Bluesky, Mastodon et DEV',
        'Canaux regroupés par format : captures, vidéos courtes, articles techniques',
        'Écrit une fois, programmé une fois, publié à l’heure',
        'Une marque sur chaque post publié et une alerte sur ceux qui ont échoué',
        'Auto-hébergé : les connexions aux comptes restent sur notre serveur',
      ],
      images: [
        { alt: 'Le calendrier de publication de décembre 2026 avec des posts sur plusieurs jours et les canaux regroupés par format', caption: 'La vue du mois : les posts par jour, les canaux par format' },
      ],
    },
    'focuslock': {
      name: 'Focus Lock',
      metaDescription: 'Une application Windows qui verrouille jeux et logiciels choisis tant que les tâches du jour ne sont pas faites, avec XP et niveaux. Lisez l’étude de cas.',
      tag: 'Productivité · Desktop',
      title: 'Focus Lock : méritez votre temps de jeu',
      summary: 'Une application Windows qui garde les jeux et les applications choisies verrouillés tant que les tâches du jour ne sont pas faites, avec XP et niveaux à la clé.',
      metric: 'Verrouillage par tâches, XP et niveaux',
      challenge:
        'Les bloqueurs qui se contentent d’interdire une application sont désactivés en une semaine. Le comportement ne tient que si ce qui est bloqué peut être regagné. Tous les bloqueurs échouent de la même façon : ils fonctionnent tant que dure la nouveauté, puis l’utilisateur les désactive, parce que la seule chose entre lui et le jeu est sa propre volonté et que le logiciel s’est posé en adversaire. Durcir l’application du blocage n’y change rien — sur sa propre machine, on finit toujours par gagner cette dispute. Ce qui survit, c’est de changer la nature de la récompense : quelque chose que l’on gagne plutôt que quelque chose dont on est privé.',
      approach:
        'Focus Lock inverse le bloqueur habituel : au lieu d’interdire les jeux, il les garde derrière la liste de tâches et les libère quand le travail est fait. Le cadrage est donné dès la première ligne de l’interface — gagnez votre temps de jeu — et le mode focus est un bouton que l’on presse, pas un horaire imposé, ce qui laisse l’utilisateur auteur de la contrainte plutôt que son sujet. Les tâches portent une priorité et rapportent de l’XP à la validation, ce qui alimente des niveaux et des accomplissements. Trois compteurs surmontent la liste : niveau courant, progression d’XP, et tâches faites sur celles du jour, de sorte que l’état de la barrière est visible avant de commencer plutôt que découvert au moment où quelque chose refuse de se lancer. C’est une application Electron avec un rendu React et TypeScript, l’état dans Zustand, et SQLite pour un stockage local durable : rien ne quitte la machine.',
      result:
        'Une version Windows fonctionnelle, publiée sous licence MIT avec un guide de contribution et un code de conduite. L’open source est la bonne valeur par défaut pour cet outil-là : un logiciel qui décide de ce que vous avez le droit de lancer sur votre propre ordinateur est un logiciel que vous devriez pouvoir lire. Il n’y a par ailleurs ni compte, ni synchronisation, ni serveur — donc rien qui puisse être injoignable au moment précis où vous voulez débloquer quelque chose, une panne qui détruirait définitivement la confiance dans un outil de productivité.',
      outcomes: [
        'Liste de tâches avec priorités et suivi d’achèvement',
        'XP, niveaux et accomplissements liés au travail terminé',
        'Mode focus qui verrouille les applications sélectionnées',
        'Trois compteurs au-dessus de la liste : niveau, progression d’XP, tâches du jour',
        'Mode focus lancé volontairement, pas imposé par un horaire',
        'Stockage local SQLite, sans compte ni synchronisation',
        'Open source sous licence MIT, avec un guide de contribution',
      ],
      images: [
        { alt: 'Tableau de bord Focus Lock : niveau, progression XP, tâches terminées et liste de tâches', caption: 'Le tableau de bord : niveau, XP et les tâches du jour' },
      ],
    },

    'djalil-location': {
      name: 'Djalil Location',
      metaDescription: 'Application Windows hors ligne d’abord pour un loueur de voitures : flotte, clients, réservations et disponibilités en base locale. Lisez l’étude de cas.',
      before: 'Des réservations tenues dans un cahier, et une double réservation découverte quand deux clients venaient chercher la même voiture.',
      after: 'Une application desktop hors ligne réunit flotte, clients et réservations, et refuse tout chevauchement avant l’enregistrement.',
      tag: 'Location · Desktop',
      title: 'Djalil Location : un tableau de bord pour loueur de voitures',
      metaTitle: 'Djalil Location : tableau de bord pour loueur',
      summary:
        'Une application de bureau Windows hors-ligne d’abord pour une agence de location : flotte, clients, réservations et disponibilité sur une base locale, pour que le comptoir continue de tourner sans connexion.',
      metric: 'Hors-ligne d’abord · double réservation bloquée deux fois',
      challenge:
        'Une agence de location tourne sur un comptoir, pas sur un cloud. Le système doit s’ouvrir instantanément, continuer à fonctionner quand la connexion tombe, et garder les données clients et contrats sur une machine que le propriétaire contrôle plutôt que sur le serveur d’un tiers. L’erreur coûteuse dans ce métier, c’est de louer deux fois la même voiture sur les mêmes heures : les règles de réservation doivent tenir même quand deux réservations sont saisies à quelques minutes d’intervalle.',
      approach:
        'Construit en Electron avec une interface Vue 3 et SQLite sur disque, accessible via une couche IPC typée protégée par un verrou, afin que le rendu ne touche jamais directement la base. L’accès est tenu par le propriétaire : mot de passe défini au premier lancement, hachage Argon2, code de récupération écrit, limitation à cinq tentatives, et verrouillage automatique à l’inactivité ou au verrouillage de Windows. Le chevauchement est vérifié deux fois — en direct dans le formulaire de réservation, qui nomme la réservation ou la période d’entretien en conflit et garde le bouton Enregistrer désactivé, puis de nouveau à l’intérieur de la transaction d’écriture. La règle est semi-ouverte à la minute : une voiture rendue à 10:00 peut repartir à 10:00. La disponibilité est une frise dont les barres sont placées à la minute, avec une plage de dates conservée dans l’URL. Les sauvegardes tournent en local chaque jour et vers n’importe quel stockage compatible S3, compressées et chiffrées en AES-256-GCM avant de quitter la machine.',
      result:
        'Les six phases sont en place : la coquille applicative et la base, les voitures et les clients, les réservations avec protection contre le chevauchement, la disponibilité et le tableau de bord, les réglages et les sauvegardes, et un installeur par utilisateur signé avec mises à jour en arrière-plan. Le chemin de sauvegarde cloud est testé contre un serveur local parlant S3 ; il n’a pas encore tourné contre un compte réel chez un fournisseur.',
      outcomes: [
        'Fonctionne hors ligne sur une base SQLite locale',
        'Double réservation bloquée deux fois : en direct dans le formulaire, puis dans la transaction d’écriture',
        'Frise de disponibilité à la minute, avec la date à laquelle chaque voiture se libère',
        'Arabe, français et anglais avec une vraie mise en page RTL, thèmes clair et sombre',
        'Sauvegardes locales quotidiennes et copies cloud chiffrées compatibles S3, restaurées via un redémarrage protégé',
        'Installeur Windows par utilisateur avec mises à jour automatiques en arrière-plan',
      ],
      images: [
        { alt: 'Tableau de bord propriétaire en français : compteurs de flotte, prochaines réservations, départs et retours du jour, état de la flotte en direct', caption: 'Le tableau de bord : flotte, revenu du mois, et ce qui bouge aujourd’hui' },
        { alt: 'Grille de la flotte en français avec filtres par catégorie et une pastille de statut sur chaque voiture', caption: 'La flotte, filtrée par catégorie, chaque voiture marquée libre, louée ou en entretien' },
        { alt: 'Le même écran de flotte en arabe, inversé de droite à gauche avec la barre latérale à droite', caption: 'Le même écran en arabe, inversé de droite à gauche' },
        { alt: 'Écran de disponibilité avec périodes prédéfinies et une frise des réservations par voiture sur quatre jours', caption: 'Disponibilité : périodes, frise par voiture, et quand chaque voiture se libère' },
        { alt: 'Fenêtre de nouvelle réservation avec client, voiture, dates et heures, une confirmation verte que la voiture est libre, et un total estimé', caption: 'Le formulaire de réservation : la vérification de conflit tourne au fil des dates' },
        { alt: 'Page de détail d’une réservation avec un parcours de statut en trois étapes, les fiches client et voiture, les dates et le montant', caption: 'Une réservation : parcours de statut, client, voiture et montant' },
        { alt: 'Le même tableau de bord en mode sombre', caption: 'Le même tableau de bord en mode sombre' },
      ],
    },
  },
};

export default fr;
