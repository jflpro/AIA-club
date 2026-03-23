"use client";

import React, { useState, useRef } from 'react';
import { Play, Square, AlertTriangle, CheckCircle, PhoneIncoming, Volume2, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export default function VishingSimulator() {
  const { t, language } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [identifiedFlags, setIdentifiedFlags] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const scenario = {
    title: t('vishing_title'),
    text: {
      fr: "Bonjour, c'est Marc du support technique Microsoft. Nous avons détecté un virus sur votre poste. C'est très urgent, vous devez me donner votre mot de passe pour que je puisse nettoyer le système immédiatement, sinon vos données seront effacées dans 5 minutes.",
      en: "Hello, this is Marc from Microsoft technical support. We have detected a virus on your computer. It's very urgent, you must give me your password so I can clean the system immediately, otherwise your data will be erased in 5 minutes.",
      de: "Hallo, hier ist Marc vom technischen Support von Microsoft. Wir haben einen Virus auf Ihrem Computer entdeckt. Es ist sehr dringend, Sie müssen mir Ihr Passwort geben, damit ich das System sofort reinigen kann, andernfalls werden Ihre Daten in 5 Minuten gelöscht."
    },
    flags: [
      { fr: "Urgence artificielle", en: "Artificial urgency", de: "Künstliche Dringlichkeit" },
      { fr: "Demande de mot de passe", en: "Password request", de: "Passwortabfrage" },
      { fr: "Appel non sollicité", en: "Unsolicited call", de: "Unaufgeforderter Anruf" },
      { fr: "Menace de perte de données", en: "Data loss threat", de: "Drohung mit Datenverlust" }
    ]
  };

  const speak = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(scenario.text[language as keyof typeof scenario.text]);
    utterance.lang = language === 'fr' ? 'fr-FR' : language === 'de' ? 'de-DE' : 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 0.8;
    
    utterance.onend = () => setIsPlaying(false);
    
    setIsPlaying(true);
    window.speechSynthesis.speak(utterance);
  };

  const toggleFlag = (flag: string) => {
    if (identifiedFlags.includes(flag)) {
      setIdentifiedFlags(prev => prev.filter(f => f !== flag));
    } else {
      setIdentifiedFlags(prev => [...prev, flag]);
    }
  };

  const validate = () => {
    if (identifiedFlags.length >= 3) {
      setCompleted(true);
      setShowExplanation(true);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border-2 border-blue-500/50 text-white shadow-2xl card-depth"
    >
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4 mb-8"
      >
        <motion.div 
          animate={isPlaying ? { scale: [1, 1.1, 1] } : {}}
          transition={{ repeat: Infinity, duration: 1 }}
          className="p-4 bg-blue-500/20 rounded-full"
        >
          <PhoneIncoming className="w-8 h-8 text-blue-400" />
        </motion.div>
        <div>
          <h3 className="text-2xl font-black">{scenario.title}</h3>
          <p className="text-blue-300/70 text-sm font-bold uppercase tracking-widest">{t('vishing_desc')}</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-black/40 p-10 rounded-2xl mb-8 flex flex-col items-center border border-white/5 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
        
        <div className="flex items-center gap-2 mb-6 relative z-10">
          <motion.div 
            animate={isPlaying ? { scale: [1, 1.5, 1] } : {}}
            transition={{ repeat: Infinity, duration: 0.5 }}
            className={`w-3 h-3 rounded-full ${isPlaying ? 'bg-red-500' : 'bg-gray-600'}`}
          />
          <p className="text-blue-300 font-mono text-xs tracking-[0.3em] uppercase">
            {isPlaying ? 'Appel en cours...' : 'Ligne en attente'}
          </p>
        </div>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={speak}
          className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all transform active:scale-95 shadow-2xl glow-effect ${
            isPlaying ? 'bg-red-600 hover:bg-red-500' : 'bg-blue-600 hover:bg-blue-500'
          }`}
        >
          {isPlaying ? <Square className="w-8 h-8 fill-white" /> : <Volume2 className="w-10 h-10 text-white" />}
        </motion.button>
        
        <p className="mt-6 text-gray-500 text-xs font-bold uppercase tracking-widest">
          {isPlaying ? t('vishing_stop') : t('vishing_play')}
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" />
          {t('vishing_flags')}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {scenario.flags.map((flagObj, i) => {
            const flag = flagObj[language as keyof typeof flagObj];
            const isSelected = identifiedFlags.includes(flag);
            return (
              <motion.button
                key={i}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleFlag(flag)}
                className={`p-4 rounded-xl border-2 transition-all text-left font-bold flex items-center justify-between group relative overflow-hidden ${
                  isSelected 
                    ? 'border-yellow-400 bg-yellow-400/10 text-yellow-400 shadow-lg shadow-yellow-400/20' 
                    : 'border-slate-700 hover:border-blue-400 text-gray-400 hover:text-white'
                }`}
              >
                <span className="relative z-10">{flag}</span>
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 180 }}
                    >
                      <CheckCircle className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 transition-opacity ${
                  isSelected ? 'opacity-100' : 'opacity-0'
                }`} />
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      <AnimatePresence>
        {!completed ? (
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={validate}
            disabled={identifiedFlags.length === 0}
            className="w-full mt-8 bg-gradient-to-r from-white to-gray-200 text-slate-900 py-4 rounded-xl font-black text-lg hover:from-yellow-400 hover:to-orange-400 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-xl hover:shadow-yellow-400/25 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            VALIDER L'ANALYSE
          </motion.button>
        ) : (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-8 p-6 bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-2 border-emerald-400/50 rounded-xl text-emerald-400 text-center font-black animate-pulse-glow"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <Trophy className="w-10 h-10 mx-auto mb-2" />
            </motion.div>
            ANALYSE RÉUSSIE ! +50 POINTS DE VIGILANCE
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-6 p-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl border border-blue-400/30"
          >
            <h4 className="font-black text-blue-300 mb-2 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Analyse Expert
            </h4>
            <p className="text-blue-200 text-sm leading-relaxed">
              Cet appel contient tous les signes classiques du vishing : urgence artificielle, demande de mot de passe, 
              menace de perte de données et appel non sollicité. Un support technique légitime ne demandera jamais votre mot de passe.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}