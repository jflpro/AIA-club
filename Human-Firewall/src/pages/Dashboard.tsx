import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Lock, Users, Eye, Mail, Trophy, Clock } from 'lucide-react'
import { AnonymousStorageService } from '../services/anonymousStorage'
import { modules } from '../services/moduleData'
import VigilanceMeter from '../components/games/VigilanceMeter'

export default function Dashboard() {
  const [session, setSession] = useState<any>(null)
  const [completedModules, setCompletedModules] = useState<string[]>([])

  useEffect(() => {
    const currentSession = AnonymousStorageService.getCurrentSession()
    if (!currentSession) {
      window.location.href = '/'
      return
    }
    setSession(currentSession)
    setCompletedModules(currentSession.completedModules || [])
  }, [])

  const getModuleIcon = (category: string) => {
    switch (category) {
      case 'phishing':
        return <Mail className="w-6 h-6" />
      case 'social':
        return <Users className="w-6 h-6" />
      case 'physical':
        return <Eye className="w-6 h-6" />
      case 'final':
        return <Trophy className="w-6 h-6" />
      default:
        return <Lock className="w-6 h-6" />
    }
  }

  const getModuleStatus = (moduleId: string) => {
    if (completedModules.includes(moduleId)) return 'completed'
    return 'available'
  }

  const getProgressPercentage = () => {
    if (!session) return 0
    return (completedModules.length / modules.length) * 100
  }

  if (!session) return null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
            <Link
              to="/"
              className="text-gray-600 hover:text-gray-900"
            >
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Votre progression</h2>
              
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progression globale</span>
                  <span>{completedModules.length}/{modules.length} modules</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${getProgressPercentage()}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {session.totalScore || 0}
                  </div>
                  <div className="text-sm text-gray-600">Score total</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {Math.round(getProgressPercentage())}%
                  </div>
                  <div className="text-sm text-gray-600">Complétion</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <VigilanceMeter />
          </div>
        </div>

        {/* Modules Grid */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-6">Modules de formation</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => {
              const status = getModuleStatus(module.id)
              const isLocked = status === 'locked'
              
              return (
                <div
                  key={module.id}
                  className={`border rounded-lg p-6 transition-all ${
                    isLocked 
                      ? 'border-gray-200 bg-gray-50 opacity-60'
                      : 'border-gray-300 hover:border-blue-400 hover:shadow-md cursor-pointer'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-full ${
                      status === 'completed' ? 'bg-green-100 text-green-600' :
                      status === 'locked' ? 'bg-gray-100 text-gray-400' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {getModuleIcon(module.category)}
                    </div>
                    
                    {status === 'completed' && (
                      <div className="text-green-600">
                        <Trophy className="w-5 h-5" />
                      </div>
                    )}
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-2">{module.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{module.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {module.estimatedTime} min
                    </span>
                    <span className="capitalize">{module.difficulty}</span>
                  </div>

                  {!isLocked && (
                    <Link
                      to={`/module/${module.id}`}
                      className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
                    >
                      {status === 'completed' ? 'Revoir' : 'Commencer'}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}