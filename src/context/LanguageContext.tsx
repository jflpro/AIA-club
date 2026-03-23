"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'de' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    home: "Accueil",
    dashboard: "Tableau de bord",
    start: "Commencer",
    continue: "Continuer",
    restart: "Recommencer",
    modules: "Modules de formation",
    progress: "Votre progression",
    vigilance: "Niveau de Vigilance",
    score: "Score total",
    completion: "Complétion",
    back: "Retour",
    next: "Suivant",
    finish: "Terminer",
    expert_advice: "Conseil de l'Expert",
    visual_analysis: "Analyse Visuelle",
    correct: "Excellent Réflexe !",
    incorrect: "Attention, Danger !",
    review: "Revoir les risques",
    certification: "Test de Certification",
    min: "min"
  },
  de: {
    home: "Startseite",
    dashboard: "Dashboard",
    start: "Starten",
    continue: "Fortsetzen",
    restart: "Neustarten",
    modules: "Schulungsmodule",
    progress: "Ihr Fortschritt",
    vigilance: "Wachsamkeitsstufe",
    score: "Gesamtpunktzahl",
    completion: "Abschluss",
    back: "Zurück",
    next: "Weiter",
    finish: "Beenden",
    expert_advice: "Expertenrat",
    visual_analysis: "Visuelle Analyse",
    correct: "Hervorragender Reflex!",
    incorrect: "Achtung, Gefahr!",
    review: "Risiken überprüfen",
    certification: "Zertifizierungstest",
    min: "Min"
  },
  en: {
    home: "Home",
    dashboard: "Dashboard",
    start: "Start",
    continue: "Continue",
    restart: "Restart",
    modules: "Training Modules",
    progress: "Your Progress",
    vigilance: "Vigilance Level",
    score: "Total Score",
    completion: "Completion",
    back: "Back",
    next: "Next",
    finish: "Finish",
    expert_advice: "Expert Advice",
    visual_analysis: "Visual Analysis",
    correct: "Excellent Reflex!",
    incorrect: "Warning, Danger!",
    review: "Review Risks",
    certification: "Certification Test",
    min: "min"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['fr']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};