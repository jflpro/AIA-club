"use client";

import React, { useState, useRef } from 'react';
import { Play, Square, AlertTriangle, CheckCircle, PhoneIncoming, Volume2, Trophy } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function VishingSimulator() {
  const { t, language } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [identifiedFlags, setIdentifiedFlags] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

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
    utterance.pitch = 0.8; // Voix un peu plus grave/sérieuse
    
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
    }
  };

  return (
    <div className="bg-slate-900 p-8 rounded-3xl border-2 border-blue-500/50 text-white shadow-2xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-blue-500/20 rounded-full animate-pulse">
          <PhoneIncoming className="w-8 h-8 text-blue-400" />
        </div>
        <div>
          <h3 className="text-2xl font-black">{scenario.title}</h3>
          <p className="text-blue-300/70 text-sm font-bold uppercase tracking-widest">{t('vishing_desc')}</p>
        </div>
      </div>

      <div className="bg-black/40 p-10 rounded-2xl mb-8 flex flex-col items-center border border-white/5">
        <div className="flex items-center gap-2 mb-6">
          <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-red-500 animate-ping' : 'bg-gray-600'}`} />
          <p className="text-blue-300 font-mono text-xs tracking-[0.3em] uppercase">
            {isPlaying ? 'Appel en cours...' : 'Ligne en attente'}
          </p>
        </div>
        
        <button 
          onClick={speak}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all transform active:scale-95 shadow-2xl ${
            isPlaying ? 'bg-red-600 hover:bg-red-500' : 'bg-blue-600 hover:bg-blue-500'
          }`}
        >
          {isPlaying ? <Square className="w-8 h-8 fill-white" /> : <Volume2 className="w-10 h-10 text-white" />}
        </button>
        
        <p className="mt-6 text-gray-500 text-xs font-bold uppercase tracking-widest">
          {isPlaying ? t('vishing_stop') : t('vishing_play')}
        </p>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2">{t('vishing_flags')}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {scenario.flags.map((flagObj, i) => {
            const flag = flagObj[language as keyof typeof flagObj];
            const isSelected = identifiedFlags.includes(flag);
            return (
              <button
                key={i}
                onClick={() => toggleFlag(flag)}
                className={`p-4 rounded-xl border-2 transition-all text-left font-bold flex items-center justify-between group ${
                  isSelected 
                    ? 'border-yellow-400 bg-yellow-400/10 text-yellow-400' 
                    : 'border-slate-700 hover:border-blue-400 text-gray-400'
                }`}
              >
                <span>{flag}</span>
                {isSelected && <CheckCircle className="w-5 h-5" />}
              </button>
            );
          })}
        </div>
      </div>

      {!completed ? (
        <button 
          onClick={validate}
          disabled={identifiedFlags.length === 0}
          className="w-full mt-8 bg-white text-slate-900 py-4 rounded-xl font-black text-lg hover:bg-blue-400 transition-all disabled:opacity-30"
        >
          VALIDER L'ANALYSE
        </button>
      ) : (
        <div className="mt-8 p-6 bg-emerald-500/20 border border-emerald-500/50 rounded-xl text-emerald-400 text-center font-black animate-in zoom-in">
          <Trophy className="w-10 h-10 mx-auto mb-2" />
          ANALYSE RÉUSSIE ! +50 POINTS DE VIGILANCE
        </div>
      )}
    </div>
  );
}