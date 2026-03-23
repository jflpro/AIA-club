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

    // Matrix green color - plus vif
    const matrixGreen = '#00FF41';
    const matrixGreenBright = '#00FF00';
    
    // Characters: only A and I
    const characters = ['A', 'I'];
    
    const fontSize = 16; // Plus grand pour meilleure visibilité
    const columns = Math.floor(canvas.width / fontSize);
    
    // Rain drops array - vitesse accélérée
    const drops: number[] = [];
    const charArrays: string[][] = [];
    
    // Initialize drops
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -50; // Moins d'attente
      charArrays[i] = [];
      
      // Fill character arrays for each column
      for (let j = 0; j < 30; j++) {
        charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
      }
    }

    const draw = () => {
      // Fond semi-transparent pour l'effet de traînée
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.font = `bold ${fontSize}px monospace`;
      ctx.textAlign = 'center';
      
      for (let i = 0; i < drops.length; i++) {
        // Random character from the array
        const text = charArrays[i][Math.floor(drops[i] / fontSize) % charArrays[i].length];
        
        // Effet de profondeur - plus lumineux en haut
        const depth = Math.max(0.4, 1 - (drops[i] * 0.005));
        
        // Couleur avec effet de luminosité
        if (drops[i] > canvas.height - fontSize * 2) {
          // Tête de colonne - plus brillante
          ctx.fillStyle = `rgba(0, 255, 65, ${depth})`;
          ctx.shadowColor = matrixGreen;
          ctx.shadowBlur = 10;
        } else {
          // Corps de colonne - standard
          ctx.fillStyle = `rgba(0, 255, 65, ${depth * 0.8})`;
          ctx.shadowBlur = 0;
        }
        
        // Dessiner le caractère - centré
        ctx.fillText(text, i * fontSize + fontSize/2, drops[i]);
        
        // Réinitialiser l'ombre
        ctx.shadowBlur = 0;
        
        // Vitesse accélérée
        drops[i] += 4; // Plus rapide
        
        // Reset quand ça sort de l'écran
        if (drops[i] > canvas.height + fontSize) {
          drops[i] = -fontSize;
          // Régénérer les caractères pour cette colonne
          for (let j = 0; j < 30; j++) {
            charArrays[i][j] = characters[Math.floor(Math.random() * characters.length)];
          }
        }
      }
    };

    // Vitesse d'animation accélérée
    const interval = setInterval(draw, 30); // Plus rapide

    return () => clearInterval(interval);
  }, [dimensions]);

  return (
    <div className="fixed inset-0 pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ 
          background: 'radial-gradient(circle at center, rgba(0,10,0,0.9) 0%, rgba(0,0,0,1) 100%)',
          filter: 'contrast(1.2) brightness(1.1)' // Améliore la netteté
        }}
      />
      
      {/* Slogan overlay - sans animations flottantes */}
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

      {/* Effet de scanline subtil */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div 
          className="w-full h-full"
          style={{
            background: 'linear-gradient(0deg, transparent 50%, rgba(0,255,65,0.03) 50%)',
            backgroundSize: '100% 4px',
            animation: 'scanline 8s linear infinite'
          }}
        />
      </div>
    </div>
  );
};

export default MatrixRain;