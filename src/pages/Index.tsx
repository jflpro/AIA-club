"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import MatrixRain from '../components/MatrixRain';

const Index = () => {
  const navigate = useNavigate();

  const handleEnter = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Matrix Rain Background */}
      <MatrixRain slogan="Where Machines Meet Humans, and Ideas Spark" />
      
      {/* Content - empty space for presentation */}
      <div className="relative z-10 flex flex-col justify-end min-h-screen p-6">
        
        {/* Button at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, type: "spring" }}
          className="flex justify-center mb-12"
        >
          <motion.button
            onClick={handleEnter}
            className="group relative bg-[#00FF41] text-black px-16 py-8 rounded-3xl font-black text-2xl flex items-center gap-4 shadow-2xl hover:shadow-[#00FF41]/50 transition-all duration-300 hover:scale-105 active:scale-95"
            whileHover={{ 
              boxShadow: '0 0 30px #00FF41, 0 0 60px #00FF41, 0 0 90px #00FF41',
              textShadow: '0 0 10px rgba(0,0,0,0.5)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span>ENTER THE MATRIX</span>
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-3xl"
            >
              →
            </motion.div>
          </motion.button>
        </motion.div>

        {/* Subtle glow effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ 
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            background: 'radial-gradient(circle at center, rgba(0,255,65,0.1) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
      </div>
    </div>
  );
};

export default Index;