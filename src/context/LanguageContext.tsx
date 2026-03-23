"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'fr' | 'de' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    // UI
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
    min: "min",
    skip: "Passer l'animation",
    start_training: "Commencer la formation",
    target: "CIBLE",
    solution: "SOLUTION",
    tech_stops: "La technologie arrête 90% des attaques.",
    human_stops: "Le Pare-feu Humain arrête le reste.",
    risk_critical: "Niveau de risque : CRITIQUE",
    phishing_attack: "C'ÉTAIT UNE ATTAQUE DE PHISHING.",
    would_click: "CLIQUEZ-VOUS ?",
    action_required: "ACTION REQUISE SOUS 2 HEURES",
    security_alert: "Alerte de Sécurité",
    account_locked: "Votre compte a été verrouillé",
    suspicious_activity: "Activité suspecte détectée. Vérifiez votre identité immédiatement.",
    // Quest
    quest_title: "La Quête du Saint Firewall",
    quest_desc: "Relevez les défis ultimes de l'Infiltré. Maîtrisez l'audio et l'attaque pour devenir The Lord of Firewall.",
    quest_button: "ENTRER DANS LA LÉGENDE",
    vishing_title: "L'Appel du Support Fantôme",
    vishing_desc: "Écoutez attentivement l'appel et identifiez les anomalies.",
    redteam_title: "Atelier de l'Infiltré",
    redteam_desc: "Construisez l'attaque parfaite pour comprendre comment elles fonctionnent.",
    chat_title: "L'Infiltré (IA)",
    chat_desc: "Un pirate tente de vous manipuler par chat. Ne cédez pas !",
    vishing_play: "ÉCOUTER L'APPEL",
    vishing_stop: "ARRÊTER",
    vishing_flags: "Signes suspects détectés :",
    redteam_target: "Cible visée",
    redteam_bait: "Appât (Message)",
    redteam_test: "TESTER LA PUISSANCE",
    lord_rank: "THE LORD OF FIREWALL",
    // Landing Stats
    stat_phishing: "Des cyberattaques commencent par un email de phishing.",
    stat_anon: "Anonymat garanti. Formation conforme RGPD.",
    stat_modules: "Modules interactifs pour une défense réelle.",
    // Simulation
    scenario_immersive: "Scénario Immersif",
    analyze_situation: "Analysez la situation et choisissez la meilleure action.",
    from: "De :",
    subject: "Objet :",
    excellent_reflex: "Excellent Réflexe !",
    warning_danger: "Attention, Danger !",
    expert_tip: "Conseil de l'Expert",
    visual_feedback: "Analyse Visuelle"
  },
  de: {
    // UI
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
    min: "Min",
    skip: "Animation überspringen",
    start_training: "Schulung starten",
    target: "ZIEL",
    solution: "LÖSUNG",
    tech_stops: "Technologie stoppt 90% der Angriffe.",
    human_stops: "Die menschliche Firewall stoppt den Rest.",
    risk_critical: "Risikostufe: KRITISCH",
    phishing_attack: "DIES WAR EIN PHISHING-ANGRIFF.",
    would_click: "WÜRDEN SIE KLICKEN?",
    action_required: "AKTION INNERHALB VON 2 STUNDEN ERFORDERLICH",
    security_alert: "Sicherheitswarnung",
    account_locked: "Ihr Konto wurde gesperrt",
    suspicious_activity: "Verdächtige Aktivitäten erkannt. Überprüfen Sie sofort Ihre Identität.",
    // Quest
    quest_title: "Die Suche nach der Heiligen Firewall",
    quest_desc: "Stellen Sie sich den ultimativen Herausforderungen des Infiltrators. Meistern Sie Audio und Angriff, um The Lord of Firewall zu werden.",
    quest_button: "IN DIE LEGENDE EINTRETEN",
    vishing_title: "Der Anruf des Phantom-Supports",
    vishing_desc: "Hören Sie sich den Anruf genau an und identifizieren Sie Anomalien.",
    redteam_title: "Infiltrator-Workshop",
    redteam_desc: "Bauen Sie den perfekten Angriff auf, um zu verstehen, wie sie funktionieren.",
    chat_title: "Der Infiltrator (KI)",
    chat_desc: "Ein Hacker versucht, Sie per Chat zu manipulieren. Geben Sie nicht nach!",
    vishing_play: "ANRUF ANHÖREN",
    vishing_stop: "STOPP",
    vishing_flags: "Verdächtige Zeichen erkannt:",
    redteam_target: "Zielgruppe",
    redteam_bait: "Köder (Nachricht)",
    redteam_test: "STÄRKE TESTEN",
    lord_rank: "THE LORD OF FIREWALL",
    // Landing Stats
    stat_phishing: "Der Cyberangriffe beginnen mit einer Phishing-E-Mail.",
    stat_anon: "Anonymität garantiert. DSGVO-konforme Schulung.",
    stat_modules: "Interaktive Module für reale Verteidigung.",
    // Simulation
    scenario_immersive: "Immersives Szenario",
    analyze_situation: "Analysieren Sie die Situation und wählen Sie die beste Aktion.",
    from: "Von:",
    subject: "Betreff:",
    excellent_reflex: "Hervorragender Reflex!",
    warning_danger: "Achtung, Gefahr!",
    expert_tip: "Expertenrat",
    visual_feedback: "Visuelle Analyse"
  },
  en: {
    // UI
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
    min: "min",
    skip: "Skip Animation",
    start_training: "Start Training",
    target: "TARGET",
    solution: "SOLUTION",
    tech_stops: "Technology stops 90% of attacks.",
    human_stops: "Human Firewall stops the rest.",
    risk_critical: "Risk Level: CRITICAL",
    phishing_attack: "THIS WAS A PHISHING ATTACK.",
    would_click: "WOULD YOU CLICK?",
    action_required: "ACTION REQUIRED WITHIN 2 HOURS",
    security_alert: "Security Alert",
    account_locked: "Your account has been locked",
    suspicious_activity: "Suspicious activity detected. Verify your identity immediately.",
    // Quest
    quest_title: "The Quest for the Holy Firewall",
    quest_desc: "Take on the ultimate challenges of the Infiltrator. Master audio and attack to become The Lord of Firewall.",
    quest_button: "ENTER THE LEGEND",
    vishing_title: "The Phantom Support Call",
    vishing_desc: "Listen carefully to the call and identify anomalies.",
    redteam_title: "Infiltrator Workshop",
    redteam_desc: "Build the perfect attack to understand how they work.",
    chat_title: "The Infiltrator (AI)",
    chat_desc: "A hacker is trying to manipulate you via chat. Don't give in!",
    vishing_play: "LISTEN TO CALL",
    vishing_stop: "STOP",
    vishing_flags: "Suspicious signs detected:",
    redteam_target: "Target",
    redteam_bait: "Bait (Message)",
    redteam_test: "TEST POWER",
    lord_rank: "THE LORD OF FIREWALL",
    // Landing Stats
    stat_phishing: "Of cyber attacks start with a phishing email.",
    stat_anon: "Anonymity guaranteed. GDPR compliant training.",
    stat_modules: "Interactive modules for real-world defense.",
    // Simulation
    scenario_immersive: "Immersive Scenario",
    analyze_situation: "Analyze the situation and choose the best action.",
    from: "From:",
    subject: "Subject:",
    excellent_reflex: "Excellent Reflex!",
    warning_danger: "Warning, Danger!",
    expert_tip: "Expert Tip",
    visual_feedback: "Visual Analysis"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('hf_language');
    return (saved as Language) || 'fr';
  });

  useEffect(() => {
    localStorage.setItem('hf_language', language);
  }, [language]);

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