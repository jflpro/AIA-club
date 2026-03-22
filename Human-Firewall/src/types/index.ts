export interface Module {
  id: string
  title: string
  description: string
  category: 'phishing' | 'social' | 'physical' | 'final'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedTime: number
  objectives: string[]
  content: ModuleContent[]
}

export interface ModuleContent {
  type: 'text' | 'video' | 'quiz' | 'simulation'
  title: string
  content: string
  media?: string
  quiz?: QuizQuestion[]
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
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

export interface EmailSimulation {
  id: string
  subject: string
  sender: string
  content: string
  isPhishing: boolean
  redFlags: string[]
  explanation: string
}