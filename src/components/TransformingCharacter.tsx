"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TransformingCharacterProps {
  stage: number;
  size?: 'small' | 'medium' | 'large';
}

const TransformingCharacter: React.FC<TransformingCharacterProps> = ({ stage, size = 'large' }) => {
  const [pixelSize, setPixelSize] = useState(4);
  
  useEffect(() => {
    const sizes = { small: 2, medium: 3, large: 4 };
    setPixelSize(sizes[size]);
  }, [size]);

  // Configuration pour chaque stade de transformation
  const stages = [
    { 
      name: 'Human', 
      heads: 1, 
      arms: 2, 
      legs: 2, 
      glow: false,
      colors: { primary: '#3B82F6', secondary: '#1E40AF', accent: '#60A5FA' }
    },
    { 
      name: 'Awakening', 
      heads: 2, 
      arms: 4, 
      legs: 2, 
      glow: false,
      colors: { primary: '#6366F1', secondary: '#4F46E5', accent: '#8B5CF6' }
    },
    { 
      name: 'Evolution', 
      heads: 3, 
      arms: 6, 
      legs: 3, 
      glow: false,
      colors: { primary: '#8B5CF6', secondary: '#7C3AED', accent: '#A855F7' }
    },
    { 
      name: 'Transformation', 
      heads: 4, 
      arms: 8, 
      legs: 4, 
      glow: true,
      colors: { primary: '#A855F7', secondary: '#9333EA', accent: '#C084FC' }
    },
    { 
      name: 'AI Supreme', 
      heads: 4, 
      arms: 8, 
      legs: 4, 
      glow: true,
      colors: { primary: '#C084FC', secondary: '#A855F7', accent: '#E9D5FF' }
    }
  ];

  const currentStage = stages[stage] || stages[0];

  // Pixel art character with proper anatomy - VRAI PIXEL ART
  const PixelHead = ({ index, total }: { index: number; total: number }) => {
    const angle = (index / total) * 360;
    const radius = total === 1 ? 0 : 35;
    const x = Math.cos((angle * Math.PI) / 180) * radius;
    const y = Math.sin((angle * Math.PI) / 180) * radius - 50;

    return (
      <motion.div
        className="absolute"
        style={{ 
          left: `calc(50% + ${x}px)`, 
          top: `calc(50% + ${y}px)`,
          transform: 'translate(-50%, -50%)'
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
      >
        {/* Tête en pixel art - VRAI PIXEL PAR PIXEL */}
        <div 
          className="relative"
          style={{ 
            width: `${pixelSize * 8}px`, 
            height: `${pixelSize * 8}px`,
            backgroundColor: currentStage.colors.primary,
            imageRendering: 'pixelated',
            boxShadow: currentStage.glow ? `0 0 ${pixelSize * 3}px ${currentStage.colors.accent}` : 'none'
          }}
        >
          {/* Yeux pixels */}
          <div className="absolute" style={{ 
            left: `${pixelSize * 2}px`, 
            top: `${pixelSize * 2}px`,
            width: `${pixelSize}px`,
            height: `${pixelSize}px`,
            backgroundColor: '#FFFFFF',
            imageRendering: 'pixelated'
          }} />
          <div className="absolute" style={{ 
            left: `${pixelSize * 5}px`, 
            top: `${pixelSize * 2}px`,
            width: `${pixelSize}px`,
            height: `${pixelSize}px`,
            backgroundColor: '#FFFFFF',
            imageRendering: 'pixelated'
          }} />
          
          {/* Interface AI pour stades avancés */}
          {stage >= 3 && (
            <>
              <div className="absolute" style={{
                left: `${pixelSize * 1}px`,
                top: `${pixelSize * 5}px`,
                width: `${pixelSize * 2}px`,
                height: `${pixelSize}px`,
                backgroundColor: currentStage.colors.accent,
                animation: 'pulse 1s infinite',
                imageRendering: 'pixelated'
              }} />
              <div className="absolute" style={{
                left: `${pixelSize * 5}px`,
                top: `${pixelSize * 5}px`,
                width: `${pixelSize * 2}px`,
                height: `${pixelSize}px`,
                backgroundColor: currentStage.colors.accent,
                animation: 'pulse 1s infinite 0.5s',
                imageRendering: 'pixelated'
              }} />
            </>
          )}
        </div>
      </motion.div>
    );
  };

  const PixelTorso = () => (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 150 }}
    >
      {/* Torse principal - ANATOMIE CORRECTE */}
      <div 
        style={{ 
          width: `${pixelSize * 12}px`, 
          height: `${pixelSize * 16}px`,
          backgroundColor: currentStage.colors.primary,
          imageRendering: 'pixelated',
          boxShadow: currentStage.glow ? `0 0 ${pixelSize * 4}px ${currentStage.colors.accent}` : 'none'
        }}
        className="relative"
      >
        {/* Détail thoracique */}
        <div className="absolute" style={{
          left: `${pixelSize * 2}px`,
          top: `${pixelSize * 2}px`,
          width: `${pixelSize * 8}px`,
          height: `${pixelSize * 4}px`,
          backgroundColor: currentStage.colors.secondary,
          imageRendering: 'pixelated'
        }} />
        
        {/* Cœur IA pour stades transformés */}
        {stage >= 3 && (
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <div style={{
              width: `${pixelSize * 3}px`,
              height: `${pixelSize * 3}px`,
              backgroundColor: currentStage.colors.accent,
              borderRadius: '50%',
              imageRendering: 'pixelated'
            }} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );

  const PixelArm = ({ index, total }: { index: number; total: number }) => {
    const side = index % 2 === 0 ? 'left' : 'right';
    const armIndex = Math.floor(index / 2);
    const verticalOffset = armIndex * 15;
    
    return (
      <motion.div
        className="absolute"
        style={{
          [side]: '15%',
          top: `calc(35% + ${verticalOffset}px)`,
          transformOrigin: side === 'left' ? 'left center' : 'right center'
        }}
        initial={{ scale: 0, rotate: side === 'left' ? -45 : 45 }}
        animate={{ 
          scale: 1, 
          rotate: side === 'left' ? -20 - armIndex * 10 : 20 + armIndex * 10 
        }}
        transition={{ delay: index * 0.1, type: "spring", stiffness: 180 }}
      >
        {/* Épaule - connectée au torse */}
        <div style={{
          width: `${pixelSize * 4}px`,
          height: `${pixelSize * 6}px`,
          backgroundColor: currentStage.colors.primary,
          imageRendering: 'pixelated'
        }} />
        
        {/* Bras (biceps) */}
        <div style={{
          width: `${pixelSize * 3}px`,
          height: `${pixelSize * 8}px`,
          backgroundColor: currentStage.colors.secondary,
          marginTop: `${pixelSize}px`,
          marginLeft: side === 'left' ? `${pixelSize * 0.5}px` : 'auto',
          marginRight: side === 'right' ? `${pixelSize * 0.5}px` : 'auto',
          imageRendering: 'pixelated'
        }} />
        
        {/* Avant-bras */}
        <div style={{
          width: `${pixelSize * 3}px`,
          height: `${pixelSize * 6}px`,
          backgroundColor: currentStage.colors.primary,
          marginTop: `${pixelSize}px`,
          imageRendering: 'pixelated'
        }} />
        
        {/* Main - connectée à l'avant-bras */}
        <div style={{
          width: `${pixelSize * 2}px`,
          height: `${pixelSize * 3}px`,
          backgroundColor: currentStage.colors.accent,
          marginTop: `${pixelSize}px`,
          marginLeft: side === 'left' ? `${pixelSize * 0.5}px` : 'auto',
          marginRight: side === 'right' ? `${pixelSize * 0.5}px` : 'auto',
          imageRendering: 'pixelated',
          animation: stage >= 3 ? 'pulse 1.5s infinite' : 'none'
        }} />
      </motion.div>
    );
  };

  const PixelLeg = ({ index, total }: { index: number; total: number }) => {
    const spread = total === 2 ? 20 : 12;
    const horizontalOffset = (index - (total - 1) / 2) * spread;
    
    return (
      <motion.div
        className="absolute"
        style={{
          left: `calc(50% + ${horizontalOffset}px)`,
          bottom: '8%',
          transform: 'translateX(-50%)'
        }}
        initial={{ scale: 0, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ delay: index * 0.15, type: "spring", stiffness: 160 }}
      >
        {/* Hanche - connectée au bassin */}
        <div style={{
          width: `${pixelSize * 5}px`,
          height: `${pixelSize * 6}px`,
          backgroundColor: currentStage.colors.primary,
          imageRendering: 'pixelated'
        }} />
        
        {/* Cuisse */}
        <div style={{
          width: `${pixelSize * 4}px`,
          height: `${pixelSize * 10}px`,
          backgroundColor: currentStage.colors.secondary,
          marginTop: `${pixelSize}px`,
          marginLeft: `${pixelSize * 0.5}px`,
          imageRendering: 'pixelated'
        }} />
        
        {/* Genou */}
        <div style={{
          width: `${pixelSize * 4}px`,
          height: `${pixelSize * 2}px`,
          backgroundColor: currentStage.colors.accent,
          marginTop: `${pixelSize}px`,
          marginLeft: `${pixelSize * 0.5}px`,
          imageRendering: 'pixelated'
        }} />
        
        {/* Tibia */}
        <div style={{
          width: `${pixelSize * 3}px`,
          height: `${pixelSize * 8}px`,
          backgroundColor: currentStage.colors.primary,
          marginTop: `${pixelSize}px`,
          marginLeft: `${pixelSize}px`,
          imageRendering: 'pixelated'
        }} />
        
        {/* Pied - connecté au tibia */}
        <div style={{
          width: `${pixelSize * 5}px`,
          height: `${pixelSize * 3}px`,
          backgroundColor: currentStage.colors.accent,
          marginTop: `${pixelSize}px`,
          marginLeft: `${pixelSize * 0.5}px`,
          imageRendering: 'pixelated'
        }} />
      </motion.div>
    );
  };

  return (
    <div className="relative" style={{ width: '280px', height: '380px' }}>
      {/* Effet de lueur d'arrière-plan pour les stades transformés */}
      {currentStage.glow && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, ${currentStage.colors.accent}20 0%, transparent 70%)`,
            filter: 'blur(15px)'
          }}
          animate={{
            opacity: [0.5, 0.8, 0.5],
            scale: [1, 1.1, 1]
          }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      )}
      
      {/* Conteneur du personnage */}
      <div className="absolute inset-0">
        {/* Torse - centre du corps */}
        <PixelTorso />
        
        {/* Têtes - positionnées autour du cou */}
        {Array.from({ length: currentStage.heads }).map((_, i) => (
          <PixelHead key={`head-${i}`} index={i} total={currentStage.heads} />
        ))}
        
        {/* Bras - connectés aux épaules */}
        {Array.from({ length: currentStage.arms }).map((_, i) => (
          <PixelArm key={`arm-${i}`} index={i} total={currentStage.arms} />
        ))}
        
        {/* Jambes - connectées au bassin */}
        {Array.from({ length: currentStage.legs }).map((_, i) => (
          <PixelLeg key={`leg-${i}`} index={i} total={currentStage.legs} />
        ))}
        
        {/* Effets de particules pour les stades IA */}
        {stage >= 3 && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  backgroundColor: currentStage.colors.accent,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  imageRendering: 'pixelated'
                }}
                animate={{
                  x: [0, (Math.random() - 0.5) * 40],
                  y: [0, (Math.random() - 0.5) * 40],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2 + Math.random() * 2,
                  delay: Math.random() * 2
                }}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Nom du stade */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-white font-black text-sm uppercase tracking-widest">
          {currentStage.name}
        </p>
      </motion.div>
    </div>
  );
};

export default TransformingCharacter;