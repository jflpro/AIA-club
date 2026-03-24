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

  // AI Face Component with big smile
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
        
        {/* AI Big Smile - REQUIRED SMILE */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-14 h-6 bg-white rounded-full" />
        
        {/* AI Interface Lines */}
        {stage >= 3 && (
          <>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-cyan-400 rounded" />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-8 h-1 bg-cyan-300 rounded" />
          </>
        )}
      </div>
      
      {/* AI Label */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-cyan-400 font-black text-sm uppercase tracking-widest">
        AI
      </div>
    </motion.div>
  );

  // Human Face Component with big smile - REQUIRED SMILE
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
        
        {/* Human Big Smile - REQUIRED SMILE */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-12 h-6 bg-gray-800 rounded-full" />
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
        
        {/* AIA CLUB Advertisement - ABOVE "WHERE..." */}
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-center mb-12 max-w-4xl"
        >
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-8 rounded-3xl text-white shadow-2xl shadow-cyan-500/50 border border-cyan-400/30">
            <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tight">
              🚀 AIA CLUB - REAL TRAINING WITH CONCRETE RESULTS
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 className="text-xl font-black mb-4 text-cyan-200">📜 4 OFFICIAL CERTIFICATES</h3>
                <p className="text-cyan-100 font-medium mb-2">1 certificate per week</p>
                <ul className="text-sm text-cyan-100 space-y-1">
                  <li>• Automate 80% of daily tasks</li>
                  <li>• Create AI apps without coding</li>
                  <li>• Analyze complex data</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-black mb-4 text-blue-200">💼 CAREER BOOST x100</h3>
                <p className="text-blue-100 font-medium mb-2">4-week intensive training</p>
                <ul className="text-sm text-blue-100 space-y-1">
                  <li>• Top-level global experts</li>
                  <li>• Real projects, app & portfolio</li>
                  <li>• Boosted job opportunities</li>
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
      </div>
    </div>
  );
};

export default Index;