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
    
    // Characters: only A and I for AI theme
    const characters = ['A', 'I'];
    
    // Larger font for perfect readability
    const fontSize = 24;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Arrays for rain drops - vitesse beaucoup plus lente
    const drops: number[] = [];
    const speeds: number[] = [];
    const charArrays: string[][] = [];
    const lastUpdate: number[] = [];
    
    // Initialize drops with random positions and slow speeds
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -200; // Commence plus haut
      speeds[i] = Math.random() * 1.5 + 0.5; // Vitesse TRÈS lente: 0.5 à 2 pixels par frame
      charArrays[i] = [];
      lastUpdate[i] = 0;
      
      // Fill character arrays for each column
      for (let j = 0; j < 100; j++) {
        charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
      }
    }

    const draw = () => {
      // Fond semi-transparent pour l'effet de traînée
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Set font for perfect readability
      ctx.font = `bold ${fontSize}px 'Courier New', monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      for (let i = 0; i < drops.length; i++) {
        // Obtenir le caractère actuel
        const charIndex = Math.floor(drops[i] / fontSize);
        if (charIndex >= 0 && charIndex < charArrays[i].length) {
          const text = charArrays[i][charIndex];
          
          // Calculate position
          const x = i * fontSize + fontSize / 2;
          const y = drops[i];
          
          // Effet de profondeur Matrix - tête brillante
          if (drops[i] > canvas.height - fontSize * 2) {
            // Tête de colonne - brillante et avec glow
            ctx.shadowColor = matrixGreenBright;
            ctx.shadowBlur = 20;
            ctx.fillStyle = matrixGreenBright;
          } else if (drops[i] > canvas.height - fontSize * 4) {
            // Transition
            ctx.shadowColor = matrixGreen;
            ctx.shadowBlur = 10;
            ctx.fillStyle = matrixGreen;
          } else {
            // Corps de colonne
            ctx.shadowColor = matrixGreen;
            ctx.shadowBlur = 5;
            ctx.fillStyle = matrixGreen;
          }
          
          // Dessiner le caractère - CENTRÉ ET LISIBLE
          ctx.fillText(text, x, y);
          
          // Reset shadow
          ctx.shadowBlur = 0;
        }
        
        // Déplacement TRÈS lent pour voir chaque lettre
        drops[i] += speeds[i];
        
        // Reset quand ça sort de l'écran - avec nouvelle séquence
        if (drops[i] > canvas.height + fontSize) {
          drops[i] = Math.random() * -200 - fontSize;
          speeds[i] = Math.random() * 1.5 + 0.5; // Garder la lenteur
          
          // Régénérer une nouvelle séquence aléatoire pour cette colonne
          for (let j = 0; j < 100; j++) {
            charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
          }
        }
        
        // Changer occasionnellement un caractère pour plus de dynamisme
        if (Math.random() > 0.995) {
          const changeIndex = Math.floor(drops[i] / fontSize);
          if (changeIndex >= 0 && changeIndex < charArrays[i].length) {
            charArrays[i][changeIndex] = characters[Math.floor(Math.random() * characters.length)];
          }
        }
      }
    };

    // Animation PLUS LENTE pour voir chaque lettre tomber
    const interval = setInterval(draw, 80); // 80ms au lieu de 25ms = 3x plus lent

    return () => clearInterval(interval);
  }, [dimensions]);

  return (
    <div className="fixed inset-0 pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ 
          background: 'radial-gradient(circle at center, rgba(0,10,0,0.9) 0%, rgba(0,0,0,1) 100%)',
          filter: 'contrast(1.4) brightness(1.3)' // Contraste amélioré pour meilleure visibilité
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

      {/* Matrix grid effect - plus subtil */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,65,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,65,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }} />
      </div>

      {/* Scanline effect - plus subtil */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div 
          className="w-full h-full"
          style={{
            background: 'linear-gradient(0deg, transparent 50%, rgba(0,255,65,0.03) 50%)',
            backgroundSize: '100% 4px',
            animation: 'scanline 10s linear infinite'
          }}
        />
      </div>
    </div>
  );
};

export default MatrixRain;