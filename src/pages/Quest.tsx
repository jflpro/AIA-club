"use client";

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Trophy, Skull, Phone, MessageSquare, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import VishingSimulator from '../components/games/VishingSimulator';
import RedTeamWorkshop from '../components/games/RedTeamWorkshop';
import SocialEngineeringChat from '../components/games/SocialEngineeringChat';

export default function Quest() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'vishing' | 'redteam' | 'chat'>('vishing');

  return (
    <div className="min-h-screen bg-[#050507] text-white selection:bg-blue-500/30">
      {/* Background FX */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,#1e1b4b_0%,#050507_100%)] opacity-50 pointer-events-none" />
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />

      <header className="relative z-10 border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-6">
              <Link to="/dashboard" className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                <ArrowLeft className="w-6 h-6 text-gray-400" />
              </Link>
              <div className="flex items-center gap-3">
                <div className="bg-yellow-400 p-2 rounded-lg">
                  <Shield className="w-6 h-6 text-indigo-950" />
                </div>
                <h1 className="text-2xl font-black tracking-tighter uppercase italic">
                  {t('lord_rank')}
                </h1>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 bg-yellow-400/10 text-yellow-400 px-4 py-2 rounded-full border border-yellow-400/20">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">Quête Active</span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 py-12">
        
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-none">
            LA QUÊTE DU <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              SAINT FIREWALL
            </span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-medium">
            Trois épreuves pour prouver votre valeur. Maîtrisez l'ouïe, la parole et la ruse.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button 
            onClick={() => setActiveTab('vishing')}
            className={`px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all flex items-center gap-3 border-2 ${
              activeTab === 'vishing' 
                ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-900/40' 
                : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/20'
            }`}
          >
            <Phone className="w-5 h-5" />
            Vishing
          </button>
          <button 
            onClick={() => setActiveTab('chat')}
            className={`px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all flex items-center gap-3 border-2 ${
              activeTab === 'chat' 
                ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-900/40' 
                : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/20'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            Social Chat
          </button>
          <button 
            onClick={() => setActiveTab('redteam')}
            className={`px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all flex items-center gap-3 border-2 ${
              activeTab === 'redteam' 
                ? 'bg-red-600 border-red-400 text-white shadow-lg shadow-red-900/40' 
                : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/20'
            }`}
          >
            <Skull className="w-5 h-5" />
            Red Team
          </button>
        </div>

        {/* Game Content */}
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          {activeTab === 'vishing' && <VishingSimulator />}
          {activeTab === 'chat' && <SocialEngineeringChat />}
          {activeTab === 'redteam' && <RedTeamWorkshop />}
        </div>

        {/* Footer Info */}
        <div className="mt-20 p-8 bg-white/5 rounded-3xl border border-white/10 text-center">
          <div className="inline-block p-4 bg-yellow-400/10 rounded-2xl mb-4">
            <Trophy className="w-8 h-8 text-yellow-400" />
          </div>
          <h4 className="text-xl font-black mb-2">Récompense de Quête</h4>
          <p className="text-gray-500 font-medium">
            Complétez les trois épreuves pour débloquer le badge exclusif <br />
            <span className="text-white font-bold">"The Lord of Firewall"</span> sur votre profil.
          </p>
        </div>
      </main>
    </div>
  );
}