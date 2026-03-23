"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

interface SimpleCyberpunkProps {
  onStart: () => void;
}

const SimpleCyberpunk: React.FC<SimpleCyberpunkProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        {/* Simple Face */}
        <div className="relative w-64 h-64 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-200 to-blue-900 border-4 border-green-400 shadow-lg shadow-green-400/50">
            {/* Division Line */}
            <div className="absolute left-1/2 top-0 w-1 h-full bg-green-400 shadow-lg shadow-green-400/50"></div>
            
            {/* Human Eye (Left) */}
            <div className="absolute top-20 left-12 w-12 h-12 bg-gray-800 rounded-full">
              <div className="absolute top-2 left-2 w-6 h-6 bg-blue-600 rounded-full">
                <div className="absolute top-1 left-1 w-3 h-3 bg-black rounded-full"></div>
              </div>
            </div>
            
            {/* AI Eye (Right) */}
            <div className="absolute top-20 right-12 w-12 h-12 bg-gray-900 rounded-full border-2 border-cyan-400 shadow-lg shadow-cyan-400/50">
              <div className="absolute top-2 left-2 w-6 h-6 bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-400/50">
                <div className="absolute top-1 left-1 w-3 h-3 bg-white rounded-full opacity-80"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-6xl font-black mb-4"
          style={{ 
            color: '#FFFF00',
            textShadow: '0 0 20px #FFFF00',
            fontFamily: 'monospace'
          }}
        >
          AIA CLUB NOW!!!
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-2xl mb-8"
          style={{ 
            color: '#00FF41',
            textShadow: '0 0 15px #00FF41',
            fontFamily: 'monospace'
          }}
        >
          Where Machines Meet Humans, and Ideas Spark
        </motion.p>

        {/* Start Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-8 py-4 rounded-lg font-black text-xl flex items-center gap-3 mx-auto mb-4 shadow-lg shadow-pink-500/50"
        >
          <Play className="w-6 h-6" />
          START YOUR FORMATION
        </motion.button>

        {/* Schedule */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-pink-400 font-bold text-lg"
          style={{ fontFamily: 'monospace' }}
        >
          16:00{'>'}{'>'}{'>'}18:00 MONDAY TO FRIDAY
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SimpleCyberpunk;