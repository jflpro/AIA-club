import { Module } from '../types'

// Helper to create a module with 3 tests in English
const createModule = (id: string, titles: any, categories: any, difficulty: any, time: number): any => ({
  id,
  title: titles,
  description: {
    en: `Master the concepts of ${titles.en.toLowerCase()}.`,
    fr: `Maîtrisez les concepts de ${titles.fr.toLowerCase()}.`,
    de: `Meistern Sie die Konzepte von ${titles.de.toLowerCase()}.`
  },
  category: categories,
  difficulty,
  estimatedTime: time,
  objectives: {
    en: ["Identify threats", "Apply correct reflexes", "Protect the company"],
    fr: ["Identifier les menaces", "Appliquer les bons réflexes", "Protéger l'entreprise"],
    de: ["Bedrohungen identifizieren", "Richtige Reflexe anwenden", "Das Unternehmen schützen"]
  },
  content: [
    {
      type: 'text',
      title: {
        en: `Introduction: ${titles.en}`,
        fr: `Introduction: ${titles.fr}`,
        de: `Einführung: ${titles.de}`
      },
      content: {
        en: `This module will teach you how to detect and counter ${titles.en} attacks. Vigilance is your best weapon.`,
        fr: `Ce module vous apprendra à détecter et contrer les attaques de type ${titles.fr}. La vigilance est votre meilleure arme.`,
        de: `Dieses Modul lehrt Sie, wie Sie Angriffe vom Typ ${titles.de} erkennen und abwehren. Wachsamkeit ist Ihre beste Waffe.`
      }
    },
    {
      type: 'simulation',
      title: { en: 'Test 1: Analysis', fr: 'Test 1: Analyse', de: 'Test 1: Analyse' },
      content: { en: 'Analyze this scenario.', fr: 'Analysez ce scénario.', de: 'Analysieren Sie dieses Szenario.' },
      simulation: {
        id: `${id}-s1`,
        type: categories === 'phishing' ? 'email' : categories === 'social' ? 'social' : 'physical',
        sender: "security-alert@portal-verify.com",
        subject: { en: "Action Required", fr: "Action Requise", de: "Aktion Erforderlich" },
        scenario: {
          en: `A suspicious message arrives regarding ${titles.en}. What do you do?`,
          fr: `Un message suspect arrive concernant ${titles.fr}. Que faites-vous ?`,
          de: `Eine verdächtige Nachricht bezüglich ${titles.de} trifft ein. Was tun Sie?`
        },
        options: [
          { 
            id: 'o1', 
            text: { en: 'Ignore and report', fr: 'Ignorer et signaler', de: 'Ignorieren und melden' }, 
            isCorrect: true, 
            feedback: { en: 'Perfect!', fr: 'Parfait !', de: 'Perfekt!' }, 
            visualFeedback: { en: 'This is the standard reflex.', fr: 'C\'est le réflexe standard.', de: 'Dies ist der Standardreflex.' } 
          },
          { 
            id: 'o2', 
            text: { en: 'Click to see', fr: 'Cliquer pour voir', de: 'Klicken zum Ansehen' }, 
            isCorrect: false, 
            feedback: { en: 'Danger!', fr: 'Danger !', de: 'Gefahr!' }, 
            visualFeedback: { en: 'System compromised.', fr: 'Système compromis.', de: 'System kompromittiert.' } 
          }
        ],
        explanation: {
          en: 'Caution is always required when facing the unknown.',
          fr: 'La prudence est toujours de mise face à l\'inconnu.',
          de: 'Vorsicht ist immer geboten, wenn man dem Unbekannten gegenübersteht.'
        }
      }
    },
    {
      type: 'simulation',
      title: { en: 'Test 2: Reaction', fr: 'Test 2: Réaction', de: 'Test 2: Reaktion' },
      content: { en: 'The threat becomes clearer.', fr: 'La menace se précise.', de: 'Die Bedrohung wird deutlicher.' },
      simulation: {
        id: `${id}-s2`,
        type: categories === 'phishing' ? 'email' : categories === 'social' ? 'social' : 'physical',
        sender: "hr-department@company-internal.net",
        subject: { en: "Urgent: Document", fr: "Urgent: Document", de: "Dringend: Dokument" },
        scenario: {
          en: `You are asked for an urgent action related to ${titles.en}.`,
          fr: `On vous demande une action urgente liée à ${titles.fr}.`,
          de: `Sie werden zu einer dringenden Aktion im Zusammenhang mit ${titles.de} aufgefordert.`
        },
        options: [
          { 
            id: 'o1', 
            text: { en: 'Verify the source', fr: 'Vérifier la source', de: 'Quelle überprüfen' }, 
            isCorrect: true, 
            feedback: { en: 'Excellent!', fr: 'Excellent !', de: 'Exzellent!' }, 
            visualFeedback: { en: 'Double verification saves.', fr: 'La double vérification sauve.', de: 'Doppelte Überprüfung rettet.' } 
          },
          { 
            id: 'o2', 
            text: { en: 'Execute request', fr: 'Exécuter la demande', de: 'Anfrage ausführen' }, 
            isCorrect: false, 
            feedback: { en: 'Error!', fr: 'Erreur !', de: 'Fehler!' }, 
            visualFeedback: { en: 'Urgency is a trap.', fr: 'L\'urgence est un piège.', de: 'Dringlichkeit ist eine Falle.' } 
          }
        ],
        explanation: {
          en: 'Never act under pressure without verifying.',
          fr: 'Ne jamais agir sous la pression sans vérifier.',
          de: 'Handeln Sie niemals unter Druck, ohne zu überprüfen.'
        }
      }
    },
    {
      type: 'simulation',
      title: { en: 'Test 3: Complex case', fr: 'Test 3: Cas complexe', de: 'Test 3: Komplexer Fall' },
      content: { en: 'An ambiguous situation.', fr: 'Une situation ambiguë.', de: 'Une unklare Situation.' },
      simulation: {
        id: `${id}-s3`,
        type: categories === 'phishing' ? 'email' : categories === 'social' ? 'social' : 'physical',
        sender: "it-support@global-cloud.io",
        subject: { en: "Maintenance", fr: "Maintenance", de: "Wartung" },
        scenario: {
          en: `A colleague seems involved in a ${titles.en} breach.`,
          fr: `Un collègue semble impliqué dans une faille de ${titles.fr}.`,
          de: `Ein Kollege scheint in eine ${titles.de}-Lücke verwickelt zu sein.`
        },
        options: [
          { 
            id: 'o1', 
            text: { en: 'Alert IT', fr: 'Alerter l\'IT', de: 'IT benachrichtigen' }, 
            isCorrect: true, 
            feedback: { en: 'Bravo!', fr: 'Bravo !', de: 'Bravo!' }, 
            visualFeedback: { en: 'Security is collective.', fr: 'La sécurité est collective.', de: 'Sicherheit ist kollektiv.' } 
          },
          { 
            id: 'o2', 
            text: { en: 'Say nothing', fr: 'Ne rien dire', de: 'Nichts sagen' }, 
            isCorrect: false, 
            feedback: { en: 'Risky!', fr: 'Risqué !', de: 'Risikoreich!' }, 
            visualFeedback: { en: 'Silence helps the attacker.', fr: 'Le silence aide l\'attaquant.', de: 'Schweigen hilft dem Angreifer.' } 
          }
        ],
        explanation: {
          en: 'Rapid reporting limits damage.',
          fr: 'Le signalement rapide limite les dégâts.',
          de: 'Schnelle Meldung begrenzt den Schaden.'
        }
      }
    }
  ]
});

export const modules: any[] = [
  createModule('m1', { en: 'Classic Phishing', fr: 'Phishing Classique', de: 'Klassisches Phishing' }, 'phishing', 'beginner', 5),
  createModule('m2', { en: 'Spear Phishing', fr: 'Spear Phishing', de: 'Spear Phishing' }, 'phishing', 'intermediate', 7),
  createModule('m3', { en: 'Business Email Compromise', fr: 'Business Email Compromise', de: 'Business Email Compromise' }, 'phishing', 'advanced', 8),
  createModule('m4', { en: 'Malicious Attachments', fr: 'Pièces jointes malveillantes', de: 'Bösartige Anhänge' }, 'phishing', 'beginner', 5),
  createModule('m5', { en: 'Links & Typosquatting', fr: 'Liens & Typosquatting', de: 'Links & Typosquatting' }, 'phishing', 'intermediate', 6),
  createModule('m6', { en: 'Clone Phishing', fr: 'Clone Phishing', de: 'Clone Phishing' }, 'phishing', 'advanced', 7),
  createModule('m7', { en: 'Account Compromise', fr: 'Compromission de compte', de: 'Kontokompromittierung' }, 'phishing', 'advanced', 8),
  createModule('m8', { en: 'Shoulder Surfing', fr: 'Shoulder Surfing', de: 'Shoulder Surfing' }, 'physical', 'beginner', 3),
  createModule('m9', { en: 'Tailgating', fr: 'Tailgating', de: 'Tailgating' }, 'physical', 'intermediate', 4),
  createModule('m10', { en: 'Pretexting', fr: 'Pretexting', de: 'Pretexting' }, 'social', 'intermediate', 6),
  createModule('m11', { en: 'Baiting (USB)', fr: 'Baiting (USB)', de: 'Baiting (USB)' }, 'physical', 'beginner', 3),
  createModule('m12', { en: 'Watering Hole', fr: 'Watering Hole', de: 'Watering Hole' }, 'social', 'intermediate', 6),
  createModule('m13', { en: 'Fraudulent Quizzes', fr: 'Quizzes Frauduleux', de: 'Betrügerische Quizze' }, 'social', 'beginner', 5),
  createModule('m14', { en: 'Dumpster Diving', fr: 'Dumpster Diving', de: 'Dumpster Diving' }, 'physical', 'beginner', 3),
  createModule('m15', { en: 'Final Challenge', fr: 'Challenge Final', de: 'Abschluss-Challenge' }, 'final', 'advanced', 10),
];