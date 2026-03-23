export interface Module {
  id: string
  title: { en: string; fr: string; de: string }
  description: { en: string; fr: string; de: string }
  category: 'phishing' | 'social' | 'physical' | 'final'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedTime: number
  objectives: { en: string[]; fr: string[]; de: string[] }
  content: ModuleContent[]
}

export interface ModuleContent {
  type: 'text' | 'quiz' | 'simulation'
  title: { en: string; fr: string; de: string }
  content: { en: string; fr: string; de: string }
  simulation?: InteractiveSimulation
  quiz?: QuizQuestion[]
}

export interface InteractiveSimulation {
  id: string
  type: 'email' | 'social' | 'physical'
  scenario: { en: string; fr: string; de: string }
  sender?: string
  subject?: { en: string; fr: string; de: string }
  options: SimulationOption[]
  explanation: { en: string; fr: string; de: string }
}

export interface SimulationOption {
  id: string
  text: { en: string; fr: string; de: string }
  isCorrect: boolean
  feedback: { en: string; fr: string; de: string }
  visualFeedback: { en: string; fr: string; de: string }
}

export interface QuizQuestion {
  id: string
  question: { en: string; fr: string; de: string }
  options: { en: string; fr: string; de: string }[]
  correctAnswer: number
  explanation: { en: string; fr: string; de: string }
}

export interface AnonymousSession {
  sessionId: string
  startTime: Date
  currentModule: number
  scores: ModuleScore[]
  totalScore: number
  completedModules: string[]
  vigilanceLevel: number
}

export interface ModuleScore {
  moduleId: string
  score: number
  maxScore: number
  completedAt: Date
  attempts: number
}