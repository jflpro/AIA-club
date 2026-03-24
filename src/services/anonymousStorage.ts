import { v4 as uuidv4 } from 'uuid'

const STORAGE_KEYS = {
  CURRENT_SESSION: 'matrix_ai_current_session',
  GLOBAL_METRICS: 'matrix_ai_global_metrics'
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

export class AnonymousStorageService {
  static createSession(): AnonymousSession {
    const session: AnonymousSession = {
      sessionId: uuidv4(),
      startTime: new Date(),
      currentModule: 0,
      scores: [],
      totalScore: 0,
      completedModules: [],
      vigilanceLevel: 0,
      certificates: []
    }
    
    localStorage.setItem(STORAGE_KEYS.CURRENT_SESSION, JSON.stringify(session))
    return session
  }

  static saveModuleProgress(moduleId: string, score: number, maxScore: number): void {
    const session = this.getCurrentSession()
    if (!session) return

    const existingScore = session.scores.find(s => s.moduleId === moduleId)
    
    if (existingScore) {
      existingScore.score = Math.max(existingScore.score, score)
      existingScore.attempts += 1
    } else {
      session.scores.push({
        moduleId,
        score,
        maxScore,
        completedAt: new Date(),
        attempts: 1
      })
      session.completedModules.push(moduleId)
    }

    session.totalScore = session.scores.reduce((sum, s) => sum + s.score, 0)
    session.vigilanceLevel = Math.min(100, Math.round((session.completedModules.length / 4) * 100))
    
    this.saveSession(session)
  }

  static addCertificate(week: number, title: string, skills: string[], instructor: string, project: string): void {
    const session = this.getCurrentSession()
    if (!session) return

    const certificate: Certificate = {
      id: uuidv4(),
      title,
      week,
      completedAt: new Date(),
      skills,
      instructor,
      project
    }

    session.certificates.push(certificate)
    this.saveSession(session)
  }

  static getCurrentSession(): AnonymousSession | null {
    const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_SESSION)
    return stored ? JSON.parse(stored) : null
  }

  static updateVigilanceLevel(level: number): void {
    const session = this.getCurrentSession()
    if (!session) return
    
    session.vigilanceLevel = Math.max(0, Math.min(100, level))
    this.saveSession(session)
  }

  private static saveSession(session: AnonymousSession): void {
    localStorage.setItem(STORAGE_KEYS.CURRENT_SESSION, JSON.stringify(session))
  }

  static clearSession(): void {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_SESSION)
  }
}