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

  // AI Face Emoji with big smile
  const AIFace = ({ stage }: { stage: number }) => (
    <motion.div 
      className="relative w-32 h-32"
      animate={{ 
        scale: [1, 1.1, 1],
        rotate: stage >= 3 ? [0, 5, -5, 0] : 0
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {/* AI Core Head - GREEN MATRIX */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-2xl shadow-green-500/50 flex items-center justify-center">
        {/* AI Emoji with big smile */}
        <div className="text-6xl">🤖</div>
      </div>
      
      {/* AI Label */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-green-400 font-black text-sm uppercase tracking-widest">
        AI
      </div>
    </motion.div>
  );

  // Human Face Emoji with big smile - CONVERTED TO GREEN MATRIX
  const HumanFace = ({ stage }: { stage: number }) => (
    <motion.div 
      className="relative w-32 h-32"
      animate={{ 
        scale: stage <= 2 ? [1, 1.05, 1] : [1, 0.9, 1],
        y: stage >= 3 ? [0, -5, 0] : 0
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {/* Human Head - CONVERTED TO GREEN MATRIX */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-300 to-green-500 rounded-full shadow-lg flex items-center justify-center">
        {/* Human Emoji with big smile */}
        <div className="text-6xl">😊</div>
      </div>
      
      {/* Human Label - CONVERTED TO GREEN */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-green-400 font-black text-sm uppercase tracking-widest">
        HUMAN
      </div>
    </motion.div>
  );

  // Transformation Progress Bar - STABLE AND FIXED
  const TransformationProgress = ({ stage }: { stage: number }) => {
    const progress = (stage / 4) * 100;
    const stages = ['Human', 'Awakening', 'Evolution', 'Transformation', 'AI Supreme'];
    
    return (
      <motion.div 
        className="w-full max-w-md mx-auto mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <div className="bg-black/80 rounded-2xl p-6 border border-green-500/50 backdrop-blur-sm">
          <h3 className="text-green-400 font-black text-center mb-4 uppercase tracking-wider">
            Transformation Progress
          </h3>
          
          {/* Progress Bar - STABLE GREEN MATRIX */}
          <div className="w-full bg-gray-900 rounded-full h-4 mb-4 overflow-hidden border border-green-500/30">
            <div 
              className="h-full bg-green-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          {/* Stage Indicator */}
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            {stages.map((stageName, index) => (
              <span 
                key={index} 
                className={`transition-colors ${
                  stage >= index ? 'text-green-400 font-bold' : ''
                }`}
              >
                {stageName}
              </span>
            ))}
          </div>
          
          {/* Current Stage */}
          <div className="text-center">
            <span className="text-green-400 font-black text-lg">
              {stages[stage]} - {Math.round(progress)}%
            </span>
          </div>
        </div>
      </motion.div>
    );
  };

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
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-8 rounded-3xl text-black shadow-2xl shadow-green-500/50 border border-green-400/30">
            <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tight">
              🚀 AIA CLUB - REAL TRAINING WITH CONCRETE RESULTS
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 className="text-xl font-black mb-4 text-green-900">📜 4 OFFICIAL CERTIFICATES</h3>
                <p className="text-green-800 font-medium mb-2">1 certificate per week</p>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• Automate 80% of daily tasks</li>
                  <li>• Create AI apps without coding</li>
                  <li>• Analyze complex data</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-black mb-4 text-green-900">💼 CAREER BOOST x100</h3>
                <p className="text-green-800 font-medium mb-2">4-week intensive training</p>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• Top-level global experts</li>
                  <li>• Real projects, app & portfolio</li>
                  <li>• Boosted job opportunities</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Transformation Progress Bar - STABLE AND FIXED */}
        <TransformationProgress stage={transformationStage} />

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

        {/* Slogan - GREEN MATRIX */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <h1 className="text-4xl md:text-6xl font-black text-green-400 mb-6" style={{ color: '#00FF41' }}>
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