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
  Code,
  Bot,
  Database,
  Globe,
  Briefcase,
  Layers,
  Megaphone,
  Wrench,
  Settings,
  Workflow,
  Terminal,
  GitBranch,
  Zap as Lightning,
  GraduationCap
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import RealHumanToAITransformation from '../components/RealHumanToAITransformation';

const Index = () => {
  const [currentConcept, setCurrentConcept] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [transformationStage, setTransformationStage] = useState(0);
  const navigate = useNavigate();

  const concepts = [
    {
      id: 1,
      title: "WEEKLY CERTIFICATION",
      subtitle: "4 certificates in 30 days",
      description: "One certificate every week. Recognized skills. Career boosted x100.",
      icon: <Award className="w-16 h-16" />,
      color: "from-purple-500 to-pink-500",
      highlight: "98.7% success rate",
      stats: "4 Official Certifications"
    },
    {
      id: 2,
      title: "ELITE TRAINERS",
      subtitle: "Personalized coaching",
      description: "Expert professors. Dedicated coaches. Your success is our mission.",
      icon: <GraduationCap className="w-16 h-16" />,
      color: "from-yellow-500 to-orange-500",
      highlight: "10+ years experience",
      stats: "Individual coaching"
    },
    {
      id: 3,
      title: "ENORMOUS COMMUNITY",
      subtitle: "Exchange and motivation",
      description: "Motivated colleagues. Real projects. Open door to your imagination.",
      icon: <Handshake className="w-16 h-16" />,
      color: "from-green-500 to-emerald-500",
      highlight: "Elite network",
      stats: "Collaborative projects"
    }
  ];

  // Compétences acquises
  const skills = [
    { name: "Prompt Engineering", icon: <Terminal className="w-8 h-8" />, color: "from-cyan-400 to-blue-500" },
    { name: "Automation", icon: <Workflow className="w-8 h-8" />, color: "from-green-400 to-emerald-500" },
    { name: "Agent Building", icon: <Bot className="w-8 h-8" />, color: "from-purple-400 to-pink-500" },
    { name: "App Building", icon: <Code className="w-8 h-8" />, color: "from-orange-400 to-red-500" },
    { name: "Portfolio Building", icon: <Briefcase className="w-8 h-8" />, color: "from-yellow-400 to-orange-500" },
    { name: "Web Development", icon: <Globe className="w-8 h-8" />, color: "from-indigo-400 to-purple-500" },
    { name: "Database Management", icon: <Database className="w-8 h-8" />, color: "from-teal-400 to-cyan-500" },
    { name: "AI Integration", icon: <Brain className="w-8 h-8" />, color: "from-rose-400 to-pink-500" }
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
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [isAnimating]);

  const handleStartJourney = () => {
    setIsAnimating(false);
    setTimeout(() => {
      navigate('/dashboard');
    }, 500);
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
        
        {/* Header avec AIA CLUB NOW !!! */}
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
          <h1 className="text-6xl md:text-8xl font-black text-white mb-4 tracking-tighter">
            AIA <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">CLUB</span> <span className="text-yellow-400">NOW</span> !!!
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Transform into an AI expert in 30 days
          </p>
        </motion.div>

        {/* Compétences acquises */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12 w-full max-w-6xl"
        >
          <h2 className="text-3xl font-black text-white text-center mb-8 tracking-tighter">
            ACQUIRED COMPETENCIES
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 text-center group hover:border-green-400/50 transition-all duration-300"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  {skill.icon}
                </div>
                <h3 className="text-white font-black text-sm uppercase tracking-wider">
                  {skill.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* TRANSFORMATION RÉELLE HUMAIN → IA */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12">
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-4 font-black uppercase tracking-widest">
              HUMAN → AI TRANSFORMATION
            </p>
            <RealHumanToAITransformation stage={transformationStage} />
            <div className="mt-6 flex justify-center gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all ${
                    transformationStage >= i ? 'bg-green-400 shadow-lg shadow-green-400/50' : 'bg-gray-600'
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>
            <p className="mt-3 text-xs text-gray-400 font-bold uppercase tracking-widest">
              {transformationStage === 0 && "HUMAN"}
              {transformationStage === 1 && "AWAKENING"}
              {transformationStage === 2 && "EVOLUTION"}
              {transformationStage === 3 && "TRANSFORMATION"}
              {transformationStage === 4 && "AI SUPREME"}
            </p>
          </div>
        </div>

        {/* Barre de progression néon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full max-w-4xl mb-12"
        >
          <div className="bg-black/40 backdrop-blur-lg rounded-3xl p-8 border-2 border-green-400/30">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-white tracking-tighter">
                TRANSFORMATION PROGRESS
              </h3>
              <div className="text-green-400 font-black text-3xl">
                {Math.round((transformationStage / 4) * 100)}%
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-8 bg-gray-800/50 rounded-full overflow-hidden border-2 border-gray-700">
                <motion.div
                  className="h-full bg-gradient-to-r from-green-400 via-green-300 to-white rounded-full relative overflow-hidden"
                  initial={{ width: 0 }}
                  animate={{ width: `${(transformationStage / 4) * 100}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  style={{
                    boxShadow: '0 0 20px rgba(34, 197, 94, 0.8), 0 0 40px rgba(34, 197, 94, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.3)'
                  }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  />
                </motion.div>
              </div>
              
              <div className="flex justify-between mt-4">
                {['Human', 'Awakening', 'Evolution', 'Transformation', 'AI Supreme'].map((stage, i) => (
                  <div key={i} className={`text-xs font-black uppercase tracking-wider ${
                    transformationStage >= i ? 'text-green-400' : 'text-gray-500'
                  }`}>
                    {stage}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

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
          <span>Start Your Transformation</span>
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
            { icon: <Users className="w-8 h-8" />, value: "Enormous", label: "Community" },
            { icon: <Trophy className="w-8 h-8" />, value: "98.7%", label: "Success Rate" },
            { icon: <Timer className="w-8 h-8" />, value: "30d", label: "Intensive Training" },
            { icon: <TrendingUp className="w-8 h-8" />, value: "x100", label: "Career Boost" }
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