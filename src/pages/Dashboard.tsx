"use client";

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  Megaphone
} from 'lucide-react';
import { AnonymousStorageService } from '../services/anonymousStorage';
import VigilanceMeter from '../components/games/VigilanceMeter';
import { modules } from '../services/moduleData';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from '../components/LanguageSelector';

export default function Dashboard() {
  const { language } = useLanguage();
  const [session, setSession] = useState<any>(null);
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const currentSession = AnonymousStorageService.getCurrentSession();
    if (!currentSession) {
      navigate('/');
      return;
    }
    setSession(currentSession);
    setCompletedModules(currentSession.completedModules || []);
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

  // Les 4 certifications
  const certifications = [
    {
      id: 1,
      title: "AI FUNDAMENTAL CERTIFICATE",
      subtitle: "Week 1",
      icon: <Brain className="w-10 h-10" />,
      color: "from-blue-500 to-cyan-500",
      progress: Math.min(100, (completedModules.length / 4) * 100),
      required: 4
    },
    {
      id: 2,
      title: "AI ADVANCED CERTIFICATE",
      subtitle: "Week 2",
      icon: <Cpu className="w-10 h-10" />,
      color: "from-purple-500 to-pink-500",
      progress: Math.min(100, Math.max(0, (completedModules.length - 4) / 4) * 100),
      required: 8
    },
    {
      id: 3,
      title: "AI EXPERT CERTIFICATE",
      subtitle: "Week 3",
      icon: <Target className="w-10 h-10" />,
      color: "from-orange-500 to-red-500",
      progress: Math.min(100, Math.max(0, (completedModules.length - 8) / 4) * 100),
      required: 12
    },
    {
      id: 4,
      title: "AI MASTER CERTIFICATE",
      subtitle: "Week 4",
      icon: <Trophy className="w-10 h-10" />,
      color: "from-yellow-400 to-amber-500",
      progress: Math.min(100, Math.max(0, (completedModules.length - 12) / 3) * 100),
      required: 15
    }
  ];

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-2 rounded-lg mr-3">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-black text-gray-900">AIA CLUB <span className="text-purple-600">NOW</span></h1>
            </div>
            <nav className="flex items-center space-x-4">
              <Link to="/" className="text-sm font-bold text-gray-600 hover:text-gray-900">
                {language === 'fr' ? 'Accueil' : language === 'de' ? 'Startseite' : 'Home'}
              </Link>
              <LanguageSelector />
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Section Certifications */}
        <div className="mb-12">
          <h2 className="text-3xl font-black text-gray-900 mb-8 text-center">
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">4 Certificates</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert) => {
              const isUnlocked = completedModules.length >= cert.required - 3;
              const isComplete = completedModules.length >= cert.required;
              
              return (
                <motion.div
                  key={cert.id}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`relative p-6 rounded-3xl border-2 transition-all ${
                    isComplete
                      ? 'bg-gradient-to-br from-green-500 to-emerald-600 border-green-400 shadow-lg shadow-green-500/30'
                      : isUnlocked
                        ? 'bg-white border-purple-300 shadow-lg shadow-purple-500/20'
                        : 'bg-gray-100 border-gray-200 opacity-60'
                  }`}
                >
                  {/* Badge obtenu */}
                  {isComplete && (
                    <div className="absolute -top-3 -right-3 bg-yellow-400 rounded-full p-2 shadow-lg">
                      <Award className="w-6 h-6 text-yellow-900" />
                    </div>
                  )}
                  
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 bg-gradient-to-br ${cert.color}`}>
                    {isComplete ? <Award className="w-8 h-8 text-white" /> : cert.icon}
                  </div>
                  
                  <h3 className="text-lg font-black text-gray-900 mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-500 font-bold mb-4">
                    {cert.subtitle}
                  </p>
                  
                  {/* Progress bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        isComplete ? 'bg-green-500' : 'bg-gradient-to-r from-purple-500 to-pink-500'
                      }`}
                      style={{ width: `${cert.progress}%` }}
                    />
                  </div>
                  
                  <p className="text-xs text-gray-500">
                    {completedModules.length >= cert.required 
                      ? '✓ Certificate obtained!' 
                      : `${completedModules.length}/${cert.required} modules`}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Progression globale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">
                {language === 'fr' ? 'Votre progression' : language === 'de' ? 'Ihr Fortschritt' : 'Your Progress'}
              </h2>
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>{language === 'fr' ? 'Complétion' : language === 'de' ? 'Abschluss' : 'Completion'}</span>
                  <span>{completedModules.length}/{modules.length} modules</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${getProgressPercentage()}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{session.totalScore || 0}</div>
                  <div className="text-sm text-gray-600">
                    {language === 'fr' ? 'Score total' : language === 'de' ? 'Gesamtpunktzahl' : 'Total Score'}
                  </div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{Math.round(getProgressPercentage())}%</div>
                  <div className="text-sm text-gray-600">
                    {language === 'fr' ? 'Complétion' : language === 'de' ? 'Abschluss' : 'Completion'}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div><VigilanceMeter /></div>
        </div>

        {/* Modules Grid */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-6">
            {language === 'fr' ? 'Modules de formation' : language === 'de' ? 'Schulungsmodule' : 'Training Modules'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => {
              const isCompleted = completedModules.includes(module.id);
              return (
                <div key={module.id} className="border rounded-lg p-6 border-gray-300 hover:border-purple-400 hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-full ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'}`}>
                      {getModuleIcon(module.category)}
                    </div>
                    {isCompleted && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-2">{module.title[language]}</h3>
                  <p className="text-gray-600 text-sm mb-4">{module.description[language]}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {module.estimatedTime} {language === 'fr' ? 'min' : language === 'de' ? 'Min' : 'min'}
                    </span>
                    <span className="capitalize">{module.difficulty}</span>
                  </div>

                  <Link to={`/module/${module.id}`} className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center">
                    {isCompleted ? 
                      (language === 'fr' ? 'Revoir' : language === 'de' ? 'Wiederholen' : 'Restart') : 
                      (language === 'fr' ? 'Commencer' : language === 'de' ? 'Starten' : 'Start')
                    }
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}