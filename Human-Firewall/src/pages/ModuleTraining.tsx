import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { modules } from '../services/moduleData'
import { AnonymousStorageService } from '../services/anonymousStorage'
import EmailSimulator from '../components/games/EmailSimulator'
import { EmailSimulation } from '../types'

export default function ModuleTraining() {
  const { moduleId } = useParams<{ moduleId: string }>()
  const [currentModule, setCurrentModule] = useState<any>(null)
  const [currentContentIndex, setCurrentContentIndex] = useState(0)
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState<number[]>([])
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [score, setScore] = useState(0)

  useEffect(() => {
    const module = modules.find(m => m.id === moduleId)
    if (!module) {
      window.location.href = '/dashboard'
      return
    }
    setCurrentModule(module)
  }, [moduleId])

  if (!currentModule) return null

  const currentContent = currentModule.content[currentContentIndex]
  const isLastContent = currentContentIndex === currentModule.content.length - 1

  const handleNext = () => {
    if (currentContent.type === 'quiz' && !quizCompleted) {
      setShowQuiz(true)
      return
    }

    if (isLastContent) {
      // Module terminé
      AnonymousStorageService.saveModuleProgress(moduleId!, score, 100)
      window.location.href = '/dashboard'
    } else {
      setCurrentContentIndex(prev => prev + 1)
    }
  }

  const handleQuizSubmit = () => {
    if (!currentContent.quiz) return

    let correctAnswers = 0
    currentContent.quiz.forEach((question, index) => {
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-6">
            <Link
              to="/dashboard"
              className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Retour au tableau de bord
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Module Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">{currentModule.title}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              currentModule.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
              currentModule.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {currentModule.difficulty === 'beginner' ? 'Débutant' :
               currentModule.difficulty === 'intermediate' ? 'Intermédiaire' : 'Avancé'}
            </span>
          </div>
          
          <p className="text-gray-600 mb-4">{currentModule.description}</p>
          
          <div className="flex items-center text-sm text-gray-500">
            <span>Durée estimée : {currentModule.estimatedTime} minutes</span>
            <span className="mx-2">•</span>
            <span>Module {modules.indexOf(currentModule) + 1} sur {modules.length}</span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          {currentContent.type === 'text' && (
            <div>
              <h2 className="text-xl font-semibold mb-4">{currentContent.title}</h2>
              <p className="text-gray-700 leading-relaxed">{currentContent.content}</p>
            </div>
          )}

          {currentContent.type === 'quiz' && !showQuiz && (
            <div>
              <h2 className="text-xl font-semibold mb-4">{currentContent.title}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{currentContent.content}</p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center">
                  <AlertCircle className="w-5 h-5 text-blue-600 mr-2" />
                  <p className="text-blue-800">Testez vos connaissances avec un quiz interactif</p>
                </div>
              </div>
            </div>
          )}

          {currentContent.type === 'quiz' && showQuiz && currentContent.quiz && (
            <div>
              <h2 className="text-xl font-semibold mb-6">{currentContent.title}</h2>
              
              {currentContent.quiz.map((question, qIndex) => (
                <div key={question.id} className="mb-8">
                  <h3 className="font-medium text-gray-900 mb-4">
                    {qIndex + 1}. {question.question}
                  </h3>
                  
                  <div className="space-y-3">
                    {question.options.map((option, oIndex) => (
                      <label
                        key={oIndex}
                        className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                      >
                        <input
                          type="radio"
                          name={`question-${qIndex}`}
                          value={oIndex}
                          onChange={() => {
                            const newAnswers = [...quizAnswers]
                            newAnswers[qIndex] = oIndex
                            setQuizAnswers(newAnswers)
                          }}
                          className="mr-3"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {currentContent.type === 'simulation' && (
            <EmailSimulator
              simulation={getEmailSimulation()}
              onComplete={(score, maxScore) => {
                setScore((score / maxScore) * 100)
                setQuizCompleted(true)
              }}
            />
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Précédent
          </button>
          
          <button
            onClick={handleNext}
            disabled={currentContent.type === 'quiz' && showQuiz && quizAnswers.length !== currentContent.quiz?.length}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {isLastContent ? 'Terminer le module' : 'Suivant'}
          </button>
        </div>
      </div>
    </div>
  )
}