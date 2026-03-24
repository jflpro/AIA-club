import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Zap, ArrowRight, AlertTriangle, Timer, TrendingUp, Target, ShieldCheck } from 'lucide-react';
import MatrixRain from '../components/MatrixRain';

const questions = [
  {
    id: 1,
    icon: <Timer className="w-8 h-8 text-matrix-green" />,
    question: "How many hours per week do you waste on repetitive tasks that AI could automate?",
    options: [
      { text: "Less than 5h", value: 1 },
      { text: "Between 5h and 15h", value: 2 },
      { text: "More than 15h (I am losing precious time)", value: 3 }
    ]
  },
  {
    id: 2,
    icon: <TrendingUp className="w-8 h-8 text-matrix-green" />,
    question: "Are you aware that 80% of jobs will be radically transformed by AI by 2030?",
    options: [
      { text: "I didn't know, that's concerning", value: 1 },
      { text: "I've heard of it but I'm not ready", value: 2 },
      { text: "I want to be the one mastering this change", value: 3 }
    ]
  },
  {
    id: 3,
    icon: <Zap className="w-8 h-8 text-matrix-green" />,
    question: "Have you ever created a custom application or tool with AI without coding?",
    options: [
      { text: "Never, I didn't know it was possible", value: 1 },
      { text: "I tried but it's too complex alone", value: 2 },
      { text: "Not yet, but I know it's the future", value: 3 }
    ]
  },
  {
    id: 4,
    icon: <Target className="w-8 h-8 text-matrix-green" />,
    question: "What would be the increase in your market value if you mastered Silicon Valley expert tools?",
    options: [
      { text: "+20% (Standard evolution)", value: 1 },
      { text: "+50% (Highly sought-after expertise)", value: 2 },
      { text: "x2 or more (Total career transformation)", value: 3 }
    ]
  },
  {
    id: 5,
    icon: <AlertTriangle className="w-8 h-8 text-matrix-green" />,
    question: "Are you ready to let the greatest technological revolution of our century pass you by?",
    options: [
      { text: "No, I don't want to be left behind", value: 3 },
      { text: "I feel it's time to act", value: 3 },
      { text: "I want to join the AI elite now", value: 3 }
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
                  Anonymous Assessment - Step {currentStep + 1}/5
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
                DIAGNOSTIC COMPLETE
              </h2>
              
              <div className="bg-black/10 p-8 rounded-2xl mb-8 text-center border-2 border-black/20">
                <p className="text-2xl font-black mb-4 text-black uppercase tracking-tighter">
                  THE FUTURE IS ALREADY HERE. <br />
                  DON'T BE THE ONE LEFT BEHIND.
                </p>
                <p className="font-bold text-lg leading-relaxed opacity-80">
                  Your profile shows an automation potential of <span className="underline">85%</span>. 
                  Every day without AI training is a loss of market value. 
                  <br /><br />
                  <span className="bg-black text-matrix-green px-2 py-1 rounded">JOIN THE ELITE 1% WHO MASTER THE MATRIX.</span>
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startTraining}
                className="w-full bg-black text-matrix-green py-6 rounded-2xl font-black text-2xl flex items-center justify-center gap-4 hover:bg-gray-900 transition-all shadow-xl"
              >
                <Zap className="w-8 h-8" />
                SEIZE THE OPPORTUNITY NOW
                <ArrowRight className="w-6 h-6" />
              </motion.button>
              
              <p className="mt-6 text-sm font-bold opacity-60 uppercase tracking-widest">
                Immediate access to 4 certificates and the community
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}