import { useState } from 'react'
import { CheckCircle, Mail, AlertCircle } from 'lucide-react'
import { EmailSimulation } from '../../types'

interface EmailSimulatorProps {
  simulation: EmailSimulation
  onComplete: (score: number, maxScore: number) => void
}

export default function EmailSimulator({ simulation, onComplete }: EmailSimulatorProps) {
  const [selectedFlags, setSelectedFlags] = useState<number[]>([])
  const [showExplanation, setShowExplanation] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleFlagToggle = (flagIndex: number) => {
    if (submitted) return
    
    setSelectedFlags(prev => 
      prev.includes(flagIndex) 
        ? prev.filter(i => i !== flagIndex)
        : [...prev, flagIndex]
    )
  }

  const handleSubmit = () => {
    setSubmitted(true)
    setShowExplanation(true)
    
    const correctFlags = simulation.redFlags.map((_, index) => index)
    const correctSelections = selectedFlags.filter(flag => correctFlags.includes(flag))
    const incorrectSelections = selectedFlags.filter(flag => !correctFlags.includes(flag))
    
    const score = Math.max(0, correctSelections.length - incorrectSelections.length)
    const maxScore = correctFlags.length
    
    onComplete(score, maxScore)
  }

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white rounded-3xl shadow-2xl border border-gray-100">
      <div className="flex items-center mb-8">
        <div className="p-3 bg-blue-100 rounded-2xl mr-4">
          <Mail className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h3 className="text-2xl font-black text-gray-900">Email Simulator</h3>
          <p className="text-gray-500">Identifiez les signes de fraude dans cet email</p>
        </div>
      </div>

      {/* Email Preview */}
      <div className="border border-gray-200 rounded-2xl overflow-hidden mb-8 bg-white shadow-sm">
        <div className="bg-gray-50 p-4 border-b border-gray-200">
          <div className="flex mb-2">
            <span className="text-gray-400 font-medium w-16">De :</span>
            <span className="text-gray-800 font-semibold">{simulation.sender}</span>
          </div>
          <div className="flex">
            <span className="text-gray-400 font-medium w-16">Objet :</span>
            <span className="text-gray-800 font-semibold">{simulation.subject}</span>
          </div>
        </div>
        <div className="p-6 whitespace-pre-wrap text-gray-700 leading-relaxed font-serif italic">
          {simulation.content}
        </div>
      </div>

      {/* Red Flags Selection */}
      <div className="mb-8">
        <h4 className="text-lg font-bold text-gray-800 mb-4">Sélectionnez les signes suspects :</h4>
        <div className="grid grid-cols-1 gap-3">
          {simulation.redFlags.map((flag, index) => (
            <button
              key={index}
              onClick={() => handleFlagToggle(index)}
              disabled={submitted}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 ${
                selectedFlags.includes(index)
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-100 hover:border-gray-200 bg-gray-50'
              } ${submitted ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'}`}
            >
              <div className="flex items-center">
                {selectedFlags.includes(index) ? (
                  <CheckCircle className="w-6 h-6 text-blue-500 mr-3" />
                ) : (
                  <div className="w-6 h-6 border-2 border-gray-300 rounded-lg mr-3" />
                )}
                <span className="font-medium text-gray-700">{flag}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={selectedFlags.length === 0}
          className="w-full bg-blue-600 text-white py-4 px-8 rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
        >
          Valider ma sélection
        </button>
      )}

      {/* Explanation */}
      {showExplanation && (
        <div className="mt-8 p-6 bg-indigo-50 border border-indigo-100 rounded-2xl animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-start">
            <AlertCircle className="w-6 h-6 text-indigo-600 mr-3 mt-1" />
            <div>
              <h4 className="font-bold text-indigo-900 mb-2">Analyse de l'expert :</h4>
              <p className="text-indigo-800 leading-relaxed">{simulation.explanation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}