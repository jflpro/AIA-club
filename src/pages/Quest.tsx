"use client";

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Trophy, Skull, Phone, MessageSquare, Sparkles, Map, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import VishingSimulator from '../components/games/VishingSimulator';
import RedTeamWorkshop from '../components/games/RedTeamWorkshop';
import SocialEngineeringChat from '../components/games/SocialEngineeringChat';

export default function Quest() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'vishing' | 'redteam' | 'chat'>('vishing');
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  // Effet de particules flottantes
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 10 + Math.random() * 10
  }));

  const tabVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -20, scale: 0.95 }
  };

  const runeSymbols = ['ᚱ', 'ᚢ', 'ᚾ', 'ᛖ', 'ᛋ', 'ᛏ', 'ᚨ', 'ᚱ'];

  return (
    <div className="min-h-screen bg-[#050507] text-white selection:bg-blue-500/30 overflow-hidden">
      {/* Background animé avec particules */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,#1e1b4b_0%,#050507_100%)] opacity-50 pointer-events-none" />
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzMyIgb3BhY2l0eT0iMC4zIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20 pointer-events-none" />
      
      {/* Particules flottantes */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="fixed w-1 h-1 bg-yellow-400 rounded-full animate-float pointer-events-none"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`
          }}
        />
      ))}

      {/* Runes animées dans les coins */}
      <div className="fixed top-10 left-10 opacity-20 pointer-events-none">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="text-6xl text-yellow-400 font-black"
        >
          {runeSymbols[0]}
        </motion.div>
      </div>
      <div className="fixed bottom-10 right-10 opacity-20 pointer-events-none">
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="text-6xl text-purple-400 font-black"
        >
          {runeSymbols[4]}
        </motion.div>
      </div>

      <header className="relative z-10 border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-6">
              <Link to="/dashboard" className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                <ArrowLeft className="w-6 h-6 text-gray-400" />
              </Link>
              <div className="flex items-center gap-3">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="bg-yellow-400 p-2 rounded-lg"
                >
                  <Shield className="w-6 h-6 text-indigo-950" />
                </motion.div>
                <h1 className="text-2xl font-black tracking-tighter uppercase italic">
                  {t('lord_rank')}
                </h1>
              </div>
            </div>
            <motion.div 
              animate={{ boxShadow: ["0 0 0px rgba(234,179,8,0)", "0 0 20px rgba(234,179,8,0.3)", "0 0 0px rgba(234,179,8,0)"] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="hidden md:flex items-center gap-2 bg-yellow-400/10 text-yellow-400 px-4 py-2 rounded-full border border-yellow-400/20"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">Quête Active</span>
            </motion.div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 py-12">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-none"
          >
            LA QUÊTE DU <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              SAINT FIREWALL
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-gray-400 text-xl max-w-2xl mx-auto font-medium"
          >
            Trois épreuves pour prouver votre valeur. Maîtrisez l'ouïe, la parole et la ruse.
          </motion.p>
        </div>

        {/* Mini-map de progression avec runes */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-12 p-8 bg-slate-800/50 rounded-3xl border border-white/10 backdrop-blur-sm"
        >
          <h3 className="text-lg font-black mb-6 flex items-center gap-3">
            <Map className="w-5 h-5 text-yellow-400" />
            Carte de la Quête
          </h3>
          <div className="grid grid-cols-3 gap-6">
            {[
              { key: 'vishing', icon: '📞', name: 'Vishing', color: 'blue' },
              { key: 'chat', icon: '💬', name: 'Social', color: 'indigo' },
              { key: 'redteam', icon: '💀', name: 'RedTeam', color: 'red' }
            ].map((step, i) => (
              <motion.div 
                key={step.key}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`text-center p-6 rounded-2xl border-2 transition-all cursor-pointer group ${
                  activeTab === step.key 
                    ? `border-${step.color}-400 bg-${step.color}-400/10 shadow-lg shadow-${step.color}-400/20` 
                    : 'border-white/20 bg-white/5 hover:border-white/40'
                }`}
                onClick={() => setActiveTab(step.key as any)}
              >
                <motion.div 
                  animate={{ rotate: activeTab === step.key ? [0, 10, -10, 0] : 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl mb-3 group-hover:scale-110 transition-transform"
                >
                  {step.icon}
                </motion.div>
                <div className="text-xs font-black uppercase tracking-widest">{step.name}</div>
                {completedSteps.includes(step.key) && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mt-2 text-green-400"
                  >
                    <CheckCircle className="w-5 h-5 mx-auto" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Navigation Tabs avec effets de lueur */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { key: 'vishing', icon: Phone, name: 'Vishing', color: 'blue' },
            { key: 'chat', icon: MessageSquare, name: 'Social Chat', color: 'indigo' },
            { key: 'redteam', icon: Skull, name: 'Red Team', color: 'red' }
          ].map((tab) => (
            <motion.button
              key={tab.key}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.key as any)}
              className={`relative group px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all flex items-center gap-3 border-2 overflow-hidden ${
                activeTab === tab.key 
                  ? `bg-${tab.color}-600 border-${tab.color}-400 text-white shadow-lg shadow-${tab.color}-900/40` 
                  : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/20'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-r from-${tab.color}-400 to-${tab.color}-600 opacity-0 group-hover:opacity-20 transition-opacity`} />
              <tab.icon className="w-5 h-5 relative z-10" />
              <span className="relative z-10">{tab.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Game Content avec transitions fluides */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="animate-in fade-in slide-in-from-bottom-8 duration-700"
          >
            {activeTab === 'vishing' && <VishingSimulator />}
            {activeTab === 'chat' && <SocialEngineeringChat />}
            {activeTab === 'redteam' && <RedTeamWorkshop />}
          </motion.div>
        </AnimatePresence>

        {/* Footer Info avec animation */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-20 p-8 bg-white/5 rounded-3xl border border-white/10 text-center backdrop-blur-sm"
        >
          <motion.div 
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="inline-block p-4 bg-yellow-400/10 rounded-2xl mb-4"
          >
            <Trophy className="w-8 h-8 text-yellow-400" />
          </motion.div>
          <h4 className="text-xl font-black mb-2">Récompense de Quête</h4>
          <p className="text-gray-500 font-medium">
            Complétez les trois épreuves pour débloquer le badge exclusif <br />
            <span className="text-white font-bold">"The Lord of Firewall"</span> sur votre profil.
          </p>
        </motion.div>
      </main>
    </div>
  );
}