"use client";

import React, { useState, useMemo } from 'react'
import { CheckCircle2, XCircle, AlertCircle, Mail, Shield, User, MapPin } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

interface Props {
  simulation: any
  onComplete: (score: number, maxScore: number) => void
}

export default function InteractiveSimulation({ simulation, onComplete }: Props) {
  const [selectedOption, setSelectedOption] = useState<any | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const { language } = useLanguage()

  // Shuffle options only once when the component mounts or simulation changes
  const shuffledOptions = useMemo(() => {
    return [...simulation.options].sort(() => Math.random() - 0.5)
  }, [simulation.id])

  const handleSelect = (option: any) => {
    if (showFeedback) return
    setSelectedOption(option)
    setShowFeedback(true)
    onComplete(option.isCorrect ? 100 : 100)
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
          <h3 className="text-xl font-black text-gray-900">
            {language === 'fr' ? 'Scénario Immersif' : language === 'de' ? 'Immersives Szenario' : 'Immersive Scenario'}
          </h3>
          <p className="text-gray-500 text-sm">
            {language === 'fr' ? 'Analysez la situation et choisissez la meilleure action.' : 
             language === 'de' ? 'Analysieren Sie die Situation und wählen Sie die beste Aktion.' : 
             'Analyze the situation and choose the best action.'}
          </p>
        </div>
      </div>

      <div className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
        {simulation.type === 'email' && (
          <div className="bg-gray-50 p-4 border-b border-gray-100 text-sm">
            <div className="flex mb-2">
              <span className="w-16 text-gray-400 font-bold">
                {language === 'fr' ? 'De :' : language === 'de' ? 'Von:' : 'From:'}
              </span> 
              <span className="font-mono text-blue-600">{simulation.sender}</span>
            </div>
            <div className="flex">
              <span className="w-16 text-gray-400 font-bold">
                {language === 'fr' ? 'Objet :' : language === 'de' ? 'Betreff:' : 'Subject:'}
              </span> 
              <span className="font-bold">{simulation.subject[language]}</span>
            </div>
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
            className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 flex items-center justify-between group ${
              showFeedback 
                ? option.isCorrect 
                  ? 'border-emerald-500 bg-emerald-50' 
                  : selectedOption?.id === option.id 
                    ? 'border-rose-500 bg-rose-50' 
                    : 'border-gray-100 opacity-50'
                : 'border-gray-100 hover:border-blue-500 hover:bg-blue-50 hover:shadow-lg active:scale-[0.99]'
            }`}
          >
            <span className={`font-bold transition-colors ${
              showFeedback && option.isCorrect ? 'text-emerald-700' : 
              showFeedback && selectedOption?.id === option.id && !option.isCorrect ? 'text-rose-700' : 
              'text-gray-800'
            }`}>
              {option.text[language]}
            </span>
            
            {showFeedback && option.isCorrect && (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 animate-in zoom-in" />
            )}
            {showFeedback && !option.isCorrect && selectedOption?.id === option.id && (
              <XCircle className="w-6 h-6 text-rose-600 animate-in zoom-in" />
            )}
          </button>
        ))}
      </div>

      {showFeedback && (
        <div className={`mt-8 p-8 rounded-3xl animate-in slide-in-from-bottom-4 border-2 ${
          selectedOption?.isCorrect 
            ? 'bg-emerald-900 text-white border-emerald-500/20' 
            : 'bg-rose-900 text-white border-rose-500/20'
        }`}>
          <div className="flex items-start space-x-4">
            <AlertCircle className={`w-8 h-8 flex-shrink-0 ${
              selectedOption?.isCorrect ? 'text-emerald-400' : 'text-rose-400'
            }`} />
            <div>
              <h4 className="text-xl font-black mb-2">
                {selectedOption?.isCorrect ? 
                  (language === 'fr' ? 'Excellent Réflexe !' : language === 'de' ? 'Hervorragender Reflex!' : 'Excellent Reflex!') : 
                  (language === 'fr' ? 'Attention, Danger !' : language === 'de' ? 'Achtung, Gefahr!' : 'Warning, Danger!')
                }
              </h4>
              <p className="text-gray-200 mb-6 leading-relaxed">
                {selectedOption?.feedback[language]}
              </p>
              
              <div className="space-y-4">
                <div className="bg-white/10 p-5 rounded-2xl border border-white/10">
                  <p className="text-xs font-black text-blue-300 uppercase tracking-widest mb-2">
                    {language === 'fr' ? 'Analyse Visuelle' : language === 'de' ? 'Visuelle Analyse' : 'Visual Analysis'}
                  </p>
                  <p className="text-white font-medium">
                    {selectedOption?.visualFeedback[language]}
                  </p>
                </div>

                <div className="bg-black/20 p-5 rounded-2xl border border-white/5">
                  <p className="text-xs font-black text-amber-300 uppercase tracking-widest mb-2">
                    {language === 'fr' ? 'Conseil de l\'Expert' : language === 'de' ? 'Expertenrat' : 'Expert Tip'}
                  </p>
                  <p className="text-gray-300 italic">
                    {simulation.explanation[language]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}