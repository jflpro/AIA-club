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

    // Matrix green colors
    const matrixGreen = '#00FF41';
    const matrixGreenBright = '#00FF00';
    const matrixGreenDark = '#003B00';
    
    // Characters: only A and I for AI theme
    const characters = ['A', 'I'];
    
    // Larger font for better readability
    const fontSize = 20;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Arrays for rain drops
    const drops: number[] = [];
    const speeds: number[] = [];
    const charArrays: string[][] = [];
    const brightness: number[] = [];
    
    // Initialize drops with random positions and speeds
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100; // Random start position above screen
      speeds[i] = Math.random() * 4 + 3; // Random speed between 3-7
      brightness[i] = Math.random() * 0.5 + 0.5; // Random brightness
      charArrays[i] = [];
      
      // Fill character arrays for each column
      for (let j = 0; j < 50; j++) {
        charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
      }
    }

    const draw = () => {
      // Semi-transparent black for trail effect (Matrix style)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.025)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Set font for better readability
      ctx.font = `bold ${fontSize}px 'Courier New', monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      for (let i = 0; i < drops.length; i++) {
        // Get random character from the array
        const text = charArrays[i][Math.floor(drops[i] / fontSize) % charArrays[i].length];
        
        // Calculate position
        const x = i * fontSize + fontSize / 2;
        const y = drops[i];
        
        // Matrix-style brightness gradient - brighter at the head
        const distanceFromBottom = canvas.height - y;
        let alpha = 1;
        
        if (distanceFromBottom < fontSize * 3) {
          // Head of the column - brightest
          alpha = 1;
          ctx.shadowColor = matrixGreenBright;
          ctx.shadowBlur = 15;
          ctx.fillStyle = matrixGreenBright;
        } else if (distanceFromBottom < fontSize * 6) {
          // Transition zone
          alpha = 0.8;
          ctx.shadowColor = matrixGreen;
          ctx.shadowBlur = 10;
          ctx.fillStyle = matrixGreen;
        } else {
          // Body of the column
          alpha = 0.6;
          ctx.shadowColor = matrixGreenDark;
          ctx.shadowBlur = 5;
          ctx.fillStyle = matrixGreen;
        }
        
        // Draw the character with shadow
        ctx.fillText(text, x, y);
        
        // Reset shadow for next character
        ctx.shadowBlur = 0;
        
        // Move drop down with random speed
        drops[i] += speeds[i];
        
        // Randomly reset drop to top when it goes off screen
        if (drops[i] > canvas.height + fontSize) {
          drops[i] = Math.random() * -100 - fontSize;
          speeds[i] = Math.random() * 4 + 3; // New random speed
          brightness[i] = Math.random() * 0.5 + 0.5; // New random brightness
          
          // Regenerate characters for this column
          for (let j = 0; j < 50; j++) {
            charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
          }
        }
        
        // Randomly change character occasionally for more dynamic effect
        if (Math.random() > 0.98) {
          const charIndex = Math.floor(drops[i] / fontSize) % charArrays[i].length;
          charArrays[i][charIndex] = characters[Math.floor(Math.random() * characters.length)];
        }
      }
    };

    // Faster animation for Matrix feel
    const interval = setInterval(draw, 25);

    return () => clearInterval(interval);
  }, [dimensions]);

  return (
    <div className="fixed inset-0 pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ 
          background: 'radial-gradient(circle at center, rgba(0,8,0,0.95) 0%, rgba(0,0,0,1) 100%)',
          filter: 'contrast(1.3) brightness(1.2)' // Enhanced contrast and brightness
        }}
      />
      
      {/* Matrix slogan overlay */}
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
              textShadow: '0 0 15px #00FF41, 0 0 30px #00FF41, 0 0 45px #00FF41',
              fontFamily: "'Courier New', monospace"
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
              textShadow: '0 0 10px #00FF41, 0 0 20px #00FF41, 0 0 30px #00FF41',
              fontFamily: "'Courier New', monospace"
            }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            AND IDEAS SPARK
          </motion.h2>
        </div>
      </motion.div>

      {/* Matrix grid effect */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,65,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,65,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '25px 25px'
        }} />
      </div>

      {/* Enhanced scanline effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div 
          className="w-full h-full"
          style={{
            background: 'linear-gradient(0deg, transparent 50%, rgba(0,255,65,0.05) 50%)',
            backgroundSize: '100% 3px',
            animation: 'scanline 6s linear infinite'
          }}
        />
      </div>
    </div>
  );
};

export default MatrixRain;