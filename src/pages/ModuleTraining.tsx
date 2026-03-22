import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, AlertCircle, ChevronRight, Shield, CheckCircle2, Clock } from 'lucide-react'
import { modules } from '../services/moduleData'
import { AnonymousStorageService } from '../services/anonymousStorage'
import EmailSimulator from '../components/games/EmailSimulator'
import { EmailSimulation } from '../types'

export default function ModuleTraining() {
  const { moduleId } = useParams<{ moduleId: string }>()
  const navigate = useNavigate()
  const [currentModule, setCurrentModule] = useState<any>(null)
  const [currentContentIndex, setCurrentContentIndex] = useState(0)
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState<number[]>([])
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [score, setScore] = useState(0)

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
    if (currentContent.type === 'quiz' && !quizCompleted) {
      setShowQuiz(true)
      return
    }

    if (isLastContent) {
      AnonymousStorageService.saveModuleProgress(moduleId!, score, 100)
      navigate('/dashboard')
    } else {
      setCurrentContentIndex(prev => prev + 1)
      setShowQuiz(false)
      setQuizCompleted(false)
    }
  }

  const handleQuizSubmit = () => {
    if (!currentContent.quiz) return

    let correctAnswers = 0
    currentContent.quiz.forEach((question: any, index: number) => {
      if (quizAnswers[index] === question.correctAnswer) {
        correctAnswers++
      }
    })

    const quizScore = (correctAnswers / currentContent.quiz.length) * 100
    setScore(quizScore)
    setQuizCompleted(true)
    setShowQuiz(false)
  }

  const getEmailSimulation = (): EmailSimulation => ({
    id: 'sim-1',
    subject: 'Urgent: Mise à jour de votre compte bancaire',
    sender: 'security@fake-bank.com',
    content: `Cher client,

Nous avons détecté une activité suspecte sur votre compte. 
Pour votre sécurité, vous devez mettre à jour vos informations immédiatement.

Cliquez ici: http://fake-bank-update.com

Cordialement,
Le service de sécurité`,
    isPhishing: true,
    redFlags: [
      'URL suspecte (fake-bank-update.com)',
      'Urgence artificielle',
      'Fautes d\'orthographe',
      'Demande de cliquer sur un lien'
    ],
    explanation: 'Cet email contient plusieurs signes de phishing: URL frauduleuse, urgence artificielle, et demande de cliquer sur un lien suspect.'
  })

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <Link
              to="/dashboard"
              className="flex items-center text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Retour au dashboard
            </Link>
            <div className="flex items-center">
              <div className="bg-blue-600 p-1.5 rounded-lg mr-2">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-black text-gray-900">Module {modules.indexOf(currentModule) + 1}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        {/* Module Header */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">{currentModule.title}</h1>
            <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${
              currentModule.difficulty === 'beginner' ? 'bg-emerald-100 text-emerald-700' :
              currentModule.difficulty === 'intermediate' ? 'bg-amber-100 text-amber-700' :
              'bg-rose-100 text-rose-700'
            }`}>
              {currentModule.difficulty}
            </span>
          </div>
          
          <p className="text-gray-500 font-medium text-lg leading-relaxed mb-6">{currentModule.description}</p>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
              <Clock className="w-4 h-4 mr-1.5" />
              {currentModule.estimatedTime} minutes
            </div>
            <div className="w-1 h-1 bg-gray-300 rounded-full" />
            <div className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              Étape {currentContentIndex + 1} / {currentModule.content.length}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-10 mb-12 min-h-[400px] flex flex-col">
          {currentContent.type === 'text' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-black text-gray-900 mb-6">{currentContent.title}</h2>
              <div className="prose prose-blue max-w-none">
                <p className="text-gray-600 text-lg leading-relaxed font-medium">{currentContent.content}</p>
              </div>
              <div className="mt-12 p-6 bg-blue-50 rounded-2xl border border-blue-100 flex items-start">
                <AlertCircle className="w-6 h-6 text-blue-600 mr-4 mt-1" />
                <p className="text-blue-800 font-medium">Prenez le temps de bien lire ces informations, elles seront utiles pour le quiz final.</p>
              </div>
            </div>
          )}

          {currentContent.type === 'quiz' && !showQuiz && (
            <div className="text-center py-12 animate-in zoom-in-95 duration-500">
              <div className="bg-amber-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <AlertCircle className="w-10 h-10 text-amber-600" />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-4">{currentContent.title}</h2>
              <p className="text-gray-500 text-lg font-medium mb-10 max-w-md mx-auto">{currentContent.content}</p>
              <button
                onClick={() => setShowQuiz(true)}
                className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-gray-800 transition-all shadow-xl"
              >
                Démarrer le Quiz
              </button>
            </div>
          )}

          {currentContent.type === 'quiz' && showQuiz && currentContent.quiz && (
            <div className="animate-in fade-in duration-500">
              <h2 className="text-2xl font-black text-gray-900 mb-10">{currentContent.title}</h2>
              
              {currentContent.quiz.map((question: any, qIndex: number) => (
                <div key={question.id} className="mb-12 last:mb-0">
                  <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-start">
                    <span className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 text-sm">{qIndex + 1}</span>
                    {question.question}
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-4 ml-12">
                    {question.options.map((option: string, oIndex: number) => (
                      <label
                        key={oIndex}
                        className={`flex items-center p-5 border-2 rounded-2xl cursor-pointer transition-all ${
                          quizAnswers[qIndex] === oIndex
                            ? 'border-blue-600 bg-blue-50 shadow-md'
                            : 'border-gray-100 hover:border-gray-200 bg-gray-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${qIndex}`}
                          value={oIndex}
                          checked={quizAnswers[qIndex] === oIndex}
                          onChange={() => {
                            const newAnswers = [...quizAnswers]
                            newAnswers[qIndex] = oIndex
                            setQuizAnswers(newAnswers)
                          }}
                          className="hidden"
                        />
                        <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors ${
                          quizAnswers[qIndex] === oIndex ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
                        }`}>
                          {quizAnswers[qIndex] === oIndex && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                        <span className="font-bold text-gray-700">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              <button
                onClick={handleQuizSubmit}
                disabled={quizAnswers.length !== currentContent.quiz.length}
                className="mt-10 w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 transition-all shadow-xl"
              >
                Valider mes réponses
              </button>
            </div>
          )}

          {quizCompleted && !showQuiz && (
            <div className="text-center py-12 animate-in zoom-in-95 duration-500">
              <div className="bg-emerald-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">Félicitations !</h2>
              <p className="text-gray-500 text-lg font-medium mb-4">Vous avez terminé cette étape avec succès.</p>
              <div className="text-5xl font-black text-emerald-600 mb-10">{Math.round(score)}%</div>
              <button
                onClick={handleNext}
                className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-gray-800 transition-all shadow-xl flex items-center mx-auto"
              >
                Continuer
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          )}

          {currentContent.type === 'simulation' && (
            <EmailSimulator
              simulation={getEmailSimulation()}
              onComplete={(s, max) => {
                setScore((s / max) * 100)
                setQuizCompleted(true)
              }}
            />
          )}
        </div>

        {/* Navigation Footer */}
        {!showQuiz && !quizCompleted && (
          <div className="flex justify-between items-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-4 text-gray-500 font-bold hover:text-gray-900 transition-colors"
            >
              Abandonner
            </button>
            
            <button
              onClick={handleNext}
              className="group bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl flex items-center"
            >
              {isLastContent ? 'Terminer le module' : 'Étape suivante'}
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}