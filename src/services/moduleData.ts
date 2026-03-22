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
        title: 'Les bases du Phishing',
        content: 'Le phishing classique est une attaque de masse. Les attaquants envoient des milliers d\'emails en espérant que quelques personnes tombent dans le panneau.'
      },
      {
        type: 'simulation',
        title: 'Alerte Compte Suspendu',
        content: 'Vous recevez un email de "Netflix" concernant votre abonnement.',
        simulation: {
          id: 's1',
          type: 'email',
          sender: 'support-netflix@gmail.com',
          subject: 'Action requise : Votre compte est suspendu',
          scenario: 'Cher client,\n\nNous n\'avons pas pu prélever votre dernier paiement. Votre compte sera supprimé dans 24h si vous ne mettez pas à jour vos coordonnées bancaires immédiatement.\n\nCliquez ici pour régulariser.',
          options: [
            { id: 'o1', text: 'Cliquer sur le lien pour vérifier', isCorrect: false, feedback: 'Mauvaise idée !', visualFeedback: 'L\'URL pointe vers un site non-officiel.' },
            { id: 'o2', text: 'Vérifier l\'adresse de l\'expéditeur', isCorrect: true, feedback: 'Excellent !', visualFeedback: 'L\'adresse utilise @gmail.com au lieu de @netflix.com.' },
            { id: 'o3', text: 'Ignorer car je n\'ai pas de compte Netflix', isCorrect: true, feedback: 'Prudent, mais attention si vous en aviez un !', visualFeedback: 'L\'absence de personnalisation est un signe.' }
          ],
          explanation: 'Netflix n\'utilise jamais d\'adresses Gmail et ne menace pas de supprimer un compte en 24h.'
        }
      }
    ]
  },
  {
    id: 'm2',
    title: 'Spear Phishing & Whaling',
    description: 'Détectez les attaques ciblées sur les cadres et employés clés.',
    category: 'phishing',
    difficulty: 'intermediate',
    estimatedTime: 15,
    objectives: ['Identifier la personnalisation suspecte', 'Vérifier les demandes inhabituelles'],
    content: [
      {
        type: 'simulation',
        title: 'Le message du "Directeur"',
        content: 'Vous recevez un email qui semble venir de votre PDG.',
        simulation: {
          id: 's2',
          type: 'email',
          sender: 'jean.dupont.ceo@outlook.com',
          subject: 'Confidentiel : Projet Acquisition',
          scenario: 'Bonjour, je suis en réunion très importante. J\'ai besoin que tu m\'envoies la liste des salaires de l\'équipe RH pour une analyse urgente. Ne passe pas par les canaux habituels, c\'est confidentiel.',
          options: [
            { id: 'o1', text: 'Envoyer le fichier immédiatement', isCorrect: false, feedback: 'Danger !', visualFeedback: 'Vous venez de fuiter des données sensibles.' },
            { id: 'o2', text: 'Appeler le directeur sur son mobile pro', isCorrect: true, feedback: 'Parfait !', visualFeedback: 'La double authentification humaine est imparable.' },
            { id: 'o3', text: 'Répondre par email pour confirmer', isCorrect: false, feedback: 'Risqué', visualFeedback: 'L\'attaquant va simplement confirmer son mensonge.' }
          ],
          explanation: 'Le "Whaling" cible les employés ayant accès à des données sensibles en usurpant l\'identité de dirigeants.'
        }
      }
    ]
  },
  {
    id: 'm3',
    title: 'Business Email Compromise (BEC)',
    description: 'Évitez les fraudes au virement et aux factures.',
    category: 'phishing',
    difficulty: 'advanced',
    estimatedTime: 15,
    objectives: ['Vérifier les changements de RIB', 'Détecter l\'usurpation de fournisseur'],
    content: [
      {
        type: 'simulation',
        title: 'Changement de RIB Fournisseur',
        content: 'Votre fournisseur habituel vous envoie une nouvelle facture.',
        simulation: {
          id: 's3',
          type: 'email',
          sender: 'compta@fournisseur-habituel.fr',
          subject: 'Facture JANV-2024 - Nouveau RIB',
          scenario: 'Bonjour, suite à un changement de banque, merci de régler cette facture sur notre nouveau compte joint en pièce jointe.',
          options: [
            { id: 'o1', text: 'Mettre à jour le RIB et payer', isCorrect: false, feedback: 'Erreur fatale !', visualFeedback: 'L\'argent est maintenant sur un compte aux Bahamas.' },
            { id: 'o2', text: 'Contacter le fournisseur via un numéro connu', isCorrect: true, feedback: 'Sécurité maximale !', visualFeedback: 'Vous avez découvert que leur email a été piraté.' }
          ],
          explanation: 'La fraude au RIB est l\'une des plus coûteuses pour les entreprises.'
        }
      }
    ]
  },
  {
    id: 'm4',
    title: 'Pièces jointes malveillantes',
    description: 'Identifiez les fichiers dangereux avant de cliquer.',
    category: 'phishing',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: ['Reconnaître les extensions suspectes', 'Comprendre les macros'],
    content: [
      {
        type: 'simulation',
        title: 'La facture .zip',
        content: 'Un email avec une pièce jointe "Facture_Impayee.zip".',
        simulation: {
          id: 's4',
          type: 'email',
          sender: 'info@recouvrement-express.com',
          subject: 'DERNIER AVIS AVANT POURSUITES',
          scenario: 'Veuillez trouver le détail de votre dette dans l\'archive ci-jointe.',
          options: [
            { id: 'o1', text: 'Ouvrir le .zip pour voir', isCorrect: false, feedback: 'Infection !', visualFeedback: 'Le zip contenait un script .js malveillant.' },
            { id: 'o2', text: 'Analyser avec l\'antivirus', isCorrect: true, feedback: 'Bon réflexe', visualFeedback: 'L\'antivirus détecte un Trojan.' }
          ],
          explanation: 'Les fichiers .zip, .exe, .js ou les documents Office avec macros sont des vecteurs d\'infection classiques.'
        }
      }
    ]
  },
  {
    id: 'm5',
    title: 'Liens & Typosquatting',
    description: 'Ne vous laissez pas piéger par des URLs trompeuses.',
    category: 'phishing',
    difficulty: 'intermediate',
    estimatedTime: 12,
    objectives: ['Lire une URL correctement', 'Détecter les caractères homographes'],
    content: [
      {
        type: 'simulation',
        title: 'Connexion Microsoft',
        content: 'Un email vous demande de vous reconnecter.',
        simulation: {
          id: 's5',
          type: 'email',
          sender: 'security@mircosoft.com',
          subject: 'Activité inhabituelle',
          scenario: 'Connectez-vous sur https://login.mircosoft-security.com pour valider.',
          options: [
            { id: 'o1', text: 'Cliquer sur le lien', isCorrect: false, feedback: 'Hameçonné !', visualFeedback: 'Regardez bien : "mircosoft" au lieu de "microsoft".' },
            { id: 'o2', text: 'Survoler le lien avec la souris', isCorrect: true, feedback: 'Bravo !', visualFeedback: 'Le survol révèle la vraie destination suspecte.' }
          ],
          explanation: 'Le typosquatting utilise des noms de domaine proches de l\'original pour tromper l\'œil.'
        }
      }
    ]
  },
  {
    id: 'm6',
    title: 'Clone Phishing',
    description: 'Reconnaissez les copies parfaites d\'emails légitimes.',
    category: 'phishing',
    difficulty: 'advanced',
    estimatedTime: 15,
    objectives: ['Comparer avec les emails précédents', 'Vérifier les liens de redirection'],
    content: [
      {
        type: 'simulation',
        title: 'La mise à jour RH',
        content: 'Vous recevez un email identique à celui de la semaine dernière, mais "renvoyé".',
        simulation: {
          id: 's6',
          type: 'email',
          sender: 'rh@votre-entreprise.com',
          subject: 'RAPPEL : Mise à jour mutuelle',
          scenario: 'Suite à un bug technique, merci de cliquer à nouveau ici pour valider vos choix.',
          options: [
            { id: 'o1', text: 'Cliquer car l\'email semble officiel', isCorrect: false, feedback: 'Piégé !', visualFeedback: 'C\'est un clone malveillant d\'un email réel.' },
            { id: 'o2', text: 'Vérifier si le lien a changé', isCorrect: true, feedback: 'Expert !', visualFeedback: 'Le lien pointe vers un domaine externe cette fois.' }
          ],
          explanation: 'Le clone phishing consiste à copier un email légitime et à remplacer le lien par un lien malveillant.'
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
        type: 'simulation',
        title: 'L\'ami en détresse',
        content: 'Votre collègue préféré vous envoie un message étrange.',
        simulation: {
          id: 's7',
          type: 'email',
          sender: 'collegue.prefere@entreprise.com',
          subject: 'Besoin d\'un service rapide',
          scenario: 'Salut, je suis bloqué en déplacement, peux-tu m\'acheter des cartes Amazon et m\'envoyer les codes ? Je te rembourse demain.',
          options: [
            { id: 'o1', text: 'Aider son collègue', isCorrect: false, feedback: 'Arnaqué !', visualFeedback: 'Son compte a été piraté.' },
            { id: 'o2', text: 'Lui envoyer un SMS pour vérifier', isCorrect: true, feedback: 'Prudent !', visualFeedback: 'Il vous confirme qu\'il n\'a rien envoyé.' }
          ],
          explanation: 'Même un email venant d\'une adresse connue peut être malveillant si le compte a été compromis.'
        }
      }
    ]
  },
  {
    id: 'm8',
    title: 'Shoulder Surfing',
    description: 'Protégez votre écran des regards indiscrets.',
    category: 'physical',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: ['Identifier les lieux à risque', 'Utiliser des filtres de confidentialité'],
    content: [
      {
        type: 'simulation',
        title: 'Dans le train',
        content: 'Vous travaillez sur un dossier confidentiel dans le TGV.',
        simulation: {
          id: 's8',
          type: 'physical',
          scenario: 'Une personne assise derrière vous semble regarder votre écran avec insistance.',
          options: [
            { id: 'o1', text: 'Continuer de travailler', isCorrect: false, feedback: 'Fuite !', visualFeedback: 'Il a pris une photo de vos chiffres de vente.' },
            { id: 'o2', text: 'Installer un filtre de confidentialité', isCorrect: true, feedback: 'Parfait !', visualFeedback: 'L\'écran devient noir pour les voisins.' },
            { id: 'o3', text: 'Fermer l\'ordinateur', isCorrect: true, feedback: 'Radical mais sûr', visualFeedback: 'Zéro risque de fuite.' }
          ],
          explanation: 'Le shoulder surfing est l\'espionnage physique par-dessus l\'épaule.'
        }
      }
    ]
  },
  {
    id: 'm9',
    title: 'Tailgating / Piggybacking',
    description: 'Ne laissez pas entrer n\'importe qui dans les locaux.',
    category: 'physical',
    difficulty: 'intermediate',
    estimatedTime: 12,
    objectives: ['Appliquer la politique de badgeage', 'Savoir dire non poliment'],
    content: [
      {
        type: 'simulation',
        title: 'La porte d\'entrée',
        content: 'Vous badgez pour entrer. Une personne avec les bras chargés de cartons arrive derrière vous.',
        simulation: {
          id: 's9',
          type: 'physical',
          scenario: '"Oh, pouvez-vous me tenir la porte ? Je n\'arrive pas à sortir mon badge."',
          options: [
            { id: 'o1', text: 'Tenir la porte par politesse', isCorrect: false, feedback: 'Intrusion !', visualFeedback: 'C\'était un test de pénétration physique.' },
            { id: 'o2', text: 'Lui demander de badger lui-même', isCorrect: true, feedback: 'Bravo !', visualFeedback: 'La sécurité est l\'affaire de tous.' },
            { id: 'o3', text: 'L\'accompagner jusqu\'à l\'accueil', isCorrect: true, feedback: 'Excellent compromis', visualFeedback: 'Vous aidez sans compromettre la sécurité.' }
          ],
          explanation: 'Le tailgating consiste à suivre quelqu\'un dans une zone sécurisée sans badger.'
        }
      }
    ]
  },
  {
    id: 'm10',
    title: 'Pretexting / Impersonation',
    description: 'Identifiez les faux techniciens et auditeurs.',
    category: 'social',
    difficulty: 'intermediate',
    estimatedTime: 15,
    objectives: ['Vérifier l\'identité des intervenants', 'Ne pas donner d\'infos par téléphone'],
    content: [
      {
        type: 'simulation',
        title: 'L\'appel du support IT',
        content: 'Le téléphone sonne : "Bonjour, c\'est Marc de l\'informatique, on a un bug sur votre poste."',
        simulation: {
          id: 's10',
          type: 'social',
          scenario: '"J\'ai besoin de votre mot de passe temporairement pour corriger le problème."',
          options: [
            { id: 'o1', text: 'Donner le mot de passe', isCorrect: false, feedback: 'Compromis !', visualFeedback: 'L\'IT ne demande JAMAIS votre mot de passe.' },
            { id: 'o2', text: 'Demander son nom et rappeler l\'IT', isCorrect: true, feedback: 'Réflexe de pro !', visualFeedback: 'Vous découvrez que personne ne s\'appelle Marc.' }
          ],
          explanation: 'Le pretexting crée un scénario crédible pour gagner votre confiance.'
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
        type: 'simulation',
        title: 'La clé USB trouvée',
        content: 'Vous trouvez une clé USB sur le parking avec écrit "Salaires 2024".',
        simulation: {
          id: 's11',
          type: 'physical',
          scenario: 'La curiosité est forte. Que faites-vous ?',
          options: [
            { id: 'o1', text: 'La brancher sur mon PC pro', isCorrect: false, feedback: 'Ransomware !', visualFeedback: 'La clé a simulé un clavier pour taper des commandes.' },
            { id: 'o2', text: 'La donner au service sécurité', isCorrect: true, feedback: 'Parfait !', visualFeedback: 'Ils vont l\'analyser en zone isolée.' }
          ],
          explanation: 'Le baiting utilise la curiosité ou l\'appât du gain pour infecter un système.'
        }
      }
    ]
  },
  {
    id: 'm12',
    title: 'Watering Hole / Social Media',
    description: 'Méfiez-vous des sites et profils trop parfaits.',
    category: 'social',
    difficulty: 'intermediate',
    estimatedTime: 15,
    objectives: ['Identifier les faux profils LinkedIn', 'Vérifier les sources d\'information'],
    content: [
      {
        type: 'simulation',
        title: 'La demande LinkedIn',
        content: 'Une recruteuse très attirante vous contacte pour un poste de rêve.',
        simulation: {
          id: 's12',
          type: 'social',
          scenario: '"Consultez notre fiche de poste sur ce lien : job-top-secret.zip"',
          options: [
            { id: 'o1', text: 'Télécharger le fichier', isCorrect: false, feedback: 'Espionné !', visualFeedback: 'C\'était un logiciel espion (RAT).' },
            { id: 'o2', text: 'Vérifier le profil de la personne', isCorrect: true, feedback: 'Bien vu !', visualFeedback: 'La photo vient d\'une banque d\'images.' }
          ],
          explanation: 'Les attaquants créent de faux profils pour cibler des employés spécifiques.'
        }
      }
    ]
  },
  {
    id: 'm13',
    title: 'Quizzes & Giveaways frauduleux',
    description: 'Si c\'est gratuit, c\'est vous le produit (ou la victime).',
    category: 'social',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: ['Détecter les collectes de données', 'Éviter les jeux concours suspects'],
    content: [
      {
        type: 'simulation',
        title: 'Gagnez un iPhone 15',
        content: 'Une pub sur un site pro : "Sondage employé : gagnez un iPhone !"',
        simulation: {
          id: 's13',
          type: 'social',
          scenario: 'On vous demande votre email pro et votre date de naissance.',
          options: [
            { id: 'o1', text: 'Remplir le sondage', isCorrect: false, feedback: 'Données volées !', visualFeedback: 'Ces infos servent à deviner vos mots de passe.' },
            { id: 'o2', text: 'Fermer la page', isCorrect: true, feedback: 'Sage décision', visualFeedback: 'Rien n\'est jamais gratuit.' }
          ],
          explanation: 'Les faux concours sont des mines d\'or pour le social engineering.'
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
        type: 'simulation',
        title: 'Le post-it jeté',
        content: 'Vous avez fini un projet. Vous jetez vos notes à la corbeille.',
        simulation: {
          id: 's14',
          type: 'physical',
          scenario: 'Les notes contiennent des codes d\'accès temporaires.',
          options: [
            { id: 'o1', text: 'Jeter dans la corbeille papier', isCorrect: false, feedback: 'Risqué !', visualFeedback: 'N\'importe qui peut les ramasser le soir.' },
            { id: 'o2', text: 'Passer au broyeur de documents', isCorrect: true, feedback: 'Sécurisé !', visualFeedback: 'Les informations sont maintenant illisibles.' }
          ],
          explanation: 'Le dumpster diving est la récupération d\'infos dans les déchets.'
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
        type: 'quiz',
        title: 'Examen de Certification',
        content: 'Répondez correctement à ces situations mixtes.',
        quiz: [
          {
            id: 'q1',
            question: 'Un technicien fibre arrive sans rendez-vous, que faites-vous ?',
            options: ['Le laisser travailler', 'Appeler l\'accueil pour vérifier', 'Lui demander sa carte pro et le laisser seul'],
            correctAnswer: 1,
            explanation: 'Toujours vérifier l\'identité et le rendez-vous via les canaux officiels.'
          }
        ]
      }
    ]
  }
]