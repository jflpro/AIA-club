import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock, Users, Eye, Mail, Trophy, Clock, Target, Zap, Shield } from 'lucide-react';
import { AnonymousStorageService } from '../services/anonymousStorage';
import { modules } from '../services/moduleData';
import VigilanceMeter from '../components/games/VigilanceMeter';

export default function Dashboard() {
  const [session, setSession] = useState<any>(null);
  const [completedModules, setCompletedModules] = useState<string[]>([]);

  useEffect(() => {
    const currentSession = AnonymousStorageService.getCurrentSession();
    if (!currentSession) {
      window.location.href = '/';
      return;
    }
    setSession(currentSession);
    setCompletedModules(currentSession.completedModules || []);
  }, []);

  const getModuleIcon = (category: string) => {
    switch (category) {
      case 'phishing':
        return <Mail className="w-6 h-6" />;
      case 'social':
        return <Users className="w-6 h-6" />;
      case 'physical':
        return <Eye className="w-6 h-6" />;
      case 'final':
        return <Trophy className="w-6 h-6" />;
      default:
        return <Lock className="w-6 h-6" />;
    }
  };

  const getModuleStatus = (moduleId: string) => {
    if (completedModules.includes(moduleId)) return 'completed';
    return 'available';
  };

  const getProgressPercentage = () => {
    if (!session) return 0;
    return (completedModules.length / modules.length) * 100;
  };

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-black/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-matrix-green rounded-lg">
                <Shield className="w-6 h-6 text-black" />
              </div>
              <h1 className="text-2xl font-black text-matrix-green">Human Firewall</h1>
            </div>
            <nav className="flex items-center space-x-6">
              <Link to="/" className="text-gray-400 hover:text-white transition-colors font-medium">
                Home
              </Link>
              <div className="text-sm text-gray-500">
                Session: {session.sessionId.slice(0, 8)}...
              </div>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-white mb-4">
            Welcome to Your <span className="text-matrix-green">Training Dashboard</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Master cybersecurity with 15 interactive modules. Learn to detect phishing, social engineering, and physical threats.
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">Your Progress</h3>
              
              <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-400 mb-3">
                  <span>Overall Progress</span>
                  <span>{completedModules.length}/{modules.length} modules</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-matrix-green h-4 rounded-full transition-all duration-500"
                    style={{ width: `${getProgressPercentage()}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-gray-700 rounded-xl">
                  <div className="text-3xl font-black text-matrix-green mb-2">
                    {session.totalScore || 0}
                  </div>
                  <div className="text-sm text-gray-400 font-medium">Total Score</div>
                </div>
                <div className="text-center p-6 bg-gray-700 rounded-xl">
                  <div className="text-3xl font-black text-matrix-green mb-2">
                    {Math.round(getProgressPercentage())}%
                  </div>
                  <div className="text-sm text-gray-400 font-medium">Completion</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <VigilanceMeter />
          </div>
        </div>

        {/* What You'll Learn Section */}
        <div className="mb-12">
          <h3 className="text-3xl font-black text-white mb-8 text-center">What You'll Master</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-red-500/20 rounded-lg">
                  <Mail className="w-6 h-6 text-red-400" />
                </div>
                <h4 className="text-lg font-bold text-white">Email Security</h4>
              </div>
              <p className="text-gray-400">Detect phishing, spear phishing, and malicious attachments. Learn to identify fake emails and dangerous links.</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <Users className="w-6 h-6 text-purple-400" />
                </div>
                <h4 className="text-lg font-bold text-white">Social Engineering</h4>
              </div>
              <p className="text-gray-400">Recognize manipulation techniques, fake identities, and social pressure tactics used by attackers.</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-emerald-500/20 rounded-lg">
                  <Eye className="w-6 h-6 text-emerald-400" />
                </div>
                <h4 className="text-lg font-bold text-white">Physical Security</h4>
              </div>
              <p className="text-gray-400">Protect against shoulder surfing, tailgating, and physical intrusion attempts in the workplace.</p>
            </div>
          </div>
        </div>

        {/* Training Modules Grid */}
        <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
          <h3 className="text-2xl font-bold text-white mb-8">Training Modules</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => {
              const status = getModuleStatus(module.id);
              const isLocked = status === 'locked';
              
              return (
                <div
                  key={module.id}
                  className={`border rounded-xl p-6 transition-all ${
                    isLocked 
                      ? 'border-gray-600 bg-gray-700 opacity-60'
                      : 'border-gray-600 bg-gray-800 hover:border-matrix-green hover:shadow-lg hover:shadow-matrix-green/20 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${
                      status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                      status === 'locked' ? 'bg-gray-600 text-gray-400' :
                      'bg-matrix-green/20 text-matrix-green'
                    }`}>
                      {getModuleIcon(module.category)}
                    </div>
                    
                    {status === 'completed' && (
                      <div className="text-emerald-400">
                        <Trophy className="w-5 h-5" />
                      </div>
                    )}
                  </div>

                  <h4 className="font-bold text-white mb-2">{module.title.en}</h4>
                  <p className="text-gray-400 text-sm mb-4">{module.description.en}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {module.estimatedTime} min
                    </span>
                    <span className="capitalize">{module.difficulty}</span>
                  </div>

                  {!isLocked && (
                    <Link
                      to={`/module/${module.id}`}
                      className="w-full bg-matrix-green text-black py-3 px-4 rounded-lg font-bold hover:bg-green-400 transition-colors flex items-center justify-center gap-2"
                    >
                      {status === 'completed' ? 'Review' : 'Start'}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <div className="text-3xl font-black text-matrix-green mb-2">15</div>
            <div className="text-sm text-gray-400">Training Modules</div>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <div className="text-3xl font-black text-matrix-green mb-2">98%</div>
            <div className="text-sm text-gray-400">Success Rate</div>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <div className="text-3xl font-black text-matrix-green mb-2">100%</div>
            <div className="text-sm text-gray-400">Anonymous</div>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <div className="text-3xl font-black text-matrix-green mb-2">GDPR</div>
            <div className="text-sm text-gray-400">Compliant</div>
          </div>
        </div>
      </div>
    </div>
  )
}