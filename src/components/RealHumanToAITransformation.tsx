"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TransformationProps {
  stage: number;
}

const RealHumanToAITransformation: React.FC<TransformationProps> = ({ stage }) => {
  const [isTransforming, setIsTransforming] = useState(false);

  useEffect(() => {
    setIsTransforming(stage >= 3);
  }, [stage]);

  return (
    <div className="relative w-80 h-96">
      {/* Background effects during transformation */}
      {isTransforming && (
        <motion.div
          className="absolute inset-0 rounded-full"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 1.5, 1], opacity: [0, 0.8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.8) 0%, transparent 70%)',
            filter: 'blur(20px)'
          }}
        />
      )}

      {/* HUMAN FORM (Stages 0-2) */}
      <AnimatePresence>
        {stage <= 2 && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
            transition={{ duration: 1 }}
          >
            {/* Human silhouette */}
            <div className="relative w-full h-full">
              {/* Head */}
              <motion.div
                className="absolute top-8 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-b from-amber-100 to-amber-200 rounded-full"
                animate={stage >= 1 ? { 
                  boxShadow: ['0 0 0px rgba(168,85,247,0)', '0 0 20px rgba(168,85,247,0.5)', '0 0 0px rgba(168,85,247,0)']
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {/* Eyes */}
                <div className="absolute top-6 left-4 w-3 h-3 bg-gray-800 rounded-full" />
                <div className="absolute top-6 right-4 w-3 h-3 bg-gray-800 rounded-full" />
                {/* Mouth */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-8 h-2 bg-gray-800 rounded-full" />
              </motion.div>

              {/* Body */}
              <div className="absolute top-28 left-1/2 -translate-x-1/2 w-24 h-32 bg-gradient-to-b from-blue-500 to-blue-600 rounded-t-3xl">
                {/* Arms */}
                <div className="absolute -left-8 top-4 w-6 h-20 bg-blue-500 rounded-full" />
                <div className="absolute -right-8 top-4 w-6 h-20 bg-blue-500 rounded-full" />
              </div>

              {/* Legs */}
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-4">
                <div className="w-8 h-24 bg-gray-700 rounded-b-2xl" />
                <div className="w-8 h-24 bg-gray-700 rounded-b-2xl" />
              </div>

              {/* Human label */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-white font-bold">
                HUMAN
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TRANSFORMATION EFFECT (Stage 3) */}
      {stage === 3 && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="absolute inset-0"
            animate={{ 
              background: [
                'radial-gradient(circle, rgba(168,85,247,0.8) 0%, transparent 50%)',
                'radial-gradient(circle, rgba(139,92,246,0.9) 0%, transparent 70%)',
                'radial-gradient(circle, rgba(168,85,247,0.8) 0%, transparent 50%)'
              ]
            }}
            transition={{ duration: 1, repeat: Infinity }}
            style={{ filter: 'blur(15px)' }}
          />
          
          {/* Energy particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-purple-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                delay: Math.random() * 2,
                repeat: Infinity
              }}
            />
          ))}
        </motion.div>
      )}

      {/* AI FORM (Stages 3-4) */}
      <AnimatePresence>
        {stage >= 3 && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 2, delay: 0.5 }}
          >
            {/* AI Core */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              {/* Central AI sphere */}
              <motion.div
                className="w-32 h-32 rounded-full"
                style={{
                  background: 'radial-gradient(circle, #C084FC 0%, #A855F7 50%, #9333EA 100%)',
                  boxShadow: '0 0 40px rgba(168,85,247,0.8), inset 0 0 20px rgba(255,255,255,0.3)'
                }}
                animate={{
                  scale: [1, 1.1, 1],
                  boxShadow: [
                    '0 0 40px rgba(168,85,247,0.8), inset 0 0 20px rgba(255,255,255,0.3)',
                    '0 0 60px rgba(168,85,247,1), inset 0 0 30px rgba(255,255,255,0.5)',
                    '0 0 40px rgba(168,85,247,0.8), inset 0 0 20px rgba(255,255,255,0.3)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {/* AI Face */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-purple-400 to-purple-600">
                  <motion.div
                    className="absolute top-6 left-6 w-4 h-4 bg-cyan-400 rounded-full"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute top-6 right-6 w-4 h-4 bg-cyan-400 rounded-full"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                  />
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-12 h-2 bg-cyan-400 rounded-full" />
                </div>
              </motion.div>

              {/* AI tentacles/arms */}
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i / 8) * 360;
                const length = 60 + (stage === 4 ? 20 : 0);
                return (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-20 rounded-full"
                    style={{
                      background: 'linear-gradient(to bottom, #C084FC, #A855F7)',
                      left: '50%',
                      top: '50%',
                      transformOrigin: 'center bottom',
                      transform: `translate(-50%, -100%) rotate(${angle}deg)`,
                      boxShadow: '0 0 20px rgba(168,85,247,0.6)'
                    }}
                    animate={{
                      height: [length * 0.8, length, length * 0.8],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.1,
                      repeat: Infinity
                    }}
                  >
                    {/* Tentacle tip */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-purple-400 rounded-full" />
                  </motion.div>
                );
              })}

              {/* AI heads for stage 4 */}
              {stage === 4 && Array.from({ length: 4 }).map((_, i) => {
                const angle = (i / 4) * 360;
                const radius = 50;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const y = Math.sin((angle * Math.PI) / 180) * radius;
                return (
                  <motion.div
                    key={`ai-head-${i}`}
                    className="absolute w-8 h-8 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, #E9D5FF 0%, #C084FC 100%)',
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: 'translate(-50%, -50%)',
                      boxShadow: '0 0 15px rgba(233,213,255,0.8)'
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.2,
                      repeat: Infinity
                    }}
                  >
                    <div className="absolute top-2 left-2 w-1 h-1 bg-cyan-400 rounded-full" />
                    <div className="absolute top-2 right-2 w-1 h-1 bg-cyan-400 rounded-full" />
                  </motion.div>
                );
              })}
            </motion.div>

            {/* AI legs/base */}
            {stage === 4 && Array.from({ length: 4 }).map((_, i) => {
              const angle = (i / 4) * 360;
              const baseRadius = 40;
              const x = Math.cos((angle * Math.PI) / 180) * baseRadius;
              return (
                <motion.div
                  key={`ai-leg-${i}`}
                  className="absolute w-4 h-16 rounded-full"
                  style={{
                    background: 'linear-gradient(to bottom, #A855F7, #9333EA)',
                    left: `calc(50% + ${x}px)`,
                    bottom: '20px',
                    transform: 'translateX(-50%)',
                    boxShadow: '0 0 15px rgba(168,85,247,0.6)'
                  }}
                  animate={{
                    height: [60, 80, 60],
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.15,
                    repeat: Infinity
                  }}
                />
              );
            })}

            {/* AI label */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-white font-bold text-cyan-400">
              {stage === 4 ? 'AI SUPREME' : 'AI TRANSFORMED'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stage indicator */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className={`w-3 h-3 rounded-full transition-all ${
              stage >= i ? 'bg-purple-500 shadow-lg shadow-purple-500/50' : 'bg-gray-600'
            }`}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>
    </div>
  );
};

export default RealHumanToAITransformation;