import { v4 as uuidv4 } from 'uuid'
import { AnonymousSession } from '../types'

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
      vigilanceLevel: 0 // On commence à zéro pour chaque nouvelle ouverture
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

    // Calcul du score total et du niveau de vigilance (max 100%)
    session.totalScore = session.scores.reduce((sum, s) => sum + s.score, 0)
    // On gagne de la vigilance par module complété (environ 6.6% par module pour arriver à 100% avec 15 modules)
    session.vigilanceLevel = Math.min(100, Math.round((session.completedModules.length / 15) * 100))
    
    this.saveSession(session)
  }

  static getCurrentSession(): AnonymousSession | null {
    const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_SESSION)
    return stored ? JSON.parse(stored) : null
  }

  private static saveSession(session: AnonymousSession): void {
    localStorage.setItem(STORAGE_KEYS.CURRENT_SESSION, JSON.stringify(session))
  }

  static clearSession(): void {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_SESSION)
  }
}