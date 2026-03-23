"use client";

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Lock, 
  Users, 
  Eye, 
  Mail, 
  Trophy, 
  Clock,
  Shield,
  CheckCircle2,
  Sparkles,
  Award,
  GraduationCap,
  Brain,
  Cpu,
  Target,
  Star,
  Zap,
  Globe,
  Code,
  Palette,
  Briefcase,
  Microscope,
  Atom,
  DNA,
  Layers,
  Megaphone,
  TrendingUp,
  BarChart3,
  Zap as Lightning
} from 'lucide-react';
import { AnonymousStorageService } from '../services/anonymousStorage';
import VigilanceMeter from '../components/games/VigilanceMeter';
import { modules } from '../services/moduleData';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from '../components/LanguageSelector';
import TransformingCharacter from '../components/TransformingCharacter';

export default function Dashboard() {
  const { language } = useLanguage();
  const [session, setSession] = useState<any>(null);
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const currentSession = AnonymousStorageService.getCurrentSession();
    if (!currentSession) {
      navigate('/');
      return;
    }
    setSession(currentSession);
    setCompletedModules(currentSession.completedModules || []);
    
    // Show celebration if user just completed a module
    if (currentSession.completedModules?.length > 0) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  }, [navigate]);

  const getModuleIcon = (category: string) => {
    switch (category) {
      case 'phishing': return <Mail className="w-6 h-6" />;
      case 'social': return <Users className="w-6 h-6" />;
      case 'physical': return <Eye className="w-6 h-6" />;
      case 'final': return <Trophy className="w-6 h-6" />;
      default: return <Lock className="w-6 h-6" />;
    }
  };

  const getProgressPercentage = () => {
    if (!session) return 0;
    return (completedModules.length / modules.length) * 100;
  };

  // Les 4 certifications avec effets visuels améliorés
  const certifications = [
    {
      id: 1,
      title: "AI FUNDAMENTAL CERTIFICATE",
      subtitle: "Week 1",
      icon: <Brain className="w-10 h-10" />,
      color: "from-blue-500 to-cyan-500",
      progress: Math.min(100, (completedModules.length / 4) * 100),
      required: 4,
      description: "Master AI basics and core concepts"
    },
    {
      id: 2,
      title: "AI ADVANCED CERTIFICATE",
      subtitle: "Week 2",
      icon: <Cpu className="w-10 h-10" />,
      color: "from-purple-500 to-pink-500",
      progress: Math.min(100, Math.max(0, (completedModules.length - 4) / 4) * 100),
      required: 8,
      description: "Deep learning and neural networks"
    },
    {
      id: 3,
      title: "AI EXPERT CERTIFICATE",
      subtitle: "Week 3",
      icon: <Target className="w-10 h-10" />,
      color: "from-orange-500 to-red-500",
      progress: Math.min(100, Math.max(0, (completedModules.length - 8) / 4) * 100),
      required: 12,
      description: "Advanced AI applications"
    },
    {
      id: 4,
      title: "AI MASTER CERTIFICATE",
      subtitle: "Week 4",
      icon: <Trophy className="w-10 h-10" />,
      color: "from-yellow-400 to-amber-500",
      progress: Math.min(100, Math.max(0, (completedModules.length - 12) / 3) * 100),
      required: 15,
      description: "AI leadership and innovation"
    }
  ];

  // Stats améliorées
  const dashboardStats = [
    { 
      icon: <TrendingUp className="w-8 h-8 text-green-500" />, 
      label: "Progress", 
      value: `${Math.round(getProgressPercentage())}%`,
      color: "green"
    },
    { 
      icon: <Star className="w-8 h-8 text-yellow-500" />, 
      label: "Score", 
      value: session?.totalScore || 0,
      color: "yellow"
    },
    { 
      icon: <Award className="w-8 h-8 text-purple-500" />, 
      label: "Certificates", 
      value: completedModules.length,
      color: "purple"
    },
    { 
      icon: <Lightning className="w-8 h-8 text-blue-500" />, 
      label: "AI Level", 
      value: `${session?.vigilanceLevel || 0}%`,
      color: "blue"
    }
  ];

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      {/* Celebration Animation */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1 }}
                className="text-8xl mb-4"
              >
                🎉
              </motion.div>
              <motion.h2
                initial={{ y: 50 }}
                animate={{ y: 0 }}
                className="text-4xl font-black text-yellow-400"
              >
                Certificate Unlocked!
              </motion.h2>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header with enhanced design */}
      <header className="relative z-50 bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-4"
            >
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-3 rounded-2xl">
                <Sparkles className="w-8 h-8 text-black" />
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  AIA CLUB NOW
                </h1>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">AI Mastery Program</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-4"
            >
              <Link to="/" className="text-sm font-bold text-gray-300 hover:text-white transition-colors">
                {language === 'fr' ? 'Accueil' : language === 'de' ? 'Startseite' : 'Home'}
              </Link>
              <LanguageSelector />
            </motion.div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Enhanced Hero Section with Stats */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {dashboardStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-white/10 rounded-2xl border border-white/20 hover:border-white/40 transition-all"
              >
                <div className="flex justify-center mb-4">{stat.icon}</div>
                <div className="text-3xl font-black text-white mb-2">{stat.value}</div>
                <div className="text-sm text-gray-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Section Certifications with enhanced design */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-4xl font-black text-white mb-8 text-center"
          >
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">4 AI Certificates</span>
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => {
              const isUnlocked = completedModules.length >= cert.required - 3;
              const isComplete = completedModules.length >= cert.required;
              
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`relative p-6 rounded-3xl border-2 transition-all group ${
                    isComplete
                      ? 'bg-gradient-to-br from-green-500 to-emerald-600 border-green-400 shadow-lg shadow-green-500/30'
                      : isUnlocked
                        ? 'bg-white/10 backdrop-blur-sm border-purple-300 shadow-lg shadow-purple-500/20'
                        : 'bg-gray-800/50 border-gray-600 opacity-60'
                  }`}
                >
                  {/* Badge obtenu avec animation */}
                  {isComplete && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="absolute -top-3 -right-3 bg-yellow-400 rounded-full p-2 shadow-lg"
                    >
                      <Award className="w-6 h-6 text-yellow-900" />
                    </motion.div>
                  )}
                  
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 bg-gradient-to-br ${cert.color} group-hover:scale-110 transition-transform`}>
                    {isComplete ? <Award className="w-8 h-8 text-white" /> : cert.icon}
                  </div>
                  
                  <h3 className="text-lg font-black text-white mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-300 font-bold mb-2">
                    {cert.subtitle}
                  </p>
                  <p className="text-xs text-gray-400 mb-4">
                    {cert.description}
                  </p>
                  
                  {/* Progress bar avec effet néon */}
                  <div className="w-full bg-gray-700 rounded-full h-3 mb-3 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${cert.progress}%` }}
                      transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                      className={`h-full rounded-full transition-all duration-500 ${
                        isComplete ? 'bg-green-400 shadow-lg shadow-green-400/50' : 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-500/50'
                      }`}
                    />
                  </div>
                  
                  <p className="text-xs text-gray-400">
                    {completedModules.length >= cert.required 
                      ? '🎉 Certificate obtained!' 
                      : `${completedModules.length}/${cert.required} modules`}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Enhanced Progress Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black text-white">
                  {language === 'fr' ? 'Votre progression' : language === 'de' ? 'Ihr Fortschritt' : 'Your Progress'}
                </h2>
                <div className="text-3xl font-black text-yellow-400">
                  {Math.round(getProgressPercentage())}%
                </div>
              </div>
              
              <div className="mb-8">
                <div className="flex justify-between text-sm font-black text-gray-300 uppercase tracking-widest mb-4">
                  <span>{language === 'fr' ? 'Complétion' : language === 'de' ? 'Abschluss' : 'Completion'}</span>
                  <span className="text-yellow-400">{completedModules.length}/{modules.length} modules</span>
                </div>
                <div className="h-4 w-full bg-gray-700 rounded-full overflow-hidden p-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${getProgressPercentage()}%` }}
                    transition={{ duration: 1 }}
                    className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg shadow-yellow-400/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl border border-purple-400/30"
                >
                  <div className="text-3xl font-black text-purple-400 mb-2">{session.totalScore || 0}</div>
                  <div className="text-sm text-gray-300 font-medium">
                    {language === 'fr' ? 'Score total' : language === 'de' ? 'Gesamtpunktzahl' : 'Total Score'}
                  </div>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl border border-green-400/30"
                >
                  <div className="text-3xl font-black text-green-400 mb-2">{Math.round(getProgressPercentage())}%</div>
                  <div className="text-sm text-gray-300 font-medium">
                    {language === 'fr' ? 'Complétion' : language === 'de' ? 'Abschluss' : 'Completion'}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center justify-center"
          >
            <VigilanceMeter />
          </motion.div>
        </div>

        {/* Enhanced Modules Grid with animations */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white/10 backdrop-blur-lg rounded-3xl shadow p-8 border border-white/20"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-white">
              {language === 'fr' ? 'Modules de formation' : language === 'de' ? 'Schulungsmodule' : 'Training Modules'}
            </h2>
            <div className="flex items-center space-x-2 text-yellow-400">
              <BarChart3 className="w-5 h-5" />
              <span className="text-sm font-bold">{modules.length} Modules</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => {
              const isCompleted = completedModules.includes(module.id);
              const progress = isCompleted ? 100 : 0;
              
              return (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.05 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="border rounded-2xl p-6 bg-white/5 border-white/20 hover:border-yellow-400/50 hover:shadow-lg hover:shadow-yellow-400/20 transition-all group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-full transition-all ${
                      isCompleted ? 'bg-green-500/20 text-green-400' : 'bg-purple-500/20 text-purple-400'
                    }`}>
                      {getModuleIcon(module.category)}
                    </div>
                    {isCompleted && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                      </motion.div>
                    )}
                  </div>

                  <h3 className="font-bold text-white mb-2">{module.title[language]}</h3>
                  <p className="text-gray-300 text-sm mb-4">{module.description[language]}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {module.estimatedTime} {language === 'fr' ? 'min' : language === 'de' ? 'Min' : 'min'}
                    </span>
                    <span className="capitalize bg-white/10 px-2 py-1 rounded text-xs">{module.difficulty}</span>
                  </div>

                  {/* Mini progress bar */}
                  <div className="w-full bg-gray-700 rounded-full h-1 mb-4">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className={`h-full rounded-full ${isCompleted ? 'bg-green-400' : 'bg-gray-500'}`}
                    />
                  </div>

                  <Link 
                    to={`/module/${module.id}`} 
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center group-hover:shadow-lg"
                  >
                    {isCompleted ? 
                      (language === 'fr' ? 'Revoir' : language === 'de' ? 'Wiederholen' : 'Restart') : 
                      (language === 'fr' ? 'Commencer' : language === 'de' ? 'Starten' : 'Start')
                    }
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}