"use client";

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Shield, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle2, 
  RotateCcw,
  Zap,
  Star,
  Trophy,
  Brain,
  Cpu,
  Target
} from 'lucide-react';
import { modules } from '../services/moduleData';
import { AnonymousStorageService } from '../services/anonymousStorage';
import InteractiveSimulation from '../components/games/InteractiveSimulation';
import { useLanguage } from '../context/LanguageContext';
import TransformingCharacter from '../components/TransformingCharacter';

export default function ModuleTraining() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  
  const [currentModule, setCurrentModule] = useState<any>(null);
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [stepCompleted, setStepCompleted] = useState(false);
  const [lastResult, setLastResult] = useState<'correct' | 'incorrect' | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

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
      setRetryKey(prev => prev + 1);
      setStepCompleted(false);
      setLastResult(null);
      return;
    }

    if (isLastContent) {
      // Module finished - show celebration
      setShowCelebration(true);
      AnonymousStorageService.saveModuleProgress(moduleId!, score, 100);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } else {
      setCurrentContentIndex(prev => prev + 1);
      setStepCompleted(false);
      setLastResult(null);
      setRetryKey(0);
    }
  };

  const progressPercentage = ((currentContentIndex) / currentModule.content.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      {/* Celebration Animation */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none bg-black/80"
          >
            <motion.div
              initial={{ y: 100, scale: 0 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.5, 1] }}
                transition={{ duration: 1 }}
                className="text-9xl mb-4"
              >
                🏆
              </motion.div>
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-6xl font-black text-yellow-400 mb-2"
              >
                MODULE COMPLETED!
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-2xl text-white"
              >
                +100 AI Points Unlocked!
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced Header */}
      <motion.header 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-50 bg-black/20 backdrop-blur-lg border-b border-white/10 sticky top-0"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center py-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/dashboard" className="flex items-center text-sm font-bold text-gray-300 hover:text-white mr-4 group">
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                {language === 'fr' ? 'Retour' : language === 'de' ? 'Zurück' : 'Back'}
              </Link>
            </motion.div>
            <div className="h-4 w-px bg-gray-600 mx-4" />
            <span className="text-sm font-black text-gray-300 uppercase tracking-widest">
              {currentModule.title[language]}
            </span>
          </div>
        </div>
      </motion.header>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
        {/* Enhanced Progress Bar with animations */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-12"
        >
          <div className="flex justify-between text-xs font-black text-gray-400 uppercase tracking-widest mb-4">
            <span className="text-yellow-400">{language === 'fr' ? 'Progression' : language === 'de' ? 'Fortschritt' : 'Progress'}</span>
            <span className="text-yellow-400">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="h-4 w-full bg-gray-700 rounded-full overflow-hidden p-1 shadow-inner">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                lastResult === 'incorrect' ? 'bg-rose-500 shadow-lg shadow-rose-500/50' : 'bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg shadow-yellow-400/50'
              }`} 
            />
          </div>
        </motion.div>

        {/* Enhanced Content Container */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-lg rounded-[3rem] shadow-2xl border border-white/20 p-12 mb-8 relative overflow-hidden"
        >
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 rounded-bl-[8rem] -z-10" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/20 to-pink-500/20 rounded-tr-[6rem] -z-10" />

          {currentContent.type === 'text' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-8"
            >
              <div className="flex items-center space-x-4 mb-8">
                <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-5xl font-black text-white mb-2 leading-tight">
                    {currentContent.title[language]}
                  </h2>
                  <div className="flex items-center space-x-2 text-yellow-400">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-bold uppercase tracking-widest">AI Training Module</span>
                  </div>
                </div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white/10 p-8 rounded-3xl border-l-8 border-yellow-400 backdrop-blur-sm"
              >
                <p className="text-xl text-gray-200 leading-relaxed font-medium italic">
                  {currentContent.content[language]}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex justify-center"
              >
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStepCompleted(true)} 
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-12 py-5 rounded-2xl font-black text-xl hover:shadow-2xl hover:shadow-yellow-400/50 transition-all flex items-center shadow-xl"
                >
                  <Zap className="w-6 h-6 mr-3 fill-current" />
                  {language === 'fr' ? 'Continuer' : language === 'de' ? 'Fortsetzen' : 'Continue'}
                </motion.button>
              </motion.div>
            </motion.div>
          )}

          {currentContent.type === 'simulation' && currentContent.simulation && (
            <InteractiveSimulation 
              key={`${currentContentIndex}-${retryKey}`}
              simulation={currentContent.simulation}
              onComplete={(s) => {
                const isCorrect = s === 100;
                if (isCorrect) setScore(prev => prev + (100 / 3));
                setLastResult(isCorrect ? 'correct' : 'incorrect');
                setStepCompleted(true);
              }}
            />
          )}
        </motion.div>

        {/* Enhanced Navigation */}
        <AnimatePresence>
          {stepCompleted && (
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.9 }}
              className="flex justify-end"
            >
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext} 
                className={`px-12 py-5 rounded-2xl font-black text-xl transition-all flex items-center shadow-2xl ${
                  lastResult === 'incorrect' 
                    ? 'bg-gradient-to-r from-rose-500 to-red-600 text-white hover:from-rose-600 hover:to-red-700 shadow-rose-500/50' 
                    : 'bg-gradient-to-r from-emerald-500 to-green-600 text-white hover:from-emerald-600 hover:to-green-700 shadow-emerald-500/50'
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
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}