"use client";

import React, { useEffect, useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';
import { AnonymousStorageService } from '../../services/anonymousStorage';
import { useLanguage } from '../../context/LanguageContext';

export default function VigilanceMeter() {
  const { language } = useLanguage();
  const [level, setLevel] = useState(0);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    const currentSession = AnonymousStorageService.getCurrentSession();
    if (currentSession) {
      setSession(currentSession);
      setLevel(currentSession.vigilanceLevel || 0);
    }
  }, []);

  const getLevelColor = () => {
    if (level >= 80) return 'text-emerald-600';
    if (level >= 40) return 'text-amber-600';
    return 'text-rose-600';
  };

  const getLevelIcon = () => {
    if (level >= 80) return <CheckCircle className="w-8 h-8 text-emerald-600" />;
    if (level >= 40) return <Shield className="w-8 h-8 text-amber-600" />;
    return <ShieldAlert className="w-8 h-8 text-rose-600" />;
  };

  const getLevelText = () => {
    if (level >= 80) return 'AI Master';
    if (level >= 40) return 'AI Intermediate';
    return 'AI Novice';
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-gray-900">AI Vigilance</h3>
          {getLevelIcon()}
        </div>
        
        <div className="mb-8">
          <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
            <span>Novice</span>
            <span className={getLevelColor()}>{getLevelText()}</span>
            <span>Master</span>
          </div>
          
          <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden p-1">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ease-out ${
                level >= 80 ? 'bg-emerald-500' : 
                level >= 40 ? 'bg-amber-500' : 'bg-rose-500'
              }`}
              style={{ width: `${level}%` }}
            />
          </div>
        </div>
      </div>

      <div className="text-center">
        <div className={`text-6xl font-black mb-2 ${getLevelColor()}`}>
          {level}%
        </div>
        <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">AI Level</p>
      </div>

      {session && (
        <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Modules</p>
            <p className="text-xl font-black text-gray-900">{session.completedModules?.length || 0}/15</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Score</p>
            <p className="text-xl font-black text-gray-900">{session.totalScore || 0}</p>
          </div>
        </div>
      )}
    </div>
  );
}