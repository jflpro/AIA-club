import { useState } from 'react'
import { AlertCircle, CheckCircle, XCircle, Eye, EyeOff } from 'lucide-react'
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
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2">Email Simulator</h3>
        <p className="text-gray-600">Identifiez les signes de fraude dans cet email</p>
      </div>

      {/* Email Preview */}
      <div className="border-2 border-gray-300 rounded-lg p-4 mb-6 bg-gray-50">
        <div className="mb-4">
          <div className="text-sm text-gray-500">De : {simulation.sender}</div>
          <div className="text-sm text-gray-500">Objet : {simulation.subject}</div>
        </div>
        <div className="whitespace-pre-wrap text-gray-800">{simulation.content}</div>
      </div>

      {/* Red Flags Selection */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold mb-3">Sélectionnez les signes suspects :</h4>
        <div className="space-y-2">
          {simulation.redFlags.map((flag, index) => (
            <button
              key={index}
              onClick={() => handleFlagToggle(index)}
              disabled={submitted}
              className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                selectedFlags.includes(index)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              } ${submitted ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'}`}
            >
              <div className="flex items-center">
                {selectedFlags.includes(index) ? (
                  <CheckCircle className="w-5 h-5 text-blue-500 mr-2" />
                ) : (
                  <div className="w-5 h-5 border-2 border-gray-300 rounded mr-2" />
                )}
                <span>{flag}</span>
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
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Valider ma sélection
        </button>
      )}

      {/* Explanation */}
      {showExplanation && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">Explication :</h4>
          <p className="text-blue-800">{simulation.explanation}</p>
        </div>
      )}
    </div>
  )
}