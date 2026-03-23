"use client";

import React, { useState, useEffect, useRef } from 'react';

const MatrixRain: React.FC = () => {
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
      drops[i] = Math.random() * -500 - Math.random() * 300;
      speeds[i] = Math.random() * 8 + 1; // Entre 1 et 9 pixels par frame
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
                ctx.shadowColor = matrixGreenBright;
                ctx.shadowBlur = 20;
                ctx.fillStyle = matrixGreenBright;
              } else if (currentDrop > canvas.height - fontSize * 4) {
                ctx.shadowColor = matrixGreen;
                ctx.shadowBlur = 10;
                ctx.fillStyle = matrixGreen;
              } else {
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
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ 
        background: 'radial-gradient(circle at center, rgba(0,8,0,0.95) 0%, rgba(0,0,0,1) 100%)',
        filter: 'contrast(1.2) brightness(1.1)'
      }}
    />
  );
};

export default MatrixRain;