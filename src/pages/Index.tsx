"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import MatrixRain from '../components/MatrixRain';
import { Zap, ArrowRight, Users, Award, Target, TrendingUp } from 'lucide-react';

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
    navigate('/dashboard');
  };

  // AI Face Emoji - STATIC
  const AIFace = ({ stage }: { stage: number }) => (
    <div className="relative w-32 h-32">
      {/* AI Core Head - GREEN MATRIX */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-2xl shadow-green-500/50 flex items-center justify-center">
        {/* AI Emoji with big smile */}
        <div className="text-6xl">🤖</div>
      </div>
      
      {/* AI Label */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-green-400 font-black text-sm uppercase tracking-widest">
        AI
      </div>
    </div>
  );

  // Human Face Emoji - STATIC GREEN MATRIX
  const HumanFace = ({ stage }: { stage: number }) => (
    <div className="relative w-32 h-32">
      {/* Human Head - CONVERTED TO GREEN MATRIX */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-300 to-green-500 rounded-full shadow-lg flex items-center justify-center">
        {/* Human Emoji with big smile */}
        <div className="text-6xl">😊</div>
      </div>
      
      {/* Human Label - CONVERTED TO GREEN */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-green-400 font-black text-sm uppercase tracking-widest">
        HUMAN
      </div>
    </div>
  );

  // Transformation Progress Bar - STABLE AND FIXED
  const TransformationProgress = ({ stage }: { stage: number }) => {
    const progress = (stage / 4) * 100;
    const stages = ['Human', 'Awakening', 'Evolution', 'Transformation', 'AI Supreme'];
    
    return (
      <div className="w-full max-w-md mx-auto mb-8">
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
      </div>
    );
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Matrix Rain Background Only */}
      <MatrixRain />
      
      {/* Content with faces and button */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        
        {/* AIA CLUB Advertisement - STATIC */}
        <div className="text-center mb-12 max-w-4xl">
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
        </div>

        {/* Transformation Progress Bar - STABLE AND FIXED */}
        <TransformationProgress stage={transformationStage} />

        {/* Faces Section - STATIC */}
        <div className="flex items-center justify-center gap-16 mb-16">
          <HumanFace stage={transformationStage} />
          <div 
            className="text-6xl font-black text-matrix-green"
            style={{ 
              color: '#00FF41',
              textShadow: '0 0 20px #00FF41'
            }}
          >
            VS
          </div>
          <AIFace stage={transformationStage} />
        </div>

        {/* Slogan - GREEN MATRIX STATIC */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-green-400 mb-6" style={{ color: '#00FF41' }}>
            WHERE MACHINES MEET HUMANS
            <br />
            AND IDEAS SPARK
          </h1>
        </div>

        {/* CTA Button - AIA CLUB STYLE */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleEnter}
          className="bg-gradient-to-r from-green-500 to-green-600 text-black px-12 py-6 rounded-2xl font-black text-xl flex items-center gap-3 hover:from-green-400 hover:to-green-500 transition-all shadow-2xl shadow-green-500/50 border border-green-400/30"
        >
          <Zap className="w-6 h-6" />
          ENTER AIA CLUB
          <ArrowRight className="w-5 h-5" />
        </motion.button>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-black/50 p-6 rounded-2xl border border-green-500/30 backdrop-blur-sm">
            <div className="text-3xl font-black text-green-400 mb-2">50,000+</div>
            <div className="text-gray-400 text-sm font-medium">Membres Actifs</div>
          </div>
          <div className="bg-black/50 p-6 rounded-2xl border border-green-500/30 backdrop-blur-sm">
            <div className="text-3xl font-black text-green-400 mb-2">98.7%</div>
            <div className="text-gray-400 text-sm font-medium">Taux de Réussite</div>
          </div>
          <div className="bg-black/50 p-6 rounded-2xl border border-green-500/30 backdrop-blur-sm">
            <div className="text-3xl font-black text-green-400 mb-2">30 Jours</div>
            <div className="text-gray-400 text-sm font-medium">Formation Intensive</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;