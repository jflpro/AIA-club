"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Rocket, 
  Users, 
  Trophy, 
  Star,
  Zap,
  Target,
  Crown,
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle,
  Timer,
  TrendingUp,
  Brain,
  Cpu,
  Lightbulb,
  Award,
  Handshake,
  Eye,
  Hexagon,
  Bot,
  Layers,
  Code,
  Palette,
  Megaphone,
  Globe,
  Briefcase,
  GraduationCap,
  Heart,
  Shield,
  Infinity,
  Atom,
  DNA,
  Microscope
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const [currentConcept, setCurrentConcept] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [transformationStage, setTransformationStage] = useState(0);
  const navigate = useNavigate();

  const concepts = [
    {
      id: 1,
      title: "CERTIFICATION HEBDO",
      subtitle: "4 certificats en 30 jours",
      description: "Un certificat chaque semaine. Compétences reconnues. Carrière boostée x100.",
      icon: <Award className="w-16 h-16" />,
      color: "from-purple-500 to-pink-500",
      highlight: "98.7% de taux de réussite",
      stats: "4 Certifications Officielles"
    },
    {
      id: 2,
      title: "TRAINERS D'EXCEPTION",
      subtitle: "Accompagnement personnalisé",
      description: "Professeurs experts. Coachs dédiés. Votre succès est notre mission.",
      icon: <GraduationCap className="w-16 h-16" />,
      color: "from-yellow-500 to-orange-500",
      highlight: "10+ années d'expérience",
      stats: "Coachings individuels"
    },
    {
      id: 3,
      title: "COMMUNAUTÉ D'ÉLITE",
      subtitle: "Échange et motivation",
      description: "Collegues motivés. Projets réels. Porte ouverte à votre imagination.",
      icon: <Handshake className="w-16 h-16" />,
      color: "from-green-500 to-emerald-500",
      highlight: "50,000+ membres actifs",
      stats: "Projets collaboratifs"
    }
  ];

  // Animation de transformation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentConcept((prev) => (prev + 1) % concepts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isAnimating) {
      const timer = setInterval(() => {
        setTransformationStage((prev) => (prev + 1) % 5);
      }, 1500);
      return () => clearInterval(timer);
    }
  }, [isAnimating]);

  const handleStartJourney = () => {
    setIsAnimating(false);
    setTimeout(() => {
      navigate('/dashboard');
    }, 500);
  };

  // Composant de l'être humain-AI transformant
  const TransformingBeing = ({ stage }: { stage: number }) => {
    const parts = [
      { name: 'tête', count: 1, icon: <Brain className="w-8 h-8" /> },
      { name: 'bras', count: 2, icon: <Handshake className="w-8 h-8" /> },
      { name: 'jambe', count: 2, icon: <Zap className="w-8 h-8" /> }
    ];

    const transformations = [
      { heads: 1, arms: 2, legs: 2 },
      { heads: 2, arms: 4, legs: 2 },
      { heads: 3, arms: 6, legs: 3 },
      { heads: 4, arms: 8, legs: 4 },
      { heads: 4, arms: 8, legs: 4, glowing: true }
    ];

    const t = transformations[stage];

    return (
      <motion.div
        className="relative w-64 h-80"
        animate={{ scale: stage === 4 ? 1.1 : 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Corps central */}
        <motion.div
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-32 rounded-3xl flex items-center justify-center ${
            stage >= 3 
              ? 'bg-gradient-to-br from-purple-600 to-pink-600 shadow-[0_0_50px_rgba(168,85,247,0.6)]' 
              : 'bg-gradient-to-br from-blue-600 to-indigo-600'
          }`}
          animate={stage >= 3 ? { 
            boxShadow: ["0 0 20px rgba(168,85,247,0.3)", "0 0 60px rgba(168,85,247,0.8)", "0 0 20px rgba(168,85,247,0.3)"]
          } : {}}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Cpu className={`w-12 h-12 ${stage >= 3 ? 'text-white' : 'text-blue-200'}`} />
        </motion.div>

        {/* Têtes */}
        {Array.from({ length: t.heads }).map((_, i) => (
          <motion.div
            key={`head-${i}`}
            className={`absolute w-14 h-14 rounded-full flex items-center justify-center ${
              stage >= 3
                ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                : 'bg-gradient-to-br from-blue-500 to-indigo-500'
            }`}
            style={{
              left: '50%',
              top: i === 0 ? '5%' : `${5 + i * 18}%`,
              transform: 'translateX(-50%)'
            }}
            animate={stage >= 3 ? {
              boxShadow: ["0 0 10px rgba(168,85,247,0.3)", "0 0 30px rgba(168,85,247,0.7)", "0 0 10px rgba(168,85,247,0.3)"]
            } : {}}
            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
          >
            <Bot className="w-7 h-7 text-white" />
          </motion.div>
        ))}

        {/* Bras */}
        {Array.from({ length: t.arms }).map((_, i) => (
          <motion.div
            key={`arm-${i}`}
            className={`absolute w-10 h-20 rounded-full flex items-center justify-center ${
              stage >= 3
                ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                : 'bg-gradient-to-br from-blue-500 to-indigo-500'
            }`}
            style={{
              left: i % 2 === 0 ? '5%' : 'auto',
              right: i % 2 === 1 ? '5%' : 'auto',
              top: '35%',
              transform: `rotate(${i % 2 === 0 ? -30 + i * 15 : 30 - i * 15}deg)`
            }}
            animate={stage >= 3 ? {
              boxShadow: ["0 0 10px rgba(168,85,247,0.3)", "0 0 30px rgba(168,85,247,0.7)", "0 0 10px rgba(168,85,247,0.3)"]
            } : {}}
            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
          >
            <Handshake className="w-5 h-5 text-white" />
          </motion.div>
        ))}

        {/* Jambes */}
        {Array.from({ length: t.legs }).map((_, i) => (
          <motion.div
            key={`leg-${i}`}
            className={`absolute w-8 h-24 rounded-full flex items-center justify-center ${
              stage >= 3
                ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                : 'bg-gradient-to-br from-blue-500 to-indigo-500'
            }`}
            style={{
              left: i % 2 === 0 ? '35%' : '55%',
              top: '75%',
              transform: `rotate(${i % 2 === 0 ? 15 : -15}deg)`
            }}
            animate={stage >= 3 ? {
              boxShadow: ["0 0 10px rgba(168,85,247,0.3)", "0 0 30px rgba(168,85,247,0.7)", "0 0 10px rgba(168,85,247,0.3)"]
            } : {}}
            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.15 }}
          >
            <Zap className="w-5 h-5 text-white" />
          </motion.div>
        ))}

        {/* Effet de particules quand transformé */}
        {stage >= 3 && (
          <div className="absolute inset-0 overflow-hidden rounded-full">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                className="absolute w-2 h-2 bg-purple-400 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`
                }}
                animate={{
                  x: [0, (Math.random() - 0.5) * 100],
                  y: [0, (Math.random() - 0.5) * 100],
                  opacity: [1, 0]
                }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.1 }}
              />
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        
        {/* Header */}
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-12 h-12 text-yellow-400" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter">
            AIA <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">CLUB</span> <span className="text-yellow-400">NOW</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Transformedez-vous en expert IA en 30 jours
          </p>
        </motion.div>

        {/* Transformation Display */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12">
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-4 font-bold uppercase tracking-widest">
              Votre Transformation
            </p>
            <TransformingBeing stage={transformationStage} />
            <div className="mt-4 flex justify-center gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    transformationStage >= i ? 'bg-purple-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-500">
              {transformationStage === 0 && "Humain"}
              {transformationStage === 1 && "Éveil"}
              {transformationStage === 2 && "Évolution"}
              {transformationStage === 3 && "Transformation"}
              {transformationStage === 4 && "IA Suprême"}
            </p>
          </div>
        </div>

        {/* Concept Carousel */}
        <div className="max-w-4xl w-full mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentConcept}
              initial={{ opacity: 0, x: 100, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className={`p-6 rounded-2xl bg-gradient-to-br ${concepts[currentConcept].color}`}>
                  {concepts[currentConcept].icon}
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl md:text-4xl font-black text-white mb-2">
                    {concepts[currentConcept].title}
                  </h2>
                  <h3 className="text-xl md:text-2xl text-gray-300 mb-4">
                    {concepts[currentConcept].subtitle}
                  </h3>
                  <p className="text-gray-400 mb-4 text-lg">
                    {concepts[currentConcept].description}
                  </p>
                  <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-yellow-400">
                    <Star className="w-4 h-4" />
                    <span>{concepts[currentConcept].highlight}</span>
                  </div>
                  <div className="mt-4 text-xs text-gray-500 uppercase tracking-widest">
                    {concepts[currentConcept].stats}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStartJourney}
          className="group relative bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-6 rounded-3xl font-black text-xl flex items-center gap-3 shadow-2xl hover:shadow-purple-500/25 transition-all duration-300"
        >
          <span>Commencer la transformation</span>
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowRight className="w-6 h-6" />
          </motion.div>
        </motion.button>

        {/* Stats */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: <Users className="w-8 h-8" />, value: "50K+", label: "Membres actifs" },
            { icon: <Trophy className="w-8 h-8" />, value: "98.7%", label: "Taux de réussite" },
            { icon: <Timer className="w-8 h-8" />, value: "30j", label: "Formation intensive" },
            { icon: <TrendingUp className="w-8 h-8" />, value: "x100", label: "Boost carrière" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center p-4 bg-white/5 rounded-2xl border border-white/10"
            >
              <div className="text-purple-400 mb-2 flex justify-center">{stat.icon}</div>
              <div className="text-2xl font-black text-white">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute top-20 left-20 text-purple-400/30"
        >
          <Zap className="w-16 h-16" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 4, delay: 1 }}
          className="absolute bottom-20 right-20 text-pink-400/30"
        >
          <Star className="w-20 h-20" />
        </motion.div>
      </div>
    </div>
  );
};

export default Index;