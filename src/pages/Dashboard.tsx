import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Target, TrendingUp, Calendar, BookOpen, Briefcase, Zap, Star, CheckCircle, Play, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnonymousStorageService } from '../services/anonymousStorage';
import { modules } from '../services/moduleData';
import VigilanceMeter from '../components/games/VigilanceMeter';

export default function Dashboard() {
  const [session, setSession] = useState<any>(null);
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [currentWeek, setCurrentWeek] = useState(1);

  useEffect(() => {
    const currentSession = AnonymousStorageService.getCurrentSession();
    if (!currentSession) {
      window.location.href = '/';
      return;
    }
    setSession(currentSession);
    setCompletedModules(currentSession.completedModules || []);
    
    // Calculer la semaine actuelle basée sur la date de début
    const startDate = new Date(currentSession.startTime);
    const now = new Date();
    const weeksDiff = Math.floor((now.getTime() - startDate.getTime()) / (7 * 24 * 60 * 60 * 1000)) + 1;
    setCurrentWeek(Math.min(weeksDiff, 4));
  }, []);

  const getModuleStatus = (moduleId: string) => {
    if (completedModules.includes(moduleId)) return 'completed';
    return 'available';
  };

  const getProgressPercentage = () => {
    if (!session) return 0;
    return (completedModules.length / modules.length) * 100;
  };

  // Certificats hebdomadaires
  const certificates = [
    {
      week: 1,
      title: "Certificat IA Fundamentals",
      skills: ["Prompt Engineering", "Automation Basics", "AI Tools Mastery"],
      instructor: "Dr. Sarah Chen - Ex-Google AI",
      project: "Chatbot intelligent pour le service client"
    },
    {
      week: 2,
      title: "Certificat Advanced AI Applications",
      skills: ["Machine Learning", "Data Analysis", "API Integration"],
      instructor: "Marc Rodriguez - Former OpenAI Engineer",
      project: "Système de recommandation personnalisé"
    },
    {
      week: 3,
      title: "Certificat AI Business Strategy",
      skills: ["Business Intelligence", "Process Optimization", "ROI Analysis"],
      instructor: "Lisa Thompson - McKinsey AI Consultant",
      project: "Automatisation complète d'un workflow métier"
    },
    {
      week: 4,
      title: "Certificat Expert IA & Transformation",
      skills: ["AI Leadership", "Strategic Implementation", "Team Management"],
      instructor: "James Wilson - Former Microsoft AI Director",
      project: "Transformation IA complète d'une entreprise"
    }
  ];

  // Projets réalisés par les alumni
  const alumniProjects = [
    {
      name: "Marie Laurent",
      role: "Marketing Manager → AI Strategist",
      project: "IA pour campagnes marketing +300% ROI",
      salary: "45k€ → 95k€",
      company: "LVMH"
    },
    {
      name: "Alexandre Dubois",
      role: "Developer → AI Engineer",
      project: "Système de prédiction maintenance industrielle",
      salary: "55k€ → 120k€",
      company: "Tesla"
    },
    {
      name: "Sophie Martin",
      role: "Consultant → AI Transformation Lead",
      project: "Automatisation processus RH 2000+ employés",
      salary: "50k€ → 110k€",
      company: "Accenture"
    }
  ];

  // Compétences réelles acquises
  const realSkills = [
    "Automatiser 80% de vos tâches quotidiennes",
    "Créer des applications IA sans coder",
    "Analyser des données complexes en minutes",
    "Intégrer l'IA dans n'importe quel workflow",
    "Développer des solutions innovantes",
    "Devenir leader en transformation digitale"
  ];

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header Matrix */}
      <header className="bg-black/90 backdrop-blur-sm border-b border-matrix-green/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-matrix-green rounded-lg animate-pulse">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <h1 className="text-2xl font-black text-matrix-green">MATRIX AI ACADEMY</h1>
            </div>
            <nav className="flex items-center space-x-6">
              <Link to="/" className="text-gray-400 hover:text-matrix-green transition-colors font-medium">
                ← Retour Matrix
              </Link>
              <div className="text-sm text-matrix-green font-bold">
                Semaine {currentWeek}/4
              </div>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
              BOOST YOUR CAREER 
              <span className="text-matrix-green"> x100</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Devenez un expert IA en 4 semaines. Certificats reconnus, professeurs du top niveau mondial, 
              projets réels, communauté motivée. Votre transformation commence maintenant.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="bg-matrix-green/20 border border-matrix-green/30 rounded-full px-6 py-3">
              <span className="text-matrix-green font-bold">4 Certificats Officiels</span>
            </div>
            <div className="bg-blue-500/20 border border-blue-500/30 rounded-full px-6 py-3">
              <span className="text-blue-400 font-bold">Experts Silicon Valley</span>
            </div>
            <div className="bg-purple-500/20 border border-purple-500/30 rounded-full px-6 py-3">
              <span className="text-purple-400 font-bold">Projets Réels</span>
            </div>
            <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-full px-6 py-3">
              <span className="text-emerald-400 font-bold">+10k Alumni</span>
            </div>
          </div>
        </div>

        {/* Certificats Hebdomadaires */}
        <div className="mb-16">
          <h3 className="text-3xl font-black text-white mb-8 text-center flex items-center justify-center gap-3">
            <Award className="w-8 h-8 text-matrix-green" />
            Vos 4 Certificats Officiels
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.week}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gray-800 rounded-2xl p-6 border-2 ${
                  currentWeek >= cert.week 
                    ? 'border-matrix-green shadow-lg shadow-matrix-green/20' 
                    : 'border-gray-600 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-matrix-green uppercase tracking-wider">
                    Semaine {cert.week}
                  </span>
                  {currentWeek >= cert.week && <CheckCircle className="w-5 h-5 text-matrix-green" />}
                </div>
                
                <h4 className="text-lg font-black text-white mb-3">{cert.title}</h4>
                
                <div className="space-y-2 mb-4">
                  {cert.skills.map((skill, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <Star className="w-4 h-4 text-matrix-green" />
                      {skill}
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-gray-600 pt-4">
                  <p className="text-xs text-gray-400 mb-1">Formateur:</p>
                  <p className="text-sm font-bold text-white">{cert.instructor}</p>
                </div>
                
                <div className="border-t border-gray-600 pt-4 mt-4">
                  <p className="text-xs text-gray-400 mb-1">Projet réalisé:</p>
                  <p className="text-sm text-matrix-green font-medium">{cert.project}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progression Actuelle */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Target className="w-6 h-6 text-matrix-green" />
                Votre Progression Matrix
              </h3>
              
              <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-400 mb-3">
                  <span>Avancement Global</span>
                  <span>{completedModules.length}/{modules.length} modules</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-matrix-green h-4 rounded-full transition-all duration-300"
                    style={{ width: `${getProgressPercentage()}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-gray-700 rounded-xl">
                  <div className="text-2xl font-bold text-matrix-green mb-2">
                    {session.totalScore || 0}
                  </div>
                  <div className="text-sm text-gray-400 font-medium">Score Matrix</div>
                </div>
                <div className="text-center p-6 bg-gray-700 rounded-xl">
                  <div className="text-2xl font-bold text-matrix-green mb-2">
                    {Math.round(getProgressPercentage())}%
                  </div>
                  <div className="text-sm text-gray-400 font-medium">Complétion</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <VigilanceMeter />
          </div>
        </div>

        {/* Compétences Réelles Acquises */}
        <div className="mb-16">
          <h3 className="text-3xl font-black text-white mb-8 text-center flex items-center justify-center gap-3">
            <BookOpen className="w-8 h-8 text-matrix-green" />
            Compétences Réelles Acquises
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {realSkills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex items-center gap-4"
              >
                <div className="p-3 bg-matrix-green/20 rounded-lg">
                  <Zap className="w-6 h-6 text-matrix-green" />
                </div>
                <p className="text-white font-medium">{skill}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Projets Alumni & Résultats */}
        <div className="mb-16">
          <h3 className="text-3xl font-black text-white mb-8 text-center flex items-center justify-center gap-3">
            <TrendingUp className="w-8 h-8 text-matrix-green" />
            Résultats de Nos Alumni
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {alumniProjects.map((alumni, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl border border-gray-600"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-matrix-green rounded-full flex items-center justify-center text-black font-black">
                    {alumni.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{alumni.name}</h4>
                    <p className="text-sm text-gray-400">{alumni.role}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Projet réalisé:</p>
                    <p className="text-sm text-matrix-green font-medium">{alumni.project}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Évolution salaire:</p>
                    <p className="text-lg font-black text-emerald-400">{alumni.salary}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Entreprise:</p>
                    <p className="text-sm text-white font-bold">{alumni.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Communauté & Échanges */}
        <div className="mb-16">
          <h3 className="text-3xl font-black text-white mb-8 text-center flex items-center justify-center gap-3">
            <Users className="w-8 h-8 text-matrix-green" />
            Communauté d'Élite
          </h3>
          
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-black text-matrix-green mb-2">10,000+</div>
                <p className="text-gray-400">Membres Actifs</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-matrix-green mb-2">50+</div>
                <p className="text-gray-400">Pays Représentés</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-matrix-green mb-2">24/7</div>
                <p className="text-gray-400">Support & Échanges</p>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-gray-700 rounded-xl">
              <p className="text-white text-center leading-relaxed">
                "Rejoignez une communauté de professionnels motivés, partagez vos projets, 
                obtenez des feedbacks d'experts, et créez des opportunités de carrière exceptionnelles."
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action Final */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-matrix-green to-emerald-500 p-8 rounded-3xl text-black"
          >
            <h3 className="text-3xl font-black mb-4">Prêt à Transformer Votre Carrière ?</h3>
            <p className="text-lg mb-6 opacity-90">
              Rejoignez la Matrix AI Academy et devenez l'expert IA que les entreprises recherchent.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-bold">
              <span className="bg-black/20 px-4 py-2 rounded-full">✓ Certificats Reconnus</span>
              <span className="bg-black/20 px-4 py-2 rounded-full">✓ Professeurs Experts</span>
              <span className="bg-black/20 px-4 py-2 rounded-full">✓ Projets Réels</span>
              <span className="bg-black/20 px-4 py-2 rounded-full">✓ Communauté Elite</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}