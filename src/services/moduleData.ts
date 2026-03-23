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
            { id: 'o2', text: 'Vérifier par un autre canal (téléphone)', isCorrect: true, feedback: 'Excellent ! La double vérification est votre meilleur bouclier.', visualFeedback: 'Votre collègue vous répond qu\'il n\'a rien envoyé : son compte est piraté.' },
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