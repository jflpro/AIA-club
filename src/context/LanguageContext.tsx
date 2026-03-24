import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react'

type Language = 'fr' | 'de' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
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
    // Landing Stats
    stat_phishing: "Of cyber attacks start with a phishing email.",
    stat_anon: "100% Anonymous. GDPR compliant training.",
    stat_modules: "Interactive modules for real-world defense.",
    // Simulation
    scenario_immersive: "Immersive Scenario",
    analyze_situation: "Analyze the situation and choose the best action.",
    from: "From:",
    subject: "Subject:",
    excellent_reflex: "Excellent Reflex!",
    warning_danger: "Warning, Danger!",
    expert_tip: "Expert Tip",
    visual_feedback: "Visual Analysis",
    // AIA Club specific
    enter_club: "ENTER AIA CLUB",
    transformation_progress: "Transformation Progress",
    human: "HUMAN",
    ai: "AI",
    active_members: "Active Members",
    success_rate: "Success Rate",
    intensive_training: "Intensive Training",
    official_certificates: "Official Certificates",
    global_experts: "Global Experts",
    real_projects: "Real Projects",
    career_boost: "Career Boost x100",
    quest: "Quest"
  },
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
    // Landing Stats
    stat_phishing: "Des cyberattaques commencent par un email de phishing.",
    stat_anon: "100% Anonyme. Formation conforme RGPD.",
    stat_modules: "Modules interactifs pour une défense réelle.",
    // Simulation
    scenario_immersive: "Scénario Immersif",
    analyze_situation: "Analysez la situation et choisissez la meilleure action.",
    from: "De :",
    subject: "Objet :",
    excellent_reflex: "Excellent Réflexe !",
    warning_danger: "Attention, Danger !",
    expert_tip: "Conseil de l'Expert",
    visual_feedback: "Analyse Visuelle",
    // AIA Club specific
    enter_club: "ENTRER DANS AIA CLUB",
    transformation_progress: "Progression de Transformation",
    human: "HUMAIN",
    ai: "IA",
    active_members: "Membres Actifs",
    success_rate: "Taux de Réussite",
    intensive_training: "Formation Intensive",
    official_certificates: "Certificats Officiels",
    global_experts: "Experts Mondiaux",
    real_projects: "Projets Réels",
    career_boost: "Boost Carrière x100",
    quest: "Quête"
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
    // Landing Stats
    stat_phishing: "Der Cyberangriffe beginnen mit einer Phishing-E-Mail.",
    stat_anon: "100% Anonym. DSGVO-konforme Schulung.",
    stat_modules: "Interaktive Module für reale Verteidigung.",
    // Simulation
    scenario_immersive: "Immersives Szenario",
    analyze_situation: "Analysieren Sie die Situation und wählen Sie die beste Aktion.",
    from: "Von:",
    subject: "Betreff:",
    excellent_reflex: "Hervorragender Reflex!",
    warning_danger: "Achtung, Gefahr!",
    expert_tip: "Expertenrat",
    visual_feedback: "Visuelle Analyse",
    // AIA Club specific
    enter_club: "AIA CLUB BETRETEN",
    transformation_progress: "Transformationsfortschritt",
    human: "MENSCH",
    ai: "KI",
    active_members: "Aktive Mitglieder",
    success_rate: "Erfolgsrate",
    intensive_training: "Intensive Schulung",
    official_certificates: "Offizielle Zertifikate",
    global_experts: "Globale Experten",
    real_projects: "Reale Projekte",
    career_boost: "Karriere-Boost x100",
    quest: "Quest"
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('aia_language')
    return (saved as Language) || 'fr'
  })

  useEffect(() => {
    localStorage.setItem('aia_language', language)
  }, [language])

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['en']] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider')
  return context
}