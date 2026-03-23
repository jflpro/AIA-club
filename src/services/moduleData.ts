import { Module } from '../types'

export const modules: Module[] = [
  {
    id: 'm1',
    title: 'Phishing Classique',
    description: 'Apprenez à identifier les emails frauduleux de masse.',
    category: 'phishing',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: ['Détecter les fautes d\'orthographe', 'Vérifier l\'expéditeur', 'Identifier l\'urgence artificielle'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Phishing',
        content: 'Un seul clic sur un email de phishing peut paralyser toute l\'entreprise par un ransomware. Coût moyen d\'une attaque : 4 millions d\'euros et une perte totale de confiance des clients.'
      },
      {
        type: 'simulation',
        title: 'Alerte Compte Suspendu',
        content: 'Analysez cet email de service.',
        simulation: {
          id: 's1',
          type: 'email',
          sender: 'support-it-cloud@gmail.com',
          subject: 'URGENT : Accès bloqué',
          scenario: 'Votre accès aux outils de travail sera révoqué dans 1h pour non-respect des règles de sécurité. Cliquez ici pour valider votre identité.',
          options: [
            { id: 'o1', text: 'Cliquer pour éviter le blocage', isCorrect: false, feedback: 'Erreur ! L\'urgence est une arme de manipulation.', visualFeedback: 'L\'adresse @gmail.com est suspecte pour un service IT interne.' },
            { id: 'o2', text: 'Signaler l\'email au service sécurité', isCorrect: true, feedback: 'Parfait ! C\'est le bon réflexe.', visualFeedback: 'Vous avez protégé l\'entreprise d\'une intrusion.' },
            { id: 'o3', text: 'Répondre pour demander des preuves', isCorrect: false, feedback: 'Risqué ! Vous confirmez que votre email est actif.', visualFeedback: 'L\'attaquant sait maintenant que vous lisez ses messages.' },
            { id: 'o4', text: 'Supprimer l\'email sans rien dire', isCorrect: false, feedback: 'Insuffisant ! Le pirate va cibler vos collègues.', visualFeedback: 'Le silence permet à l\'attaque de se propager ailleurs.' },
            { id: 'o5', text: 'Transférer à un collègue pour avis', isCorrect: false, feedback: 'Danger ! Vous propagez le virus.', visualFeedback: 'Votre collègue pourrait cliquer par erreur à votre place.' }
          ],
          explanation: 'Les attaquants utilisent la peur du blocage pour vous faire agir sans réfléchir.'
        }
      }
    ]
  },
  {
    id: 'm2',
    title: 'Spear Phishing & Whaling',
    description: 'Détectez les attaques ciblées sur les cadres.',
    category: 'phishing',
    difficulty: 'intermediate',
    estimatedTime: 15,
    objectives: ['Identifier la personnalisation suspecte', 'Vérifier les demandes inhabituelles'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Espionnage',
        content: 'Le Spear Phishing vise à voler des secrets industriels ou des accès administrateurs. Une fuite de ce type peut donner l\'avantage à un concurrent pour les 10 prochaines années.'
      },
      {
        type: 'simulation',
        title: 'Le message du "Directeur"',
        content: 'Une demande inhabituelle du sommet.',
        simulation: {
          id: 's2',
          type: 'email',
          sender: 'direction.generale.groupe@outlook.com',
          subject: 'Confidentiel : Projet Acquisition',
          scenario: 'Je suis en négociation. Envoie-moi d\'urgence le fichier client exporté en Excel. C\'est pour clore le deal.',
          options: [
            { id: 'o1', text: 'Envoyer le fichier par email', isCorrect: false, feedback: 'Danger ! Vous venez de livrer votre base client à un pirate.', visualFeedback: 'Le PDG n\'utilise pas une adresse Outlook.com pour des dossiers sensibles.' },
            { id: 'o2', text: 'Vérifier par un autre canal (téléphone)', isCorrect: true, feedback: 'Excellent ! La double vérification est votre meilleur bouclier.', visualFeedback: 'Vous avez déjoué une tentative d\'usurpation d\'identité.' },
            { id: 'o3', text: 'Répondre en demandant confirmation', isCorrect: false, feedback: 'Inutile ! Le pirate va simplement dire "Oui".', visualFeedback: 'Ne jamais valider une identité via le canal suspect lui-même.' },
            { id: 'o4', text: 'Demander l\'avis de son manager direct', isCorrect: false, feedback: 'Risqué ! Votre manager peut être trompé aussi.', visualFeedback: 'La responsabilité de la donnée vous incombe directement.' },
            { id: 'o5', text: 'Envoyer un lien vers le dossier partagé', isCorrect: false, feedback: 'Erreur ! Vous donnez un accès réseau.', visualFeedback: 'L\'attaquant peut maintenant tenter de pénétrer votre cloud.' }
          ],
          explanation: 'Plus la demande est "haute" dans la hiérarchie, plus vous devez être vigilant.'
        }
      }
    ]
  },
  {
    id: 'm3',
    title: 'Business Email Compromise (BEC)',
    description: 'Évitez les fraudes au virement.',
    category: 'phishing',
    difficulty: 'advanced',
    estimatedTime: 15,
    objectives: ['Vérifier les changements de RIB', 'Détecter l\'usurpation de fournisseur'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Fraude Financière',
        content: 'La fraude au virement (BEC) cause des pertes sèches immédiates de centaines de milliers d\'euros. Ces fonds sont rarement récupérables car transférés instantanément à l\'étranger.'
      },
      {
        type: 'simulation',
        title: 'Changement de RIB Fournisseur',
        content: 'Une facture avec une consigne spéciale.',
        simulation: {
          id: 's3',
          type: 'email',
          sender: 'compta@fournisseur-habituel.fr',
          subject: 'Facture JANV-2024 - Nouveau RIB',
          scenario: 'Bonjour, suite à un audit, notre RIB a changé. Merci de régler sur ce nouveau compte pour éviter tout retard.',
          options: [
            { id: 'o1', text: 'Mettre à jour et payer', isCorrect: false, feedback: 'Catastrophe ! L\'argent est perdu.', visualFeedback: 'Un changement de RIB par simple email est TOUJOURS une alerte rouge.' },
            { id: 'o2', text: 'Appeler le fournisseur sur son numéro habituel', isCorrect: true, feedback: 'Bravo ! Vous avez sauvé la trésorerie.', visualFeedback: 'Le fournisseur vous confirme qu\'il n\'a jamais changé de banque.' },
            { id: 'o3', text: 'Vérifier le RIB sur le site web du fournisseur', isCorrect: false, feedback: 'Insuffisant ! Le site peut être piraté aussi.', visualFeedback: 'Seul un contact vocal direct avec une personne connue est fiable.' },
            { id: 'o4', text: 'Demander un Kbis pour preuve', isCorrect: false, feedback: 'Inutile ! Un Kbis se falsifie en 2 minutes.', visualFeedback: 'Les documents administratifs ne sont pas des preuves d\'identité numérique.' },
            { id: 'o5', text: 'Payer une petite somme test', isCorrect: false, feedback: 'Danger ! Vous validez le compte du pirate.', visualFeedback: 'Le pirate sait maintenant que vous êtes prêt à payer.' }
          ],
          explanation: 'Ne changez JAMAIS des coordonnées bancaires sans une confirmation orale avec un contact connu.'
        }
      }
    ]
  },
  {
    id: 'm4',
    title: 'Pièces jointes malveillantes',
    description: 'Identifiez les fichiers dangereux.',
    category: 'phishing',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: ['Reconnaître les extensions suspectes', 'Comprendre les macros'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Infection Totale',
        content: 'Une seule pièce jointe infectée peut crypter l\'intégralité des serveurs de l\'entreprise en quelques minutes. L\'activité s\'arrête net, les employés sont au chômage technique.'
      },
      {
        type: 'simulation',
        title: 'La facture .zip',
        content: 'Un fichier compressé inattendu.',
        simulation: {
          id: 's4',
          type: 'email',
          sender: 'info@recouvrement-express.com',
          subject: 'DERNIER AVIS AVANT POURSUITES',
          scenario: 'Veuillez trouver le détail de votre dette dans l\'archive ci-jointe.',
          options: [
            { id: 'o1', text: 'Ouvrir le .zip pour vérifier', isCorrect: false, feedback: 'Infection ! Le virus se propage.', visualFeedback: 'Les archives .zip sont souvent utilisées pour cacher des scripts malveillants.' },
            { id: 'o2', text: 'Supprimer l\'email sans ouvrir', isCorrect: true, feedback: 'Prudent ! C\'est la bonne décision.', visualFeedback: 'Vous avez empêché l\'exécution d\'un code malveillant.' },
            { id: 'o3', text: 'Analyser avec l\'antivirus local', isCorrect: false, feedback: 'Risqué ! L\'antivirus peut rater les nouvelles menaces.', visualFeedback: 'Les virus "Zero-day" ne sont pas encore connus des antivirus.' },
            { id: 'o4', text: 'Ouvrir sur son téléphone perso', isCorrect: false, feedback: 'Erreur ! Votre téléphone est aussi une cible.', visualFeedback: 'Le malware peut voler vos accès bancaires mobiles.' },
            { id: 'o5', text: 'Transférer au service IT pour analyse', isCorrect: true, feedback: 'Excellent ! Ils ont les outils sécurisés.', visualFeedback: 'L\'IT va "détoner" le fichier dans un environnement isolé.' }
          ],
          explanation: 'Les attaquants utilisent la pression juridique pour vous forcer à ouvrir des fichiers piégés.'
        }
      }
    ]
  },
  {
    id: 'm5',
    title: 'Liens & Typosquatting',
    description: 'Méfiez-vous des URLs trompeuses.',
    category: 'phishing',
    difficulty: 'intermediate',
    estimatedTime: 12,
    objectives: ['Lire une URL correctement', 'Détecter les caractères homographes'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Vol d\'Identité',
        content: 'En saisissant vos identifiants sur un faux site, vous donnez les clés de l\'entreprise aux pirates. Ils peuvent alors lire vos emails, accéder aux fichiers et usurper votre identité.'
      },
      {
        type: 'simulation',
        title: 'Connexion Microsoft',
        content: 'Une demande de reconnexion suspecte.',
        simulation: {
          id: 's5',
          type: 'email',
          sender: 'security@mircosoft.com',
          subject: 'Activité inhabituelle',
          scenario: 'Connectez-vous sur https://login.mircosoft-security.com pour valider votre session.',
          options: [
            { id: 'o1', text: 'Cliquer sur le lien', isCorrect: false, feedback: 'Hameçonné ! Vos accès sont volés.', visualFeedback: 'Regardez bien : "mircosoft" au lieu de "microsoft".' },
            { id: 'o2', text: 'Survoler le lien pour voir la vraie URL', isCorrect: true, feedback: 'Expert ! Le survol ne ment jamais.', visualFeedback: 'Le lien pointe vers un domaine inconnu, pas vers Microsoft.' },
            { id: 'o3', text: 'Utiliser ses favoris habituels pour se connecter', isCorrect: true, feedback: 'Parfait ! C\'est la méthode la plus sûre.', visualFeedback: 'Vous ignorez le lien suspect et utilisez votre accès certifié.' },
            { id: 'o4', text: 'Cliquer mais ne pas entrer de mot de passe', isCorrect: false, feedback: 'Risqué ! Le simple clic peut infecter le navigateur.', visualFeedback: 'Certaines attaques exploitent des failles du navigateur sans action.' },
            { id: 'o5', text: 'Vérifier le cadenas HTTPS', isCorrect: false, feedback: 'Piège ! Les pirates ont aussi des cadenas.', visualFeedback: 'Le HTTPS signifie que la connexion est chiffrée, pas que le site est honnête.' }
          ],
          explanation: 'Le typosquatting joue sur la lecture rapide pour vous tromper.'
        }
      }
    ]
  },
  {
    id: 'm6',
    title: 'Clone Phishing',
    description: 'Reconnaissez les copies parfaites.',
    category: 'phishing',
    difficulty: 'advanced',
    estimatedTime: 15,
    objectives: ['Comparer avec les emails précédents', 'Vérifier les liens de redirection'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Manipulation de Confiance',
        content: 'Le clone phishing utilise des emails que vous avez déjà reçus pour vous piéger. Si vous faites confiance à l\'apparence, vous livrez l\'entreprise sans même vous en rendre compte.'
      },
      {
        type: 'simulation',
        title: 'La mise à jour RH',
        content: 'Un email "renvoyé" qui semble légitime.',
        simulation: {
          id: 's6',
          type: 'email',
          sender: 'rh@votre-entreprise.com',
          subject: 'RAPPEL : Mise à jour mutuelle',
          scenario: 'Suite à un bug, merci de cliquer à nouveau ici pour valider vos choix de mutuelle.',
          options: [
            { id: 'o1', text: 'Cliquer car l\'email est identique au vrai', isCorrect: false, feedback: 'Piégé ! C\'était une copie malveillante.', visualFeedback: 'L\'attaquant a copié le design mais changé le lien de destination.' },
            { id: 'o2', text: 'Vérifier l\'adresse de réponse', isCorrect: true, feedback: 'Bravo ! Vous avez l\'œil.', visualFeedback: 'L\'adresse de réponse est différente de l\'expéditeur affiché.' },
            { id: 'o3', text: 'Comparer avec l\'email original de la semaine dernière', isCorrect: true, feedback: 'Excellent ! La comparaison révèle la fraude.', visualFeedback: 'Vous remarquez que le lien n\'est plus le même.' },
            { id: 'o4', text: 'Répondre pour demander si c\'est normal', isCorrect: false, feedback: 'Erreur ! Vous parlez au pirate.', visualFeedback: 'Le pirate va vous rassurer pour vous faire cliquer.' },
            { id: 'o5', text: 'Cliquer sur le téléphone pour plus de sécurité', isCorrect: false, feedback: 'Faux ! Le risque est le même sur mobile.', visualFeedback: 'Les liens malveillants fonctionnent sur tous les appareils.' }
          ],
          explanation: 'Un email parfait visuellement peut cacher un lien totalement différent.'
        }
      }
    ]
  },
  {
    id: 'm7',
    title: 'Compromission de compte tiers',
    description: 'Quand l\'attaque vient d\'un contact de confiance.',
    category: 'phishing',
    difficulty: 'advanced',
    estimatedTime: 15,
    objectives: ['Détecter un changement de ton', 'Se méfier des demandes soudaines'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Effet Domino',
        content: 'Si le compte d\'un collègue est piraté, il devient une arme contre vous. L\'attaquant utilise sa crédibilité pour infecter tout le département de l\'intérieur.'
      },
      {
        type: 'simulation',
        title: 'L\'ami en détresse',
        content: 'Un message étrange d\'un collègue proche.',
        simulation: {
          id: 's7',
          type: 'email',
          sender: 'collegue.prefere@entreprise.com',
          subject: 'Besoin d\'un service rapide',
          scenario: 'Salut, je suis bloqué en déplacement, peux-tu m\'acheter des cartes Amazon et m\'envoyer les codes ? Je te rembourse demain.',
          options: [
            { id: 'o1', text: 'Aider son collègue immédiatement', isCorrect: false, feedback: 'Arnaqué ! Vous avez financé un pirate.', visualFeedback: 'Un collègue ne demandera jamais d\'argent ou de cartes cadeaux par email pro.' },
            { id: 'o2', text: 'Lui envoyer un SMS pour vérifier', isCorrect: true, feedback: 'Prudent ! C\'est la seule façon d\'être sûr.', visualFeedback: 'Votre collègue vous répond qu\'il n\'a rien envoyé : son compte est piraté.' },
            { id: 'o3', text: 'Lui demander son matricule employé pour preuve', isCorrect: false, feedback: 'Inutile ! Le pirate a accès à ses dossiers RH.', visualFeedback: 'Les infos internes ne prouvent pas l\'identité si le compte est piraté.' },
            { id: 'o4', text: 'Signaler le compte comme piraté à l\'IT', isCorrect: true, feedback: 'Bravo ! Vous protégez tout le réseau.', visualFeedback: 'L\'IT va bloquer le compte avant que d\'autres ne tombent dans le piège.' },
            { id: 'o5', text: 'Répondre en demandant pourquoi il a besoin de ça', isCorrect: false, feedback: 'Perte de temps ! Vous engagez la conversation avec un criminel.', visualFeedback: 'Le pirate est formé pour manipuler vos émotions.' }
          ],
          explanation: 'La confiance est le premier levier utilisé par les pirates.'
        }
      }
    ]
  },
  {
    id: 'm8',
    title: 'Shoulder Surfing',
    description: 'Protégez votre écran.',
    category: 'physical',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: ['Identifier les lieux à risque', 'Utiliser des filtres de confidentialité'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Fuite d\'Information Physique',
        content: 'Travailler dans un lieu public sans protection expose les données stratégiques aux regards. Une simple photo de votre écran par un concurrent peut ruiner des mois de travail.'
      },
      {
        type: 'simulation',
        title: 'Dans le train',
        content: 'Vous travaillez sur un dossier sensible en voyage.',
        simulation: {
          id: 's8',
          type: 'physical',
          scenario: 'Une personne assise derrière vous semble regarder votre écran avec insistance.',
          options: [
            { id: 'o1', text: 'Continuer de travailler normalement', isCorrect: false, feedback: 'Fuite ! Vos données sont compromises.', visualFeedback: 'N\'importe qui peut lire ou photographier votre écran sans que vous le sachiez.' },
            { id: 'o2', text: 'Installer un filtre de confidentialité', isCorrect: true, feedback: 'Parfait ! Vous êtes maintenant invisible.', visualFeedback: 'Le filtre rend l\'écran noir pour toute personne n\'étant pas pile en face.' },
            { id: 'o3', text: 'Changer de place pour être dos au mur', isCorrect: true, feedback: 'Excellent ! Vous contrôlez votre environnement.', visualFeedback: 'Personne ne peut plus se placer derrière vous.' },
            { id: 'o4', text: 'Baisser la luminosité au minimum', isCorrect: false, feedback: 'Insuffisant ! Les yeux s\'habituent à l\'obscurité.', visualFeedback: 'L\'information reste lisible pour un observateur attentif.' },
            { id: 'o5', text: 'Lui demander d\'arrêter de regarder', isCorrect: false, feedback: 'Risqué ! Cela crée une confrontation inutile.', visualFeedback: 'La personne peut nier et continuer plus discrètement.' }
          ],
          explanation: 'La sécurité commence par ce qui est visible autour de vous.'
        }
      }
    ]
  },
  {
    id: 'm9',
    title: 'Tailgating / Piggybacking',
    description: 'Ne laissez pas entrer d\'intrus.',
    category: 'physical',
    difficulty: 'intermediate',
    estimatedTime: 12,
    objectives: ['Appliquer la politique de badgeage', 'Savoir dire non poliment'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Intrusion Physique',
        content: 'Si un inconnu entre dans les bureaux, il peut voler du matériel, poser des micros ou brancher des dispositifs espions directement sur le réseau interne.'
      },
      {
        type: 'simulation',
        title: 'La porte d\'entrée',
        content: 'Une situation de politesse délicate.',
        simulation: {
          id: 's9',
          type: 'physical',
          scenario: 'Vous badgez. Une personne avec des cartons arrive derrière vous : "Oh, pouvez-vous me tenir la porte ? Je n\'ai pas mes mains libres."',
          options: [
            { id: 'o1', text: 'Tenir la porte par politesse', isCorrect: false, feedback: 'Intrusion ! Vous avez laissé entrer un inconnu.', visualFeedback: 'La politesse ne doit jamais primer sur la sécurité des accès.' },
            { id: 'o2', text: 'Lui demander de poser ses cartons et badger', isCorrect: true, feedback: 'Bravo ! C\'est la règle stricte.', visualFeedback: 'Vous avez protégé l\'accès physique aux locaux.' },
            { id: 'o3', text: 'L\'accompagner jusqu\'à l\'accueil', isCorrect: true, feedback: 'Parfait ! Vous aidez sans compromettre la sécurité.', visualFeedback: 'L\'accueil vérifiera son identité et son badge.' },
            { id: 'o4', text: 'Lui tenir la porte mais demander son nom', isCorrect: false, feedback: 'Erreur ! Un nom ne prouve rien.', visualFeedback: 'L\'intrus peut donner n\'importe quel nom de collègue.' },
            { id: 'o5', text: 'Fermer la porte rapidement sans répondre', isCorrect: false, feedback: 'Brutal ! Cela peut nuire à l\'image de l\'entreprise.', visualFeedback: 'Il existe des moyens polis de faire respecter la sécurité.' }
          ],
          explanation: 'Le badgeage individuel est la seule garantie que chaque personne est autorisée.'
        }
      }
    ]
  },
  {
    id: 'm10',
    title: 'Pretexting / Impersonation',
    description: 'Identifiez les faux techniciens.',
    category: 'social',
    difficulty: 'intermediate',
    estimatedTime: 15,
    objectives: ['Vérifier l\'identité des intervenants', 'Ne pas donner d\'infos par téléphone'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Manipulation Sociale',
        content: 'Les pirates se font passer pour des techniciens ou des auditeurs pour obtenir des accès. Une fois à l\'intérieur, ils ont un accès total et sans surveillance au cœur de l\'entreprise.'
      },
      {
        type: 'simulation',
        title: 'L\'appel du support IT',
        content: 'Un appel inattendu sur votre poste.',
        simulation: {
          id: 's10',
          type: 'social',
          scenario: '"Bonjour, c\'est Marc de l\'informatique. On a un bug sur votre PC, j\'ai besoin de votre mot de passe pour le débloquer à distance."',
          options: [
            { id: 'o1', text: 'Donner le mot de passe pour gagner du temps', isCorrect: false, feedback: 'Compromis ! Votre compte est maintenant aux mains d\'un pirate.', visualFeedback: 'Le support IT ne vous demandera JAMAIS votre mot de passe par téléphone.' },
            { id: 'o2', text: 'Demander son nom et rappeler le numéro officiel de l\'IT', isCorrect: true, feedback: 'Réflexe de pro ! Vous avez déjoué le piège.', visualFeedback: 'En rappelant le numéro officiel, vous apprenez qu\'aucun Marc ne travaille à l\'IT.' },
            { id: 'o3', text: 'Lui demander de passer physiquement à votre bureau', isCorrect: true, feedback: 'Excellent ! L\'identité physique est plus dure à usurper.', visualFeedback: 'Le pirate va probablement raccrocher immédiatement.' },
            { id: 'o4', text: 'Lui donner un faux mot de passe pour tester', isCorrect: false, feedback: 'Risqué ! Vous confirmez que vous êtes une cible manipulable.', visualFeedback: 'Le pirate va insister et devenir plus agressif.' },
            { id: 'o5', text: 'Lui demander son matricule IT', isCorrect: false, feedback: 'Inutile ! Il peut avoir volé un annuaire interne.', visualFeedback: 'Les infos administratives ne sont pas des preuves d\'identité.' }
          ],
          explanation: 'L\'usurpation d\'identité est l\'arme la plus efficace du social engineering.'
        }
      }
    ]
  },
  {
    id: 'm11',
    title: 'Baiting (USB / Objet)',
    description: 'Ne ramassez pas n\'importe quoi.',
    category: 'physical',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: ['Comprendre les risques des clés USB', 'Utiliser des stations blanches'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Cheval de Troie Physique',
        content: 'Une clé USB "perdue" est souvent un piège. Dès qu\'elle est branchée, elle peut installer un virus indétectable qui donne le contrôle total de votre PC à un attaquant distant.'
      },
      {
        type: 'simulation',
        title: 'La clé USB trouvée',
        content: 'Une tentation sur le parking.',
        simulation: {
          id: 's11',
          type: 'physical',
          scenario: 'Vous trouvez une clé USB avec écrit "Salaires 2024" dessus. Que faites-vous ?',
          options: [
            { id: 'o1', text: 'La brancher pour voir à qui elle appartient', isCorrect: false, feedback: 'Ransomware ! Votre PC est crypté.', visualFeedback: 'La clé contenait un script qui s\'est exécuté dès l\'insertion.' },
            { id: 'o2', text: 'La remettre au service sécurité sans la brancher', isCorrect: true, feedback: 'Parfait ! Vous avez évité une infection majeure.', visualFeedback: 'La sécurité va l\'analyser dans un environnement isolé et sécurisé.' },
            { id: 'o3', text: 'La brancher sur un PC non connecté au réseau', isCorrect: false, feedback: 'Danger ! Le virus peut attendre une connexion future.', visualFeedback: 'Certains malwares restent dormants jusqu\'à ce qu\'ils détectent internet.' },
            { id: 'o4', text: 'La jeter à la poubelle', isCorrect: false, feedback: 'Insuffisant ! Un collègue peut la ramasser après vous.', visualFeedback: 'Le piège reste actif pour la prochaine victime.' },
            { id: 'o5', text: 'La détruire physiquement avec un marteau', isCorrect: true, feedback: 'Radical mais efficace !', visualFeedback: 'La menace est physiquement éliminée.' }
          ],
          explanation: 'La curiosité est le moteur principal du baiting.'
        }
      }
    ]
  },
  {
    id: 'm12',
    title: 'Watering Hole / Social Media',
    description: 'Méfiez-vous des profils trop parfaits.',
    category: 'social',
    difficulty: 'intermediate',
    estimatedTime: 15,
    objectives: ['Identifier les faux profils LinkedIn', 'Vérifier les sources d\'information'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Ciblage Stratégique',
        content: 'Les pirates utilisent les réseaux sociaux pour identifier les employés clés. Un faux profil peut vous soutirer des informations sur l\'organisation interne ou les projets en cours.'
      },
      {
        type: 'simulation',
        title: 'La demande LinkedIn',
        content: 'Une opportunité qui semble trop belle.',
        simulation: {
          id: 's12',
          type: 'social',
          scenario: 'Une recruteuse vous contacte : "Votre profil est parfait. Consultez notre fiche de poste ici : job-description.zip"',
          options: [
            { id: 'o1', text: 'Télécharger et ouvrir le fichier', isCorrect: false, feedback: 'Espionné ! Un logiciel malveillant est installé.', visualFeedback: 'Les recruteurs sérieux n\'envoient pas de fichiers .zip dès le premier contact.' },
            { id: 'o2', text: 'Vérifier le profil et l\'entreprise sur Google', isCorrect: true, feedback: 'Bien vu ! La prudence paie.', visualFeedback: 'Vous découvrez que la photo du profil est générée par IA et que l\'entreprise n\'existe pas.' },
            { id: 'o3', text: 'Demander un appel vocal avant tout échange de fichier', isCorrect: true, feedback: 'Excellent ! Le pirate ne voudra pas parler.', visualFeedback: 'L\'interaction humaine réelle est le pire ennemi des faux profils.' },
            { id: 'o4', text: 'Accepter la demande mais ne pas ouvrir le fichier', isCorrect: false, feedback: 'Risqué ! Vous donnez accès à votre réseau de contacts.', visualFeedback: 'Le pirate va maintenant cibler vos collègues en utilisant votre nom.' },
            { id: 'o5', text: 'Signaler le profil à LinkedIn', isCorrect: true, feedback: 'Bravo ! Vous aidez la communauté.', visualFeedback: 'Le compte sera supprimé, protégeant ainsi d\'autres victimes.' }
          ],
          explanation: 'Les réseaux sociaux sont des mines d\'or pour préparer des attaques ciblées.'
        }
      }
    ]
  },
  {
    id: 'm13',
    title: 'Quizzes & Giveaways frauduleux',
    description: 'Évitez les collectes de données.',
    category: 'social',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: ['Détecter les collectes de données', 'Éviter les jeux concours suspects'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Collecte d\'Informations',
        content: 'Les faux jeux concours servent à collecter des emails pros et des infos personnelles. Ces données sont ensuite revendues pour créer des attaques de phishing ultra-personnalisées.'
      },
      {
        type: 'simulation',
        title: 'Gagnez un iPhone 15',
        content: 'Une publicité ciblée sur un site professionnel.',
        simulation: {
          id: 's13',
          type: 'social',
          scenario: 'Sondage : "Donnez votre avis sur votre entreprise et gagnez un iPhone !". On vous demande votre email pro et votre date de naissance.',
          options: [
            { id: 'o1', text: 'Remplir le sondage pour tenter sa chance', isCorrect: false, feedback: 'Données volées ! Vous allez recevoir des attaques ciblées.', visualFeedback: 'Vous venez de donner des informations clés pour deviner vos futurs mots de passe.' },
            { id: 'o2', text: 'Ignorer et fermer la page', isCorrect: true, feedback: 'Sage décision. Rien n\'est gratuit sur internet.', visualFeedback: 'Vous avez protégé vos données personnelles et professionnelles.' },
            { id: 'o3', text: 'Utiliser une adresse email jetable', isCorrect: false, feedback: 'Risqué ! Le site peut quand même installer des cookies espions.', visualFeedback: 'La collecte de données ne s\'arrête pas à l\'email.' },
            { id: 'o4', text: 'Signaler la publicité au service IT', isCorrect: true, feedback: 'Parfait ! Ils vont bloquer le domaine au niveau de l\'entreprise.', visualFeedback: 'Vous protégez tous vos collègues d\'une fuite de données.' },
            { id: 'o5', text: 'Partager le lien avec ses collègues pour qu\'ils gagnent aussi', isCorrect: false, feedback: 'Catastrophe ! Vous devenez un complice involontaire.', visualFeedback: 'Vous aidez le pirate à collecter massivement des données internes.' }
          ],
          explanation: 'Si c\'est gratuit, c\'est que vos données sont le prix à payer.'
        }
      }
    ]
  },
  {
    id: 'm14',
    title: 'Dumpster Diving',
    description: 'Vos poubelles parlent de vous.',
    category: 'physical',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: ['Utiliser le broyeur de documents', 'Comprendre la valeur des déchets'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : Fuite par les Déchets',
        content: 'Un document jeté intact est une mine d\'or. Des pirates fouillent les poubelles pour trouver des organigrammes, des mots de passe notés ou des détails de projets confidentiels.'
      },
      {
        type: 'simulation',
        title: 'Le post-it jeté',
        content: 'Vous faites du tri dans vos notes de bureau.',
        simulation: {
          id: 's14',
          type: 'physical',
          scenario: 'Vous avez des notes avec des codes d\'accès temporaires. Que faites-vous ?',
          options: [
            { id: 'o1', text: 'Jeter dans la corbeille à papier bleue', isCorrect: false, feedback: 'Risqué ! Les documents sont récupérables.', visualFeedback: 'N\'importe qui peut ramasser ces notes intactes après votre départ.' },
            { id: 'o2', text: 'Passer systématiquement au broyeur', isCorrect: true, feedback: 'Sécurisé ! Les données sont détruites.', visualFeedback: 'Le broyage rend l\'information totalement illisible et inexploitable.' },
            { id: 'o3', text: 'Déchirer à la main en 4 morceaux', isCorrect: false, feedback: 'Insuffisant ! Un puzzle de 4 pièces se remonte en 10 secondes.', visualFeedback: 'Les pirates sont patients et entraînés à reconstituer des documents.' },
            { id: 'o4', text: 'Gribouiller sur le texte avant de jeter', isCorrect: false, feedback: 'Risqué ! L\'encre peut être transparente sous certaines lumières.', visualFeedback: 'Les techniques de récupération de texte sont très avancées.' },
            { id: 'o5', text: 'Rapporter les documents chez soi pour les brûler', isCorrect: false, feedback: 'Danger ! Vous sortez des données sensibles des locaux sécurisés.', visualFeedback: 'Le risque de perte ou de vol pendant le trajet est trop élevé.' }
          ],
          explanation: 'Tout document contenant une info pro doit être détruit physiquement.'
        }
      }
    ]
  },
  {
    id: 'm15',
    title: 'Challenge Final',
    description: 'Le test ultime de votre vigilance.',
    category: 'final',
    difficulty: 'advanced',
    estimatedTime: 25,
    objectives: ['Appliquer toutes les connaissances', 'Réagir sous pression'],
    content: [
      {
        type: 'text',
        title: '⚠️ Impact Entreprise : La Ligne de Défense Finale',
        content: 'Vous êtes le dernier rempart. La technologie ne peut pas tout arrêter. Votre vigilance est la seule chose qui sépare l\'entreprise d\'une catastrophe majeure.'
      },
      {
        type: 'quiz',
        title: 'Examen de Certification',
        content: 'Répondez correctement à cette situation critique.',
        quiz: [
          {
            id: 'q1',
            question: 'Un technicien fibre arrive sans rendez-vous et demande l\'accès à la salle serveur, que faites-vous ?',
            options: ['Le laisser entrer car il a une tenue officielle', 'Appeler l\'accueil pour vérifier le rendez-vous', 'Lui demander sa carte pro et le laisser travailler seul', 'Lui dire de repasser demain', 'Appeler son manager direct pour confirmation'],
            correctAnswer: 1,
            explanation: 'L\'apparence ne prouve rien. Seule une vérification via les canaux officiels garantit la sécurité.'
          }
        ]
      }
    ]
  }
]