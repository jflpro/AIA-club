import { useEffect, useState } from 'react'
import { Shield, AlertTriangle, CheckCircle } from 'lucide-react'
import { AnonymousStorageService } from '../../services/anonymousStorage'

export default function VigilanceMeter() {
  const [level, setLevel] = useState(50)
  const [session, setSession] = useState<any>(null)

  useEffect(() => {
    const currentSession = AnonymousStorageService.getCurrentSession()
    if (currentSession) {
      setSession(currentSession)
      setLevel(currentSession.vigilanceLevel || 50)
    }
  }, [])

  const getLevelColor = () => {
    if (level >= 80) return 'text-green-600'
    if (level >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getLevelIcon = () => {
    if (level >= 80) return <CheckCircle className="w-8 h-8 text-green-600" />
    if (level >= 60) return <AlertTriangle className="w-8 h-8 text-yellow-600" />
    return <Shield className="w-8 h-8 text-red-600" />
  }

  const getLevelText = () => {
    if (level >= 80) return 'Expert'
    if (level >= 60) return 'Intermédiaire'
    return 'Débutant'
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">Niveau de Vigilance</h3>
        {getLevelIcon()}
      </div>
      
      <div className="mb-6">
        <div className="flex justify-between text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">
          <span>Débutant</span>
          <span className={getLevelColor()}>{getLevelText()}</span>
          <span>Expert</span>
        </div>
        
        <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
          <div 
            className={`h-4 rounded-full transition-all duration-1000 ease-out ${
              level >= 80 ? 'bg-green-500' : 
              level >= 60 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${level}%` }}
          />
        </div>
      </div>

      <div className="text-center mb-4">
        <span className={`text-4xl font-black ${getLevelColor()}`}>
          {level}%
        </span>
      </div>

      {session && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-gray-600">
              <p className="font-medium text-gray-400 text-xs uppercase">Modules</p>
              <p className="text-lg font-bold text-gray-800">{session.completedModules?.length || 0}/15</p>
            </div>
            <div className="text-gray-600">
              <p className="font-medium text-gray-400 text-xs uppercase">Score</p>
              <p className="text-lg font-bold text-gray-800">{session.totalScore || 0}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}