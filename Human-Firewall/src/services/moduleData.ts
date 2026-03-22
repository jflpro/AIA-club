import { Module } from '../types'

export const modules: Module[] = [
  {
    id: 'module-1',
    title: 'Phishing Classique',
    description: 'Apprenez à identifier les emails frauduleux évidents',
    category: 'phishing',
    difficulty: 'beginner',
    estimatedTime: 15,
    objectives: [
      'Identifier les signes d\'un email frauduleux',
      'Reconnaître les fautes d\'orthographe',
      'Détecter les URLs suspectes'
    ],
    content: [
      {
        type: 'text',
        title: 'Qu\'est-ce que le phishing ?',
        content: 'Le phishing est une technique utilisée par les cybercriminels pour obtenir des informations sensibles en se faisant passer pour une entité de confiance.'
      },
      {
        type: 'quiz',
        title: 'Testez vos connaissances',
        content: 'Identifiez les signes de phishing dans cet email',
        quiz: [
          {
            id: 'q1',
            question: 'Quel est le signe le plus évident d\'un email de phishing ?',
            options: [
              'Fautes d\'orthographe',
              'Logo officiel',
              'Signature professionnelle',
              'Format HTML'
            ],
            correctAnswer: 0,
            explanation: 'Les fautes d\'orthographe sont souvent le signe le plus évident d\'un email frauduleux.'
          }
        ]
      }
    ]
  },
  {
    id: 'module-2',
    title: 'Spear Phishing',
    description: 'Détectez les emails ciblés personnalisés',
    category: 'phishing',
    difficulty: 'intermediate',
    estimatedTime: 20,
    objectives: [
      'Identifier les emails personnalisés',
      'Reconnaître les informations collectées sur vous',
      'Vérifier l\'authenticité des demandes'
    ],
    content: [
      {
        type: 'text',
        title: 'Le Spear Phishing',
        content: 'Contrairement au phishing classique, le spear phishing cible des individus spécifiques avec des messages personnalisés.'
      }
    ]
  },
  {
    id: 'module-8',
    title: 'Shoulder Surfing',
    description: 'Protégez votre écran des regards indiscrets',
    category: 'physical',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: [
      'Identifier les situations à risque',
      'Utiliser des écrans de confidentialité',
      'Adopter les bonnes pratiques'
    ],
    content: [
      {
        type: 'text',
        title: 'Qu\'est-ce que le shoulder surfing ?',
        content: 'Le shoulder surfing consiste à espionner quelqu\'un en regardant par-dessus son épaule pour voler des informations.'
      }
    ]
  },
  {
    id: 'module-15',
    title: 'Challenge Final',
    description: 'Testez toutes vos compétences',
    category: 'final',
    difficulty: 'advanced',
    estimatedTime: 30,
    objectives: [
      'Appliquer toutes les compétences acquises',
      'Réagir à des situations complexes',
      'Prendre les bonnes décisions sous pression'
    ],
    content: [
      {
        type: 'simulation',
        title: 'Simulation complète',
        content: 'Un mélange d\'emails frauduleux et de situations sociales/physiques à résoudre.'
      }
    ]
  }
]