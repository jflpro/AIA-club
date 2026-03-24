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
        title: { en: 'Business Process Automation', fr: 'Automatisation des Processus Business', de: 'Geschäftsprozess-Automatisierung' },
        content: { en: 'Design and implement AI-driven process optimization for maximum efficiency.', fr: 'Concevoir et implémenter l\'optimisation de processus pilotée par IA pour une efficacité maximale.', de: 'KI-gestützte Prozessoptimierung für maximale Effizienz entwerfen und implementieren.' },
        simulation: {
          id: 'sim-ai3',
          type: 'project',
          scenario: {
            en: 'Your company spends 500 hours monthly on manual invoice processing. Design an AI system to automate 90% of this workflow.',
            fr: 'Votre entreprise passe 500 heures par mois sur le traitement manuel des factures. Concevez un système IA pour automatiser 90% de ce workflow.',
            de: 'Ihr Unternehmen verbringt monatlich 500 Stunden mit manueller Rechnungsverarbeitung. Entwerfen Sie ein KI-System, um 90% dieses Workflows zu automatisieren.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Implement end-to-end AI automation with validation', fr: 'Implémenter l\'automatisation IA complète avec validation', de: 'End-zu-End-KI-Automatisierung mit Validierung implementieren' }, 
              isCorrect: true, 
              feedback: { en: 'Outstanding! 92% automation achieved.', fr: 'Remarquable! 92% d\'automatisation atteinte.', de: 'Herausragend! 92% Automatisierung erreicht.' }, 
              visualFeedback: { en: 'Saving 460 hours monthly - $138,000 annually.', fr: 'Économie de 460 heures mensuelles - 138 000$ annuellement.', de: 'Spart 460 Stunden monatlich - 138.000$ jährlich.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Partial automation with manual checks', fr: 'Automatisation partielle avec vérifications manuelles', de: 'Teilautomatisierung mit manuellen Überprüfungen' }, 
              isCorrect: false, 
              feedback: { en: 'Suboptimal approach!', fr: 'Approche sous-optimale!', de: 'Suboptimaler Ansatz!' }, 
              visualFeedback: { en: 'Only 60% automation - still wasting 200 hours monthly.', fr: 'Seulement 60% d\'automatisation - gaspillage de 200 heures mensuelles.', de: 'Nur 60% Automatisierung - verschwendet noch 200 Stunden monatlich.' } 
            }
          ],
          explanation: {
            en: 'End-to-end AI automation with proper validation can achieve 90%+ efficiency gains while maintaining accuracy and compliance.',
            fr: 'L\'automatisation IA complète avec validation appropriée peut atteindre 90%+ de gains d\'efficacité tout en maintenant la précision et la conformité.',
            de: 'End-zu-End-KI-Automatisierung mit ordnungsgemäßer Validierung kann 90%+ Effizienzsteigerungen erreichen, während Genauigkeit und Compliance beibehalten werden.'
          }
        }
      }
    ]
  },
  {
    id: 'matrix-week4',
    title: { en: 'AI Leadership & Transformation', fr: 'Leadership & Transformation IA', de: 'KI-Leadership & Transformation' },
    description: { 
      en: 'Become an AI leader. Master strategic implementation, team management, and drive organizational transformation.',
      fr: 'Devenez un leader IA. Maîtrisez l\'implémentation stratégique, la gestion d\'équipe et pilotez la transformation organisationnelle.',
      de: 'Werden Sie ein KI-Leader. Meistern Sie strategische Implementierung, Team-Management und treiben Sie organisationale Transformation voran.'
    },
    category: 'ai-leadership',
    difficulty: 'expert',
    estimatedTime: 200,
    objectives: {
      en: ['Lead AI initiatives', 'Manage AI teams', 'Drive transformation', 'Become AI thought leader'],
      fr: ['Diriger des initiatives IA', 'Gérer des équipes IA', 'Pilotez la transformation', 'Devenir leader de pensée IA'],
      de: ['KI-Initiativen führen', 'KI-Teams managen', 'Transformation vorantreiben', 'KI-Thought-Leader werden']
    },
    content: [
      {
        type: 'text',
        title: { en: 'AI Leadership Excellence', fr: 'Excellence en Leadership IA', de: 'KI-Leadership-Exzellenz' },
        content: { 
          en: 'Master the skills needed to lead AI initiatives, manage cross-functional teams, and drive organizational transformation at scale.',
          fr: 'Maîtrisez les compétences nécessaires pour diriger des initiatives IA, gérer des équipes interfonctionnelles et piloter la transformation organisationnelle à grande échelle.',
          de: 'Meistern Sie die Fähigkeiten, die benötigt werden, um KI-Initiativen zu führen, funktionsübergreifende Teams zu managen und organisationale Transformation im großen Maßstab voranzutreiben.'
        }
      },
      {
        type: 'simulation',
        title: { en: 'Enterprise AI Transformation', fr: 'Transformation IA d\'Entreprise', de: 'Enterprise-KI-Transformation' },
        content: { en: 'Lead a complete AI transformation across a 500-person organization.', fr: 'Dirigez une transformation IA complète dans une organisation de 500 personnes.', de: 'Führen Sie eine vollständige KI-Transformation in einer 500-Personen-Organisation.' },
        simulation: {
          id: 'sim-ai4',
          type: 'project',
          scenario: {
            en: 'You\'re appointed AI Transformation Lead for a 500-person company. Resistance is high, budget is $2M, and you need to show ROI within 6 months while changing the company culture.',
            fr: 'Vous êtes nommé Responsable Transformation IA pour une entreprise de 500 personnes. La résistance est forte, le budget est de 2M$, et vous devez montrer le ROI en 6 mois tout en changeant la culture d\'entreprise.',
            de: 'Sie werden zum KI-Transformationsleiter für ein 500-Personen-Unternehmen ernannt. Der Widerstand ist hoch, das Budget beträgt 2M$, und Sie müssen ROI innerhalb von 6 Monaten zeigen, während Sie die Unternehmenskultur ändern.'
          },
          options: [
            { 
              id: 'o1', 
              text: { en: 'Strategic phased approach with quick wins', fr: 'Approche stratégique par phases avec victoires rapides', de: 'Strategischer phasenweiser Ansatz mit schnellen Erfolgen' }, 
              isCorrect: true, 
              feedback: { en: 'Exceptional leadership!', fr: 'Leadership exceptionnel!', de: 'Außergewöhnliche Führung!' }, 
              visualFeedback: { en: '98% adoption rate - $5M annual savings achieved.', fr: 'Taux d\'adoption de 98% - économies de 5M$ annuelles atteintes.', de: '98% Adoptionsrate - 5M$ jährliche Einsparungen erreicht.' } 
            },
            { 
              id: 'o2', 
              text: { en: 'Force implementation across all departments', fr: 'Forcer l\'implémentation dans tous les départements', de: 'Implementierung in allen Abteilungen erzwingen' }, 
              isCorrect: false, 
              feedback: { en: 'Leadership failure!', fr: 'Échec de leadership!', de: 'Führungsversagen!' }, 
              visualFeedback: { en: 'Only 30% adoption - project failed, budget wasted.', fr: 'Seulement 30% d\'adoption - projet échoué, budget gaspillé.', de: 'Nur 30% Adoptionsrate - Projekt gescheitert, Budget verschwendet.' } 
            }
          ],
          explanation: {
            en: 'Successful AI transformation requires strategic change management, quick wins to build momentum, and inclusive leadership that brings people along.',
            fr: 'Une transformation IA réussie nécessite un changement de gestion stratégique, des victoires rapides pour créer de la dynamique, et un leadership inclusif qui accompagne les gens.',
            de: 'Erfolgreiche KI-Transformation erfordert strategisches Change Management, schnelle Erfolge zur Schaffung von Schwung, und integrative Führung, die Menschen mitnimmt.'
          }
        }
      }
    ]
  }
]