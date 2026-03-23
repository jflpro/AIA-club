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
  Sparkles
} from 'lucide-react';
import { AnonymousStorageService } from '../services/anonymousStorage';
import VigilanceMeter from '../components/games/VigilanceMeter';
import { modules } from '../services/moduleData';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from '../components/LanguageSelector';

export default function Dashboard() {
  const { t, language } = useLanguage();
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

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="bg-blue-600 p-2 rounded-lg mr-3">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Human Firewall</h1>
            </div>
            <nav className="flex items-center space-x-4">
              <Link to="/" className="text-sm font-bold text-gray-600 hover:text-gray-900">
                {t('home')}
              </Link>
              <LanguageSelector />
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Quest Section */}
        <div className="mb-12 p-8 bg-gradient-to-r from-indigo-900 via-blue-900 to-indigo-900 rounded-3xl shadow-2xl border-4 border-blue-400/30 relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-4">
                <Sparkles className="w-3 h-3" />
                Mode Légendaire
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">
                {t('quest_title')} 🛡️
              </h2>
              <p className="text-blue-200 font-medium max-w-md">
                {t('quest_desc')}
              </p>
            </div>
            <Link 
              to="/quest" 
              className="bg-yellow-400 hover:bg-yellow-300 text-indigo-950 px-8 py-4 rounded-2xl font-black text-xl shadow-lg hover:shadow-yellow-400/50 transition-all transform hover:scale-105 flex items-center gap-3 whitespace-nowrap"
            >
              <Trophy className="w-6 h-6" />
              {t('quest_button')}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">{t('progress')}</h2>
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>{t('completion')}</span>
                  <span>{completedModules.length}/{modules.length} modules</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${getProgressPercentage()}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{session.totalScore || 0}</div>
                  <div className="text-sm text-gray-600">{t('score')}</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{Math.round(getProgressPercentage())}%</div>
                  <div className="text-sm text-gray-600">{t('completion')}</div>
                </div>
              </div>
            </div>
          </div>
          <div><VigilanceMeter /></div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-6">{t('modules')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => {
              const isCompleted = completedModules.includes(module.id);
              return (
                <div key={module.id} className="border rounded-lg p-6 border-gray-300 hover:border-blue-400 hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-full ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                      {getModuleIcon(module.category)}
                    </div>
                    {isCompleted && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{module.title[language]}</h3>
                  <p className="text-gray-600 text-sm mb-4">{module.description[language]}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center"><Clock className="w-4 h-4 mr-1" />{module.estimatedTime} {t('min')}</span>
                    <span className="capitalize">{module.difficulty}</span>
                  </div>
                  <Link to={`/module/${module.id}`} className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center">
                    {isCompleted ? t('restart') : t('start')}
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