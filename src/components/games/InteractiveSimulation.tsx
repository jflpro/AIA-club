"use client";

import React, { useState, useMemo } from 'react'
import { CheckCircle2, XCircle, AlertCircle, Mail, Shield, User, MapPin } from 'lucide-react'
import { InteractiveSimulation as SimulationType, SimulationOption } from '../../types'
import { useLanguage } from '../../context/LanguageContext'

interface Props {
  simulation: any // Using any to handle the new multi-lang structure
  onComplete: (score: number, maxScore: number) => void
}

export default function InteractiveSimulation({ simulation, onComplete }: Props) {
  const [selectedOption, setSelectedOption] = useState<any | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const { t, language } = useLanguage()

  const shuffledOptions = useMemo(() => {
    return [...simulation.options].sort(() => Math.random() - 0.5)
  }, [simulation.id])

  const handleSelect = (option: any) => {
    if (showFeedback) return
    setSelectedOption(option)
    setShowFeedback(true)
    onComplete(option.isCorrect ? 100 : 0, 100)
  }

  const getIcon = () => {
    switch (simulation.type) {
      case 'email': return <Mail className="w-6 h-6 text-blue-600" />
      case 'social': return <User className="w-6 h-6 text-purple-600" />
      case 'physical': return <MapPin className="w-6 h-6 text-emerald-600" />
      default: return <Shield className="w-6 h-6 text-gray-600" />
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center space-x-4 mb-6">
        <div className="p-3 bg-gray-100 rounded-2xl">{getIcon()}</div>
        <div>
          <h3 className="text-xl font-black text-gray-900">{t('scenario_immersive')}</h3>
          <p className="text-gray-500 text-sm">{t('analyze_situation')}</p>
        </div>
      </div>

      <div className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
        {simulation.type === 'email' && (
          <div className="bg-gray-50 p-4 border-b border-gray-100 text-sm">
            <div className="flex mb-1"><span className="w-16 text-gray-400 font-bold">{t('from')}</span> <span className="font-mono text-blue-600">{simulation.sender}</span></div>
            <div className="flex"><span className="w-16 text-gray-400 font-bold">{t('subject')}</span> <span className="font-bold">{simulation.subject[language]}</span></div>
          </div>
        )}
        <div className="p-8 text-lg text-gray-700 leading-relaxed italic font-serif">
          "{simulation.scenario[language]}"
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {shuffledOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => handleSelect(option)}
            disabled={showFeedback}
            className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 flex items-center justify-between ${
              showFeedback 
                ? option.isCorrect 
                  ? 'border-emerald-500 bg-emerald-50' 
                  : selectedOption?.id === option.id 
                    ? 'border-rose-500 bg-rose-50' 
                    : 'border-gray-100 opacity-50'
                : 'border-gray-100 hover:border-blue-500 hover:bg-blue-50'
            }`}
          >
            <span className="font-bold text-gray-800">{option.text[language]}</span>
            {showFeedback && option.isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
            {showFeedback && !option.isCorrect && selectedOption?.id === option.id && <XCircle className="w-6 h-6 text-rose-600" />}
          </button>
        ))}
      </div>

      {showFeedback && (
        <div className="mt-8 p-8 bg-gray-900 text-white rounded-3xl animate-in slide-in-from-bottom-4">
          <div className="flex items-start space-x-4">
            <AlertCircle className={`w-8 h-8 flex-shrink-0 ${selectedOption?.isCorrect ? 'text-emerald-400' : 'text-rose-400'}`} />
            <div>
              <h4 className="text-xl font-black mb-2">
                {selectedOption?.isCorrect ? t('excellent_reflex') : t('warning_danger')}
              </h4>
              <p className="text-gray-300 mb-4 leading-relaxed">{selectedOption?.feedback[language]}</p>
              
              <div className="bg-white/10 p-4 rounded-xl mb-4">
                <p className="text-sm font-bold text-blue-300 uppercase tracking-widest mb-1">{t('visual_feedback')}</p>
                <p className="text-white">{selectedOption?.visualFeedback[language]}</p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-sm font-bold text-amber-300 uppercase tracking-widest mb-1">{t('expert_tip')}</p>
                <p className="text-gray-300">{simulation.explanation[language]}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}