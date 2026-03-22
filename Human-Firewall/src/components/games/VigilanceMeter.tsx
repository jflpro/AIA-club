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
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Niveau de Vigilance</h3>
        {getLevelIcon()}
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Débutant</span>
          <span className={getLevelColor()}>{getLevelText()}</span>
          <span>Expert</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div 
            className={`h-4 rounded-full transition-all duration-500 ${
              level >= 80 ? 'bg-green-500' : 
              level >= 60 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${level}%` }}
          />
        </div>
      </div>

      <div className="text-center">
        <span className={`text-2xl font-bold ${getLevelColor()}`}>
          {level}%
        </span>
      </div>

      {session && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            <p>Modules complétés : {session.completedModules?.length || 0}/15</p>
            <p>Score total : {session.totalScore || 0}</p>
          </div>
        </div>
      )}
    </div>
  )
}