"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface MatrixRainProps {
  slogan?: string;
}

const MatrixRain: React.FC<MatrixRainProps> = ({ slogan = "Where Machines Meet Humans, and Ideas Spark" }) => {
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

  useEffect(() => {
    if (!canvasRef.current || dimensions.width === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    // Matrix green color
    const matrixGreen = '#00FF41';
    const matrixGreenDark = '#003B00';
    
    // Characters to rain: A, I, 1, 0 (Matrix style)
    const characters = ['A', 'I', '1', '0'];
    
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Rain drops array
    const drops: number[] = [];
    const speeds: number[] = [];
    const charArrays: string[][] = [];
    
    // Initialize drops
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
      speeds[i] = Math.random() * 3 + 2;
      charArrays[i] = [];
      
      // Fill character arrays for each column
      for (let j = 0; j < 50; j++) {
        charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
      }
    }

    const draw = () => {
      // Semi-transparent black for trail effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.font = `${fontSize}px monospace`;
      
      for (let i = 0; i < drops.length; i++) {
        // Random character from the array
        const text = charArrays[i][Math.floor(drops[i] / fontSize) % charArrays[i].length];
        
        // Gradient effect - brighter at the head
        const brightness = Math.max(0.3, 1 - (drops[i] * 0.01));
        ctx.fillStyle = `rgba(0, 255, 65, ${brightness})`;
        
        // Draw the character
        ctx.fillText(text, i * fontSize, drops[i]);
        
        // Move drop down
        drops[i] += speeds[i];
        
        // Reset drop to top when it goes off screen
        if (drops[i] > canvas.height && Math.random() > 0.975) {
          drops[i] = Math.random() * -100;
          // Regenerate characters for this column
          for (let j = 0; j < 50; j++) {
            charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
          }
        }
      }
    };

    const interval = setInterval(draw, 50);

    return () => clearInterval(interval);
  }, [dimensions]);

  return (
    <div className="fixed inset-0 pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: 'radial-gradient(circle at center, rgba(0,20,0,0.8) 0%, rgba(0,0,0,0.9) 100%)' }}
      />
      
      {/* Matrix grid lines effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,65,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,65,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }} />
      </div>

      {/* Slogan overlay */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="text-center z-10">
          <motion.h1 
            className="text-4xl md:text-6xl font-black text-matrix-green mb-4 tracking-wider"
            style={{ 
              color: '#00FF41',
              textShadow: '0 0 10px #00FF41, 0 0 20px #00FF41, 0 0 30px #00FF41',
              fontFamily: 'monospace'
            }}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            WHERE MACHINES MEET HUMANS
          </motion.h1>
          <motion.h2 
            className="text-2xl md:text-4xl font-black text-matrix-green tracking-wider"
            style={{ 
              color: '#00FF41',
              textShadow: '0 0 8px #00FF41, 0 0 16px #00FF41',
              fontFamily: 'monospace'
            }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            AND IDEAS SPARK
          </motion.h2>
        </div>
      </motion.div>

      {/* Floating AI symbols */}
      <motion.div
        className="absolute top-20 left-20 text-matrix-green opacity-30"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 360]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{ textShadow: '0 0 10px #00FF41' }}
      >
        <div className="text-6xl font-black">A</div>
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-20 text-matrix-green opacity-30"
        animate={{ 
          y: [0, 20, 0],
          rotate: [360, 0]
        }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ textShadow: '0 0 10px #00FF41' }}
      >
        <div className="text-6xl font-black">I</div>
      </motion.div>

      <motion.div
        className="absolute top-1/3 right-1/4 text-matrix-green opacity-20"
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ textShadow: '0 0 15px #00FF41' }}
      >
        <div className="text-4xl font-black">1</div>
      </motion.div>

      <motion.div
        className="absolute bottom-1/3 left-1/4 text-matrix-green opacity-20"
        animate={{ 
          scale: [1.5, 1, 1.5],
          opacity: [0.4, 0.2, 0.4]
        }}
        transition={{ duration: 2.5, repeat: Infinity }}
        style={{ textShadow: '0 0 15px #00FF41' }}
      >
        <div className="text-4xl font-black">0</div>
      </motion.div>
    </div>
  );
};

export default MatrixRain;