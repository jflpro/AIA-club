"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import MatrixRain from '../components/MatrixRain';

const Index = () => {
  const navigate = useNavigate();
  const [transformationStage, setTransformationStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTransformationStage((prev) => (prev + 1) % 5);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const handleEnter = () => {
    console.log('Enter button clicked - navigating to dashboard');
    navigate('/dashboard');
  };

  // AI Face Component
  const AIFace = ({ stage }: { stage: number }) => (
    <motion.div 
      className="relative w-32 h-32"
      animate={{ 
        scale: [1, 1.1, 1],
        rotate: stage >= 3 ? [0, 5, -5, 0] : 0
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {/* AI Core Head */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full shadow-2xl shadow-cyan-500/50">
        {/* AI Eyes */}
        <motion.div 
          className="absolute top-8 left-6 w-4 h-4 bg-white rounded-full"
          animate={{ opacity: stage >= 3 ? [1, 0.3, 1] : 1 }}
          transition={{ duration: 1, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-8 right-6 w-4 h-4 bg-white rounded-full"
          animate={{ opacity: stage >= 3 ? [1, 0.3, 1] : 1 }}
          transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
        />
        
        {/* AI Interface Lines */}
        {stage >= 3 && (
          <>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-12 h-1 bg-cyan-400 rounded" />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-8 h-1 bg-cyan-300 rounded" />
          </>
        )}
      </div>
      
      {/* AI Label */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-cyan-400 font-black text-sm uppercase tracking-widest">
        AI
      </div>
    </motion.div>
  );

  // Human Face Component
  const HumanFace = ({ stage }: { stage: number }) => (
    <motion.div 
      className="relative w-32 h-32"
      animate={{ 
        scale: stage <= 2 ? [1, 1.05, 1] : [1, 0.9, 1],
        y: stage >= 3 ? [0, -5, 0] : 0
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {/* Human Head */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-200 to-amber-400 rounded-full shadow-lg">
        {/* Human Eyes */}
        <div className="absolute top-8 left-6 w-4 h-4 bg-gray-800 rounded-full" />
        <div className="absolute top-8 right-6 w-4 h-4 bg-gray-800 rounded-full" />
        
        {/* Human Mouth */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-8 h-2 bg-gray-800 rounded-full" />
      </div>
      
      {/* Human Label */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-amber-400 font-black text-sm uppercase tracking-widest">
        HUMAN
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Matrix Rain Background Only */}
      <MatrixRain />
      
      {/* Content with faces and button */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        
        {/* AIA CLUB Publicité - AU DESSUS DU "WHERE..." */}
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-center mb-12 max-w-4xl"
        >
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-8 rounded-3xl text-white shadow-2xl shadow-cyan-500/50 border border-cyan-400/30">
            <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tight">
              🚀 AIA CLUB - VRAIE FORMATION AVEC RÉSULTATS CONCRETS
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 className="text-xl font-black mb-4 text-cyan-200">📜 4 CERTIFICATS OFFICIELS</h3>
                <p className="text-cyan-100 font-medium mb-2">1 certificat par semaine</p>
                <ul className="text-sm text-cyan-100 space-y-1">
                  <li>• Automatiser 80% des tâches quotidiennes</li>
                  <li>• Créer des apps IA sans coder</li>
                  <li>• Analyser des données complexes</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-black mb-4 text-blue-200">💼 BOOST CARRIÈRE x100</h3>
                <p className="text-blue-100 font-medium mb-2">Formation 4 semaines intensive</p>
                <ul className="text-sm text-blue-100 space-y-1">
                  <li>• Experts du top niveau mondial</li>
                  <li>• Projets réels, app et portfolio</li>
                  <li>• Opportunités d'emploi boostées</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Faces Section */}
        <motion.div 
          className="flex items-center justify-center gap-16 mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <HumanFace stage={transformationStage} />
          <motion.div 
            className="text-6xl font-black text-matrix-green"
            animate={{ 
              opacity: [0.5, 1, 0.5],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ 
              color: '#00FF41',
              textShadow: '0 0 20px #00FF41'
            }}
          >
            VS
          </motion.div>
          <AIFace stage={transformationStage} />
        </motion.div>

        {/* Slogan */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
            WHERE MACHINES MEET HUMANS
            <br />
            AND IDEAS SPARK
          </h1>
        </motion.div>

        {/* Enter Button - FIXED */}
        <motion.button
          onClick={handleEnter}
          className="group relative bg-[#00FF41] text-black px-20 py-10 rounded-3xl font-black text-3xl flex items-center gap-6 shadow-2xl hover:shadow-[#00FF41]/60 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1, type: "spring" }}
          whileHover={{ 
            boxShadow: '0 0 40px #00FF41, 0 0 80px #00FF41, 0 0 120px #00FF41',
            textShadow: '0 0 10px rgba(0,0,0,0.5)'
          }}
          whileTap={{ scale: 0.95 }}
        >
          <span>ENTER THE MATRIX</span>
          <motion.div
            animate={{ x: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-4xl"
          >
            →
          </motion.div>
        </motion.button>
      </div>
    </div>
  );
};

export default Index;