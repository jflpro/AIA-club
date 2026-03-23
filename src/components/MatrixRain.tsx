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

    // Matrix colors exactly like the movie
    const matrixGreen = '#00FF00';
    const matrixGreenBright = '#00FF41';
    const matrixGreenDark = '#003B00';
    
    // Binary characters - exactly like Matrix
    const characters = ['1', '0'];
    
    // Font size exactly like Matrix
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Arrays for rain drops
    const drops: number[] = [];
    const speeds: number[] = [];
    const charArrays: string[][] = [];
    
    // Initialize drops with random positions and speeds
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
      speeds[i] = Math.random() * 3 + 2; // Random speed like Matrix
      charArrays[i] = [];
      
      // Fill character arrays for each column
      for (let j = 0; j < 50; j++) {
        charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
      }
    }

    const draw = () => {
      // Semi-transparent black for trail effect (Matrix style)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Set font exactly like Matrix
      ctx.font = `${fontSize}px 'Courier New', monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      for (let i = 0; i < drops.length; i++) {
        // Get character from the array
        const charIndex = Math.floor(drops[i] / fontSize);
        if (charIndex >= 0 && charIndex < charArrays[i].length) {
          const text = charArrays[i][charIndex];
          
          // Calculate position
          const x = i * fontSize + fontSize / 2;
          const y = drops[i];
          
          // Matrix-style brightness gradient - exactly like the movie
          if (drops[i] > canvas.height - fontSize * 2) {
            // Head of the column - brightest white-green
            ctx.shadowColor = matrixGreenBright;
            ctx.shadowBlur = 15;
            ctx.fillStyle = matrixGreenBright;
          } else if (drops[i] > canvas.height - fontSize * 4) {
            // Transition zone
            ctx.shadowColor = matrixGreen;
            ctx.shadowBlur = 8;
            ctx.fillStyle = matrixGreen;
          } else {
            // Body of the column - darker green
            ctx.shadowColor = matrixGreenDark;
            ctx.shadowBlur = 3;
            ctx.fillStyle = matrixGreenDark;
          }
          
          // Draw the character
          ctx.fillText(text, x, y);
          
          // Reset shadow
          ctx.shadowBlur = 0;
        }
        
        // Move drop down
        drops[i] += speeds[i];
        
        // Reset when it goes off screen
        if (drops[i] > canvas.height + fontSize) {
          drops[i] = Math.random() * -100 - fontSize;
          speeds[i] = Math.random() * 3 + 2; // New random speed
          
          // Regenerate characters for this column
          for (let j = 0; j < 50; j++) {
            charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
          }
        }
        
        // Randomly change character occasionally
        if (Math.random() > 0.995) {
          const charIndex = Math.floor(drops[i] / fontSize);
          if (charIndex >= 0 && charIndex < charArrays[i].length) {
            charArrays[i][charIndex] = characters[Math.floor(Math.random() * characters.length)];
          }
        }
      }
    };

    // Matrix animation speed
    const interval = setInterval(draw, 50);

    return () => clearInterval(interval);
  }, [dimensions]);

  return (
    <div className="fixed inset-0 pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ 
          background: 'radial-gradient(circle at center, rgba(0,8,0,0.95) 0%, rgba(0,0,0,1) 100%)',
          filter: 'contrast(1.2) brightness(1.1)'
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
          backgroundSize: '20px 20px'
        }} />
      </div>

      {/* Matrix scanline effect */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <div 
          className="w-full h-full"
          style={{
            background: 'linear-gradient(0deg, transparent 50%, rgba(0,255,65,0.08) 50%)',
            backgroundSize: '100% 2px',
            animation: 'scanline 4s linear infinite'
          }}
        />
      </div>
    </div>
  );
};

export default MatrixRain;