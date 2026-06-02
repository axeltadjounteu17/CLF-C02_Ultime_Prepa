window.FLASHCARDS_DATA = [
  {
    "id": "fc_1",
    "theme": "Securite",
    "front": "Ne plus confondre :\n1. AWS CloudTrail",
    "back": "MOT-CLÉ : \"QUI A FAIT QUOI ET QUAND ?\"\n➜ C'est le JOURNAL DE BORD / L'HISTORIQUE des actions.\n➜ Il enregistre CHAQUE appel API (chaque clic console, chaque commande).\n➜ Répond à : \"Qui a supprimé ce bucket à 3h du matin ?\"\n🧠 ASTUCE : Trail = Piste = On SUIT LA TRACE de quelqu'un.\n⚠️  NE PAS CONFONDRE AVEC :\n- CloudWatch (qui surveille les PERFORMANCES, pas les actions humaines)\n- Config (qui surveille l'ÉTAT des ressources, pas qui les a changées)"
  },
  {
    "id": "fc_2",
    "theme": "Securite",
    "front": "Ne plus confondre :\n2. Amazon CloudWatch",
    "back": "MOT-CLÉ : \"COMBIEN ? À QUEL NIVEAU ? ALARME !\"\n➜ C'est le TABLEAU DE BORD DES PERFORMANCES en temps réel.\n➜ Métriques : CPU à 95%, mémoire pleine, temps de réponse Lambda.\n➜ Alarmes : \"Si CPU > 80% pendant 5 min → envoie un SMS via SNS.\"\n➜ Logs : stocke et affiche les journaux d'exécution (ex: erreurs Lambda).\n🧠 ASTUCE : Watch = Montre/Surveiller = Je REGARDE les compteurs.\n⚠️  NE PAS CONFONDRE AVEC :\n- CloudTrail (qui dit QUI a fait quoi, pas combien de CPU)\n- Trusted Advisor (qui donne des CONSEILS, pas des métriques brutes)"
  },
  {
    "id": "fc_3",
    "theme": "Securite",
    "front": "Ne plus confondre :\n3. AWS Config",
    "back": "MOT-CLÉ : \"EST-CE QUE MA RESSOURCE EST CONFORME ?\"\n➜ C'est le VÉRIFICATEUR DE CONFORMITÉ en continu.\n➜ Surveille l'ÉTAT de vos ressources (pas les personnes).\n➜ Exemple : \"Ce Security Group a-t-il le port 22 ouvert ? → NON-CONFORME\"\n➜ Peut CORRIGER automatiquement (Remediation).\n🧠 ASTUCE : Config = Configuration = L'ÉTAT ACTUEL est-il correct ?\n⚠️  NE PAS CONFONDRE AVEC :\n- CloudTrail (Trail = qui a CHANGÉ, Config = est-ce CONFORME maintenant)\n- Inspector (Inspector scanne les FAILLES logicielles dans l'OS)"
  },
  {
    "id": "fc_4",
    "theme": "Securite",
    "front": "Ne plus confondre :\n4. Amazon Inspector",
    "back": "MOT-CLÉ : \"Y A-T-IL DES FAILLES DANS MON LOGICIEL / OS ?\"\n➜ C'est le SCANNER DE VULNÉRABILITÉS logicielles.\n➜ Il scanne DEDANS l'instance EC2 : paquets obsolètes, CVE connues.\n➜ Exemple : \"Votre version d'OpenSSL a une faille critique CVE-2024-XX.\"\n🧠 ASTUCE : Inspector = Inspecteur de police = Il FOUILLE À L'INTÉRIEUR.\n⚠️  NE PAS CONFONDRE AVEC :\n- Macie (Macie cherche des DONNÉES sensibles dans S3, pas des failles)\n- GuardDuty (GuardDuty détecte des COMPORTEMENTS suspects réseau)\n- Config (Config vérifie la CONFIGURATION, pas le contenu logiciel)"
  },
  {
    "id": "fc_5",
    "theme": "Securite",
    "front": "Ne plus confondre :\n5. Amazon GuardDuty",
    "back": "MOT-CLÉ : \"QUELQU'UN ATTAQUE MON RÉSEAU !\"\n➜ C'est le DÉTECTEUR DE MENACES RÉSEAU intelligent (IDS).\n➜ Analyse les logs VPC Flow, DNS, CloudTrail avec du Machine Learning.\n➜ Exemple : \"Une EC2 communique avec une IP de crypto-mining connue !\"\n➜ Exemple : \"Un login Root depuis un pays inhabituel !\"\n🧠 ASTUCE : Guard = Garde du corps = Il SURVEILLE les intrus réseau.\n⚠️  NE PAS CONFONDRE AVEC :\n- Inspector (Inspector regarde DEDANS la machine, GuardDuty AUTOUR)\n- WAF (WAF bloque les requêtes HTTP, GuardDuty détecte les menaces)\n- Shield (Shield protège contre DDoS, GuardDuty DÉTECTE les attaques)"
  },
  {
    "id": "fc_6",
    "theme": "Securite",
    "front": "Ne plus confondre :\n6. Amazon Macie",
    "back": "MOT-CLÉ : \"Y A-T-IL DES DONNÉES SENSIBLES CACHÉES DANS S3 ?\"\n➜ C'est le CHASSEUR DE DONNÉES PERSONNELLES (PII) dans Amazon S3.\n➜ Utilise le ML pour trouver : numéros de carte bleue, emails, n° sécu.\n➜ Exemple : \"Un fichier CSV dans votre bucket contient 50 000 emails !\"\n🧠 ASTUCE : Macie = \"Macie\" = Ma vie privée = DONNÉES PERSONNELLES.\n⚠️  NE PAS CONFONDRE AVEC :\n- Inspector (failles logicielles EC2 ≠ données sensibles S3)\n- GuardDuty (menaces réseau ≠ données personnelles cachées)"
  },
  {
    "id": "fc_7",
    "theme": "Securite",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Votre entreprise a subi une attaque par injection SQL sur son site e-\ncommerce. Quel service utiliser pour bloquer ces requêtes ?\"",
    "back": "➜ AWS WAF (L'attaque cible la couche applicative HTTP)."
  },
  {
    "id": "fc_8",
    "theme": "Securite",
    "front": "Ne plus confondre :\n7. AWS WAF vs AWS Shield — LE DUO DÉFENSIF",
    "back": "AWS WAF = \"PARE-FEU WEB\" (Couche 7 - HTTP)\n➜ Bloque : injections SQL, XSS, bots, IPs malveillantes\n➜ Niveau : requêtes HTTP/HTTPS (Layer 7 applicatif)\n➜ Vous CRÉEZ vos règles (ex: bloquer si >500 req/min par IP)\nAWS Shield = \"BOUCLIER ANTI-DDOS\" (Couche 3/4 - Réseau)\n➜ Standard : gratuit, protection DDoS basique automatique\n➜ Advanced : payant, protection DDoS renforcée + REMBOURSEMENT\ndes surcoûts causés par l'attaque (DDoS Cost Protection)\n➜ Niveau : volumétrique réseau (floods TCP/UDP/SYN)\n🧠 ASTUCE :\nWAF = Firewall = Filtre les REQUÊTES WEB intelligemment\nShield = Bouclier = Absorbe les INONDATIONS de trafic brut\n🔑 PIÈGE EXAMEN : \"Remboursement des coûts liés à une attaque DDoS\"\n→ C'est SHIELD ADVANCED (jamais WAF).\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Votre entreprise a subi une attaque par injection SQL sur son site e-\ncommerce. Quel service utiliser pour bloquer ces requêtes ?\"\n➜ AWS WAF (L'attaque cible la couche applicative HTTP)."
  },
  {
    "id": "fc_9",
    "theme": "Securite",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vous devez stocker les identifiants de votre base de données RDS et\nassurer leur rotation tous les 30 jours sans modifier le code.\"",
    "back": "➜ AWS Secrets Manager."
  },
  {
    "id": "fc_10",
    "theme": "Securite",
    "front": "Ne plus confondre :\nAWS KMS vs AWS Secrets Manager vs AWS Certificate Manager (ACM)",
    "back": "AWS KMS (Key Management Service)\n➜ Gère les CLÉS DE CHIFFREMENT (encrypt/decrypt)\n➜ Chiffre les données \"au repos\" : S3, EBS, RDS\n➜ MOT-CLÉ : \"Chiffrer mes données / Encryption at rest\"\nAWS Secrets Manager\n➜ Stocke les MOTS DE PASSE et identifiants de BDD\n➜ ROTATION AUTOMATIQUE des mots de passe (sa force unique)\n➜ MOT-CLÉ : \"Stocker et TOURNER mes mots de passe BDD\"\nAWS Certificate Manager (ACM)\n➜ Gère les CERTIFICATS SSL/TLS (HTTPS)\n➜ Certificats gratuits pour CloudFront et ELB\n➜ MOT-CLÉ : \"Activer HTTPS / Chiffrement en transit\"\n🔑 RÉSUMÉ EN 1 LIGNE :\nKMS = chiffrer les DONNÉES\nSecrets Manager = stocker les MOTS DE PASSE\nACM = activer HTTPS sur les sites\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vous devez stocker les identifiants de votre base de données RDS et\nassurer leur rotation tous les 30 jours sans modifier le code.\"\n➜ AWS Secrets Manager."
  },
  {
    "id": "fc_11",
    "theme": "Securite",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Une application tournant sur EC2 doit lire des fichiers dans S3.\nComment accorder cet accès de manière sécurisée ?\"",
    "back": "➜ Attacher un IAM Role à l'instance EC2."
  },
  {
    "id": "fc_12",
    "theme": "Securite",
    "front": "Ne plus confondre :\nIAM User vs IAM Role vs IAM Group vs IAM Policy",
    "back": "IAM User     = UNE PERSONNE (login + mot de passe)\nIAM Group    = UN DÉPARTEMENT (ex: \"Comptabilité\" → droits en lecture)\nIAM Role     = UN COSTUME temporaire (un service ou une personne l'enfile)\nIAM Policy   = LA LISTE DE DROITS (le document JSON Allow/Deny)\n🧠 ANALOGIE DU BUREAU :\nUser = L'employé avec son badge\nGroup = Le service (Marketing, IT) avec un badge commun\nRole = Le badge visiteur temporaire qu'on prête\nPolicy = Ce qui est écrit sur le badge (portes autorisées)\n🔑 PIÈGES EXAMEN :\n- \"Un service EC2 doit accéder à S3\" → IAM ROLE (jamais User)\n- \"Gérer les droits de 50 développeurs\" → IAM GROUP + Policy\n- \"Accès temporaire à un partenaire\" → IAM ROLE (cross-account)\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Une application tournant sur EC2 doit lire des fichiers dans S3.\nComment accorder cet accès de manière sécurisée ?\"\n➜ Attacher un IAM Role à l'instance EC2."
  },
  {
    "id": "fc_13",
    "theme": "Securite",
    "front": "Ne plus confondre :\nSCP vs IAM Policy — LA HIÉRARCHIE DU POUVOIR",
    "back": "IAM Policy = Droits DANS un compte (ce que l'utilisateur peut faire)\nSCP (Service Control Policy) = Frontière AU-DESSUS des comptes\n➜ Fixée par AWS Organizations sur TOUS les comptes enfants\n➜ Même le Root du compte enfant ne peut pas la contourner !\n🧠 ASTUCE : SCP = Le PDG interdit. Même le directeur local ne peut rien.\nIAM Policy = Le directeur local autorise ses employés.\n🔑 PIÈGE EXAMEN : \"Empêcher TOUTE création hors Europe\"\n→ C'est une SCP (jamais une simple IAM Policy)."
  },
  {
    "id": "fc_14",
    "theme": "Securite",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vous développez une application mobile et avez besoin d'authentifier\nvos millions d'utilisateurs via Facebook ou Google.\"",
    "back": "➜ Amazon Cognito."
  },
  {
    "id": "fc_15",
    "theme": "Securite",
    "front": "Ne plus confondre :\nIAM Identity Center (ex-SSO) vs Amazon Cognito",
    "back": "IAM Identity Center\n➜ Pour les EMPLOYÉS de l'entreprise\n➜ Se connecter à la console AWS avec l'Active Directory du bureau\n➜ MOT-CLÉ : \"Single Sign-On employés → console AWS\"\nAmazon Cognito\n➜ Pour les CLIENTS / UTILISATEURS FINAUX d'une app mobile ou web\n➜ Inscription, login, \"Se connecter avec Google/Facebook\"\n➜ MOT-CLÉ : \"Login utilisateur dans MON application\"\n🧠 ASTUCE :\nIdentity Center = badge EMPLOYÉ pour entrer au bureau AWS\nCognito = compte CLIENT pour utiliser votre appli\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vous développez une application mobile et avez besoin d'authentifier\nvos millions d'utilisateurs via Facebook ou Google.\"\n➜ Amazon Cognito."
  },
  {
    "id": "fc_16",
    "theme": "Securite",
    "front": "Ne plus confondre :\nAWS Artifact vs AWS Audit Manager vs AWS Trusted Advisor",
    "back": "AWS Artifact\n➜ PORTAIL DE DOCUMENTS de conformité (PDF à télécharger)\n➜ Rapports SOC, ISO 27001, BAA (HIPAA), PCI-DSS d'AWS\n➜ MOT-CLÉ : \"Télécharger un certificat de conformité AWS\"\nAWS Audit Manager\n➜ AUTOMATISE la collecte de preuves d'audit pour VOTRE compte\n➜ MOT-CLÉ : \"Préparer MON audit de conformité\"\nAWS Trusted Advisor\n➜ CONSULTANT VIRTUEL qui analyse votre compte sur 5 piliers\n➜ Coût, Performance, Sécurité, Tolérance, Limites de service\n➜ MOT-CLÉ : \"Quels sont mes problèmes et gaspillages ?\"\n🧠 RÉSUMÉ :\nArtifact = les PAPIERS d'AWS (certificats officiels Amazon)\nAudit Manager = préparer MES PREUVES d'audit\nTrusted Advisor = le CONSEILLER qui me dit ce qui va pas"
  },
  {
    "id": "fc_17",
    "theme": "Stockage Bdd",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Votre application legacy nécessite un système de fichiers partagé qui\nutilise le protocole SMB pour des serveurs Windows.\"",
    "back": "➜ Amazon FSx for Windows File Server."
  },
  {
    "id": "fc_18",
    "theme": "Stockage Bdd",
    "front": "Ne plus confondre :\nAmazon S3 vs EBS vs EFS vs FSx — LE GRAND TABLEAU",
    "back": "┌──────────┬───────────────────────┬──────────────────────────────────┐\nSERVICE   C'EST QUOI ?           ANALOGIE\n├──────────┼───────────────────────┼──────────────────────────────────┤\nS3        Stockage d'OBJETS      Google Drive / Dropbox\n(fichiers, images,     Vous déposez des fichiers,\nvidéos, backups)       pas de disque dur à gérer\n├──────────┼───────────────────────┼──────────────────────────────────┤\nEBS       DISQUE DUR virtuel     Le disque C: de votre PC\nattaché à UNE EC2      1 disque = 1 seul PC\n(1 AZ uniquement)      Ne se partage pas\n├──────────┼───────────────────────┼──────────────────────────────────┤\nEFS       Stockage RÉSEAU partagé Un NAS au bureau Linux\nentre PLUSIEURS EC2    Tout le monde y accède\n(Multi-AZ, Linux)      (LINUX uniquement)\n├──────────┼───────────────────────┼──────────────────────────────────┤\nFSx       Stockage réseau        Un NAS au bureau Windows\nWindows (SMB) ou       Ou un serveur Lustre HPC\nLustre (HPC)\n└──────────┴───────────────────────┴──────────────────────────────────┘\n🔑 PIÈGES EXAMEN FRÉQUENTS :\n- \"Partager des fichiers entre plusieurs EC2 Linux\" → EFS\n- \"Partager des fichiers en réseau Windows (SMB)\" → FSx for Windows\n- \"Stocker des images/vidéos accessibles par URL\" → S3\n- \"Le disque système d'une instance EC2\" → EBS\n- \"Stockage illimité d'objets\" → S3 (EBS a une taille fixe)\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Votre application legacy nécessite un système de fichiers partagé qui\nutilise le protocole SMB pour des serveurs Windows.\"\n➜ Amazon FSx for Windows File Server."
  },
  {
    "id": "fc_19",
    "theme": "Stockage Bdd",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vous devez stocker des archives médicales pendant 10 ans pour des\nraisons de conformité légale au coût le plus bas possible.\"",
    "back": "➜ S3 Glacier Deep Archive."
  },
  {
    "id": "fc_20",
    "theme": "Stockage Bdd",
    "front": "Ne plus confondre :\nLES CLASSES S3 — NE PLUS LES CONFONDRE",
    "back": "Du PLUS CHER au MOINS CHER (et du plus rapide au plus lent) :\n1. S3 Standard\n➜ Accès fréquent, temps réel\n➜ Site web, app, données actives\n➜ \"J'en ai besoin MAINTENANT et SOUVENT\"\n2. S3 Standard-IA (Infrequent Access)\n➜ Données peu consultées MAIS récupération immédiate\n➜ Backups, données de reprise après sinistre\n➜ \"J'en ai rarement besoin MAIS quand oui, c'est urgent\"\n3. S3 One Zone-IA\n➜ Comme IA mais sur UNE SEULE AZ (moins résilient)\n➜ Données facilement re-créables\n➜ \"C'est pas grave si je le perds, je peux le refaire\"\n4. S3 Intelligent-Tiering\n➜ AWS DÉCIDE AUTOMATIQUEMENT la classe optimale\n➜ \"Je ne sais pas à quelle fréquence j'y accèderai\"\n➜ 🔑 PIÈGE : c'est le SEUL qui bouge tout seul !\n5. S3 Glacier Instant Retrieval\n➜ Archive MAIS récupération en millisecondes\n➜ \"Archive que je consulte 1x par trimestre, vite\"\n6. S3 Glacier Flexible Retrieval\n➜ Archive, récupération en minutes à heures\n➜ \"Archive annuelle, je peux attendre quelques heures\"\n7. S3 Glacier Deep Archive\n➜ LE MOINS CHER ABSOLU, récupération 12-48h\n➜ \"Conformité légale 10 ans, je ne l'ouvrirai peut-être jamais\"\n➜ 🔑 PIÈGE EXAMEN : dès qu'on dit \"10 ans\" + \"moins cher\" → ICI\n🧠 ASTUCE MÉMO : Plus c'est FROID, moins ça coûte, plus c'est LENT.\nStandard = HOT 🔥 → Glacier Deep = GLACIAL 🧊\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vous devez stocker des archives médicales pendant 10 ans pour des\nraisons de conformité légale au coût le plus bas possible.\"\n➜ S3 Glacier Deep Archive."
  },
  {
    "id": "fc_21",
    "theme": "Stockage Bdd",
    "front": "Ne plus confondre :\nS3 Lifecycle Policy vs S3 Intelligent-Tiering",
    "back": "S3 Lifecycle Policy\n➜ VOUS définissez les règles de transition\n➜ Ex: \"Après 30j → IA. Après 90j → Glacier. Après 365j → Supprimer.\"\n➜ MOT-CLÉ : \"Règle automatique que JE configure\"\nS3 Intelligent-Tiering\n➜ AWS décide TOUT SEUL en observant les accès\n➜ Pas besoin de configurer de règle\n➜ MOT-CLÉ : \"AWS optimise AUTOMATIQUEMENT pour moi\""
  },
  {
    "id": "fc_22",
    "theme": "Stockage Bdd",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vous lancez un jeu mobile mondial qui nécessite une base de données\nclé-valeur avec une latence en millisecondes et un scaling automatique.\"",
    "back": "➜ Amazon DynamoDB."
  },
  {
    "id": "fc_23",
    "theme": "Stockage Bdd",
    "front": "Ne plus confondre :\nLE GRAND TABLEAU DES BDD AWS",
    "back": "┌──────────────┬──────────────────┬─────────────────────────────────┐\nSERVICE       TYPE              CAS D'USAGE UNIQUE\n├──────────────┼──────────────────┼─────────────────────────────────┤\nRDS           SQL relationnel   MySQL, PostgreSQL, Oracle,\n(Managé)          MariaDB, SQL Server classique\n├──────────────┼──────────────────┼─────────────────────────────────┤\nAurora        SQL relationnel   MySQL/PostgreSQL TURBO (5x\n(Haute perf AWS)  plus rapide). Créé par Amazon.\n├──────────────┼──────────────────┼─────────────────────────────────┤\nDynamoDB      NoSQL clé-valeur  Serverless, milliseconde,\n+ document        apps gaming/mobile/IoT\n├──────────────┼──────────────────┼─────────────────────────────────┤\nElastiCache   Cache mémoire     Redis/Memcached : sessions,\nIN-MEMORY (RAM)   leaderboards, sub-milliseconde\n├──────────────┼──────────────────┼─────────────────────────────────┤\nRedshift      Data Warehouse    Analytique BI sur PÉTAOCTETS\n(OLAP)            d'historique. Requêtes lourdes.\n├──────────────┼──────────────────┼─────────────────────────────────┤\nNeptune       BDD de Graphes    Réseaux sociaux, fraude,\n\"amis d'amis\", recommandations\n├──────────────┼──────────────────┼─────────────────────────────────┤\nDocumentDB    NoSQL Document    Compatible MongoDB managé\n(JSON)\n├──────────────┼──────────────────┼─────────────────────────────────┤\nTimestream    Séries            IoT, capteurs, données\ntemporelles       horodatées à haute fréquence\n├──────────────┼──────────────────┼─────────────────────────────────┤\nQLDB          Registre          Historique IMMUABLE de\nimmuable (Ledger) transactions (blockchain-like)\n├──────────────┼──────────────────┼─────────────────────────────────┤\nKeyspaces     Apache Cassandra  Compatible Cassandra managé\n(Managé)\n└──────────────┴──────────────────┴─────────────────────────────────┘\n🔑 PIÈGES EXAMEN :\n- \"Base relationnelle SQL classique\" → RDS\n- \"MySQL/PostgreSQL mais ultra-rapide AWS\" → Aurora\n- \"Serverless + NoSQL + milliseconde\" → DynamoDB\n- \"Cache en mémoire sub-milliseconde\" → ElastiCache\n- \"Analyser des To d'historiques de ventes\" → Redshift\n- \"Réseau social, amis d'amis, fraude\" → Neptune\n- \"Données IoT horodatées\" → Timestream\n- \"Historique immuable, audit financier\" → QLDB\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vous lancez un jeu mobile mondial qui nécessite une base de données\nclé-valeur avec une latence en millisecondes et un scaling automatique.\"\n➜ Amazon DynamoDB."
  },
  {
    "id": "fc_24",
    "theme": "Stockage Bdd",
    "front": "Ne plus confondre :\nRDS vs Aurora — ATTENTION À CE PIÈGE",
    "back": "RDS = la version \"STANDARD\" managée (MySQL, PostgreSQL, Oracle, etc.)\nAurora = la version \"TURBO\" créée par AWS (compatible MySQL/PostgreSQL)\nLes DEUX sont relationnels. Les DEUX sont managés.\nMAIS Aurora est :\n✓ 5x plus rapide que MySQL standard\n✓ 3x plus rapide que PostgreSQL standard\n✓ Réplication automatique sur 3 AZ (6 copies des données)\n✓ Option \"Aurora Serverless\" (scale automatique)\n🔑 PIÈGE : \"Base MySQL la plus performante d'AWS\" → Aurora (pas RDS)"
  },
  {
    "id": "fc_25",
    "theme": "Stockage Bdd",
    "front": "Ne plus confondre :\nDynamoDB vs ElastiCache — LE PIÈGE DE LA VITESSE",
    "back": "DynamoDB = BDD NoSQL persistante (les données RESTENT)\n➜ Stockage permanent de documents/clés-valeurs\n➜ Latence : millisecondes\n➜ Serverless, auto-scaling\nElastiCache = Cache TEMPORAIRE en RAM (les données DISPARAISSENT)\n➜ Accélérateur pour soulager une autre BDD\n➜ Latence : sub-milliseconde (micro-secondes)\n➜ Moteurs : Redis ou Memcached\n🔑 PIÈGE : \"Soulager une BDD RDS trop chargée en lectures\" → ElastiCache\n(on ne remplace PAS la BDD, on met un cache DEVANT)"
  },
  {
    "id": "fc_26",
    "theme": "Stockage Bdd",
    "front": "Ne plus confondre :\nRedshift vs Athena — DEUX OUTILS D'ANALYSE, MAIS DIFFÉRENTS",
    "back": "Amazon Redshift\n➜ Data Warehouse PROVISIONNÉ (cluster de serveurs)\n➜ Données déjà CHARGÉES dans Redshift\n➜ Pour : analyses BI lourdes et répétitives sur pétaoctets\n➜ MOT-CLÉ : \"Entrepôt de données / Data Warehouse / BI\"\nAmazon Athena\n➜ Requêtes SQL DIRECTEMENT sur S3 (Serverless)\n➜ Pas besoin de charger les données ailleurs\n➜ Pour : analyses ponctuelles sur des fichiers CSV/JSON dans S3\n➜ MOT-CLÉ : \"Requête SQL sur S3 sans serveur\"\n🔑 PIÈGE : \"Analyser des CSV dans S3 sans ETL\" → Athena\n\"Data Warehouse BI massif\" → Redshift"
  },
  {
    "id": "fc_27",
    "theme": "Stockage Bdd",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vous voulez migrer votre base de données Oracle on-premise vers Amazon\nPostgreSQL tout en convertissant le schéma de manière automatisée.\"",
    "back": "➜ AWS SCT (Schema Conversion Tool) + AWS DMS."
  },
  {
    "id": "fc_28",
    "theme": "Stockage Bdd",
    "front": "Ne plus confondre :\nDMS vs SCT vs DataSync vs Snow Family",
    "back": "AWS DMS (Database Migration Service)\n➜ Migre les DONNÉES d'une BDD vers une autre BDD\n➜ Fonctionne en continu (réplication)\n➜ MOT-CLÉ : \"Copier le CONTENU de ma base\"\nAWS SCT (Schema Conversion Tool)\n➜ Convertit le SCHÉMA (structure des tables) d'un moteur à un autre\n➜ Ex: Oracle → PostgreSQL (traduit le code SQL)\n➜ MOT-CLÉ : \"Traduire la STRUCTURE de ma base\"\nAWS DataSync\n➜ Transfère des FICHIERS (pas des BDD) vers S3/EFS/FSx\n➜ Rapide, automatisé, via Internet ou Direct Connect\n➜ MOT-CLÉ : \"Copier des fichiers en masse vers le Cloud\"\nAWS Snow Family (Snowball, Snowcone, Snowmobile)\n➜ Transfert PHYSIQUE par appareil livré à votre bureau\n➜ Pour : connexion Internet trop lente ou inexistante\n➜ MOT-CLÉ : \"J'ai 100 To et du très mauvais Internet rural\"\n🧠 RÉSUMÉ :\nDMS = migrer le CONTENU d'une BDD\nSCT = traduire la STRUCTURE d'une BDD\nDataSync = copier des FICHIERS\nSnow Family = envoyer PHYSIQUEMENT des disques durs\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vous voulez migrer votre base de données Oracle on-premise vers Amazon\nPostgreSQL tout en convertissant le schéma de manière automatisée.\"\n➜ AWS SCT (Schema Conversion Tool) + AWS DMS."
  },
  {
    "id": "fc_29",
    "theme": "Compute Reseau",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vous voulez déployer une application web rapidement. Vous avez le code,\nmais vous ne voulez pas gérer l'infrastructure sous-jacente.\"",
    "back": "➜ AWS Elastic Beanstalk."
  },
  {
    "id": "fc_30",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nEC2 vs Lambda vs Fargate vs Lightsail vs Beanstalk — QUI FAIT QUOI ?",
    "back": "┌──────────────┬────────────────────┬──────────────────────────────┐\nSERVICE       MODÈLE              ANALOGIE\n├──────────────┼────────────────────┼──────────────────────────────┤\nEC2           IaaS — Serveur      Louer un appartement vide :\nvirtuel que VOUS    vous gérez les meubles,\ngérez (OS, patchs)  l'électricité, le ménage.\n├──────────────┼────────────────────┼──────────────────────────────┤\nLambda        Serverless —        Prendre un taxi : vous payez\nFonction courte     la course uniquement. Pas de\n(max 15 min)        voiture à entretenir.\n├──────────────┼────────────────────┼──────────────────────────────┤\nFargate       Serverless pour     Un taxi... mais pour vos\nCONTENEURS Docker   conteneurs Docker.\n(via ECS ou EKS)    Pas de serveur à gérer.\n├──────────────┼────────────────────┼──────────────────────────────┤\nLightsail     VPS simplifié       Un Airbnb tout inclus :\ntout-en-un          WiFi, meubles, tout est\n(petit budget)      déjà là, prix fixe.\n├──────────────┼────────────────────┼──────────────────────────────┤\nBeanstalk     PaaS — Vous         Un hôtel : vous amenez\ndéposez le code,    vos valises (code), ils\nAWS gère le reste   font tout le reste.\n└──────────────┴────────────────────┴──────────────────────────────┘\n🔑 PIÈGES EXAMEN :\n- \"Exécuter du code sans gérer de serveur\" → Lambda\n- \"Exécuter des conteneurs sans gérer de serveur\" → Fargate\n- \"Héberger un WordPress simplement à bas prix\" → Lightsail\n- \"Upload mon code, AWS gère le scaling et l'infra\" → Beanstalk\n- \"Contrôle total sur l'OS et le serveur\" → EC2\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vous voulez déployer une application web rapidement. Vous avez le code,\nmais vous ne voulez pas gérer l'infrastructure sous-jacente.\"\n➜ AWS Elastic Beanstalk."
  },
  {
    "id": "fc_31",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nECS vs EKS vs Fargate — LE TRIO DES CONTENEURS",
    "back": "Amazon ECS (Elastic Container Service)\n➜ Orchestrateur de conteneurs Docker PROPRE à AWS\n➜ Simple à utiliser, intégré nativement\n➜ MOT-CLÉ : \"Docker managé par AWS\"\nAmazon EKS (Elastic Kubernetes Service)\n➜ Orchestrateur Kubernetes managé\n➜ Standard open-source mondial, plus complexe\n➜ MOT-CLÉ : \"Kubernetes managé sur AWS\"\nAWS Fargate\n➜ PAS un orchestrateur, c'est un MOTEUR d'exécution\n➜ Il REMPLACE les instances EC2 sous ECS ou EKS\n➜ MOT-CLÉ : \"Exécuter mes conteneurs SANS gérer de serveur\"\n🧠 SCHÉMA SIMPLE :\nECS ou EKS = le CHEF D'ORCHESTRE (qui organise les conteneurs)\nFargate = le MUSICIEN INVISIBLE (qui les exécute sans serveur)\nEC2 = le MUSICIEN VISIBLE (vous gérez la machine)\nOn choisit : ECS + Fargate, ECS + EC2, EKS + Fargate, ou EKS + EC2"
  },
  {
    "id": "fc_32",
    "theme": "Compute Reseau",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Votre entreprise a besoin d'exécuter un traitement d'images par lots\n(batch) qui peut être interrompu et repris plus tard sans problème.\"",
    "back": "➜ EC2 Spot Instances (pour économiser jusqu'à 90%)."
  },
  {
    "id": "fc_33",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nLES 4 MODÈLES DE TARIFICATION EC2",
    "back": "1. On-Demand (À la demande)\n➜ Pas d'engagement, prix plein\n➜ \"Je ne sais pas combien de temps j'en ai besoin\"\n2. Reserved Instances / Savings Plans\n➜ Engagement 1 ou 3 ans → jusqu'à -72%\n➜ \"Je sais que j'en ai besoin 24/7 pendant 3 ans\"\n➜ 🔑 PIÈGE : charge STABLE et PRÉVISIBLE = Reserved\n3. Spot Instances\n➜ Jusqu'à -90% MAIS AWS peut couper à tout moment\n➜ \"Mon job tolère les interruptions (batch, calcul)\"\n➜ 🔑 PIÈGE : \"fault-tolerant\" + \"moins cher\" = Spot\n4. Dedicated Hosts (Hôtes dédiés)\n➜ Serveur physique entier réservé pour vous seul\n➜ \"Ma licence Oracle/Windows exige un serveur physique dédié\"\n➜ 🔑 PIÈGE : \"licence BYOL\" ou \"conformité physique\" = Dedicated\n🧠 RÉSUMÉ RAPIDE :\nFlexible = On-Demand\nPrévisible = Reserved / Savings Plans\nInterruptible = Spot\nLicence serveur physique = Dedicated Hosts\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Votre entreprise a besoin d'exécuter un traitement d'images par lots\n(batch) qui peut être interrompu et repris plus tard sans problème.\"\n➜ EC2 Spot Instances (pour économiser jusqu'à 90%)."
  },
  {
    "id": "fc_34",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nVPC, Subnet, IGW, NAT, Security Group, NACL — LA VUE D'ENSEMBLE",
    "back": "┌────────────────── VPC (Réseau Virtuel Privé) ──────────────────┐\n┌─── Subnet Public ───┐    ┌─── Subnet Privé ───┐\n[EC2 Web Server]          [RDS Database]\nSecurity Group ✓          Security Group ✓\n└──── NACL ────────────┘    └──── NACL ────────────┘\n[Internet Gateway]──→ Subnet Public (accès Internet)\n[NAT Gateway]────→ Subnet Privé (sortir SANS être vu)"
  },
  {
    "id": "fc_35",
    "theme": "Compute Reseau",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vous souhaitez bloquer explicitement l'adresse IP 198.51.100.5\npour qu'elle n'accède pas à votre sous-réseau public.\"",
    "back": "➜ Network ACL (NACL)."
  },
  {
    "id": "fc_36",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nSecurity Group vs NACL — LE PIÈGE CLASSIQUE DE L'EXAMEN",
    "back": "┌───────────────────┬──────────────────┬──────────────────────────┐\nSECURITY GROUP    NACL\n├───────────────────┼──────────────────┼──────────────────────────┤\nNiveau             INSTANCE (EC2)    SUBNET (sous-réseau)\nType               Stateful          Stateless\nRègles             ALLOW seulement   ALLOW et DENY\nPar défaut         Tout bloqué IN    Tout autorisé\nTout autorisé OUT\nÉvaluation         Toutes les règles Ordre numérique\n└───────────────────┴──────────────────┴──────────────────────────┘\n🧠 ANALOGIE :\nSecurity Group = Le VIGILE à la porte de VOTRE appartement\nNACL = Le GARDIEN à l'entrée de L'IMMEUBLE\n🔑 PIÈGES EXAMEN :\n- \"Bloquer une IP spécifique\" → NACL (car il peut DENY)\n- \"Autoriser le port 443 pour une instance\" → Security Group\n- \"Stateful = se souvient du retour\" → Security Group\n- \"Stateless = vérifie entrée ET sortie séparément\" → NACL\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vous souhaitez bloquer explicitement l'adresse IP 198.51.100.5\npour qu'elle n'accède pas à votre sous-réseau public.\"\n➜ Network ACL (NACL)."
  },
  {
    "id": "fc_37",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nVPC Peering vs Transit Gateway vs VPC Endpoint",
    "back": "VPC Peering\n➜ Connecter 2 VPC entre eux (1 à 1, pas transitif)\n➜ MOT-CLÉ : \"Relier 2 VPC entre eux directement\"\nTransit Gateway\n➜ HUB CENTRAL connectant des centaines de VPC + VPN + DX\n➜ MOT-CLÉ : \"Étoile réseau centrale pour tout connecter\"\nVPC Endpoint\n➜ Tunnel PRIVÉ vers un service AWS (S3, DynamoDB)\n➜ Le trafic ne passe JAMAIS par Internet\n➜ MOT-CLÉ : \"Accéder à S3 sans passer par Internet\"\n🔑 PIÈGE : \"Connecter 100 VPC\" → Transit Gateway (pas 100 Peerings !)"
  },
  {
    "id": "fc_38",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nDirect Connect vs VPN (Site-to-Site)",
    "back": "AWS Direct Connect\n➜ Câble FIBRE PHYSIQUE privé entre votre bureau et AWS\n➜ Latence stable, haut débit garanti\n➜ Installation : semaines/mois\n➜ MOT-CLÉ : \"Connexion privée dédiée / fibre / haute bande passante\"\nAWS Site-to-Site VPN\n➜ Tunnel CHIFFRÉ via Internet public existant\n➜ Rapide à mettre en place (minutes)\n➜ Moins stable (dépend d'Internet)\n➜ MOT-CLÉ : \"Connexion chiffrée rapide via Internet\"\n🔑 PIÈGE EXAMEN :\n\"Connexion PRIVÉE, ne passe PAS par Internet\" → Direct Connect\n\"Connexion sécurisée RAPIDE à mettre en place\" → VPN"
  },
  {
    "id": "fc_39",
    "theme": "Compute Reseau",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vous voulez fournir une latence ultra-faible à vos utilisateurs\nmondiaux pour un jeu multijoueur UDP en utilisant le réseau privé AWS.\"",
    "back": "➜ AWS Global Accelerator."
  },
  {
    "id": "fc_40",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nRoute 53 vs CloudFront vs Global Accelerator",
    "back": "Route 53 = Le DNS (annuaire téléphonique d'Internet)\n➜ Traduit \"monsite.com\" → adresse IP du serveur\n➜ Politiques : Simple, Weighted, Latency, Failover, Geolocation\n➜ MOT-CLÉ : \"Nom de domaine, DNS, routage par pays/latence\"\nCloudFront = Le CDN (cache mondial de contenu)\n➜ Met en cache les fichiers proches de l'utilisateur (Edge Locations)\n➜ MOT-CLÉ : \"Accélérer vidéos/images/site statique mondialement\"\nGlobal Accelerator = Le RACCOURCI réseau AWS\n➜ Utilise le réseau privé d'AWS (pas le cache)\n➜ Améliore les performances d'apps TCP/UDP\n➜ MOT-CLÉ : \"Accélérer une app dynamique (pas du cache)\"\n🔑 DIFFÉRENCE CLÉ :\nCloudFront = cache du CONTENU statique (images, vidéos)\nGlobal Accelerator = accélère le TRAFIC dynamique (APIs, jeux)\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vous voulez fournir une latence ultra-faible à vos utilisateurs\nmondiaux pour un jeu multijoueur UDP en utilisant le réseau privé AWS.\"\n➜ AWS Global Accelerator."
  },
  {
    "id": "fc_41",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nALB vs NLB vs GLB — LES 3 LOAD BALANCERS",
    "back": "ALB (Application Load Balancer) — Couche 7 (HTTP/HTTPS)\n➜ Pour : sites web, APIs REST, microservices\n➜ Routage par URL, header, hostname\n➜ MOT-CLÉ : \"Traffic WEB HTTP intelligent\"\nNLB (Network Load Balancer) — Couche 4 (TCP/UDP)\n➜ Pour : jeux vidéo, IoT, flux massifs TCP bruts\n➜ Ultra-rapide, millions de req/sec, IP statique\n➜ MOT-CLÉ : \"Traffic TCP/UDP ultra performant\"\nGLB (Gateway Load Balancer) — Couche 3\n➜ Pour : inspecter le trafic avec des appliances tierces\n➜ Firewall virtuel, IDS/IPS tiers\n➜ MOT-CLÉ : \"Inspection de sécurité par un tiers\"\n🔑 PIÈGE : \"HTTP/HTTPS + routage intelligent\" → ALB\n\"TCP pur + haute performance\" → NLB"
  },
  {
    "id": "fc_42",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nCloudFormation vs Elastic Beanstalk vs CDK",
    "back": "CloudFormation = Infrastructure as Code (YAML/JSON)\n➜ Décrit TOUTE votre infra dans un fichier texte\n➜ Crée VPC + EC2 + RDS + S3 en un clic\n➜ MOT-CLÉ : \"Template YAML/JSON pour recréer mon infra\"\nElastic Beanstalk = PaaS (Platform as a Service)\n➜ Upload votre code → AWS gère le scaling, l'OS, le LB\n➜ Utilise CloudFormation EN DESSOUS (invisible)\n➜ MOT-CLÉ : \"Je donne mon code, AWS fait le déploiement\"\nAWS CDK = Infrastructure as Code MAIS en vrai langage de prog\n➜ Écrivez en Python, TypeScript, Java au lieu de YAML\n➜ Se compile en CloudFormation\n➜ MOT-CLÉ : \"CloudFormation mais en Python/TypeScript\""
  },
  {
    "id": "fc_43",
    "theme": "Compute Reseau",
    "front": "Ne plus confondre :\nLa Suite CI/CD AWS — CodeCommit → CodeBuild → CodeDeploy → CodePipeline",
    "back": "1. CodeCommit = STOCKER le code (comme GitHub)\n➜ \"Où est mon code source ?\"\n2. CodeBuild = COMPILER le code (Build/Test)\n➜ \"Transformer le code source en application prête\"\n3. CodeDeploy = DÉPLOYER le code sur les serveurs\n➜ \"Envoyer l'app sur mes EC2/Lambda/on-premise\"\n4. CodePipeline = ORCHESTRER tout le pipeline CI/CD\n➜ \"Le chef d'orchestre qui enchaîne 1→2→3 automatiquement\"\n🧠 ANALOGIE USINE :\nCodeCommit = L'entrepôt de matières premières\nCodeBuild = L'usine de fabrication\nCodeDeploy = Le camion de livraison\nCodePipeline = Le directeur d'usine"
  },
  {
    "id": "fc_44",
    "theme": "Ia Couts Services",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Votre entreprise reçoit des milliers d'avis clients en texte libre\net souhaite détecter automatiquement si l'avis est positif ou négatif.\"",
    "back": "➜ Amazon Comprehend."
  },
  {
    "id": "fc_45",
    "theme": "Ia Couts Services",
    "front": "Ne plus confondre :\nLES 10 SERVICES IA/ML QU'ON CONFOND TOUT LE TEMPS",
    "back": "┌──────────────┬──────────────────────┬──────────────────────────────┐\nSERVICE       CE QU'IL FAIT         MOT-CLÉ UNIQUE\n├──────────────┼──────────────────────┼──────────────────────────────┤\nRekognition   Analyse d'IMAGES      \"C'est un chat sur la photo\"\net VIDÉOS (visages,   Visages, objets, célébrités\nobjets, texte)\n├──────────────┼──────────────────────┼──────────────────────────────┤\nTextract      Extraction de TEXTE   \"Lire une FACTURE scannée\"\ndepuis documents      Tableaux, formulaires, OCR\n(OCR intelligent)\n├──────────────┼──────────────────────┼──────────────────────────────┤\nComprehend    Analyse du SENTIMENT  \"Ce tweet est NÉGATIF\"\net du LANGAGE (NLP)   Entités, sentiments, langue\n├──────────────┼──────────────────────┼──────────────────────────────┤\nLex           CHATBOT vocal/texte   \"Alexa, où est mon colis ?\"\n(Conversation NLU)    Bot qui COMPREND et RÉPOND\n├──────────────┼──────────────────────┼──────────────────────────────┤\nPolly         Texte → VOIX          \"Lire un texte à voix haute\"\n(Text-to-Speech)      Synthèse vocale naturelle\n├──────────────┼──────────────────────┼──────────────────────────────┤\nTranscribe    VOIX → Texte          \"Écrire ce que dit la vidéo\"\n(Speech-to-Text)      Sous-titres, transcriptions\n├──────────────┼──────────────────────┼──────────────────────────────┤\nTranslate     Traduction de LANGUE  \"Traduire FR → EN\"\nComme Google Translate\n├──────────────┼──────────────────────┼──────────────────────────────┤\nSageMaker     Construire VOS        \"Je crée MON propre modèle\"\nPROPRES modèles ML    Notebook, entraînement, GPU\n(pour data scientists)\n├──────────────┼──────────────────────┼──────────────────────────────┤\nBedrock       Utiliser des modèles  \"Je veux du GPT/Claude sans\nIA FONDAMENTAUX       rien construire moi-même\"\npré-entraînés (LLM)   IA Générative (Gen AI)\n├──────────────┼──────────────────────┼──────────────────────────────┤\nCodeGuru      Analyse de CODE       \"Mon code Java a un bug ?\"\nsource (review +      Review + Profiler de code\nperformance)\n└──────────────┴──────────────────────┴──────────────────────────────┘\n🧠 MÉMO ULTRA-RAPIDE :\nIMAGE → Rekognition\nDOCUMENT SCANNÉ / FACTURE → Textract\nSENTIMENT D'UN TEXTE → Comprehend\nCHATBOT → Lex\nLIRE À VOIX HAUTE → Polly\nÉCRIRE CE QU'ON ENTEND → Transcribe\nTRADUIRE → Translate\nCRÉER MON MODÈLE ML → SageMaker\nUTILISER UN MODÈLE LLM EXISTANT → Bedrock\nANALYSER MON CODE → CodeGuru\n🔑 PIÈGES EXAMEN FRÉQUENTS :\n- \"Reconnaître des visages\" → Rekognition (PAS Textract)\n- \"Extraire des champs d'une facture\" → Textract (PAS Rekognition)\n- \"Analyser le sentiment client\" → Comprehend (PAS Lex)\n- \"Créer un chatbot interactif\" → Lex (PAS Comprehend)\n- Polly = PARLER, Transcribe = ÉCOUTER (inverses !)\n- SageMaker = JE CONSTRUIS, Bedrock = J'UTILISE un modèle existant\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Votre entreprise reçoit des milliers d'avis clients en texte libre\net souhaite détecter automatiquement si l'avis est positif ou négatif.\"\n➜ Amazon Comprehend."
  },
  {
    "id": "fc_46",
    "theme": "Ia Couts Services",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vous avez une application e-commerce. L'application de facturation\ntombe souvent en panne sous la charge. Comment éviter de perdre les\ncommandes pendant ces pannes (découplage) ?\"",
    "back": "➜ Amazon SQS (Simple Queue Service)."
  },
  {
    "id": "fc_47",
    "theme": "Ia Couts Services",
    "front": "Ne plus confondre :\nAmazon SNS vs Amazon SQS — LE PIÈGE N°1 DE L'EXAMEN",
    "back": "Amazon SNS (Simple Notification Service)\n➜ Mode : PUSH (je CRIE à tout le monde)\n➜ 1 message → envoyé à PLUSIEURS abonnés en même temps\n➜ Pas de file d'attente, pas de stockage\n➜ Ex : email, SMS, notification push, appel Lambda\n➜ MOT-CLÉ : \"Notification / Alerte / Fan-out\"\nAmazon SQS (Simple Queue Service)\n➜ Mode : PULL (le consommateur VIENT CHERCHER)\n➜ 1 message → dans une FILE D'ATTENTE → 1 consommateur\n➜ Le message RESTE dans la file jusqu'à traitement\n➜ Ex : commandes à traiter, jobs en attente\n➜ MOT-CLÉ : \"File d'attente / Découplage / Tampon\"\n🧠 ANALOGIE GÉNIALE :\nSNS = La RADIO 📻 : elle diffuse, tout le monde entend en même temps\nSQS = La BOÎTE AUX LETTRES 📬 : le message attend qu'on vienne\n🔑 PIÈGE CLASSIQUE :\n\"Envoyer une alerte à plusieurs services\" → SNS\n\"Garantir qu'aucun message n'est perdu si le serveur est down\" → SQS\n\"Découpler deux applications\" → SQS\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vous avez une application e-commerce. L'application de facturation\ntombe souvent en panne sous la charge. Comment éviter de perdre les\ncommandes pendant ces pannes (découplage) ?\"\n➜ Amazon SQS (Simple Queue Service)."
  },
  {
    "id": "fc_48",
    "theme": "Ia Couts Services",
    "front": "Ne plus confondre :\nAmazon EventBridge vs AWS Step Functions",
    "back": "EventBridge = Le BUS D'ÉVÉNEMENTS central\n➜ \"Quand X arrive → déclenche Y\"\n➜ Ex : \"Quand un objet arrive dans S3 → lance Lambda\"\n➜ MOT-CLÉ : \"Événement déclenche action / Event-driven\"\nStep Functions = L'ORCHESTRATEUR DE WORKFLOW\n➜ Enchaîne des étapes dans un ORDRE PRÉCIS (1→2→3→4)\n➜ Gère les conditions, les boucles, les erreurs\n➜ MOT-CLÉ : \"Workflow / Pipeline d'étapes / Orchestration\"\n🧠 ANALOGIE :\nEventBridge = La SONNETTE (ding → quelqu'un réagit)\nStep Functions = La RECETTE DE CUISINE (étape 1, puis 2, puis 3...)"
  },
  {
    "id": "fc_49",
    "theme": "Ia Couts Services",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vous envisagez de migrer votre datacenter vers AWS et souhaitez\nconnaître le coût mensuel estimé de cette nouvelle architecture.\"",
    "back": "➜ AWS Pricing Calculator."
  },
  {
    "id": "fc_50",
    "theme": "Ia Couts Services",
    "front": "Ne plus confondre :\nCost Explorer vs Budgets vs Pricing Calculator vs Trusted Advisor",
    "back": "vs Cost & Usage Report (CUR)\nAWS Cost Explorer\n➜ VISUALISER et ANALYSER les dépenses passées et futures\n➜ Graphiques, tendances, recommandations Savings Plans\n➜ MOT-CLÉ : \"Voir mes dépenses en graphiques\"\nAWS Budgets\n➜ Définir un SEUIL et être ALERTÉ quand on le dépasse\n➜ Ex : \"M'alerter si je dépasse 500$ ce mois\"\n➜ Peut déclencher des ACTIONS (stopper des ressources)\n➜ MOT-CLÉ : \"Alarme de budget / Seuil d'alerte\"\nAWS Pricing Calculator\n➜ ESTIMER le coût AVANT de déployer (devis)\n➜ \"Combien coûtera mon architecture si je mets 5 EC2 + 1 RDS ?\"\n➜ MOT-CLÉ : \"Devis / Estimation prévisionnelle\"\nAWS Cost & Usage Report (CUR)\n➜ Le rapport DÉTAILLÉ COMPLET (fichier CSV brut)\n➜ Chaque ligne = chaque micro-ressource facturée\n➜ MOT-CLÉ : \"Le rapport le plus détaillé qui existe\"\nAWS Trusted Advisor\n➜ CONSULTANT qui analyse 5 piliers (pas que le coût)\n➜ Coût + Sécurité + Performance + Tolérance + Limites\n➜ MOT-CLÉ : \"Conseils globaux sur tout mon compte\"\n🧠 RÉSUMÉ EN 1 MOT :\nCost Explorer = VOIR le passé\nBudgets = ALERTER sur le futur\nPricing Calculator = ESTIMER avant d'acheter\nCUR = RAPPORT ultra-détaillé brut\nTrusted Advisor = CONSEILLER global\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vous envisagez de migrer votre datacenter vers AWS et souhaitez\nconnaître le coût mensuel estimé de cette nouvelle architecture.\"\n➜ AWS Pricing Calculator."
  },
  {
    "id": "fc_51",
    "theme": "Ia Couts Services",
    "front": "Ne plus confondre :\nConsolidated Billing vs Cost Allocation Tags",
    "back": "Consolidated Billing (via AWS Organizations)\n➜ UNE SEULE facture pour TOUS les comptes de l'entreprise\n➜ Avantage : réductions de volume (plus on dépense, moins c'est cher)\n➜ MOT-CLÉ : \"1 facture pour 10 comptes + réduction volume\"\nCost Allocation Tags\n➜ ÉTIQUETTES sur les ressources pour TRIER la facture\n➜ Ex : Tag \"Projet=Noël2026\" → voir combien ce projet a coûté\n➜ MOT-CLÉ : \"Savoir quel projet/équipe coûte combien\"\n🧠 ANALOGIE :\nConsolidated Billing = 1 relevé bancaire pour toute la famille\nTags = des post-it \"Courses\", \"Loisirs\", \"Vacances\" sur chaque achat"
  },
  {
    "id": "fc_52",
    "theme": "Ia Couts Services",
    "front": "Ne plus confondre :\nAWS Organizations vs AWS Control Tower",
    "back": "Organizations = L'outil pour CRÉER et GÉRER plusieurs comptes\n➜ SCP, Consolidated Billing, hiérarchie d'OUs\n➜ MOT-CLÉ : \"Gérer mes 50 comptes AWS\"\nControl Tower = L'outil pour CONFIGURER un environnement multi-comptes\n➜ Landing Zone, Guardrails, conformité automatique\n➜ MOT-CLÉ : \"Configurer mon organisation avec les bonnes pratiques\"\n🧠 ANALOGIE :\nOrganizations = L'organigramme de l'entreprise\nControl Tower = Le bureau des RH qui applique les règles de conduite"
  },
  {
    "id": "fc_53",
    "theme": "Ia Couts Services",
    "front": "Ne plus confondre :\nAmazon Connect vs Amazon Pinpoint vs Amazon SES",
    "back": "Amazon Connect = Centre d'APPELS téléphoniques (call center)\n➜ MOT-CLÉ : \"Support client par TÉLÉPHONE\"\nAmazon Pinpoint = Marketing MULTICANAL ciblé (SMS, email, push)\n➜ MOT-CLÉ : \"Campagne marketing / analyse comportementale\"\nAmazon SES = Envoi d'EMAILS en masse (technique)\n➜ MOT-CLÉ : \"Envoyer des emails transactionnels (confirmations)\"\n🧠 RÉSUMÉ :\nConnect = TÉLÉPHONE 📞\nPinpoint = MARKETING CIBLÉ 🎯\nSES = EMAIL TECHNIQUE 📧"
  },
  {
    "id": "fc_54",
    "theme": "Ia Couts Services",
    "front": "Ne plus confondre :\nAWS Outposts vs AWS Wavelength vs AWS Local Zones",
    "back": "AWS Outposts = AWS CHEZ VOUS (rack dans votre datacenter)\n➜ MOT-CLÉ : \"AWS dans MON datacenter local\"\nAWS Wavelength = AWS dans les ANTENNES 5G des opérateurs\n➜ MOT-CLÉ : \"Latence ultra-faible pour apps mobiles 5G\"\nAWS Local Zones = Mini-régions AWS PROCHES de grandes villes\n➜ MOT-CLÉ : \"AWS plus proche de mes utilisateurs dans une ville\""
  },
  {
    "id": "fc_55",
    "theme": "Ia Couts Services",
    "front": "SCÉNARIO D'EXAMEN\n\n\"Vos ingénieurs ont besoin d'utiliser un logiciel de CAO 3D lourd mais\nils travaillent sur des PC portables bas de gamme. Vous ne voulez pas\nleur donner un bureau complet, juste ce logiciel.\"",
    "back": "➜ Amazon AppStream 2.0."
  },
  {
    "id": "fc_56",
    "theme": "Ia Couts Services",
    "front": "Ne plus confondre :\nAmazon WorkSpaces vs Amazon AppStream 2.0",
    "back": "WorkSpaces = BUREAU VIRTUEL complet (VDI)\n➜ Windows ou Linux complet dans le cloud\n➜ L'utilisateur a son propre PC virtuel persistant\n➜ MOT-CLÉ : \"Un PC complet dans le cloud\"\nAppStream 2.0 = APPLICATION unique en streaming\n➜ On stream UNE application (ex: AutoCAD) via navigateur\n➜ Pas de bureau complet, juste l'app\n➜ MOT-CLÉ : \"Streamer une seule application\"\n🧠 ANALOGIE :\nWorkSpaces = Un PC portable prêté\nAppStream = Un logiciel accessible via un site web\n💡 SCÉNARIO D'EXAMEN TYPIQUE :\n\"Vos ingénieurs ont besoin d'utiliser un logiciel de CAO 3D lourd mais\nils travaillent sur des PC portables bas de gamme. Vous ne voulez pas\nleur donner un bureau complet, juste ce logiciel.\"\n➜ Amazon AppStream 2.0."
  },
  {
    "id": "fc_57",
    "theme": "Ia Couts Services",
    "front": "Ne plus confondre :\nAWS Kinesis vs Amazon MSK",
    "back": "Amazon Kinesis = Ingestion de FLUX en temps réel (streaming AWS natif)\n➜ Logs, clickstream, IoT, vidéos en continu\n➜ MOT-CLÉ : \"Flux de données en temps réel / Streaming\"\nAmazon MSK = Apache Kafka managé\n➜ Alternative open-source à Kinesis\n➜ MOT-CLÉ : \"Kafka managé\""
  }
];
