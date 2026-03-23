import { Module } from '../types'

// Helper to create a module with 3 tests in multiple languages
const createModule = (id: string, titles: any, categories: any, difficulty: any, time: number): any => ({
  id,
  title: titles,
  description: {
    fr: `Maîtrisez les concepts de ${titles.fr.toLowerCase()}.`,
    en: `Master the concepts of ${titles.en.toLowerCase()}.`,
    de: `Meistern Sie die Konzepte von ${titles.de.toLowerCase()}.`
  },
  category: categories,
  difficulty,
  estimatedTime: time,
  objectives: {
    fr: ["Identifier les menaces", "Appliquer les bons réflexes", "Protéger l'entreprise"],
    en: ["Identify threats", "Apply correct reflexes", "Protect the company"],
    de: ["Bedrohungen identifizieren", "Richtige Reflexe anwenden", "Das Unternehmen schützen"]
  },
  content: [
    {
      type: 'text',
      title: {
        fr: `Introduction: ${titles.fr}`,
        en: `Introduction: ${titles.en}`,
        de: `Einführung: ${titles.de}`
      },
      content: {
        fr: `Ce module vous apprendra à détecter et contrer les attaques de type ${titles.fr}. La vigilance est votre meilleure arme.`,
        en: `This module will teach you how to detect and counter ${titles.en} attacks. Vigilance is your best weapon.`,
        de: `Dieses Modul lehrt Sie, wie Sie Angriffe vom Typ ${titles.de} erkennen und abwehren. Wachsamkeit ist Ihre beste Waffe.`
      }
    },
    {
      type: 'simulation',
      title: { fr: 'Test 1: Analyse', en: 'Test 1: Analysis', de: 'Test 1: Analyse' },
      content: { fr: 'Analysez ce scénario.', en: 'Analyze this scenario.', de: 'Analysieren Sie dieses Szenario.' },
      simulation: {
        id: `${id}-s1`,
        type: categories === 'phishing' ? 'email' : categories === 'social' ? 'social' : 'physical',
        sender: "security-alert@portal-verify.com",
        subject: { fr: "Action Requise", en: "Action Required", de: "Aktion Erforderlich" },
        scenario: {
          fr: `Un message suspect arrive concernant ${titles.fr}. Que faites-vous ?`,
          en: `A suspicious message arrives regarding ${titles.en}. What do you do?`,
          de: `Eine verdächtige Nachricht bezüglich ${titles.de} trifft ein. Was tun Sie?`
        },
        options: [
          { 
            id: 'o1', 
            text: { fr: 'Ignorer et signaler', en: 'Ignore and report', de: 'Ignorieren und melden' }, 
            isCorrect: true, 
            feedback: { fr: 'Parfait !', en: 'Perfect!', de: 'Perfekt!' }, 
            visualFeedback: { fr: 'C\'est le réflexe standard.', en: 'This is the standard reflex.', de: 'Dies ist der Standardreflex.' } 
          },
          { 
            id: 'o2', 
            text: { fr: 'Cliquer pour voir', en: 'Click to see', de: 'Klicken zum Ansehen' }, 
            isCorrect: false, 
            feedback: { fr: 'Danger !', en: 'Danger!', de: 'Gefahr!' }, 
            visualFeedback: { fr: 'Système compromis.', en: 'System compromised.', de: 'System kompromittiert.' } 
          }
        ],
        explanation: {
          fr: 'La prudence est toujours de mise face à l\'inconnu.',
          en: 'Caution is always required when facing the unknown.',
          de: 'Vorsicht ist immer geboten, wenn man dem Unbekannten gegenübersteht.'
        }
      }
    },
    {
      type: 'simulation',
      title: { fr: 'Test 2: Réaction', en: 'Test 2: Reaction', de: 'Test 2: Reaktion' },
      content: { fr: 'La menace se précise.', en: 'The threat becomes clearer.', de: 'Die Bedrohung wird deutlicher.' },
      simulation: {
        id: `${id}-s2`,
        type: categories === 'phishing' ? 'email' : categories === 'social' ? 'social' : 'physical',
        sender: "hr-department@company-internal.net",
        subject: { fr: "Urgent: Document", en: "Urgent: Document", de: "Dringend: Dokument" },
        scenario: {
          fr: `On vous demande une action urgente liée à ${titles.fr}.`,
          en: `You are asked for an urgent action related to ${titles.en}.`,
          de: `Sie werden zu einer dringenden Aktion im Zusammenhang mit ${titles.de} aufgefordert.`
        },
        options: [
          { 
            id: 'o1', 
            text: { fr: 'Vérifier la source', en: 'Verify the source', de: 'Quelle überprüfen' }, 
            isCorrect: true, 
            feedback: { fr: 'Excellent !', en: 'Excellent!', de: 'Exzellent!' }, 
            visualFeedback: { fr: 'La double vérification sauve.', en: 'Double verification saves.', de: 'Doppelte Überprüfung rettet.' } 
          },
          { 
            id: 'o2', 
            text: { fr: 'Exécuter la demande', en: 'Execute request', de: 'Anfrage ausführen' }, 
            isCorrect: false, 
            feedback: { fr: 'Erreur !', en: 'Error!', de: 'Fehler!' }, 
            visualFeedback: { fr: 'L\'urgence est un piège.', en: 'Urgency is a trap.', de: 'Dringlichkeit ist eine Falle.' } 
          }
        ],
        explanation: {
          fr: 'Ne jamais agir sous la pression sans vérifier.',
          en: 'Never act under pressure without verifying.',
          de: 'Handeln Sie niemals unter Druck, ohne zu überprüfen.'
        }
      }
    },
    {
      type: 'simulation',
      title: { fr: 'Test 3: Cas complexe', en: 'Test 3: Complex case', de: 'Test 3: Komplexer Fall' },
      content: { fr: 'Une situation ambiguë.', en: 'An ambiguous situation.', de: 'Eine unklare Situation.' },
      simulation: {
        id: `${id}-s3`,
        type: categories === 'phishing' ? 'email' : categories === 'social' ? 'social' : 'physical',
        sender: "it-support@global-cloud.io",
        subject: { fr: "Maintenance", en: "Maintenance", de: "Wartung" },
        scenario: {
          fr: `Un collègue semble impliqué dans une faille de ${titles.fr}.`,
          en: `A colleague seems involved in a ${titles.en} breach.`,
          de: `Ein Kollege scheint in eine ${titles.de}-Lücke verwickelt zu sein.`
        },
        options: [
          { 
            id: 'o1', 
            text: { fr: 'Alerter l\'IT', en: 'Alert IT', de: 'IT benachrichtigen' }, 
            isCorrect: true, 
            feedback: { fr: 'Bravo !', en: 'Bravo!', de: 'Bravo!' }, 
            visualFeedback: { fr: 'La sécurité est collective.', en: 'Security is collective.', de: 'Sicherheit ist kollektiv.' } 
          },
          { 
            id: 'o2', 
            text: { fr: 'Ne rien dire', en: 'Say nothing', de: 'Nichts sagen' }, 
            isCorrect: false, 
            feedback: { fr: 'Risqué !', en: 'Risky!', de: 'Risikoreich!' }, 
            visualFeedback: { fr: 'Le silence aide l\'attaquant.', en: 'Silence helps the attacker.', de: 'Schweigen hilft dem Angreifer.' } 
          }
        ],
        explanation: {
          fr: 'Le signalement rapide limite les dégâts.',
          en: 'Rapid reporting limits damage.',
          de: 'Schnelle Meldung begrenzt den Schaden.'
        }
      }
    }
  ]
});

export const modules: any[] = [
  createModule('m1', { fr: 'Phishing Classique', en: 'Classic Phishing', de: 'Klassisches Phishing' }, 'phishing', 'beginner', 15),
  createModule('m2', { fr: 'Spear Phishing', en: 'Spear Phishing', de: 'Spear Phishing' }, 'phishing', 'intermediate', 20),
  createModule('m3', { fr: 'Business Email Compromise', en: 'Business Email Compromise', de: 'Business Email Compromise' }, 'phishing', 'advanced', 25),
  createModule('m4', { fr: 'Pièces jointes malveillantes', en: 'Malicious Attachments', de: 'Bösartige Anhänge' }, 'phishing', 'beginner', 15),
  createModule('m5', { fr: 'Liens & Typosquatting', en: 'Links & Typosquatting', de: 'Links & Typosquatting' }, 'phishing', 'intermediate', 18),
  createModule('m6', { fr: 'Clone Phishing', en: 'Clone Phishing', de: 'Clone Phishing' }, 'phishing', 'advanced', 22),
  createModule('m7', { fr: 'Compromission de compte', en: 'Account Compromise', de: 'Kontokompromittierung' }, 'phishing', 'advanced', 25),
  createModule('m8', { fr: 'Shoulder Surfing', en: 'Shoulder Surfing', de: 'Shoulder Surfing' }, 'physical', 'beginner', 12),
  createModule('m9', { fr: 'Tailgating', en: 'Tailgating', de: 'Tailgating' }, 'physical', 'intermediate', 15),
  createModule('m10', { fr: 'Pretexting', en: 'Pretexting', de: 'Pretexting' }, 'social', 'intermediate', 20),
  createModule('m11', { fr: 'Baiting (USB)', en: 'Baiting (USB)', de: 'Baiting (USB)' }, 'physical', 'beginner', 12),
  createModule('m12', { fr: 'Watering Hole', en: 'Watering Hole', de: 'Watering Hole' }, 'social', 'intermediate', 20),
  createModule('m13', { fr: 'Quizzes Frauduleux', en: 'Fraudulent Quizzes', de: 'Betrügerische Quizze' }, 'social', 'beginner', 15),
  createModule('m14', { fr: 'Dumpster Diving', en: 'Dumpster Diving', de: 'Dumpster Diving' }, 'physical', 'beginner', 12),
  createModule('m15', { fr: 'Challenge Final', en: 'Final Challenge', de: 'Abschluss-Challenge' }, 'final', 'advanced', 35),
];