import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Zap, ArrowRight, AlertTriangle, Timer, TrendingUp, Target, ShieldCheck } from 'lucide-react';
import MatrixRain from '../components/MatrixRain';

const questions = [
  {
    id: 1,
    icon: <Timer className="w-8 h-8 text-matrix-green" />,
    question: "Combien d'heures par semaine perdez-vous sur des tâches répétitives qui pourraient être automatisées par l'IA ?",
    options: [
      { text: "Moins de 5h", value: 1 },
      { text: "Entre 5h et 15h", value: 2 },
      { text: "Plus de 15h (Je perds un temps précieux)", value: 3 }
    ]
  },
  {
    id: 2,
    icon: <TrendingUp className="w-8 h-8 text-matrix-green" />,
    question: "Savez-vous que 80% des métiers seront radicalement transformés par l'IA d'ici 2030 ?",
    options: [
      { text: "Je ne savais pas, c'est inquiétant", value: 1 },
      { text: "J'en ai entendu parler mais je ne suis pas prêt", value: 2 },
      { text: "Je veux être celui qui maîtrise cette transformation", value: 3 }
    ]
  },
  {
    id: 3,
    icon: <Zap className="w-8 h-8 text-matrix-green" />,
    question: "Avez-vous déjà créé une application ou un outil personnalisé avec l'IA sans coder ?",
    options: [
      { text: "Jamais, je ne savais pas que c'était possible", value: 1 },
      { text: "J'ai essayé mais c'est trop complexe seul", value: 2 },
      { text: "Pas encore, mais je sais que c'est le futur", value: 3 }
    ]
  },
  {
    id: 4,
    icon: <Target className="w-8 h-8 text-matrix-green" />,
    question: "Quelle serait l'augmentation de votre valeur sur le marché si vous maîtrisiez les outils des experts de la Silicon Valley ?",
    options: [
      { text: "+20% (Evolution standard)", value: 1 },
      { text: "+50% (Expertise recherchée)", value: 2 },
      { text: "x2 ou plus (Transformation totale de carrière)", value: 3 }
    ]
  },
  {
    id: 5,
    icon: <AlertTriangle className="w-8 h-8 text-matrix-green" />,
    question: "Êtes-vous prêt à laisser passer la plus grande révolution technologique de notre siècle ?",
    options: [
      { text: "Non, je ne veux pas rester sur le bord de la route", value: 3 },
      { text: "Je sens que c'est le moment d'agir", value: 3 },
      { text: "Je veux rejoindre l'élite de l'IA maintenant", value: 3 }
    ]
  }
];

export default function Assessment() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);
    
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const startTraining = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center p-6">
      <MatrixRain />
      
      <div className="relative z-10 w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-black/80 border-2 border-matrix-green/30 p-8 md:p-12 rounded-3xl backdrop-blur-xl shadow-2xl shadow-matrix-green/20"
            >
              <div className="flex justify-between items-center mb-8">
                <div className="text-matrix-green font-black text-sm tracking-widest uppercase">
                  Évaluation Anonyme - Étape {currentStep + 1}/5
                </div>
                <div className="flex gap-1">
                  {questions.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1 w-8 rounded-full transition-colors ${i <= currentStep ? 'bg-matrix-green' : 'bg-gray-800'}`} 
                    />
                  ))}
                </div>
              </div>

              <div className="mb-8 flex flex-col items-center text-center">
                <div className="mb-6 p-4 bg-matrix-green/10 rounded-2xl border border-matrix-green/20">
                  {questions[currentStep].icon}
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">
                  {questions[currentStep].question}
                </h2>
              </div>

              <div className="space-y-4">
                {questions[currentStep].options.map((option, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(0, 255, 65, 0.1)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(option.value)}
                    className="w-full p-5 rounded-2xl border-2 border-gray-800 text-left text-gray-300 font-bold hover:border-matrix-green transition-all flex items-center justify-between group"
                  >
                    <span>{option.text}</span>
                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 text-matrix-green transition-opacity" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-matrix-green to-emerald-600 p-10 md:p-16 rounded-3xl text-black shadow-2xl shadow-matrix-green/50 border border-white/20 text-center"
            >
              <div className="mb-8 inline-block p-4 bg-black/20 rounded-full">
                <ShieldCheck className="w-16 h-16" />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                DIAGNOSTIC TERMINÉ
              </h2>
              
              <div className="bg-black/10 p-6 rounded-2xl mb-8 text-left">
                <p className="text-xl font-bold mb-4">⚠️ ANALYSE CRITIQUE :</p>
                <p className="font-medium leading-relaxed">
                  Votre profil montre un potentiel d'automatisation de <span className="font-black underline">85%</span>. 
                  Chaque jour sans formation IA est une perte de valeur sur le marché. 
                  <br /><br />
                  L'opportunité AIA Club est ouverte pour une durée limitée. Ne laissez pas les autres prendre l'avance technologique.
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startTraining}
                className="w-full bg-black text-matrix-green py-6 rounded-2xl font-black text-2xl flex items-center justify-center gap-4 hover:bg-gray-900 transition-all shadow-xl"
              >
                <Zap className="w-8 h-8" />
                SAISIR L'OPPORTUNITÉ MAINTENANT
                <ArrowRight className="w-6 h-6" />
              </motion.button>
              
              <p className="mt-6 text-sm font-bold opacity-60 uppercase tracking-widest">
                Accès immédiat aux 4 certificats et à la communauté
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}