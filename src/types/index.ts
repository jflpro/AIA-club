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
  type: 'text' | 'quiz' | 'simulation'
  title: string
  content: string
  simulation?: InteractiveSimulation
  quiz?: QuizQuestion[]
}

export interface InteractiveSimulation {
  id: string
  type: 'email' | 'social' | 'physical'
  scenario: string
  sender?: string // Pour les emails
  subject?: string // Pour les emails
  options: SimulationOption[]
  redFlags?: string[]
  explanation: string
}

export interface SimulationOption {
  id: string
  text: string
  feedback: string
  isCorrect: boolean
  visualFeedback?: string // Description visuelle pédagogique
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