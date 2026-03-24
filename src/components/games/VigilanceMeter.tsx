import React, { useEffect, useState } from "react";
import { Award, TrendingUp, Target, Zap } from "lucide-react";
import { AnonymousStorageService } from "../../services/anonymousStorage";
import { motion } from "framer-motion";

export default function VigilanceMeter() {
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
    if (level >= 40) return 'text-blue-600';
    return 'text-purple-600';
  };

  const getLevelText = () => {
    if (level >= 80) return 'Expert IA';
    if (level >= 40) return 'Praticien IA';
    return 'Apprenti IA';
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-600 shadow-2xl"
    >
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-black text-white">Niveau Matrix</h3>
        <div className="p-3 bg-matrix-green/20 rounded-lg">
          <Award className="w-6 h-6 text-matrix-green" />
        </div>
      </div>
      
      <div className="mb-8">
        <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
          <span>Débutant</span>
          <span className={getLevelColor()}>{getLevelText()}</span>
          <span>Expert</span>
        </div>
        
        <div className="w-full bg-gray-700 rounded-full h-6 overflow-hidden p-1">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${level}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`h-full rounded-full transition-all duration-1000 ease-out ${
              level >= 80 ? 'bg-emerald-500' : 
              level >= 40 ? 'bg-blue-500' : 'bg-purple-500'
            }`}
          />
        </div>
      </div>

      <div className="text-center mb-8">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className={`text-5xl font-black mb-2 ${getLevelColor()}`}
        >
          {level}%
        </motion.div>
        <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Compétences IA</p>
      </div>

      {session && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-700 rounded-xl">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-blue-400" />
              <span className="text-gray-300 text-sm">Modules Complétés</span>
            </div>
            <span className="text-white font-bold">{session.completedModules?.length || 0}/4</span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-700 rounded-xl">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-300 text-sm">Score Total</span>
            </div>
            <span className="text-white font-bold">{session.totalScore || 0}</span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-700 rounded-xl">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-purple-400" />
              <span className="text-gray-300 text-sm">Certificats</span>
            </div>
            <span className="text-matrix-green font-bold">{Math.floor((session.completedModules?.length || 0) / 4 * 4)}/4</span>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-matrix-green/10 rounded-xl border border-matrix-green/20">
        <p className="text-matrix-green text-xs text-center font-bold uppercase tracking-wider">
          Prochain certificat: {level >= 80 ? 'TOUS OBTENUS!' : `${80 - level}% restants`}
        </p>
      </div>
    </motion.div>
  );
}