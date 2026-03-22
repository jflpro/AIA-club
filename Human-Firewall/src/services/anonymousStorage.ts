import { v4 as uuidv4 } from 'uuid'
import { AnonymousSession, ModuleScore } from '../types'

const STORAGE_KEYS = {
  CURRENT_SESSION: 'hf_current_session',
  GLOBAL_METRICS: 'hf_global_metrics'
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
      vigilanceLevel: 50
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
    session.vigilanceLevel = Math.min(100, 50 + (session.totalScore * 0.5))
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