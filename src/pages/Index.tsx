import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Code, Zap, Shield, Sword, Sparkles, Scroll, Mountain, Skull, Menu, X, ArrowRight } from 'lucide-react';

const Index = () => {
  const [showAnimation, setShowAnimation] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAnimation(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  // Couleurs MTG authentiques
  const mtgColors = {
    white: '#F9FAFB',
    blue: '#3B82F6',
    black: '#1F2937',
    red: '#EF4444',
    green: '#10B981',
    colorless: '#6B7280',
    artifact: '#D97706'
  };

  // Animation Monolithe Sinistre
  const sinisterMonolith = {
    name: "Monolithe Sinistre",
    type: "Artifact",
    cost: "{7}",
    description: "Ancient power source of dark knowledge",
    color: "from-gray-800 via-purple-900 to-black",
    icon: <Mountain className="w-8 h-8" />,
    stats: "Power: ∞ / Toughness: Indestructible",
    flavor: "Ceux qui le contemplent trouvent la sagesse... ou la folie."
  };

  const skills = [
    { name: 'Go', level: 95, color: 'bg-cyan-500', icon: <Zap className="w-4 h-4" /> },
    { name: 'Microservices', level: 90, color: 'bg-blue-500', icon: <Shield className="w-4 h-4" /> },
    { name: 'Event-driven Architecture', level: 88, color: 'bg-purple-500', icon: <Sparkles className="w-4 h-4" /> },
    { name: 'RabbitMQ', level: 85, color: 'bg-orange-500', icon: <Scroll className="w-4 h-4" /> },
    { name: 'MySQL', level: 92, color: 'bg-green-500', icon: <Mountain className="w-4 h-4" /> },
    { name: 'Kubernetes', level: 80, color: 'bg-indigo-500', icon: <Sword className="w-4 h-4" /> }
  ];

  const projects = [
    {
      id: 1,
      title: 'Cardmarket Microservices',
      description: 'Transformation d\'une architecture PHP monolithique vers des microservices Go',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop',
      tags: ['Go', 'RabbitMQ', 'Docker', 'Kubernetes'],
      power: 'Transforms legacy systems into scalable architectures',
      toughness: 'Handles millions of card transactions'
    },
    {
      id: 2,
      title: 'Event-Driven Trading Platform',
      description: 'Système de trading de cartes basé sur les événements avec RabbitMQ',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop',
      tags: ['Go', 'Event-Driven', 'RabbitMQ', 'MySQL'],
      power: 'Processes thousands of trades per second',
      toughness: 'Maintains data consistency across services'
    },
    {
      id: 3,
      title: 'Domain-Driven Card Catalog',
      description: 'Catalogue de cartes conçu avec Domain-Driven Design principles',
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop',
      tags: ['DDD', 'Go', 'API-First', 'OpenSearch'],
      power: 'Organizes millions of card variants',
      toughness: 'Provides lightning-fast search results'
    }
  ];

  if (showAnimation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex items-center justify-center overflow-hidden">
        {/* Particules de mana MTG */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                backgroundColor: ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6'][i % 5]
              }}
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: 0
              }}
              animate={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: Math.random() * 8 + 8,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>

        {/* Carte Monolithe Sinistre Animation */}
        <div className="relative z-10">
          <motion.div
            className={`w-80 h-96 bg-gradient-to-br ${sinisterMonolith.color} rounded-xl p-6 shadow-2xl border-2 border-purple-500/50 relative overflow-hidden`}
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 2, type: "spring" }}
          >
            {/* Effet de brume sinistre */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Header de carte */}
            <div className="flex justify-between items-center mb-4 relative z-10">
              <span className="text-purple-300 text-xs font-bold">{sinisterMonolith.cost}</span>
              <div className="p-2 bg-purple-500/20 rounded-lg border border-purple-400/30">
                {sinisterMonolith.icon}
              </div>
            </div>

            {/* Nom de la carte */}
            <h3 className="text-white font-black text-xl mb-2 relative z-10">{sinisterMonolith.name}</h3>
            <p className="text-purple-300 text-xs mb-4 relative z-10">{sinisterMonolith.type}</p>

            {/* Art de la carte - Monolithe sinistre */}
            <motion.div 
              className="bg-gradient-to-b from-purple-900/50 to-black/80 rounded-lg h-32 mb-4 flex items-center justify-center relative z-10 border border-purple-500/30"
              animate={{ 
                boxShadow: ["0 0 20px rgba(147, 51, 234, 0.3)", "0 0 40px rgba(147, 51, 234, 0.6)", "0 0 20px rgba(147, 51, 234, 0.3)"]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="text-center">
                <Skull className="w-12 h-12 text-purple-400 mx-auto mb-2" />
                <div className="text-purple-300 text-xs">Ancient Power</div>
              </div>
            </motion.div>

            {/* Description */}
            <p className="text-purple-200 text-sm mb-4 relative z-10">{sinisterMonolith.description}</p>

            {/* Stats et flavor text */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-purple-300 text-xs">{sinisterMonolith.stats}</span>
              </div>
              <p className="text-purple-400 text-xs italic">"{sinisterMonolith.flavor}"</p>
            </div>
          </motion.div>

          {/* Transformation vers les compétences */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 6, duration: 1 }}
          >
            <h2 className="text-5xl font-black text-white mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ANCIENT POWER
              </span>
            </h2>
            <p className="text-xl text-purple-200">Transforming into Modern Skills</p>
          </motion.div>

          {/* Barre de chargement MTG */}
          <motion.div
            className="absolute bottom-20 left-1/2 -translate-x-1/2 w-80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 7 }}
          >
            <div className="bg-purple-900/50 rounded-full h-3 overflow-hidden border border-purple-500/30">
              <motion.div
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ delay: 7, duration: 3 }}
              />
            </div>
            <p className="text-center text-purple-300 text-sm mt-4 font-mono">Tapping into Portfolio...</p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      {/* Navigation avec thème MTG */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-purple-500/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center border border-purple-400/50">
                <Skull className="w-4 h-4 text-white" />
              </div>
              <span className="ml-3 font-black text-purple-300">MTG Developer</span>
            </div>

            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-purple-200 hover:text-purple-400 transition-colors font-bold">Accueil</a>
              <a href="#about" className="text-purple-200 hover:text-purple-400 transition-colors font-bold">Compétences</a>
              <a href="#projects" className="text-purple-200 hover:text-purple-400 transition-colors font-bold">Projets</a>
              <a href="#contact" className="text-purple-200 hover:text-purple-400 transition-colors font-bold">Contact</a>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-purple-900/50 border border-purple-500/30"
            >
              {isMenuOpen ? <X className="w-6 h-6 text-purple-300" /> : <Menu className="w-6 h-6 text-purple-300" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section avec thème Monolithe Sinistre */}
      <section id="home" className="pt-24 pb-12 px-6 lg:px-8 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl lg:text-8xl font-black mb-6 leading-none"
            >
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
                Go Software
              </span>
              <br />
              <span className="text-purple-200">
                Engineer
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl text-purple-200 mb-8 max-w-3xl mx-auto font-medium"
            >
              Spécialiste en microservices et architectures événementielles
              <br />
              Passionné par Magic: The Gathering et les systèmes distribués
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="#projects"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:from-purple-700 hover:to-pink-700 transition-all flex items-center gap-3 shadow-lg shadow-purple-500/25"
              >
                Voir mes projets
                <ArrowRight className="w-6 h-6" />
              </a>
              <a
                href="#contact"
                className="border-2 border-purple-500 text-purple-300 px-10 py-5 rounded-2xl font-black text-xl hover:bg-purple-900/50 hover:border-purple-400 transition-all"
              >
                Me contacter
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section avec carte MTG style */}
      <section id="about" className="py-20 px-6 lg:px-8 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-black text-purple-300 mb-8">Compétences Arcanes</h2>
              <div className="bg-gradient-to-br from-purple-900/50 to-black/80 rounded-3xl p-8 border border-purple-500/30 shadow-2xl">
                <h3 className="text-2xl font-black text-purple-200 mb-6 flex items-center gap-3">
                  <Skull className="w-8 h-8 text-purple-400" />
                  Expertise Technique
                </h3>
                <div className="space-y-6">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-2">
                          {skill.icon}
                          <span className="font-bold text-purple-200">{skill.name}</span>
                        </div>
                        <span className="text-purple-400 font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-purple-900/50 rounded-full h-3 overflow-hidden border border-purple-500/30">
                        <motion.div
                          className={`${skill.color} h-full rounded-full transition-all duration-1000`}
                          initial={{ width: "0%" }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ delay: 0.5 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:pl-12">
              <div className="bg-gradient-to-br from-gray-800 to-purple-900/50 rounded-3xl p-8 border border-purple-500/30">
                <h3 className="text-2xl font-black text-purple-200 mb-6 flex items-center gap-3">
                  <Scroll className="w-8 h-8 text-purple-400" />
                  Expérience Cardmarket
                </h3>
                <div className="space-y-4 text-purple-200">
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-purple-400 mt-1" />
                    <div>
                      <h4 className="font-bold">Transformation Monolith → Microservices</h4>
                      <p className="text-sm text-purple-300">Migration d'une architecture PHP vers Go microservices</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-purple-400 mt-1" />
                    <div>
                      <h4 className="font-bold">Event-Driven Architecture</h4>
                      <p className="text-sm text-purple-300">Implémentation de RabbitMQ pour la communication asynchrone</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mountain className="w-5 h-5 text-purple-400 mt-1" />
                    <div>
                      <h4 className="font-bold">Domain-Driven Design</h4>
                      <p className="text-sm text-purple-300">Conception de systèmes basés sur le domaine métier</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Cartes MTG */}
      <section id="projects" className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black text-purple-300 mb-4">Projets Arcaniques</h2>
            <p className="text-xl text-purple-200 max-w-2xl mx-auto">
              Découvrez mes créations les plus puissantes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-800 to-purple-900/50 rounded-2xl overflow-hidden border border-purple-500/30 shadow-xl hover:shadow-purple-500/25 transition-all duration-300 hover:-translate-y-2"
              >
                {/* Header de carte MTG */}
                <div className="bg-gradient-to-r from-purple-800 to-gray-800 p-4 border-b border-purple-500/30">
                  <div className="flex justify-between items-center">
                    <h3 className="text-white font-black text-lg">{project.title}</h3>
                    <div className="flex gap-1">
                      {[...Array(7)].map((_, i) => (
                        <div key={i} className="w-2 h-2 bg-purple-400 rounded-full" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Art de la carte */}
                <div className="h-48 bg-gradient-to-br from-purple-600/20 to-black/80 flex items-center justify-center relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <div className="text-center relative z-10">
                    <Code className="w-16 h-16 text-purple-400 mx-auto mb-2" />
                    <div className="text-purple-300 text-sm font-bold">Artifact</div>
                  </div>
                </div>

                {/* Corps de la carte */}
                <div className="p-6">
                  <p className="text-purple-200 mb-4 text-sm leading-relaxed">{project.description}</p>
                  
                  {/* Type line */}
                  <div className="bg-purple-900/30 rounded-lg p-3 mb-4 border border-purple-500/20">
                    <div className="flex justify-between text-xs text-purple-300">
                      <span>{project.power}</span>
                      <span>{project.toughness}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-purple-900/50 text-purple-300 text-xs rounded-full font-bold border border-purple-500/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-purple-700 transition-colors text-sm">
                      Voir Projet
                    </button>
                    <button className="flex-1 border border-purple-500 text-purple-300 py-2 px-4 rounded-lg font-bold hover:bg-purple-900/50 transition-colors text-sm">
                      Code
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Style MTG */}
      <section id="contact" className="py-20 px-6 lg:px-8 bg-black/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-purple-300 mb-4">Invoquer une Collaboration</h2>
          <p className="text-xl text-purple-200 mb-12">
            Prêt à lancer un sort de transformation sur votre projet ?
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.a
              href="mailto:jeanfrancois.langlois@example.com"
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-purple-600 to-pink-600 text-white p-6 rounded-2xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all flex flex-col items-center gap-3 shadow-lg shadow-purple-500/25"
            >
              <Mail className="w-8 h-8" />
              <span>Envoyer un Message</span>
            </motion.a>
            
            <motion.a
              href="https://linkedin.com/in/jeanfrancoislanglois"
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-6 rounded-2xl font-bold hover:from-blue-700 hover:to-cyan-700 transition-all flex flex-col items-center gap-3 shadow-lg shadow-blue-500/25"
            >
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-blue-600 font-black text-xs">in</span>
              </div>
              <span>LinkedIn</span>
            </motion.a>
            
            <motion.a
              href="https://github.com/jeanfrancoislanglois"
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-600 to-gray-800 text-white p-6 rounded-2xl font-bold hover:from-gray-700 hover:to-gray-900 transition-all flex flex-col items-center gap-3 shadow-lg shadow-gray-500/25"
            >
              <Github className="w-8 h-8" />
              <span>GitHub</span>
            </motion.a>
          </div>

          <div className="bg-gradient-to-r from-purple-900/50 to-black/80 rounded-2xl p-8 border border-purple-500/30">
            <h3 className="text-2xl font-black text-purple-200 mb-4">Mana Cost: Disponibilité</h3>
            <p className="text-purple-300 mb-4">Disponible pour des projets freelance et collaborations à Berlin</p>
            <div className="flex justify-center gap-4 text-sm">
              <span className="px-4 py-2 bg-purple-900/50 rounded-lg border border-purple-500/30 text-purple-200">
                32-40h/semaine
              </span>
              <span className="px-4 py-2 bg-purple-900/50 rounded-lg border border-purple-500/30 text-purple-200">
                Présence Berlin requise
              </span>
              <span className="px-4 py-2 bg-purple-900/50 rounded-lg border border-purple-500/30 text-purple-200">
                Hybrid Work
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - MTG Style */}
      <footer className="bg-black border-t border-purple-500/30 py-8 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Skull className="w-6 h-6 text-purple-400" />
            <span className="text-purple-300 font-bold">MTG Developer Portfolio</span>
            <Skull className="w-6 h-6 text-purple-400" />
          </div>
          <p className="text-purple-400 text-sm">
            © 2024 - Conjuré avec passion pour Cardmarket et Magic: The Gathering
          </p>
          <p className="text-purple-500 text-xs mt-2">
            "Greatness, at any cost" - Monolithe Sinistre
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;