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
      {/* Authentic Matrix Rain Background */}
      <MatrixRain slogan="Where Machines Meet Humans, and Ideas Spark" />
      
      {/* Minimal content - just the button at bottom */}
      <div className="relative z-10 flex flex-col justify-end min-h-screen">
        
        {/* Button at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1, type: "spring" }}
          className="flex justify-center mb-16"
        >
          <motion.button
            onClick={handleEnter}
            className="group relative bg-[#00FF41] text-black px-20 py-10 rounded-3xl font-black text-3xl flex items-center gap-6 shadow-2xl hover:shadow-[#00FF41]/60 transition-all duration-300 hover:scale-105 active:scale-95"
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
        </motion.div>

        {/* Subtle glow effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ 
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{
            background: 'radial-gradient(circle at center, rgba(0,255,65,0.1) 0%, transparent 70%)',
            filter: 'blur(60px)'
          }}
        />
      </div>
    </div>
  );
};

export default Index;