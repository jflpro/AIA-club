import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Shield, Clock, ChevronRight, CheckCircle2 } from 'lucide-react'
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
    if (isLastContent) {
      AnonymousStorageService.saveModuleProgress(moduleId!, score, 100)
      navigate('/dashboard')
    } else {
      setCurrentContentIndex(prev => prev + 1)
      setStepCompleted(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <Link to="/dashboard" className="flex items-center text-sm font-bold text-gray-500 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5 mr-2" /> Retour
            </Link>
            <div className="flex items-center">
              <div className="bg-blue-600 p-1.5 rounded-lg mr-2">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-black text-gray-900">{currentModule.title}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8 flex space-x-2">
          {currentModule.content.map((_: any, i: number) => (
            <div 
              key={i} 
              className={`h-2 flex-1 rounded-full transition-all duration-500 ${
                i < currentContentIndex ? 'bg-emerald-500' : 
                i === currentContentIndex ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-10 mb-8">
          {currentContent.type === 'text' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-3xl font-black text-gray-900 mb-6">{currentContent.title}</h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-10">{currentContent.content}</p>
              <button
                onClick={() => setStepCompleted(true)}
                className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all"
              >
                J'ai compris
              </button>
            </div>
          )}

          {currentContent.type === 'simulation' && currentContent.simulation && (
            <InteractiveSimulation 
              simulation={currentContent.simulation}
              onComplete={(s) => {
                setScore(prev => prev + s)
                setStepCompleted(true)
              }}
            />
          )}

          {currentContent.type === 'quiz' && (
            <div className="text-center py-12">
              <h2 className="text-3xl font-black text-gray-900 mb-4">Quiz Final</h2>
              <p className="text-gray-500 mb-8">Testez vos connaissances sur ce module.</p>
              {/* Quiz implementation simplified for brevity */}
              <button onClick={() => setStepCompleted(true)} className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold">Commencer le Quiz</button>
            </div>
          )}
        </div>

        {stepCompleted && (
          <div className="flex justify-end animate-in fade-in slide-in-from-right-4">
            <button
              onClick={handleNext}
              className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-emerald-700 transition-all flex items-center shadow-lg shadow-emerald-100"
            >
              {isLastContent ? 'Terminer le module' : 'Étape suivante'}
              <ChevronRight className="w-6 h-6 ml-2" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}