"use client";

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, ChevronRight, AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { modules } from '../services/moduleData';
import { AnonymousStorageService } from '../services/anonymousStorage';
import InteractiveSimulation from '../components/games/InteractiveSimulation';
import { useLanguage } from '../context/LanguageContext';

export default function ModuleTraining() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  
  const [currentModule, setCurrentModule] = useState<any>(null);
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [stepCompleted, setStepCompleted] = useState(false);
  const [lastResult, setLastResult] = useState<'correct' | 'incorrect' | null>(null);
  const [retryKey, setRetryKey] = useState(0); // Used to force remount and reshuffle on retry

  useEffect(() => {
    const module = modules.find(m => m.id === moduleId);
    if (!module) {
      navigate('/dashboard');
      return;
    }
    setCurrentModule(module);
  }, [moduleId, navigate]);

  if (!currentModule) return null;

  const currentContent = currentModule.content[currentContentIndex];
  const isLastContent = currentContentIndex === currentModule.content.length - 1;

  const handleNext = () => {
    if (lastResult === 'incorrect') {
      // Reset current step to try again
      setRetryKey(prev => prev + 1);
      setStepCompleted(false);
      setLastResult(null);
      return;
    }

    if (isLastContent) {
      // Module finished
      AnonymousStorageService.saveModuleProgress(moduleId!, score, 100);
      navigate('/dashboard');
    } else {
      // Move to next content
      setCurrentContentIndex(prev => prev + 1);
      setStepCompleted(false);
      setLastResult(null);
      setRetryKey(0);
    }
  };

  const progressPercentage = ((currentContentIndex) / currentModule.content.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50/50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Link to="/dashboard" className="flex items-center text-sm font-bold text-gray-500 hover:text-gray-900 mr-4">
              <ArrowLeft className="w-5 h-5 mr-2" />
              {language === 'fr' ? 'Retour' : language === 'de' ? 'Zurück' : 'Back'}
            </Link>
            <div className="h-4 w-px bg-gray-200 mx-4" />
            <span className="text-sm font-black text-gray-900 uppercase tracking-widest">
              {currentModule.title[language]}
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between text-xs font-black text-gray-400 uppercase tracking-widest mb-3">
            <span>{language === 'fr' ? 'Progression' : language === 'de' ? 'Fortschritt' : 'Progress'}</span>
            <span className="text-blue-600">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden p-1">
            <div 
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                lastResult === 'incorrect' ? 'bg-rose-500' : 'bg-blue-600'
              }`} 
              style={{ width: `${progressPercentage}%` }} 
            />
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 p-12 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[5rem] -z-10 opacity-50" />

          {currentContent.type === 'text' && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <h2 className="text-4xl font-black text-gray-900 mb-8 leading-tight">
                {currentContent.title[language]}
              </h2>
              <div className="bg-gray-50 p-8 rounded-3xl border-l-8 border-blue-600 mb-10">
                <p className="text-xl text-gray-700 leading-relaxed font-medium italic">
                  {currentContent.content[language]}
                </p>
              </div>
              <button 
                onClick={() => setStepCompleted(true)} 
                className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 active:scale-95"
              >
                {language === 'fr' ? 'Continuer' : language === 'de' ? 'Fortsetzen' : 'Continue'}
              </button>
            </div>
          )}

          {currentContent.type === 'simulation' && currentContent.simulation && (
            <InteractiveSimulation 
              key={`${currentContentIndex}-${retryKey}`}
              simulation={currentContent.simulation}
              onComplete={(s) => {
                const isCorrect = s === 100;
                if (isCorrect) setScore(prev => prev + (100 / 3)); // 3 tests per module
                setLastResult(isCorrect ? 'correct' : 'incorrect');
                setStepCompleted(true);
              }}
            />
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
                  <RotateCcw className="w-6 h-6 mr-3" />
                  {language === 'fr' ? 'Revoir' : language === 'de' ? 'Wiederholen' : 'Review'}
                </>
              ) : (
                <>
                  {isLastContent ? 
                    (language === 'fr' ? 'Terminer' : language === 'de' ? 'Beenden' : 'Finish') : 
                    (language === 'fr' ? 'Suivant' : language === 'de' ? 'Weiter' : 'Next')
                  }
                  <ChevronRight className="w-7 h-7 ml-2" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}