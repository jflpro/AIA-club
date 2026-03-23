"use client";

import React, { useState } from 'react';
import { Skull, Send, Target, Zap, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function RedTeamWorkshop() {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [attack, setAttack] = useState({ target: '', bait: '', urgency: 'medium' });
  const [score, setScore] = useState<number | null>(null);

  const calculatePower = () => {
    // Simulation d'un score basé sur la longueur et les mots clés
    let p = 0;
    if (attack.bait.length > 50) p += 30;
    if (attack.bait.toLowerCase().includes('urgent') || attack.bait.toLowerCase().includes('immédiat')) p += 20;
    if (attack.bait.toLowerCase().includes('cliquez') || attack.bait.toLowerCase().includes('lien')) p += 20;
    if (attack.target) p += 30;
    
    setScore(Math.min(100, p));
    setStep(2);
  };

  return (
    <div className="bg-red-950/10 p-8 rounded-3xl border-2 border-red-500/20 text-white shadow-2xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-red-500/20 rounded-full">
          <Skull className="w-8 h-8 text-red-500" />
        </div>
        <div>
          <h3 className="text-2xl font-black text-red-500">{t('redteam_title')}</h3>
          <p className="text-red-300/50 text-sm font-bold uppercase tracking-widest">{t('redteam_desc')}</p>
        </div>
      </div>

      {step === 1 ? (
        <div className="space-y-6 animate-in fade-in">
          <div>
            <label className="block text-xs font-black text-red-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Target className="w-4 h-4" /> {t('redteam_target')}
            </label>
            <select 
              value={attack.target}
              onChange={(e) => setAttack({...attack, target: e.target.value})}
              className="w-full bg-slate-900 border-2 border-red-500/20 rounded-xl p-4 text-white focus:border-red-500 outline-none transition-all font-bold"
            >
              <option value="">Choisir une cible...</option>
              <option value="hr">Ressources Humaines</option>
              <option value="finance">Département Finance</option>
              <option value="it">Support Informatique</option>
              <option value="ceo">Direction Générale</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-black text-red-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4" /> {t('redteam_bait')}
            </label>
            <textarea 
              value={attack.bait}
              onChange={(e) => setAttack({...attack, bait: e.target.value})}
              placeholder="Rédigez votre message de phishing ici..."
              className="w-full bg-slate-900 border-2 border-red-500/20 rounded-xl p-5 text-white h-40 focus:border-red-500 outline-none transition-all font-medium italic"
            />
          </div>

          <button 
            onClick={calculatePower}
            disabled={!attack.target || !attack.bait}
            className="w-full bg-red-600 hover:bg-red-500 text-white font-black py-5 rounded-2xl shadow-xl shadow-red-900/40 transition-all transform active:scale-95 flex items-center justify-center gap-3 disabled:opacity-30"
          >
            <Send className="w-6 h-6" />
            {t('redteam_test')}
          </button>
        </div>
      ) : (
        <div className="text-center py-10 animate-in zoom-in">
          <div className="relative inline-block mb-8">
            <div className="text-7xl font-black text-red-500 mb-2">{score}%</div>
            <div className="text-xs font-black text-red-300 uppercase tracking-widest">Indice de Dangerosité</div>
            <div className="absolute -top-4 -right-4 bg-red-500 text-white p-2 rounded-lg animate-bounce">
              <ShieldAlert className="w-6 h-6" />
            </div>
          </div>
          
          <div className="bg-slate-900 p-6 rounded-2xl border border-red-500/20 text-left mb-8">
            <h4 className="text-red-400 font-black text-sm uppercase mb-3">Analyse de l'attaque :</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              {score! > 70 
                ? "Votre attaque est redoutable. L'utilisation de l'urgence et d'une cible précise rend ce phishing très difficile à détecter pour un employé non formé."
                : "L'attaque est un peu trop générique. Un utilisateur vigilant repérerait facilement le manque de contexte personnalisé."}
            </p>
          </div>

          <button 
            onClick={() => setStep(1)}
            className="text-red-400 font-black text-sm uppercase tracking-widest hover:text-white transition-colors"
          >
            ← Créer une nouvelle attaque
          </button>
        </div>
      )}
    </div>
  );
}