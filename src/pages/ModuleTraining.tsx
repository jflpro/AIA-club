import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Shield, ChevronRight, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { modules } from '../services/moduleData'
import { AnonymousStorageService } from '../services/anonymousStorage'
import InteractiveSimulation from '../components/games/InteractiveSimulation'

export default function ModuleTraining() {
  const { moduleId } = useParams<{ moduleId: string }>()
  const navigate = useNavigate()
  const [currentModule, setCurrentModule] = useState<any>(null)
  const [currentContentIndex, setCurrentContentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [stepCompleted, setStepCompleted] = useState(false)
  const [lastResult, setLastResult] = useState<'correct' | 'incorrect' | null>(null)

  useEffect(() => {
    const module = modules.find(m => m.id === moduleId)
    if (!module) {
      navigate('/dashboard')
      return
    }
    setCurrentModule(module)
  }, [moduleId, navigate])

  if (!currentModule) return null

  const currentContent = currentModule.content[currentContentIndex]
  const isLastContent = currentContentIndex === currentModule.content.length - 1

  const handleNext = () => {
    if (lastResult === 'incorrect') {
      // Sanction pédagogique : on recule à l'étape d'explication du risque
      setCurrentContentIndex(0)
      setStepCompleted(false)
      setLastResult(null)
      return
    }

    if (isLastContent) {
      AnonymousStorageService.saveModuleProgress(moduleId!, score, 100)
      navigate('/dashboard')
    } else {
      setCurrentContentIndex(prev => prev + 1)
      setStepCompleted(false)
      setLastResult(null)
    }
  }

  const progressPercentage = ((currentContentIndex) / currentModule.content.length) * 100

  return (
    <div className="min-h-screen bg-gray-50/50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <Link to="/dashboard" className="flex items-center text-sm font-bold text-gray-500 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5 mr-2" /> Quitter
            </Link>
            <div className="flex items-center">
              <div className="bg-blue-600 p-1.5 rounded-lg mr-2">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-black text-gray-900 uppercase tracking-tight">{currentModule.title}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        {/* Progress Bar Dynamique */}
        <div className="mb-12">
          <div className="flex justify-between text-xs font-black text-gray-400 uppercase tracking-widest mb-3">
            <span>Progression du module</span>
            <span className="text-blue-600">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden shadow-inner">
            <div 
              className={`h-full transition-all duration-700 ease-out ${lastResult === 'incorrect' ? 'bg-rose-500' : 'bg-blue-600'}`}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 p-12 mb-8 relative overflow-hidden">
          {/* Background Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[5rem] -z-10 opacity-50" />

          {currentContent.type === 'text' && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <h2 className="text-4xl font-black text-gray-900 mb-8 leading-tight">{currentContent.title}</h2>
              <div className="bg-gray-50 p-8 rounded-3xl border-l-8 border-blue-600 mb-10">
                <p className="text-xl text-gray-700 leading-relaxed font-medium italic">
                  {currentContent.content}
                </p>
              </div>
              <button
                onClick={() => setStepCompleted(true)}
                className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 active:scale-95"
              >
                J'ai compris le risque
              </button>
            </div>
          )}

          {currentContent.type === 'simulation' && currentContent.simulation && (
            <InteractiveSimulation 
              simulation={currentContent.simulation}
              onComplete={(s) => {
                const isCorrect = s === 100
                setScore(prev => prev + s)
                setLastResult(isCorrect ? 'correct' : 'incorrect')
                setStepCompleted(true)
              }}
            />
          )}

          {currentContent.type === 'quiz' && (
            <div className="text-center py-12">
              <div className="bg-amber-100 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <AlertTriangle className="w-12 h-12 text-amber-600" />
              </div>
              <h2 className="text-4xl font-black text-gray-900 mb-4">Test de Certification</h2>
              <p className="text-gray-500 text-xl font-medium mb-12">Démontrez votre expertise pour valider ce module.</p>
              <button 
                onClick={() => setStepCompleted(true)} 
                className="bg-gray-900 text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-gray-800 transition-all shadow-2xl"
              >
                Commencer l'examen
              </button>
            </div>
          )}
        </div>

        {stepCompleted && (
          <div className="flex justify-end animate-in fade-in slide-in-from-right-8 duration-500">
            <button
              onClick={handleNext}
              className={`px-12 py-5 rounded-2xl font-black text-xl transition-all flex items-center shadow-2xl ${
                lastResult === 'incorrect' 
                  ? 'bg-rose-600 text-white hover:bg-rose-700 shadow-rose-100' 
                  : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-100'
              }`}
            >
              {lastResult === 'incorrect' ? (
                <>
                  <AlertTriangle className="w-6 h-6 mr-3" />
                  Revoir les risques
                </>
              ) : (
                <>
                  {isLastContent ? 'Valider le module' : 'Étape suivante'}
                  <ChevronRight className="w-7 h-7 ml-2" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}