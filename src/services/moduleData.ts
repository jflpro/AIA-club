import { Module } from '../types'

export const modules: Module[] = [
  {
    id: 'matrix-week1',
    title: { en: 'AI Fundamentals & Automation', fr: 'Fondamentaux IA & Automatisation', de: 'KI-Grundlagen & Automatisierung' },
    description: { 
      en: 'Master the essential AI tools and automate 80% of your daily tasks. Learn prompt engineering and build your first AI applications.',
      fr: 'Maîtrisez les outils IA essentiels et automatisez 80% de vos tâches quotidiennes. Apprenez le prompt engineering et créez vos premières applications IA.',
      de: 'Beherrschen Sie die wesentlichen KI-Tools und automatisieren Sie 80% Ihrer täglichen Aufgaben. Lernen Sie Prompt Engineering und erstellen Sie Ihre ersten KI-Anwendungen.'
    },
    category: 'ai-fundamentals',
    difficulty: 'beginner',
    estimatedTime: 120,
    objectives: {
      en: ['Automate repetitive tasks', 'Master ChatGPT & Claude', 'Build AI workflows', 'Create smart applications'],
      fr: ['Automatiser les tâches répétitives', 'Maîtriser ChatGPT & Claude', 'Créer des workflows IA', 'Développer des applications intelligentes'],
      de: ['Wiederholende Aufgaben automatisieren', 'ChatGPT & Claude meistern', 'KI-Workflows erstellen', 'Intelligente Anwendungen entwickeln']
    },
    content: [
      {
        type: 'text',
        title: { en: 'AI Tools Mastery', fr: 'Maîtrise des Outils IA', de: 'KI-Tools Meisterschaft' },
        content: { 
          en: 'Learn to use ChatGPT, Claude, and other AI tools like a pro. Master prompt engineering techniques that 10x your productivity.',
          fr: 'Apprenez à utiliser ChatGPT, Claude et autres outils IA comme un pro. Maîtrisez les techniques de prompt engineering qui multiplient votre productivité par 10.',
          de: 'Lernen Sie, ChatGPT, Claude und andere KI-Tools wie ein Profi zu nutzen. Meistern Sie Prompt-Engineering-Techniken, die Ihre Produktivität verzehnfachen.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'Build Your First AI App', fr: 'Créez Votre Première App IA', de: 'Erstellen Sie Ihre Erste KI-App' },
        content: { en: 'Create a real AI application that solves a business problem.', fr: 'Créez une vraie application IA qui résout un problème business.', de: 'Erstellen Sie eine echte KI-Anwendung, die ein Business-Problem löst.' },
        simulation: {
          id: 'sim-ai1',
          type: 'project',
          scenario: {
            en: 'Your manager needs a system to automatically categorize and respond to customer emails. Build an AI-powered solution.',
            fr: 'Votre manager a besoin d\'un système pour catégoriser et répondre automatiquement aux emails clients. Construisez une solution IA.',
            de: 'Ihr Manager braucht ein System, um Kunden-E-Mails automatisch zu kategorisieren und zu beantworten. Bauen Sie eine KI-gestützte Lösung.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Build with ChatGPT API + automation workflow', fr: 'Construire avec API ChatGPT + workflow automatisation', de: 'Mit ChatGPT-API + Automatisierungs-Workflow bauen' }, 
              isCorrect: true, 
              feedback: { en: 'Perfect! You just saved 5 hours per day.', fr: 'Parfait! Vous venez d\'économiser 5 heures par jour.', de: 'Perfekt! Sie haben gerade 5 Stunden pro Tag gespart.' }, 
              visualFeedback: { en: 'System operational - 95% automation achieved.', fr: 'Système opérationnel - 95% d\'automatisation atteinte.', de: 'System operational - 95% Automatisierung erreicht.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Continue manual processing', fr: 'Continuer le traitement manuel', de: 'Manuelle Verarbeitung fortsetzen' }, 
              isCorrect: false, 
              feedback: { en: 'Missed opportunity!', fr: 'Opportunité manquée!', de: 'Verpasste Chance!' }, 
              visualFeedback: { en: 'Still wasting 5 hours daily on repetitive tasks.', fr: 'Vous perdez encore 5 heures par jour en tâches répétitives.', de: 'Sie verschwenden noch 5 Stunden täglich mit repetitiven Aufgaben.' } 
            }
          ],
          explanation: {
            en: 'AI automation can handle 95% of repetitive tasks. This frees you to focus on high-value strategic work.',
            fr: 'L\'automatisation IA peut gérer 95% des tâches répétitives. Cela vous libère pour vous concentrer sur le travail stratégique à haute valeur.',
            de: 'KI-Automatisierung kann 95% der repetitiven Aufgaben übernehmen. Das befreit Sie, um sich auf hochwertige strategische Arbeit zu konzentrieren.'
          }
        }
      }
    ]
  },
  {
    id: 'matrix-week2',
    title: { en: 'Advanced AI Applications', fr: 'Applications IA Avancées', de: 'Erweiterte KI-Anwendungen' },
    description: { 
      en: 'Build sophisticated AI applications with machine learning. Create data analysis systems and intelligent APIs.',
      fr: 'Construisez des applications IA sophistiquées avec apprentissage automatique. Créez des systèmes d\'analyse de données et des API intelligentes.',
      de: 'Erstellen Sie anspruchsvolle KI-Anwendungen mit Maschinellem Lernen. Entwickeln Sie Datenanalyse-Systeme und intelligente APIs.'
    },
    category: 'ai-advanced',
    difficulty: 'intermediate',
    estimatedTime: 150,
    objectives: {
      en: ['Build ML models', 'Create data pipelines', 'Develop AI APIs', 'Implement predictive analytics'],
      fr: ['Construire des modèles ML', 'Créer des pipelines de données', 'Développer des API IA', 'Implémenter l\'analytique prédictive'],
      de: ['ML-Modelle bauen', 'Daten-Pipelines erstellen', 'KI-APIs entwickeln', 'Prädiktive Analytik implementieren']
    },
    content: [
      {
        type: 'text',
        title: { en: 'Machine Learning for Business', fr: 'Apprentissage Automatique pour les Affaires', de: 'Maschinelles Lernen für Business' },
        content: { 
          en: 'Learn to build ML models that predict customer behavior, optimize operations, and drive business decisions with data.',
          fr: 'Apprenez à construire des modèles ML qui prédisent le comportement client, optimisent les opérations et pilotent les décisions business avec les données.',
          de: 'Lernen Sie, ML-Modelle zu erstellen, die Kundenverhalten vorhersagen, Operationen optimieren und Geschäftsentscheidungen mit Daten treiben.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'Predictive Analytics Project', fr: 'Projet d\'Analytique Prédictive', de: 'Prädiktive Analytik Projekt' },
        content: { en: 'Build a system that predicts business outcomes and optimizes decisions.', fr: 'Construisez un système qui prédit les résultats business et optimise les décisions.', de: 'Bauen Sie ein System, das Geschäftsergebnisse vorhersagt und Entscheidungen optimiert.' },
        simulation: {
          id: 'sim-ai2',
          type: 'project',
          scenario: {
            en: 'Your company needs to predict which customers are likely to churn. Build a machine learning model that identifies at-risk customers with 90% accuracy.',
            fr: 'Votre entreprise doit prédire quels clients risquent de partir. Construisez un modèle d\'apprentissage automatique qui identifie les clients à risque avec 90% de précision.',
            de: 'Ihr Unternehmen muss vorhersagen, welche Kunden wahrscheinlich abwandern. Erstellen Sie ein Maschinelles-Lernen-Modell, das gefährdete Kunden mit 90% Genauigkeit identifiziert.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Build ML model with customer data analysis', fr: 'Construire modèle ML avec analyse données clients', de: 'ML-Modell mit Kundendatenanalyse bauen' }, 
              isCorrect: true, 
              feedback: { en: 'Excellent! 94% accuracy achieved.', fr: 'Excellent! 94% de précision atteinte.', de: 'Exzellent! 94% Genauigkeit erreicht.' }, 
              visualFeedback: { en: 'Model deployed - saving $2M annually in retention.', fr: 'Modèle déployé - économie de 2M$ annuellement en rétention.', de: 'Modell bereitgestellt - spart jährlich 2M$ bei der Retention.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Use basic demographic segmentation', fr: 'Utiliser la segmentation démographique basique', de: 'Grundlegende demografische Segmentierung verwenden' }, 
              isCorrect: false, 
              feedback: { en: 'Limited approach!', fr: 'Approche limitée!', de: 'Begrenzter Ansatz!' }, 
              visualFeedback: { en: 'Only 60% accuracy - missing critical patterns.', fr: 'Seulement 60% de précision - patterns critiques manqués.', de: 'Nur 60% Genauigkeit - kritische Muster verpasst.' } 
            }
          ],
          explanation: {
            en: 'Machine learning can identify complex patterns humans miss. This predictive capability transforms business decision-making.',
            fr: 'L\'apprentissage automatique peut identifier des patterns complexes que les humains manquent. Cette capacité prédictive transforme la prise de décision business.',
            de: 'Maschinelles Lernen kann komplexe Muster identifizieren, die Menschen verpassen. Diese prädiktive Fähigkeit transformiert Geschäftsentscheidungen.'
          }
        }
      }
    ]
  },
  {
    id: 'matrix-week3',
    title: { en: 'AI Business Strategy', fr: 'Stratégie Business IA', de: 'KI-Business-Strategie' },
    description: { 
      en: 'Learn to implement AI strategically in organizations. Master business intelligence, ROI analysis, and process optimization.',
      fr: 'Apprenez à implémenter l\'IA stratégiquement dans les organisations. Maîtrisez l\'intelligence business, l\'analyse ROI et l\'optimisation des processus.',
      de: 'Lernen Sie, KI strategisch in Organisationen zu implementieren. Meistern Sie Business Intelligence, ROI-Analyse und Prozessoptimierung.'
    },
    category: 'ai-strategy',
    difficulty: 'advanced',
    estimatedTime: 180,
    objectives: {
      en: ['Develop AI strategy', 'Calculate AI ROI', 'Optimize business processes', 'Lead AI transformation'],
      fr: ['Développer une stratégie IA', 'Calculer le ROI IA', 'Optimiser les processus business', 'Diriger la transformation IA'],
      de: ['KI-Strategie entwickeln', 'KI-ROI berechnen', 'Geschäftsprozesse optimieren', 'KI-Transformation führen']
    },
    content: [
      {
        type: 'text',
        title: { en: 'AI Strategy & Implementation', fr: 'Stratégie & Implémentation IA', de: 'KI-Strategie & Implementierung' },
        content: { 
          en: 'Learn to develop comprehensive AI strategies that align with business goals and drive measurable ROI across the organization.',
          fr: 'Apprenez à développer des stratégies IA complètes qui s\'alignent avec les objectifs business et génèrent un ROI mesurable dans toute l\'organisation.',
          de: 'Lernen Sie, umfassende KI-Strategien zu entwickeln, die sich mit Geschäftszielen ausrichten und messbaren ROI in der gesamten Organisation erzielen.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'AI ROI Analysis Project', fr: 'Projet d\'Analyse ROI IA', de: 'KI-ROI-Analyse Projekt' },
        content: { en: 'Calculate the return on investment for AI initiatives and build a business case.', fr: 'Calculez le retour sur investissement pour les initiatives IA et construisez un business case.', de: 'Berechnen Sie die Rendite für KI-Initiativen und erstellen Sie einen Business Case.' },
        simulation: {
          id: 'sim-ai3',
          type: 'project',
          scenario: {
            en: 'Your company wants to implement AI for customer service. Calculate the ROI and build a compelling business case for the board.',
            fr: 'Votre entreprise veut implémenter l\'IA pour le service client. Calculez le ROI et construisez un business case convaincant pour le conseil.',
            de: 'Ihr Unternehmen möchte KI für den Kundenservice implementieren. Berechnen Sie die ROI und erstellen Sie einen überzeugenden Business Case für den Vorstand.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Calculate 300% ROI with cost savings & efficiency gains', fr: 'Calculer 300% ROI avec économies de coûts et gains d\'efficacité', de: '300% ROI mit Kosteneinsparungen und Effizienzgewinnen berechnen' }, 
              isCorrect: true, 
              feedback: { en: 'Outstanding! Board approved immediately.', fr: 'Exceptionnel! Conseil approuvé immédiatement.', de: 'Herausragend! Vorstand sofort genehmigt.' }, 
              visualFeedback: { en: 'AI implementation approved - $5M budget allocated.', fr: 'Implémentation IA approuvée - budget de 5M$ alloué.', de: 'KI-Implementierung genehmigt - 5M$ Budget zugewiesen.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Focus only on technology benefits', fr: 'Se concentrer uniquement sur les avantages technologiques', de: 'Sich nur auf Technologie-Vorteile konzentrieren' }, 
              isCorrect: false, 
              feedback: { en: 'Missed the business impact!', fr: 'Impact business manqué!', de: 'Business-Impact verpasst!' }, 
              visualFeedback: { en: 'Board unconvinced - project delayed 6 months.', fr: 'Conseil non convaincu - projet retardé de 6 mois.', de: 'Vorstand nicht überzeugt - Projekt um 6 Monate verzögert.' } 
            }
          ],
          explanation: {
            en: 'AI ROI must show clear business value. Quantify cost savings, efficiency gains, and revenue impact to secure executive buy-in.',
            fr: 'Le ROI IA doit montrer une valeur business claire. Quantifiez les économies de coûts, gains d\'efficacité et impact revenu pour sécuriser l\'adhésion exécutive.',
            de: 'KI-ROI muss klaren Business-Wert zeigen. Quantifizieren Sie Kosteneinsparungen, Effizienzgewinne und Umsatz-Auswirkungen, um Executive-Buy-in zu sichern.'
          }
        }
      }
    ]
  },
  {
    id: 'matrix-week4',
    title: { en: 'AI Leadership & Transformation', fr: 'Leadership & Transformation IA', de: 'KI-Leadership & Transformation' },
    description: { 
      en: 'Become an AI leader who drives organizational transformation. Master change management, team leadership, and strategic implementation.',
      fr: 'Devenez un leader IA qui conduit la transformation organisationnelle. Maîtrisez le changement management, le leadership d\'équipe et l\'implémentation stratégique.',
      de: 'Werden Sie ein KI-Leader, der organisatorische Transformation vorantreibt. Meistern Sie Change Management, Team-Leadership und strategische Implementierung.'
    },
    category: 'ai-leadership',
    difficulty: 'expert',
    estimatedTime: 200,
    objectives: {
      en: ['Lead AI transformation', 'Manage AI teams', 'Drive organizational change', 'Scale AI initiatives'],
      fr: ['Diriger la transformation IA', 'Gérer des équipes IA', 'Conduire le changement organisationnel', 'Mettre à l\'échelle les initiatives IA'],
      de: ['KI-Transformation führen', 'KI-Teams managen', 'Organisatorischen Wandel vorantreiben', 'KI-Initiativen skalieren']
    },
    content: [
      {
        type: 'text',
        title: { en: 'AI Leadership & Change Management', fr: 'Leadership IA & Changement Management', de: 'KI-Leadership & Change Management' },
        content: { 
          en: 'Learn to lead AI transformation initiatives, manage cross-functional teams, and drive organizational change at scale.',
          fr: 'Apprenez à diriger des initiatives de transformation IA, gérer des équipes interfonctionnelles et conduire le changement organisationnel à grande échelle.',
          de: 'Lernen Sie, KI-Transformationsinitiativen zu führen, funktionsübergreifende Teams zu managen und organisatorischen Wandel im großen Maßstab voranzutreiben.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'AI Transformation Leadership', fr: 'Leadership Transformation IA', de: 'KI-Transformations-Leadership' },
        content: { en: 'Lead a complete AI transformation across multiple departments and teams.', fr: 'Diriger une transformation IA complète à travers plusieurs départements et équipes.', de: 'Eine vollständige KI-Transformation über mehrere Abteilungen und Teams führen.' },
        simulation: {
          id: 'sim-ai4',
          type: 'project',
          scenario: {
            en: 'You\'re leading AI transformation across 5 departments with 200+ employees. Manage resistance, train teams, and deliver measurable results in 90 days.',
            fr: 'Vous dirigez la transformation IA dans 5 départements avec 200+ employés. Gérez la résistance, formez les équipes et livrez des résultats mesurables en 90 jours.',
            de: 'Sie führen KI-Transformation in 5 Abteilungen mit 200+ Mitarbeitern. Managen Sie Widerstand, schulen Sie Teams und liefern Sie messbare Ergebnisse in 90 Tagen.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Implement phased rollout with training & support', fr: 'Implémenter déploiement progressif avec formation & support', de: 'Phasigen Rollout mit Schulung & Support implementieren' }, 
              isCorrect: true, 
              feedback: { en: 'Transformation successful! Company-wide adoption achieved.', fr: 'Transformation réussie! Adoption à l\'échelle de l\'entreprise atteinte.', de: 'Transformation erfolgreich! Unternehmensweite Adoption erreicht.' }, 
              visualFeedback: { en: '95% adoption rate - $10M annual value created.', fr: 'Taux d\'adoption 95% - valeur annuelle de 10M$ créée.', de: '95% Adoptionsrate - 10M$ jährlicher Wert geschaffen.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Force immediate company-wide implementation', fr: 'Forcer l\'implémentation immédiate à l\'échelle de l\'entreprise', de: 'Sofortige unternehmensweite Implementierung erzwingen' }, 
              isCorrect: false, 
              feedback: { en: 'Too aggressive! Resistance killed the initiative.', fr: 'Trop agressif! La résistance a tué l\'initiative.', de: 'Zu aggressiv! Widerstand hat die Initiative getötet.' }, 
              visualFeedback: { en: 'Only 30% adoption - project considered failure.', fr: 'Seulement 30% d\'adoption - projet considéré comme échec.', de: 'Nur 30% Adoption - Projekt als Fehlschlag betrachtet.' } 
            }
          ],
          explanation: {
            en: 'Successful AI transformation requires careful change management, comprehensive training, and phased implementation to overcome resistance.',
            fr: 'Une transformation IA réussie nécessite un changement management soigneux, une formation complète et une implémentation progressive pour surmonter la résistance.',
            de: 'Erfolgreiche KI-Transformation erfordert sorgfältiges Change Management, umfassende Schulung und schrittweise Implementierung, um Widerstand zu überwinden.'
          }
        }
      }
    ]
  }
]