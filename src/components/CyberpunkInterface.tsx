"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';

interface CyberpunkInterfaceProps {
  onStart: () => void;
}

const CyberpunkInterface: React.FC<CyberpunkInterfaceProps> = ({ onStart }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Matrix rain effect with A and I only
  useEffect(() => {
    if (!canvasRef.current || dimensions.width === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    const matrixGreen = '#00FF41';
    const characters = ['A', 'I'];
    
    const fontSize = 24; // Larger for better visibility
    const columns = Math.floor(canvas.width / (fontSize * 2)); // Wider spacing
    
    const drops: number[] = [];
    const speeds: number[] = [];
    const charArrays: string[][] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
      speeds[i] = Math.random() * 8 + 5; // Faster rain
      charArrays[i] = [];
      
      for (let j = 0; j < 30; j++) {
        charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
      }
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.font = `bold ${fontSize}px monospace`;
      ctx.textAlign = 'center';
      
      for (let i = 0; i < drops.length; i++) {
        const text = charArrays[i][Math.floor(drops[i] / fontSize) % charArrays[i].length];
        const brightness = Math.max(0.4, 1 - (drops[i] * 0.008));
        
        ctx.fillStyle = `rgba(0, 255, 65, ${brightness})`;
        ctx.fillText(text, i * fontSize * 2 + fontSize, drops[i]);
        
        drops[i] += speeds[i];
        
        if (drops[i] > canvas.height && Math.random() > 0.98) {
          drops[i] = Math.random() * -50;
          for (let j = 0; j < 30; j++) {
            charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
          }
        }
      }
    };

    const interval = setInterval(draw, 30);
    return () => clearInterval(interval);
  }, [dimensions]);

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      {/* Matrix Rain Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ filter: 'blur(0.5px)' }}
      />
      
      {/* Main Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Central Face Section */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="relative">
            {/* Holographic Data Streams */}
            <motion.div
              className="absolute -top-20 -left-20 w-40 h-40"
              animate={{ 
                rotate: 360,
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="w-full h-full border-2 border-pink-500 rounded-full opacity-60" 
                   style={{ boxShadow: '0 0 20px #FF1493' }} />
              <motion.div
                className="absolute inset-2 border border-blue-400 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ boxShadow: '0 0 15px #00BFFF' }}
              />
            </motion.div>

            {/* Face Container */}
            <div className="relative w-96 h-96 rounded-full overflow-hidden bg-gradient-to-br from-gray-900 to-black border-4 border-matrix-green"
                 style={{ boxShadow: '0 0 40px #00FF41, inset 0 0 40px rgba(0,255,65,0.3)' }}>
              
              {/* Left Half - Human */}
              <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-amber-200 to-amber-100">
                {/* Human Eye */}
                <div className="absolute top-32 left-12 w-16 h-16 bg-gray-800 rounded-full">
                  <div className="absolute top-4 left-4 w-8 h-8 bg-blue-600 rounded-full">
                    <div className="absolute top-2 left-2 w-4 h-4 bg-black rounded-full" />
                  </div>
                </div>
                
                {/* Human Skin Texture */}
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-20 left-8 w-4 h-4 bg-amber-300 rounded-full opacity-50" />
                  <div className="absolute top-40 left-6 w-3 h-3 bg-amber-400 rounded-full opacity-40" />
                </div>
              </div>

              {/* Right Half - AI */}
              <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-cyan-900 to-blue-900">
                {/* AI Eye */}
                <div className="absolute top-32 right-12 w-16 h-16 bg-gray-900 rounded-full border-2 border-cyan-400"
                     style={{ boxShadow: '0 0 20px #00BFFF' }}>
                  <motion.div
                    className="absolute top-4 left-4 w-8 h-8 bg-cyan-400 rounded-full"
                    animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ boxShadow: '0 0 15px #00FFFF' }}
                  >
                    <div className="absolute top-2 left-2 w-4 h-4 bg-white rounded-full opacity-80" />
                  </motion.div>
                </div>

                {/* Circuit Patterns */}
                <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 200 400">
                  <motion.path
                    d="M 50 50 L 150 50 L 150 150 L 50 150 Z"
                    stroke="#00FFFF"
                    strokeWidth="2"
                    fill="none"
                    animate={{ strokeDasharray: [0, 100], strokeDashoffset: [100, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    style={{ filter: 'drop-shadow(0 0 5px #00FFFF)' }}
                  />
                  <motion.circle
                    cx="100" cy="100" r="30"
                    stroke="#FF1493"
                    strokeWidth="1"
                    fill="none"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ filter: 'drop-shadow(0 0 5px #FF1493)' }}
                  />
                  <motion.line
                    x1="100" y1="150" x2="100" y2="250"
                    stroke="#00FF41"
                    strokeWidth="1"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{ filter: 'drop-shadow(0 0 3px #00FF41)' }}
                  />
                </svg>

                {/* Neon Circuit Lines */}
                <div className="absolute top-20 right-8 w-1 h-20 bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-80"
                     style={{ boxShadow: '0 0 10px #00BFFF' }} />
                <div className="absolute top-40 right-12 w-20 h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent opacity-80"
                     style={{ boxShadow: '0 0 10px #FF1493' }} />
              </div>

              {/* Central Division Line */}
              <div className="absolute left-1/2 top-0 w-0.5 h-full bg-gradient-to-b from-transparent via-matrix-green to-transparent opacity-80"
                   style={{ boxShadow: '0 0 20px #00FF41' }} />

              {/* Luminous Particles */}
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    background: ['#00FF41', '#FF1493', '#00BFFF', '#FFFF00'][i % 4],
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`,
                    boxShadow: `0 0 10px ${['#00FF41', '#FF1493', '#00BFFF', '#FFFF00'][i % 4]}`
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0],
                    x: (Math.random() - 0.5) * 100,
                    y: (Math.random() - 0.5) * 100
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.2,
                    repeat: Infinity
                  }}
                />
              ))}
            </div>

            {/* Holographic Data Streams from hands */}
            <motion.div
              className="absolute -bottom-16 -left-16 w-32 h-32"
              animate={{ 
                rotate: -360,
                scale: [1, 1.3, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="w-full h-full border-2 border-yellow-400 rounded-full opacity-50"
                   style={{ boxShadow: '0 0 20px #FFFF00' }} />
              <motion.div
                className="absolute inset-4 border border-pink-500 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ boxShadow: '0 0 15px #FF1493' }}
              />
            </motion.div>

            <motion.div
              className="absolute -bottom-16 -right-16 w-32 h-32"
              animate={{ 
                rotate: 360,
                scale: [1, 1.3, 1]
              }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            >
              <div className="w-full h-full border-2 border-blue-400 rounded-full opacity-50"
                   style={{ boxShadow: '0 0 20px #00BFFF' }} />
              <motion.div
                className="absolute inset-4 border border-green-400 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ boxShadow: '0 0 15px #00FF41' }}
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="relative">
          {/* AIA Club NOW Text */}
          <motion.div
            className="text-center mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter"
                style={{ 
                  color: '#FFFF00',
                  textShadow: '0 0 20px #FFFF00, 0 0 40px #FFFF00, 0 0 60px #FFFF00',
                  fontFamily: 'monospace'
                }}>
              AIA CLUB NOW!!!
            </h1>
            <h2 className="text-2xl md:text-4xl font-black tracking-tighter mt-2"
                style={{ 
                  color: '#00FF41',
                  textShadow: '0 0 15px #00FF41, 0 0 30px #00FF41',
                  fontFamily: 'monospace'
                }}>
              Where Machines Meet Humans, and Ideas Spark
            </h2>
          </motion.div>

          {/* Pink Bar with Schedule */}
          <motion.div
            className="bg-gradient-to-r from-pink-500 to-pink-600 px-8 py-4 flex items-center justify-between"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            style={{ boxShadow: '0 -10px 30px rgba(255,20,147,0.5)' }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="flex items-center gap-3 text-white font-black text-xl"
            >
              <Play className="w-6 h-6" />
              START YOUR FORMATION
            </motion.button>
            
            <div className="text-white font-bold text-lg" style={{ fontFamily: 'monospace' }}>
              {'16:00>>>18:00 MONDAY TO FRIDAY'}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CyberpunkInterface;