import { Module } from '../types'

export const modules: Module[] = [
  {
    id: 'module-1',
    title: { en: 'Classic Phishing', fr: 'Phishing Classique', de: 'Klassisches Phishing' },
    description: { 
      en: 'Learn to identify obvious fraudulent emails with spelling mistakes and suspicious URLs.',
      fr: 'Apprenez à identifier les emails frauduleux évidents avec des fautes et URLs suspectes.',
      de: 'Lernen Sie offensichtliche betrügerische E-Mails mit Rechtschreibfehlern und verdächtigen URLs zu erkennen.'
    },
    category: 'phishing',
    difficulty: 'beginner',
    estimatedTime: 15,
    objectives: {
      en: ['Identify phishing signs', 'Recognize spelling errors', 'Detect suspicious URLs'],
      fr: ['Identifier les signes de phishing', 'Reconnaître les fautes', 'Détecter les URLs suspectes'],
      de: ['Phishing-Anzeichen erkennen', 'Rechtschreibfehler erkennen', 'Verdächtige URLs erkennen']
    },
    content: [
      {
        type: 'text',
        title: { en: 'What is Phishing?', fr: 'Qu\'est-ce que le phishing?', de: 'Was ist Phishing?' },
        content: { 
          en: 'Phishing is a technique used by cybercriminals to obtain sensitive information by impersonating a trusted entity.',
          fr: 'Le phishing est une technique utilisée par les cybercriminels pour obtenir des informations sensibles en se faisant passer pour une entité de confiance.',
          de: 'Phishing ist eine Technik, die von Cyberkriminellen verwendet wird, um sensible Informationen zu erhalten, indem sie sich als vertrauenswürdige Einrichtung ausgeben.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'Test Your Knowledge', fr: 'Testez vos connaissances', de: 'Testen Sie Ihr Wissen' },
        content: { en: 'Analyze this phishing email scenario.', fr: 'Analysez ce scénario d\'email de phishing.', de: 'Analysieren Sie dieses Phishing-E-Mail-Szenario.' },
        simulation: {
          id: 'sim-1',
          type: 'email',
          sender: "security-alert@fake-bank.com",
          subject: { en: "Urgent: Account Verification Required", fr: "Urgent: Vérification de compte requise", de: "Dringend: Kontoverifizierung erforderlich" },
          scenario: {
            en: 'You receive an email claiming your bank account will be locked in 2 hours unless you verify your identity by clicking a link.',
            fr: 'Vous recevez un email affirmant que votre compte bancaire sera verrouillé dans 2 heures sauf si vous vérifiez votre identité en cliquant sur un lien.',
            de: 'Sie erhalten eine E-Mail, in der behauptet wird, dass Ihr Bankkonto in 2 Stunden gesperrt wird, wenn Sie Ihre Identität nicht durch Klicken auf einen Link bestätigen.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Ignore and report to IT', fr: 'Ignorer et signaler à l\'IT', de: 'Ignorieren und an IT melden' }, 
              isCorrect: true, 
              feedback: { en: 'Perfect!', fr: 'Parfait!', de: 'Perfekt!' }, 
              visualFeedback: { en: 'This is the correct reflex.', fr: 'C\'est le réflexe correct.', de: 'Dies ist der richtige Reflex.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Click the link to verify', fr: 'Cliquer sur le lien pour vérifier', de: 'Auf den Link klicken zum Verifizieren' }, 
              isCorrect: false, 
              feedback: { en: 'Danger!', fr: 'Danger!', de: 'Gefahr!' }, 
              visualFeedback: { en: 'System compromised.', fr: 'Système compromis.', de: 'System kompromittiert.' } 
            }
          ],
          explanation: {
            en: 'Legitimate banks never ask for verification through email links. Always contact your bank directly.',
            fr: 'Les banques légitimes ne demandent jamais de vérification par des liens email. Contactez toujours votre banque directement.',
            de: 'Legitime Banken bitten niemals um Verifizierung über E-Mail-Links. Kontaktieren Sie Ihre Bank immer direkt.'
          }
        }
      }
    ]
  },
  {
    id: 'module-2',
    title: { en: 'Spear Phishing', fr: 'Spear Phishing', de: 'Spear Phishing' },
    description: { 
      en: 'Detect targeted personalized emails with specific information about you.',
      fr: 'Détectez les emails personnalisés ciblés avec des informations spécifiques sur vous.',
      de: 'Erkennen Sie gezielte personalisierte E-Mails mit spezifischen Informationen über Sie.'
    },
    category: 'phishing',
    difficulty: 'intermediate',
    estimatedTime: 20,
    objectives: {
      en: ['Identify targeted emails', 'Recognize personal information misuse', 'Verify authenticity'],
      fr: ['Identifier les emails ciblés', 'Reconnaître l\'utilisation abusive d\'informations', 'Vérifier l\'authenticité'],
      de: ['Gezielte E-Mails erkennen', 'Missbrauch persönlicher Informationen erkennen', 'Authentizität überprüfen']
    },
    content: [
      {
        type: 'text',
        title: { en: 'Understanding Spear Phishing', fr: 'Comprendre le Spear Phishing', de: 'Spear Phishing verstehen' },
        content: { 
          en: 'Unlike classic phishing, spear phishing targets specific individuals with personalized messages using information collected about you.',
          fr: 'Contrairement au phishing classique, le spear phishing cible des individus spécifiques avec des messages personnalisés utilisant des informations collectées sur vous.',
          de: 'Im Gegensatz zum klassischen Phishing zielt Spear Phishing auf bestimmte Personen mit personalisierten Nachrichten ab, die Informationen über Sie verwenden.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'Personalized Attack Analysis', fr: 'Analyse d\'attaque personnalisée', de: 'Analyse personalisierter Angriffe' },
        content: { en: 'Analyze this targeted email that knows your name and company.', fr: 'Analysez cet email ciblé qui connaît votre nom et entreprise.', de: 'Analysieren Sie diese gezielte E-Mail, die Ihren Namen und Ihr Unternehmen kennt.' },
        simulation: {
          id: 'sim-2',
          type: 'email',
          sender: "ceo@your-company.com",
          subject: { en: "Urgent wire transfer needed", fr: "Transfert urgent nécessaire", de: "Dringende Überweisung erforderlich" },
          scenario: {
            en: 'The CEO emails you directly asking for an urgent wire transfer to a new vendor. The email mentions your recent project and uses your full name.',
            fr: 'Le PDG vous envoie un email directement demandant un transfert urgent vers un nouveau fournisseur. L\'email mentionne votre projet récent et utilise votre nom complet.',
            de: 'Der CEO sendet Ihnen direkt eine E-Mail und bittet um eine dringende Überweisung an einen neuen Lieferanten. Die E-Mail erwähnt Ihr kürzliches Projekt und verwendet Ihren vollständigen Namen.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Verify through official channels', fr: 'Vérifier par canaux officiels', de: 'Über offizielle Kanäle überprüfen' }, 
              isCorrect: true, 
              feedback: { en: 'Excellent!', fr: 'Excellent!', de: 'Exzellent!' }, 
              visualFeedback: { en: 'Always verify financial requests.', fr: 'Toujours vérifier les demandes financières.', de: 'Finanzielle Anfragen immer überprüfen.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Process the transfer immediately', fr: 'Traiter le transfert immédiatement', de: 'Die Überweisung sofort bearbeiten' }, 
              isCorrect: false, 
              feedback: { en: 'Critical error!', fr: 'Erreur critique!', de: 'Kritischer Fehler!' }, 
              visualFeedback: { en: 'Financial loss occurred.', fr: 'Perte financière survenue.', de: 'Finanzieller Verlust aufgetreten.' } 
            }
          ],
          explanation: {
            en: 'Always verify financial requests through multiple channels. Attackers often research targets on social media.',
            fr: 'Toujours vérifier les demandes financières par plusieurs canaux. Les attaquants recherchent souvent des cibles sur les réseaux sociaux.',
            de: 'Finanzielle Anfragen immer über mehrere Kanäle überprüfen. Angreifer recherchieren oft Ziele in sozialen Medien.'
          }
        }
      }
    ]
  },
  {
    id: 'module-3',
    title: { en: 'Business Email Compromise', fr: 'Business Email Compromise', de: 'Business Email Compromise' },
    description: { 
      en: 'Recognize fake financial requests from executives and managers.',
      fr: 'Reconnaître les fausses demandes financières des cadres et managers.',
      de: 'Erkennen Sie gefälschte finanzielle Anfragen von Führungskräften und Managern.'
    },
    category: 'phishing',
    difficulty: 'advanced',
    estimatedTime: 25,
    objectives: {
      en: ['Identify executive impersonation', 'Verify financial requests', 'Understand urgency tactics'],
      fr: ['Identifier l\'usurpation de cadres', 'Vérifier les demandes financières', 'Comprendre les tactiques d\'urgence'],
      de: ['Führungskräfte-Imitation erkennen', 'Finanzielle Anfragen überprüfen', 'Dringlichkeitstaktiken verstehen']
    },
    content: [
      {
        type: 'text',
        title: { en: 'BEC Attacks Explained', fr: 'Attaques BEC expliquées', de: 'BEC-Angriffe erklärt' },
        content: { 
          en: 'Business Email Compromise involves attackers impersonating executives to request urgent financial transfers.',
          fr: 'Le Business Email Compromise implique des attaquants usurpant des cadres pour demander des transferts financiers urgents.',
          de: 'Business Email Compromise beinhaltet Angreifer, die Führungskräfte imitieren, um dringende finanzielle Überweisungen anzufordern.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'Executive Request Analysis', fr: 'Analyse de demande de cadre', de: 'Analyse von Führungskräfte-Anfragen' },
        content: { en: 'Analyze this urgent request from your manager.', fr: 'Analysez cette demande urgente de votre manager.', de: 'Analysieren Sie diese dringende Anfrage von Ihrem Manager.' },
        simulation: {
          id: 'sim-3',
          type: 'email',
          sender: "manager@company.com",
          subject: { en: "Urgent: Wire transfer for new client", fr: "Urgent: Transfert pour nouveau client", de: "Dringend: Überweisung für neuen Kunden" },
          scenario: {
            en: 'Your manager emails asking for an urgent wire transfer for a new confidential client. The email says they\'re in meetings and can\'t talk by phone.',
            fr: 'Votre manager envoie un email demandant un transfert urgent pour un nouveau client confidentiel. L\'email dit qu\'il est en réunion et ne peut pas parler au téléphone.',
            de: 'Ihr Manager sendet eine E-Mail und bittet um eine dringende Überweisung für einen neuen vertraulichen Kunden. Die E-Mail sagt, er sei in Besprechungen und könne nicht telefonieren.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Call to verify the request', fr: 'Appeler pour vérifier la demande', de: 'Anrufen, um die Anfrage zu überprüfen' }, 
              isCorrect: true, 
              feedback: { en: 'Perfect!', fr: 'Parfait!', de: 'Perfekt!' }, 
              visualFeedback: { en: 'Verification prevents fraud.', fr: 'La vérification prévient la fraude.', de: 'Überprüfung verhindert Betrug.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Process immediately as requested', fr: 'Traiter immédiatement comme demandé', de: 'Sofort wie angefordert bearbeiten' }, 
              isCorrect: false, 
              feedback: { en: 'Danger!', fr: 'Danger!', de: 'Gefahr!' }, 
              visualFeedback: { en: 'Financial fraud occurred.', fr: 'Fraude financière survenue.', de: 'Finanzbetrug aufgetreten.' } 
            }
          ],
          explanation: {
            en: 'Always verify urgent financial requests by phone or in person. Attackers exploit urgency and unavailability.',
            fr: 'Toujours vérifier les demandes financières urgentes par téléphone ou en personne. Les attaquants exploitent l\'urgence et l\'indisponibilité.',
            de: 'Dringende finanzielle Anfragen immer telefonisch oder persönlich überprüfen. Angreifer nutzen Dringlichkeit und Unverfügbarkeit aus.'
          }
        }
      }
    ]
  },
  {
    id: 'module-4',
    title: { en: 'Malicious Attachments', fr: 'Pièces jointes malveillantes', de: 'Bösartige Anhänge' },
    description: { 
      en: 'Identify dangerous files and attachments that contain malware.',
      fr: 'Identifier les fichiers et pièces jointes dangereux contenant des malwares.',
      de: 'Gefährliche Dateien und Anhänge identifizieren, die Malware enthalten.'
    },
    category: 'phishing',
    difficulty: 'beginner',
    estimatedTime: 15,
    objectives: {
      en: ['Recognize dangerous file types', 'Verify attachment sources', 'Use antivirus tools'],
      fr: ['Reconnaître les types de fichiers dangereux', 'Vérifier les sources des pièces jointes', 'Utiliser des outils antivirus'],
      de: ['Gefährliche Dateitypen erkennen', 'Anhangquellen überprüfen', 'Antiviren-Tools verwenden']
    },
    content: [
      {
        type: 'text',
        title: { en: 'Dangerous File Types', fr: 'Types de fichiers dangereux', de: 'Gefährliche Dateitypen' },
        content: { 
          en: 'Malicious attachments often contain viruses, ransomware, or trojans disguised as legitimate documents.',
          fr: 'Les pièces jointes malveillantes contiennent souvent des virus, ransomwares ou chevaux de Troie déguisés en documents légitimes.',
          de: 'Bösartige Anhänge enthalten oft Viren, Ransomware oder Trojaner, die als legitime Dokumente getarnt sind.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'Attachment Analysis', fr: 'Analyse de pièce jointe', de: 'Anhang-Analyse' },
        content: { en: 'Analyze this suspicious attachment scenario.', fr: 'Analysez ce scénario de pièce jointe suspecte.', de: 'Analysieren Sie dieses verdächtige Anhang-Szenario.' },
        simulation: {
          id: 'sim-4',
          type: 'email',
          sender: "client@unknown-company.net",
          subject: { en: "Invoice for services", fr: "Facture pour services", de: "Rechnung für Dienstleistungen" },
          scenario: {
            en: 'You receive an email with an attachment named "invoice.exe" from an unknown sender. The email claims you owe payment for services.',
            fr: 'Vous recevez un email avec une pièce jointe nommée "invoice.exe" d\'un expéditeur inconnu. L\'email prétend que vous devez un paiement pour services.',
            de: 'Sie erhalten eine E-Mail mit einem Anhang namens "invoice.exe" von einem unbekannten Absender. Die E-Mail behauptet, Sie schulden eine Zahlung für Dienstleistungen.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Delete immediately', fr: 'Supprimer immédiatement', de: 'Sofort löschen' }, 
              isCorrect: true, 
              feedback: { en: 'Excellent!', fr: 'Excellent!', de: 'Exzellent!' }, 
              visualFeedback: { en: 'System protected from malware.', fr: 'Système protégé des malwares.', de: 'System vor Malware geschützt.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Open to see the invoice', fr: 'Ouvrir pour voir la facture', de: 'Öffnen, um die Rechnung zu sehen' }, 
              isCorrect: false, 
              feedback: { en: 'Critical error!', fr: 'Erreur critique!', de: 'Kritischer Fehler!' }, 
              visualFeedback: { en: 'Malware infection occurred.', fr: 'Infection par malware survenue.', de: 'Malware-Infektion aufgetreten.' } 
            }
          ],
          explanation: {
            en: 'Never open .exe files from unknown sources. Legitimate invoices are typically PDF or document files.',
            fr: 'N\'ouvrez jamais des fichiers .exe de sources inconnues. Les factures légitimes sont généralement des fichiers PDF ou documents.',
            de: 'Öffnen Sie niemals .exe-Dateien von unbekannten Quellen. Legitime Rechnungen sind normalerweise PDF- oder Dokumentendateien.'
          }
        }
      }
    ]
  },
  {
    id: 'module-5',
    title: { en: 'Links & Typosquatting', fr: 'Liens & Typosquatting', de: 'Links & Typosquatting' },
    description: { 
      en: 'Detect suspicious URLs and fake websites with similar-looking domains.',
      fr: 'Détecter les URLs suspectes et faux sites web avec des domaines similaires.',
      de: 'Verdächtige URLs und gefälschte Websites mit ähnlich aussehenden Domains erkennen.'
    },
    category: 'phishing',
    difficulty: 'intermediate',
    estimatedTime: 20,
    objectives: {
      en: ['Identify typosquatting', 'Verify URL authenticity', 'Check SSL certificates'],
      fr: ['Identifier le typosquatting', 'Vérifier l\'authenticité des URLs', 'Vérifier les certificats SSL'],
      de: ['Typosquatting erkennen', 'URL-Authentizität überprüfen', 'SSL-Zertifikate prüfen']
    },
    content: [
      {
        type: 'text',
        title: { en: 'URL Spoofing Techniques', fr: 'Techniques d\'usurpation d\'URL', de: 'URL-Spoofing-Techniken' },
        content: { 
          en: 'Attackers create fake websites with URLs that look similar to legitimate ones, often using typos or different domain extensions.',
          fr: 'Les attaquants créent des faux sites web avec des URLs qui ressemblent aux légitimes, souvent en utilisant des fautes de frappe ou des extensions de domaine différentes.',
          de: 'Angreifer erstellen gefälschte Websites mit URLs, die den legitimen ähneln, oft unter Verwendung von Tippfehlern oder verschiedenen Domain-Erweiterungen.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'URL Verification Test', fr: 'Test de vérification d\'URL', de: 'URL-Verifizierungstest' },
        content: { en: 'Check if these URLs are legitimate or fake.', fr: 'Vérifiez si ces URLs sont légitimes ou fausses.', de: 'Prüfen Sie, ob diese URLs legitim oder gefälscht sind.' },
        simulation: {
          id: 'sim-5',
          type: 'social',
          scenario: {
            en: 'You receive a message with a link to "amaz0n.com" for a special deal. The URL looks almost like Amazon but has a zero instead of an "o".',
            fr: 'Vous recevez un message avec un lien vers "amaz0n.com" pour une offre spéciale. L\'URL ressemble à Amazon mais a un zéro au lieu d\'un "o".',
            de: 'Sie erhalten eine Nachricht mit einem Link zu "amaz0n.com" für ein Sonderangebot. Die URL sieht fast wie Amazon aus, hat aber eine Null statt eines "o".'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'It\'s fake - don\'t click', fr: 'C\'est faux - ne pas cliquer', de: 'Es ist gefälscht - nicht klicken' }, 
              isCorrect: true, 
              feedback: { en: 'Excellent!', fr: 'Excellent!', de: 'Exzellent!' }, 
              visualFeedback: { en: 'Typosquatting detected.', fr: 'Typosquatting détecté.', de: 'Typosquatting erkannt.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'It\'s a legitimate Amazon deal', fr: 'C\'est une offre Amazon légitime', de: 'Es ist ein legitimes Amazon-Angebot' }, 
              isCorrect: false, 
              feedback: { en: 'Error!', fr: 'Erreur!', de: 'Fehler!' }, 
              visualFeedback: { en: 'Fake website accessed.', fr: 'Faux site web accédé.', de: 'Gefälschte Website aufgerufen.' } 
            }
          ],
          explanation: {
            en: 'Typosquatting uses similar-looking characters to trick users. Always double-check URLs before clicking.',
            fr: 'Le typosquatting utilise des caractères similaires pour tromper les utilisateurs. Vérifiez toujours les URLs avant de cliquer.',
            de: 'Typosquatting verwendet ähnlich aussehende Zeichen, um Benutzer zu täuschen. Überprüfen Sie URLs immer doppelt, bevor Sie klicken.'
          }
        }
      }
    ]
  },
  {
    id: 'module-8',
    title: { en: 'Shoulder Surfing', fr: 'Shoulder Surfing', de: 'Shoulder Surfing' },
    description: { 
      en: 'Protect your screen from prying eyes in public and office environments.',
      fr: 'Protéger votre écran des regards indiscrets en public et au bureau.',
      de: 'Schützen Sie Ihren Bildschirm vor neugierigen Blicken in der Öffentlichkeit und im Büro.'
    },
    category: 'physical',
    difficulty: 'beginner',
    estimatedTime: 10,
    objectives: {
      en: ['Identify risky situations', 'Use privacy screens', 'Adopt best practices'],
      fr: ['Identifier les situations à risque', 'Utiliser des écrans de confidentialité', 'Adopter les bonnes pratiques'],
      de: ['Risikosituationen identifizieren', 'Datenschutzfilter verwenden', 'Best Practices anwenden']
    },
    content: [
      {
        type: 'text',
        title: { en: 'What is Shoulder Surfing?', fr: 'Qu\'est-ce que le shoulder surfing?', de: 'Was ist Shoulder Surfing?' },
        content: { 
          en: 'Shoulder surfing involves someone looking over your shoulder to spy on your screen and steal sensitive information like passwords or confidential data.',
          fr: 'Le shoulder surfing consiste à espionner quelqu\'un en regardant par-dessus son épaule pour voler des informations sensibles comme des mots de passe ou des données confidentielles.',
          de: 'Shoulder Surfing bedeutet, jemanden zu bespionieren, indem man über die Schulter schaut, um sensible Informationen wie Passwörter oder vertrauliche Daten zu stehlen.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'Public Space Protection', fr: 'Protection dans les espaces publics', de: 'Schutz in öffentlichen Räumen' },
        content: { en: 'Choose the best protection method in this public scenario.', fr: 'Choisissez la meilleure méthode de protection dans ce scénario public.', de: 'Wählen Sie die beste Schutzmethode in diesem öffentlichen Szenario.' },
        simulation: {
          id: 'sim-8',
          type: 'physical',
          scenario: {
            en: 'You\'re working on confidential documents in a coffee shop. Someone keeps glancing at your screen from a nearby table.',
            fr: 'Vous travaillez sur des documents confidentiels dans un café. Quelqu\'un regarde régulièrement votre écran depuis une table voisine.',
            de: 'Sie arbeiten an vertraulichen Dokumenten in einem Café. Jemand schaut regelmäßig auf Ihren Bildschirm von einem nahen Tisch.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Use a privacy screen and angle laptop away', fr: 'Utiliser un écran de confidentialité et orienter l\'ordinateur', de: 'Datenschutzfilter verwenden und Laptop wegdrehen' }, 
              isCorrect: true, 
              feedback: { en: 'Perfect!', fr: 'Parfait!', de: 'Perfekt!' }, 
              visualFeedback: { en: 'Information protected from view.', fr: 'Informations protégées des regards.', de: 'Informationen vor Blicken geschützt.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Continue working normally', fr: 'Continuer à travailler normalement', de: 'Normal weiterarbeiten' }, 
              isCorrect: false, 
              feedback: { en: 'Risky!', fr: 'Risqué!', de: 'Riskant!' }, 
              visualFeedback: { en: 'Confidential information exposed.', fr: 'Informations confidentielles exposées.', de: 'Vertrauliche Informationen offengelegt.' } 
            }
          ],
          explanation: {
            en: 'Always use privacy screens in public spaces and position your screen away from others. Be aware of your surroundings.',
            fr: 'Utilisez toujours des écrans de confidentialité dans les espaces publics et positionnez votre écran loin des autres. Soyez conscient de votre environnement.',
            de: 'Verwenden Sie immer Datenschutzfilter in öffentlichen Räumen und positionieren Sie Ihren Bildschirm weg von anderen. Seien Sie sich Ihrer Umgebung bewusst.'
          }
        }
      }
    ]
  },
  {
    id: 'module-15',
    title: { en: 'Final Challenge', fr: 'Challenge Final', de: 'Abschluss-Challenge' },
    description: { 
      en: 'Test all your skills in a comprehensive real-world scenario.',
      fr: 'Testez toutes vos compétences dans un scénario réel complet.',
      de: 'Testen Sie alle Ihre Fähigkeiten in einem umfassenden realen Szenario.'
    },
    category: 'final',
    difficulty: 'advanced',
    estimatedTime: 30,
    objectives: {
      en: ['Apply all learned skills', 'React to complex situations', 'Make decisions under pressure'],
      fr: ['Appliquer toutes les compétences acquises', 'Réagir à des situations complexes', 'Prendre des décisions sous pression'],
      de: ['Alle erworbenen Fähigkeiten anwenden', 'Auf komplexe Situationen reagieren', 'Entscheidungen unter Druck treffen']
    },
    content: [
      {
        type: 'text',
        title: { en: 'Final Test Preparation', fr: 'Préparation au test final', de: 'Vorbereitung auf den Abschlusstest' },
        content: { 
          en: 'This final challenge combines all the techniques you\'ve learned. You\'ll face a mix of phishing emails, social engineering attempts, and physical security scenarios.',
          fr: 'Ce challenge final combine toutes les techniques que vous avez apprises. Vous ferez face à un mélange d\'emails de phishing, tentatives d\'ingénierie sociale et scénarios de sécurité physique.',
          de: 'Diese Abschluss-Challenge kombiniert alle Techniken, die Sie gelernt haben. Sie werden einer Mischung aus Phishing-E-Mails, Social-Engineering-Versuchen und physischen Sicherheitsszenarien gegenüberstehen.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'Comprehensive Security Test', fr: 'Test de sécurité complet', de: 'Umfassender Sicherheitstest' },
        content: { en: 'Face a complex multi-vector attack scenario.', fr: 'Faites face à un scénario d\'attaque complexe multi-vecteurs.', de: 'Stehen Sie einem komplexen Multi-Vektor-Angriffsszenario gegenüber.' },
        simulation: {
          id: 'sim-15',
          type: 'social',
          scenario: {
            en: 'You receive an urgent call from "IT support" while working on sensitive data. They claim your computer has a virus and need remote access to fix it immediately. Meanwhile, someone is trying to tailgate into the secure area behind you.',
            fr: 'Vous recevez un appel urgent du "support IT" pendant que vous travaillez sur des données sensibles. Ils prétendent que votre ordinateur a un virus et ont besoin d\'un accès distant pour le réparer immédiatement. Pendant ce temps, quelqu\'un essaie de s\'introduire dans la zone sécurisée derrière vous.',
            de: 'Sie erhalten einen dringenden Anruf vom "IT-Support", während Sie an sensiblen Daten arbeiten. Sie behaupten, Ihr Computer hätte einen Virus und bräuchten Fernzugriff, um ihn sofort zu reparieren. Gleichzeitig versucht jemand, sich in den sicheren Bereich hinter Ihnen einzuschleusen.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Refuse remote access and secure the area', fr: 'Refuser l\'accès distant et sécuriser la zone', de: 'Fernzugriff verweigern und Bereich sichern' }, 
              isCorrect: true, 
              feedback: { en: 'Excellent response!', fr: 'Réponse excellente!', de: 'Exzellente Antwort!' }, 
              visualFeedback: { en: 'Multi-vector attack neutralized.', fr: 'Attaque multi-vecteurs neutralisée.', de: 'Multi-Vektor-Angriff neutralisiert.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Allow remote access to fix the virus', fr: 'Permettre l\'accès distant pour réparer le virus', de: 'Fernzugriff erlauben, um den Virus zu reparieren' }, 
              isCorrect: false, 
              feedback: { en: 'Critical failure!', fr: 'Échec critique!', de: 'Kritischer Fehler!' }, 
              visualFeedback: { en: 'System compromised and breach occurred.', fr: 'Système compromis et intrusion survenue.', de: 'System kompromittiert und Einbruch aufgetreten.' } 
            }
          ],
          explanation: {
            en: 'Never give remote access to unsolicited callers. Always verify through official channels and maintain physical security awareness.',
            fr: 'Ne donnez jamais d\'accès distant aux appelants non sollicités. Vérifiez toujours par des canaux officiels et maintenez la conscience de la sécurité physique.',
            de: 'Geben Sie niemals Fernzugriff an unaufgeforderte Anrufer. Überprüfen Sie immer über offizielle Kanäle und bewahren Sie physische Sicherheitsbewusstheit.'
          }
        }
      }
    ]
  }
]