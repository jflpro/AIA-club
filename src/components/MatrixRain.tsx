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
    
    // Smaller font for more columns = more rain
    const fontSize = 12;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Arrays for rain drops - chaque colonne a sa propre vitesse
    const drops: number[] = [];
    const speeds: number[] = [];
    const charArrays: string[][] = [];
    
    // Initialize avec BEAUCOUP plus de colonnes et vitesses variées
    for (let i = 0; i < columns; i++) {
      // Position de départ aléatoire pour créer l'effet "deferler"
      drops[i] = Math.random() * -500 - Math.random() * 300;
      
      // Vitesse UNIQUE pour chaque colonne - VARIATION MAXIMALE
      speeds[i] = Math.random() * 8 + 1; // Entre 1 et 9 pixels par frame
      
      // Caractères pour chaque colonne
      charArrays[i] = [];
      
      // Plus de caractères par colonne
      for (let j = 0; j < 200; j++) {
        charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
      }
    }

    const draw = () => {
      // Fond très transparent pour effet de traînée fluide
      ctx.fillStyle = 'rgba(0, 0, 0, 0.02)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Set font exactly like Matrix
      ctx.font = `${fontSize}px 'Courier New', monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      for (let i = 0; i < drops.length; i++) {
        // Dessiner plusieurs caractères par colonne pour plus de densité
        const charsToShow = Math.floor(Math.random() * 3) + 1; // 1 à 3 caractères par frame
        
        for (let k = 0; k < charsToShow; k++) {
          const currentDrop = drops[i] - (k * fontSize * 2);
          
          if (currentDrop > -fontSize && currentDrop < canvas.height + fontSize) {
            const charIndex = Math.floor(currentDrop / fontSize);
            if (charIndex >= 0 && charIndex < charArrays[i].length) {
              const text = charArrays[i][charIndex];
              
              // Calculate position
              const x = i * fontSize + fontSize / 2;
              const y = currentDrop;
              
              // Matrix-style brightness gradient - exactly like the movie
              if (currentDrop > canvas.height - fontSize * 2) {
                // Head of the column - brightest white-green
                ctx.shadowColor = matrixGreenBright;
                ctx.shadowBlur = 20;
                ctx.fillStyle = matrixGreenBright;
              } else if (currentDrop > canvas.height - fontSize * 4) {
                // Transition zone
                ctx.shadowColor = matrixGreen;
                ctx.shadowBlur = 10;
                ctx.fillStyle = matrixGreen;
              } else {
                // Body of the column - darker green
                ctx.shadowColor = matrixGreenDark;
                ctx.shadowBlur = 5;
                ctx.fillStyle = matrixGreenDark;
              }
              
              // Draw the character
              ctx.fillText(text, x, y);
              
              // Reset shadow
              ctx.shadowBlur = 0;
            }
          }
        }
        
        // Move drop down with its unique speed
        drops[i] += speeds[i];
        
        // Reset when it goes off screen - avec nouvelle séquence aléatoire
        if (drops[i] > canvas.height + fontSize * 5) {
          drops[i] = Math.random() * -800 - Math.random() * 400;
          speeds[i] = Math.random() * 8 + 1; // Nouvelle vitesse aléatoire
          
          // Regenerate characters for this column
          for (let j = 0; j < 200; j++) {
            charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
          }
        }
        
        // Randomly change speed occasionally for more dynamic effect
        if (Math.random() > 0.999) {
          speeds[i] = Math.random() * 8 + 1; // Changement de vitesse aléatoire
        }
        
        // Randomly change character occasionally
        if (Math.random() > 0.99) {
          const charIndex = Math.floor(drops[i] / fontSize);
          if (charIndex >= 0 && charIndex < charArrays[i].length) {
            charArrays[i][charIndex] = characters[Math.floor(Math.random() * characters.length)];
          }
        }
      }
    };

    // Animation plus rapide pour l'effet "deferler"
    const interval = setInterval(draw, 30); // 30ms pour plus de fluidité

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