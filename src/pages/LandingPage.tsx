"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Lock, 
  ChevronRight, 
  MousePointer2, 
  ShieldAlert,
  Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AnonymousStorageService } from '../services/anonymousStorage';
import { useLanguage } from '../context/LanguageContext';

export default function LandingPage() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const { t } = useLanguage();
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    const session = AnonymousStorageService.getCurrentSession();
    if (session) {
      setStep(4);
      return;
    }

    const scheduleStep = (nextStep: number, delay: number) => {
      const timer = setTimeout(() => setStep(nextStep), delay);
      timersRef.current.push(timer);
    };

    scheduleStep(1, 500);
    scheduleStep(2, 2500);
    scheduleStep(3, 5500);
    scheduleStep(4, 8000);

    return () => clearAllTimers();
  }, []);

  const handleSkip = () => {
    clearAllTimers();
    setStep(4);
  };

  const handleStartTraining = () => {
    AnonymousStorageService.createSession();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white font-sans selection:bg-blue-500/30 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 50, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }} className="relative w-full max-w-md">
              <div className="bg-[#16161a] border border-red-500/50 rounded-2xl p-6 shadow-[0_0_50px_-12px_rgba(239,68,68,0.3)] overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-red-500 animate-pulse" />
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-500/10 rounded-xl"><Lock className="w-6 h-6 text-red-500" /></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-red-500 uppercase tracking-widest">{t('security_alert')}</span>
                    </div>
                    <h3 className="text-lg font-black text-gray-100 mb-1">{t('account_locked')}</h3>
                    <p className="text-sm text-gray-400">{t('suspicious_activity')}</p>
                  </div>
                </div>
                <motion.div animate={{ x: [0, -2, 2, -2, 0], opacity: [1, 0.8, 1] }} transition={{ repeat: Infinity, duration: 0.2 }} className="mt-4 flex items-center gap-2 text-xs font-bold text-red-400">
                  <Clock className="w-4 h-4" />
                  {t('action_required')}
                </motion.div>
              </div>
              <motion.div initial={{ x: 100, y: 100, opacity: 0 }} animate={{ x: 20, y: -20, opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }} className="absolute -bottom-10 -right-10 text-white pointer-events-none">
                <MousePointer2 className="w-10 h-10 fill-white drop-shadow-2xl" />
              </motion.div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="w-full max-w-2xl">
              <div className="bg-[#16161a] border border-gray-800 rounded-3xl shadow-2xl overflow-hidden">
                <div className="bg-[#1c1c21] p-6 border-b border-gray-800">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">M</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">Microsoft Support</span>
                        <motion.span animate={{ boxShadow: ["0 0 0px rgba(239,68,68,0)", "0 0 15px rgba(239,68,68,0.5)", "0 0 0px rgba(239,68,68,0)"] }} transition={{ repeat: Infinity, duration: 1 }} className="text-xs text-red-400 bg-red-400/10 px-2 py-0.5 rounded border border-red-400/20">
                          security-alert@microsoft-support-portal.com
                        </motion.span>
                      </div>
                    </div>
                  </div>
                  <h2 className="text-xl font-black">Urgent: Security Verification Required</h2>
                </div>
                <div className="p-8 space-y-6">
                  <p className="text-gray-400 leading-relaxed">We noticed a login attempt from an unrecognized device. For your protection, we have temporarily locked your account.</p>
                  <div className="p-6 bg-gray-900/50 rounded-2xl border border-gray-800">
                    <motion.div animate={{ scale: [1, 1.02, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="inline-block">
                      <div className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm cursor-pointer hover:bg-blue-700 transition-colors relative group">
                        Verify Account Identity
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8 text-center">
                <h3 className="text-2xl font-black text-red-500 animate-pulse">{t('would_click')}</h3>
              </motion.div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
              <div className="relative w-full max-w-3xl p-12 text-center">
                <motion.div initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ duration: 1.5, ease: "linear" }} className="absolute top-0 left-0 w-full bg-gradient-to-b from-transparent via-green-500/20 to-transparent border-b-2 border-green-500 z-10 pointer-events-none" />
                <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.5 }} className="mb-8 inline-block p-6 bg-green-500/10 rounded-full border-2 border-green-500/50">
                  <ShieldAlert className="w-20 h-20 text-green-500" />
                </motion.div>
                <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }} className="text-5xl font-black text-white mb-4 tracking-tighter">
                  {t('phishing_attack')}
                </motion.h2>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="mt-12 text-2xl font-bold text-gray-400">
                  {t('risk_critical')}
                </motion.div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-4xl">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 20 }} className="mb-12 inline-block p-4 bg-blue-600 rounded-3xl shadow-[0_0_50px_-12px_rgba(59,130,246,0.5)]">
                <Shield className="w-16 h-16 text-white" />
              </motion.div>
              <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
                YOU ARE THE <span className="text-blue-500">{t('target')}</span>.<br />
                YOU ARE THE <span className="text-green-500">{t('solution')}</span>.
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 mb-12 font-medium max-w-2xl mx-auto leading-relaxed">
                {t('tech_stops')} <br />
                <span className="text-white font-bold">{t('human_stops')}</span>
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <motion.button whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59,130,246,0.4)" }} whileTap={{ scale: 0.95 }} onClick={handleStartTraining} className="group bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl flex items-center gap-3 transition-all">
                  {t('start_training')}
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                <div className="p-6 bg-[#16161a] rounded-2xl border border-gray-800">
                  <div className="text-blue-500 font-black text-3xl mb-2">91%</div>
                  <div className="text-sm text-gray-400 font-medium">{t('stat_phishing')}</div>
                </div>
                <div className="p-6 bg-[#16161a] rounded-2xl border border-gray-800">
                  <div className="text-green-500 font-black text-3xl mb-2">100%</div>
                  <div className="text-sm text-gray-400 font-medium">{t('stat_anon')}</div>
                </div>
                <div className="p-6 bg-[#16161a] rounded-2xl border border-gray-800">
                  <div className="text-purple-500 font-black text-3xl mb-2">15+</div>
                  <div className="text-sm text-gray-400 font-medium">{t('stat_modules')}</div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {step < 4 && (
          <button onClick={handleSkip} className="fixed top-8 right-8 text-xs font-bold text-gray-600 hover:text-white transition-colors uppercase tracking-widest">
            {t('skip')}
          </button>
        )}
      </main>
    </div>
  );
}