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
  Lightbulb
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const [currentConcept, setCurrentConcept] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const navigate = useNavigate();

  const concepts = [
    {
      id: 1,
      title: "MISSION IMPOSSIBLE",
      subtitle: "Devenez un agent IA en 30 jours",
      description: "Chaque jour = une mission secrète. Chaque mission = un skill IA maîtrisé.",
      icon: <Target className="w-16 h-16" />,
      color: "from-purple-500 to-pink-500",
      highlight: "91% des membres atteignent le niveau Expert",
      stats: "50,000+ agents formés"
    },
    {
      id: 2,
      title: "COMMUNAUTÉ D'ÉLITE",
      subtitle: "Rejoignez les 1% qui préparent l'avenir",
      description: "Accès exclusif à un réseau de visionnaires et créateurs d'IA.",
      icon: <Crown className="w-16 h-16" />,
      color: "from-yellow-500 to-orange-500",
      highlight: "Plus de 10,000 leaders tech déjà membres",
      stats: "Réseau VIP mondial"
    },
    {
      id: 3,
      title: "RÉSULTATS GARANTIS",
      subtitle: "Maîtrisez l'IA ou vous êtes remboursés",
      description: "15 modules éprouvés. 30 jours pour transformer votre carrière.",
      icon: <Trophy className="w-16 h-16" />,
      color: "from-green-500 to-emerald-500",
      highlight: "Taux de réussite: 98.7%",
      stats: "Certification reconnue"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentConcept((prev) => (prev + 1) % concepts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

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
        
        {/* Header */}
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-12 h-12 text-yellow-400" />
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-4 tracking-tighter">
            AIA <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">CLUB</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            L'élite mondiale de l'intelligence artificielle vous attend
          </p>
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
          <span>Commencer l'aventure</span>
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
            { icon: <TrendingUp className="w-8 h-8" />, value: "3x", label: "Boost de carrière" }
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