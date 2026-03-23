import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Lock, Users, Eye, Mail, Trophy, Clock, Shield, ChevronRight } from 'lucide-react'
import { AnonymousStorageService } from '../services/anonymousStorage'
import { modules } from '../services/moduleData'
import VigilanceMeter from '../components/games/VigilanceMeter'

export default function Dashboard() {
  const [session, setSession] = useState<any>(null)
  const [completedModules, setCompletedModules] = useState<string[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    const currentSession = AnonymousStorageService.getCurrentSession()
    if (!currentSession) {
      navigate('/')
      return
    }
    setSession(currentSession)
    setCompletedModules(currentSession.completedModules || [])
  }, [navigate])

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
    <div className="min-h-screen bg-gray-50/50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center cursor-pointer" onClick={() => navigate('/')}>
              <div className="bg-blue-600 p-2 rounded-xl mr-3">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-black text-gray-900">Dashboard</h1>
            </div>
            <Link
              to="/"
              className="text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors flex items-center"
            >
              Quitter la session
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Progress Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 h-full">
              <h2 className="text-2xl font-black text-gray-900 mb-8">Votre progression</h2>
              
              <div className="mb-10">
                <div className="flex justify-between text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">
                  <span>Progression globale</span>
                  <span className="text-blue-600">{completedModules.length}/{modules.length} modules</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-blue-600 h-4 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${getProgressPercentage()}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="text-3xl font-black text-blue-600 mb-1">
                    {session.totalScore || 0}
                  </div>
                  <div className="text-sm font-bold text-blue-800 uppercase tracking-wider opacity-70">Score total</div>
                </div>
                <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="text-3xl font-black text-emerald-600 mb-1">
                    {Math.round(getProgressPercentage())}%
                  </div>
                  <div className="text-sm font-bold text-emerald-800 uppercase tracking-wider opacity-70">Complétion</div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-full">
            <VigilanceMeter />
          </div>
        </div>

        {/* Modules Grid */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-black text-gray-900">Modules de formation</h2>
            <div className="flex space-x-2">
              <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500 uppercase">Tous les modules</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((module) => {
              const status = getModuleStatus(module.id)
              const isLocked = status === 'locked'
              
              return (
                <div
                  key={module.id}
                  className={`group relative border-2 rounded-3xl p-8 transition-all duration-300 ${
                    isLocked 
                      ? 'border-gray-100 bg-gray-50 opacity-60'
                      : 'border-gray-100 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-100 cursor-pointer bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 rounded-2xl transition-colors ${
                      status === 'completed' ? 'bg-emerald-100 text-emerald-600' :
                      status === 'locked' ? 'bg-gray-100 text-gray-400' :
                      'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
                    }`}>
                      {getModuleIcon(module.category)}
                    </div>
                    
                    {status === 'completed' && (
                      <div className="bg-emerald-500 text-white p-1.5 rounded-full">
                        <Trophy className="w-4 h-4" />
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{module.title}</h3>
                  <p className="text-gray-500 font-medium text-sm mb-6 line-clamp-2">{module.description}</p>
                  
                  <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1.5" />
                      {module.estimatedTime} min
                    </span>
                    <span className={`px-2 py-0.5 rounded-md ${
                      module.difficulty === 'beginner' ? 'text-emerald-600 bg-emerald-50' :
                      module.difficulty === 'intermediate' ? 'text-amber-600 bg-amber-50' :
                      'text-rose-600 bg-rose-50'
                    }`}>
                      {module.difficulty}
                    </span>
                  </div>

                  {!isLocked && (
                    <Link
                      to={`/module/${module.id}`}
                      className={`w-full py-4 px-6 rounded-2xl font-black text-sm transition-all flex items-center justify-center ${
                        status === 'completed' 
                          ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' 
                          : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100'
                      }`}
                    >
                      {status === 'completed' ? 'Revoir le module' : 'Commencer'}
                      <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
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