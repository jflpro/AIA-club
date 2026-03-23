import { Module } from '../types'

// Helper to create a module with 3 tests
const createModule = (id: string, title: string, category: any, difficulty: any, time: number): Module => ({
  id,
  title,
  description: `Maîtrisez les concepts de ${title.toLowerCase()}.`,
  category,
  difficulty,
  estimatedTime: time,
  objectives: ["Identifier les menaces", "Appliquer les bons réflexes", "Protéger l'entreprise"],
  content: [
    {
      type: 'text',
      title: `Introduction: ${title}`,
      content: `Ce module vous apprendra à détecter et contrer les attaques de type ${title}. La vigilance est votre meilleure arme.`
    },
    {
      type: 'simulation',
      title: 'Test 1: Analyse de situation',
      content: 'Analysez ce premier scénario.',
      simulation: {
        id: `${id}-s1`,
        type: category === 'phishing' ? 'email' : category === 'social' ? 'social' : 'physical',
        scenario: `Un message suspect arrive concernant ${title}. Que faites-vous ?`,
        options: [
          { id: 'o1', text: 'Ignorer et signaler', isCorrect: true, feedback: 'Parfait !', visualFeedback: 'C\'est le réflexe de sécurité standard.' },
          { id: 'o2', text: 'Cliquer pour voir', isCorrect: false, feedback: 'Danger !', visualFeedback: 'Vous venez de compromettre le système.' }
        ],
        explanation: 'La prudence est toujours de mise face à l\'inconnu.'
      }
    },
    {
      type: 'simulation',
      title: 'Test 2: Réaction immédiate',
      content: 'La menace se précise.',
      simulation: {
        id: `${id}-s2`,
        type: category === 'phishing' ? 'email' : category === 'social' ? 'social' : 'physical',
        scenario: `On vous demande une action urgente liée à ${title}.`,
        options: [
          { id: 'o1', text: 'Vérifier la source', isCorrect: true, feedback: 'Excellent !', visualFeedback: 'La double vérification sauve des entreprises.' },
          { id: 'o2', text: 'Exécuter la demande', isCorrect: false, feedback: 'Erreur !', visualFeedback: 'L\'urgence est souvent un piège.' }
        ],
        explanation: 'Ne jamais agir sous la pression sans vérifier.'
      }
    },
    {
      type: 'simulation',
      title: 'Test 3: Cas complexe',
      content: 'Une situation ambiguë.',
      simulation: {
        id: `${id}-s3`,
        type: category === 'phishing' ? 'email' : category === 'social' ? 'social' : 'physical',
        scenario: `Un collègue semble impliqué dans une faille de ${title}.`,
        options: [
          { id: 'o1', text: 'Alerter l\'IT', isCorrect: true, feedback: 'Bravo !', visualFeedback: 'La sécurité est l\'affaire de tous.' },
          { id: 'o2', text: 'Ne rien dire', isCorrect: false, feedback: 'Risqué !', visualFeedback: 'Le silence aide l\'attaquant.' }
        ],
        explanation: 'Le signalement rapide limite les dégâts.'
      }
    }
  ]
});

export const modules: Module[] = [
  createModule('m1', 'Phishing Classique', 'phishing', 'beginner', 15),
  createModule('m2', 'Spear Phishing', 'phishing', 'intermediate', 20),
  createModule('m3', 'Business Email Compromise', 'phishing', 'advanced', 25),
  createModule('m4', 'Pièces jointes malveillantes', 'phishing', 'beginner', 15),
  createModule('m5', 'Liens & Typosquatting', 'phishing', 'intermediate', 18),
  createModule('m6', 'Clone Phishing', 'phishing', 'advanced', 22),
  createModule('m7', 'Compromission de compte', 'phishing', 'advanced', 25),
  createModule('m8', 'Shoulder Surfing', 'physical', 'beginner', 12),
  createModule('m9', 'Tailgating', 'physical', 'intermediate', 15),
  createModule('m10', 'Pretexting', 'social', 'intermediate', 20),
  createModule('m11', 'Baiting (USB)', 'physical', 'beginner', 12),
  createModule('m12', 'Watering Hole', 'social', 'intermediate', 20),
  createModule('m13', 'Quizzes Frauduleux', 'social', 'beginner', 15),
  createModule('m14', 'Dumpster Diving', 'physical', 'beginner', 12),
  createModule('m15', 'Challenge Final', 'final', 'advanced', 35),
];