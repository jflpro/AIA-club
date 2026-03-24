export interface Module {
  id: string
  title: { en: string; fr: string; de: string }
  description: { en: string; fr: string; de: string }
  category: 'ai-fundamentals' | 'ai-advanced' | 'ai-strategy' | 'ai-leadership'
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert'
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
  type: 'project' | 'email' | 'social' | 'physical'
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
  certificates: Certificate[]
}

export interface ModuleScore {
  moduleId: string
  score: number
  maxScore: number
  completedAt: Date
  attempts: number
}

export interface Certificate {
  id: string
  title: string
  week: number
  completedAt: Date
  skills: string[]
  instructor: string
  project: string
}