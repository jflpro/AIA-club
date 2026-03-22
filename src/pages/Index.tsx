"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  AlertTriangle, 
  Mail, 
  Lock, 
  ChevronRight, 
  MousePointer2, 
  CheckCircle2,
  ShieldAlert,
  Clock,
  Download,
  Eye,
  Github,
  Linkedin,
  MapPin,
  Phone,
  Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const [step, setStep] = useState(0);
  const [showCV, setShowCV] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 500),   // 0-2s: Hook
      setTimeout(() => setStep(2), 2500),  // 2-5s: Tension
      setTimeout(() => setStep(3), 5500),  // 5-7s: Reveal
      setTimeout(() => setStep(4), 8000),  // 7-10s: Solution
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleStartTraining = () => {
    navigate('/dashboard');
  };

  const handleDownloadCV = () => {
    window.open('/cv/jean-francois-langlois-cv.pdf', '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white font-sans selection:bg-blue-500/30 overflow-hidden">
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* CV Preview Button */}
      <motion.button
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        onClick={() => setShowCV(!showCV)}
        className="fixed top-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg"
      >
        <Eye className="w-4 h-4" />
        {showCV ? 'Masquer CV' : 'Voir CV'}
      </motion.button>

      {/* CV Overlay */}
      <AnimatePresence>
        {showCV && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setShowCV(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-[#16161a] border border-gray-800 rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">Jean-Francois Langlois</h2>
                  <p className="text-blue-400 font-bold">Junior Backend / System Administrator</p>
                  <p className="text-gray-400 text-sm">Focus Microservices & IT Security</p>
                </div>
                <button
                  onClick={() => setShowCV(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Shield className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-300">
                    <MapPin className="w-4 h-4 text-blue-400" />
                    <span>Berlin, Germany</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Mail className="w-4 h-4 text-blue-400" />
                    <span>jf.langlois@proton.me</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Phone className="w-4 h-4 text-blue-400" />
                    <span>+49 176 8061 2861</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Github className="w-4 h-4 text-blue-400" />
                    <span>github.com/jflpro</span>
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="text-lg font-black text-white mb-3">Technical Skills</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-bold text-blue-400 mb-1">Backend & Programming</p>
                      <p className="text-gray-300">Python, SQL, REST APIs, n8n</p>
                    </div>
                    <div>
                      <p className="font-bold text-blue-400 mb-1">Systems & Infrastructure</p>
                      <p className="text-gray-300">Linux, Nginx, Active Directory</p>
                    </div>
                    <div>
                      <p className="font-bold text-blue-400 mb-1">Security</p>
                      <p className="text-gray-300">Wazuh, Snort, Wireshark, Nmap</p>
                    </div>
                    <div>
                      <p className="font-bold text-blue-400 mb-1">DevOps</p>
                      <p className="text-gray-300">Docker, Ansible, CI/CD</p>
                    </div>
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <h3 className="text-lg font-black text-white mb-3">Key Projects</h3>
                  <div className="space-y-3">
                    <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-800">
                      <h4 className="font-bold text-white mb-1">GroceryMate</h4>
                      <p className="text-gray-400 text-sm">Full-stack infrastructure project with security monitoring and automation</p>
                    </div>
                    <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-800">
                      <h4 className="font-bold text-white mb-1">n8n-job-agent</h4>
                      <p className="text-gray-400 text-sm">AI & automation project with workflow orchestration</p>
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h3 className="text-lg font-black text-white mb-3">Education</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white font-bold">Digital Career Institute, Berlin</span>
                      <span className="text-gray-400">2025-2026</span>
                    </div>
                    <p className="text-gray-300">System Administration & Cybersecurity</p>
                  </div>
                </div>

                {/* Download Button */}
                <button
                  onClick={handleDownloadCV}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <Download className="w-5 h-5" />
                  Télécharger CV Complet
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        
        <AnimatePresence mode="wait">
          {/* STEP 1: THE HOOK (0-2s) */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="relative w-full max-w-md"
            >
              <div className="bg-[#16161a] border border-red-500/50 rounded-2xl p-6 shadow-[0_0_50px_-12px_rgba(239,68,68,0.3)] overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-red-500 animate-pulse" />
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-500/10 rounded-xl">
                    <Lock className="w-6 h-6 text-red-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Security Alert</span>
                      <span className="text-[10px] text-gray-500">Just now</span>
                    </div>
                    <h3 className="text-lg font-black text-gray-100 mb-1">Your account has been locked</h3>
                    <p className="text-sm text-gray-400">Suspicious activity detected. Verify your identity immediately to avoid permanent suspension.</p>
                  </div>
                </div>
                
                <motion.div 
                  animate={{ x: [0, -2, 2, -2, 0], opacity: [1, 0.8, 1] }}
                  transition={{ repeat: Infinity, duration: 0.2 }}
                  className="mt-4 flex items-center gap-2 text-xs font-bold text-red-400"
                >
                  <Clock className="w-4 h-4" />
                  ACTION REQUIRED WITHIN 2 HOURS
                </motion.div>
              </div>

              <motion.div
                initial={{ x: 100, y: 100, opacity: 0 }}
                animate={{ x: 20, y: -20, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="absolute -bottom-10 -right-10 text-white pointer-events-none"
              >
                <MousePointer2 className="w-10 h-10 fill-white drop-shadow-2xl" />
              </motion.div>
            </motion.div>
          )}

          {/* STEP 2: THE TENSION (2-5s) */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-2xl"
            >
              <div className="bg-[#16161a] border border-gray-800 rounded-3xl shadow-2xl overflow-hidden">
                {/* Email Header */}
                <div className="bg-[#1c1c21] p-6 border-b border-gray-800">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">M</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">Microsoft Support</span>
                        <motion.span 
                          animate={{ boxShadow: ["0 0 0px rgba(239,68,68,0)", "0 0 15px rgba(239,68,68,0.5)", "0 0 0px rgba(239,68,68,0)"] }}
                          transition={{ repeat: Infinity, duration: 1 }}
                          className="text-xs text-red-400 bg-red-400/10 px-2 py-0.5 rounded border border-red-400/20"
                        >
                          security-alert@microsoft-support-portal.com
                        </motion.span>
                      </div>
                      <div className="text-xs text-gray-500">To: user@company.com</div>
                    </div>
                  </div>
                  <h2 className="text-xl font-black">Urgent: Security Verification Required</h2>
                </div>

                {/* Email Body */}
                <div className="p-8 space-y-6">
                  <p className="text-gray-400 leading-relaxed">
                    We noticed a login attempt from an unrecognized device in <span className="text-white font-bold">Moscow, RU</span>. 
                    For your protection, we have temporarily locked your account.
                  </p>
                  
                  <div className="p-6 bg-gray-900/50 rounded-2xl border border-gray-800">
                    <p className="text-sm text-gray-400 mb-4">To restore access, please click the button below and follow the instructions:</p>
                    <motion.div
                      animate={{ scale: [1, 1.02, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="inline-block"
                    >
                      <div className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm cursor-pointer hover:bg-blue-700 transition-colors relative group">
                        Verify Account Identity
                        <div className="absolute -bottom-8 left-0 text-[10px] text-red-400 opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                          Link: http://bit.ly/secure-login-3921
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  <p className="text-xs text-gray-500 italic">
                    If you do not complete this verification within 2 hours, your account will be permanently deleted to protect your data.
                  </p>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 text-center"
              >
                <h3 className="text-2xl font-black text-red-500 animate-pulse">WOULD YOU CLICK?</h3>
              </motion.div>
            </motion.div>
          )}

          {/* STEP 3: THE REVEAL (5-7s) */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            >
              <div className="relative w-full max-w-3xl p-12 text-center">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: '100%' }}
                  transition={{ duration: 1.5, ease: "linear" }}
                  className="absolute top-0 left-0 w-full bg-gradient-to-b from-transparent via-green-500/20 to-transparent border-b-2 border-green-500 z-10 pointer-events-none"
                />

                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mb-8 inline-block p-6 bg-green-500/10 rounded-full border-2 border-green-500/50"
                >
                  <ShieldAlert className="w-20 h-20 text-green-500" />
                </motion.div>

                <motion.h2 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-5xl font-black text-white mb-4 tracking-tighter"
                >
                  THIS WAS A <span className="text-green-500">PHISHING</span> ATTACK.
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="flex flex-wrap justify-center gap-4 mt-8"
                >
                  {['Fake Domain', 'Artificial Urgency', 'Hidden Link', 'Suspicious Sender'].map((flag, i) => (
                    <span key={i} className="px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-xs font-bold text-green-400">
                      🚩 {flag}
                    </span>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="mt-12 text-2xl font-bold text-gray-400"
                >
                  Risk Level: <span className="text-red-500">CRITICAL</span>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* STEP 4: THE SOLUTION (7-10s) */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="mb-12 inline-block p-4 bg-blue-600 rounded-3xl shadow-[0_0_50px_-12px_rgba(59,130,246,0.5)]"
              >
                <Shield className="w-16 h-16 text-white" />
              </motion.div>

              <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
                YOU ARE THE <span className="text-blue-500">TARGET</span>.<br />
                YOU ARE THE <span className="text-green-500">SOLUTION</span>.
              </h1>

              <p className="text-xl md:text-2xl text-gray-400 mb-12 font-medium max-w-2xl mx-auto leading-relaxed">
                Technology stops 90% of attacks. <br />
                <span className="text-white font-bold">Human Firewall</span> stops the rest.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleStartTraining}
                  className="group bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl flex items-center gap-3 transition-all"
                >
                  Start Training
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
              >
                <div className="p-6 bg-[#16161a] rounded-2xl border border-gray-800">
                  <div className="text-blue-500 font-black text-3xl mb-2">91%</div>
                  <div className="text-sm text-gray-400 font-medium">Of cyber attacks start with a phishing email.</div>
                </div>
                <div className="p-6 bg-[#16161a] rounded-2xl border border-gray-800">
                  <div className="text-green-500 font-black text-3xl mb-2">100%</div>
                  <div className="text-sm text-gray-400 font-medium">Anonymity guaranteed. GDPR compliant training.</div>
                </div>
                <div className="p-6 bg-[#16161a] rounded-2xl border border-gray-800">
                  <div className="text-purple-500 font-black text-3xl mb-2">15+</div>
                  <div className="text-sm text-gray-400 font-medium">Interactive modules for real-world defense.</div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Progress Indicator */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i} 
              className={`h-1 rounded-full transition-all duration-500 ${step >= i ? 'w-8 bg-blue-500' : 'w-2 bg-gray-800'}`} 
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Index;