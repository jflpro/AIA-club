"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ChevronRight, Zap, Star, Users, Clock, Award, Shield, Sparkles, Brain, Cpu, Target, Trophy } from 'lucide-react';
import { AnonymousStorageService } from '../services/anonymousStorage';
import { useLanguage } from '../context/LanguageContext';
import TransformingCharacter from './TransformingCharacter';
import RealHumanToAITransformation from './RealHumanToAITransformation';

interface SimpleCyberpunkProps {
  onStart: () => void;
}

const SimpleCyberpunk: React.FC<SimpleCyberpunkProps> = ({ onStart }) => {
  const { language, t } = useLanguage();
  const [currentStage, setCurrentStage] = useState(0);
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, delay: number}>>([]);

  useEffect(() => {
    const session = AnonymousStorageService.getCurrentSession();
    if (session) {
      setCurrentStage(4);
    }

    // Animation sequence
    const timer1 = setTimeout(() => setCurrentStage(1), 1000);
    const timer2 = setTimeout(() => setCurrentStage(2), 3000);
    const timer3 = setTimeout(() => setCurrentStage(3), 6000);
    const timer4 = setTimeout(() => setCurrentStage(4), 9000);

    // Generate floating particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const features = [
    {
      icon: <Brain className="w-8 h-8 text-blue-500" />,
      title: "AI Fundamentals",
      description: "Master the core concepts of artificial intelligence"
    },
    {
      icon: <Cpu className="w-8 h-8 text-purple-500" />,
      title: "Machine Learning",
      description: "Deep dive into ML algorithms and applications"
    },
    {
      icon: <Target className="w-8 h-8 text-green-500" />,
      title: "Neural Networks",
      description: "Build and train sophisticated neural architectures"
    },
    {
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      title: "AI Mastery",
      description: "Become an AI expert in just 30 days"
    }
  ];

  const stats = [
    { number: "50,000+", label: "Members", icon: <Users className="w-6 h-6" /> },
    { number: "98.7%", label: "Success Rate", icon: <Star className="w-6 h-6" /> },
    { number: "30", label: "Days", icon: <Clock className="w-6 h-6" /> },
    { number: "4x", label: "Career Boost", icon: <Zap className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-pink-900/20" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1)_0%,transparent_50%)]" />
      
      {/* Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-yellow-400 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -100],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 6,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Header */}
      <header className="relative z-50 p-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-4"
          >
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-3 rounded-2xl">
              <Shield className="w-8 h-8 text-black" />
            </div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              AIA CLUB NOW
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-4"
          >
            <div className="text-xs font-black text-gray-400 uppercase tracking-widest">
              16:00{'>'}{'>'}{'>'}18:00 MON-FRI
            </div>
          </motion.div>
        </div>
      </header>

      {/* Hero Section with Transformation */}
      <section className="relative min-h-screen flex items-center justify-center px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Transformation Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              {currentStage <= 2 && (
                <motion.div
                  key="human"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex justify-center"
                >
                  <TransformingCharacter stage={currentStage} size="large" />
                </motion.div>
              )}
              
              {currentStage >= 3 && (
                <motion.div
                  key="ai"
                  initial={{ opacity: 0, scale: 1.2 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-center"
                >
                  <RealHumanToAITransformation stage={currentStage} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-8 -left-8 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full opacity-60"
            />
            <motion.div
              animate={{ y: [0, 20, 0], rotate: [0, -15, 15, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-8 -right-8 w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full opacity-60"
            />
          </motion.div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full text-sm font-bold">
                <Sparkles className="w-4 h-4 mr-2" />
                {t('stat_anon')}
              </div>

              <h2 className="text-6xl lg:text-7xl font-black leading-none">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  Transform Your Career
                </span>
                <br />
                <span className="text-white">
                  with AI in 30 Days
                </span>
              </h2>

              <p className="text-xl text-gray-300 leading-relaxed">
                Join the elite 1% who are mastering AI. Our intensive program transforms beginners into AI experts through immersive, hands-on training.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20"
                >
                  <div className="flex items-center justify-between mb-2">
                    {stat.icon}
                    <span className="text-2xl font-black text-yellow-400">{stat.number}</span>
                  </div>
                  <p className="text-sm text-gray-300 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onStart}
                className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-10 py-5 rounded-2xl font-black text-xl hover:shadow-2xl hover:shadow-yellow-400/50 transition-all flex items-center justify-center"
              >
                <Play className="w-6 h-6 mr-3 fill-current" />
                START YOUR TRANSFORMATION
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
              >
                Watch Demo
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl font-black mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                What You'll Master
              </span>
            </h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our comprehensive curriculum covers everything from AI fundamentals to advanced machine learning
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 hover:border-white/40 transition-all group"
              >
                <div className="mb-6 transform group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-black text-white mb-3">{feature.title}</h4>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 px-8 bg-gradient-to-r from-purple-900/50 to-pink-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <Award className="w-20 h-20 text-yellow-400 mx-auto" />
            
            <h3 className="text-5xl font-black">
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Ready to Join the AI Elite?
              </span>
            </h3>
            
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Don't wait. The future belongs to those who master AI today. Start your transformation now.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-12 py-6 rounded-3xl font-black text-2xl hover:shadow-2xl hover:shadow-yellow-400/50 transition-all flex items-center justify-center mx-auto"
            >
              <Trophy className="w-8 h-8 mr-4" />
              BEGIN YOUR AI JOURNEY
              <ChevronRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SimpleCyberpunk;