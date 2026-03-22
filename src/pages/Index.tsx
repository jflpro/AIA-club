import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Code, Palette, Smartphone, ArrowRight, Menu, X, Sparkles, Zap, Shield, Sword } from 'lucide-react';

const Index = () => {
  const [showAnimation, setShowAnimation] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAnimation(false);
    }, 10000); // 10 secondes

    return () => clearTimeout(timer);
  }, []);

  const mtgCards = [
    {
      name: "Portfolio",
      type: "Artifact",
      cost: "{U}",
      description: "Transform your ideas into reality",
      color: "from-blue-500 to-cyan-500",
      icon: <Sparkles className="w-8 h-8" />,
      stats: "Power: Creativity / Toughness: Innovation"
    },
    {
      name: "Developer",
      type: "Creature - Human Wizard",
      cost: "{R}",
      description: "Full-stack development mastery",
      color: "from-red-500 to-orange-500",
      icon: <Code className="w-8 h-8" />,
      stats: "Power: 5 / Toughness: 3"
    },
    {
      name: "Designer",
      type: "Enchantment",
      cost: "{W}",
      description: "Beautiful and intuitive interfaces",
      color: "from-purple-500 to-pink-500",
      icon: <Palette className="w-8 h-8" />,
      stats: "Power: Aesthetics / Toughness: UX"
    },
    {
      name: "Mobile",
      type: "Artifact - Equipment",
      cost: "{G}",
      description: "Cross-platform mobile solutions",
      color: "from-green-500 to-emerald-500",
      icon: <Smartphone className="w-8 h-8" />,
      stats: "Equip: +2/+2 to all projects"
    }
  ];

  const projects = [
    {
      id: 1,
      title: 'Human Firewall',
      description: 'Application de formation à la cybersécurité avec simulations interactives',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
      tags: ['React', 'TypeScript', 'Tailwind'],
      link: '#',
      github: '#',
      category: 'web'
    },
    {
      id: 2,
      title: 'E-Commerce Platform',
      description: 'Plateforme e-commerce moderne avec panier et paiement sécurisé',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      tags: ['Next.js', 'Stripe', 'PostgreSQL'],
      link: '#',
      github: '#',
      category: 'web'
    },
    {
      id: 3,
      title: 'Mobile Banking App',
      description: 'Application bancaire mobile avec authentification biométrique',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
      tags: ['React Native', 'Node.js', 'MongoDB'],
      link: '#',
      github: '#',
      category: 'mobile'
    }
  ];

  const skills = [
    { name: 'React/Next.js', level: 95, color: 'bg-blue-500' },
    { name: 'TypeScript', level: 90, color: 'bg-blue-600' },
    { name: 'Tailwind CSS', level: 92, color: 'bg-cyan-500' },
    { name: 'Node.js', level: 88, color: 'bg-green-500' },
    { name: 'Python', level: 85, color: 'bg-yellow-500' },
    { name: 'Mobile Development', level: 82, color: 'bg-purple-500' }
  ];

  if (showAnimation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center overflow-hidden">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Background particles effect */}
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full"
                initial={{ 
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight 
                }}
                animate={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            ))}
          </div>

          {/* MTG Cards Animation */}
          <div className="relative z-10">
            {mtgCards.map((card, index) => (
              <motion.div
                key={card.name}
                className={`absolute w-64 h-96 bg-gradient-to-br ${card.color} rounded-xl p-6 shadow-2xl border-2 border-white/20`}
                initial={{ 
                  x: -500,
                  y: index * 50,
                  rotate: -45,
                  opacity: 0
                }}
                animate={{
                  x: index * 30 - 60,
                  y: index * 10 - 20,
                  rotate: index * 5 - 10,
                  opacity: 1
                }}
                transition={{
                  delay: index * 0.8,
                  duration: 1.5,
                  type: "spring",
                  stiffness: 100
                }}
              >
                {/* Card Header */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-white/80 text-xs font-bold">{card.cost}</span>
                  <div className={`p-2 bg-white/20 rounded-lg`}>
                    {card.icon}
                  </div>
                </div>

                {/* Card Name */}
                <h3 className="text-white font-black text-xl mb-2">{card.name}</h3>
                <p className="text-white/80 text-xs mb-3">{card.type}</p>

                {/* Card Art */}
                <div className="bg-white/10 rounded-lg h-32 mb-4 flex items-center justify-center">
                  <div className="text-white/60 text-4xl">{card.icon}</div>
                </div>

                {/* Card Description */}
                <p className="text-white/90 text-sm mb-4">{card.description}</p>

                {/* Card Stats */}
                <div className="absolute bottom-4 right-4">
                  <p className="text-white/80 text-xs">{card.stats}</p>
                </div>
              </motion.div>
            ))}

            {/* Central transformation effect */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0.8] }}
              transition={{ delay: 4, duration: 2 }}
            >
              <div className="w-96 h-96 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-3xl opacity-50" />
            </motion.div>

            {/* Final reveal text */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 6, duration: 1 }}
            >
              <h2 className="text-6xl font-black text-white mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  TRANSFORMING
                </span>
              </h2>
              <p className="text-2xl text-white/80">MTG Cards into Professional Skills</p>
            </motion.div>

            {/* Loading bar */}
            <motion.div
              className="absolute bottom-20 left-1/2 -translate-x-1/2 w-96"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 7 }}
            >
              <div className="bg-white/20 rounded-full h-2 overflow-hidden">
                <motion.div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 7, duration: 3 }}
                />
              </div>
              <p className="text-center text-white/60 text-sm mt-4">Loading Portfolio...</p>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="ml-3 font-bold text-gray-900">Portfolio</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Accueil</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">À propos</a>
              <a href="#projects" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Projets</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-6 py-4 space-y-3">
              <a href="#home" className="block text-gray-700 hover:text-blue-600 transition-colors">Accueil</a>
              <a href="#about" className="block text-gray-700 hover:text-blue-600 transition-colors">À propos</a>
              <a href="#projects" className="block text-gray-700 hover:text-blue-600 transition-colors">Projets</a>
              <a href="#contact" className="block text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl lg:text-7xl font-black text-gray-900 mb-6"
            >
              Développeur Full Stack
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}et UI/UX Designer
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
            >
              Je transforme des idées en expériences numériques exceptionnelles.
              Spécialisé en React, TypeScript et développement mobile.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="#projects"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                Voir mes projets
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-bold hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                Me contacter
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-black text-gray-900 mb-6">À propos de moi</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Passionné par le développement web et mobile, je crée des applications modernes et performantes.
                Mon approche combine design intuitif et code propre pour offrir la meilleure expérience utilisateur.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Avec une expertise en React, TypeScript et développement mobile, je transforme des concepts complexes
                en solutions élégantes et fonctionnelles.
              </p>

              <div className="space-y-4">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">{skill.name}</span>
                      <span className="text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`${skill.color} h-2 rounded-full transition-all duration-1000`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:pl-12">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Mes compétences</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 text-center">
                    <Code className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-bold text-gray-900">Frontend</h4>
                    <p className="text-sm text-gray-600">React, Next.js, TypeScript</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center">
                    <Palette className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h4 className="font-bold text-gray-900">Design</h4>
                    <p className="text-sm text-gray-600">Figma, UI/UX, Tailwind</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center">
                    <Smartphone className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h4 className="font-bold text-gray-900">Mobile</h4>
                    <p className="text-sm text-gray-600">React Native, Flutter</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center">
                    <Shield className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h4 className="font-bold text-gray-900">Backend</h4>
                    <p className="text-sm text-gray-600">Node.js, Python, PostgreSQL</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Mes projets</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez mes réalisations les plus récentes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={project.link}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Voir le projet
                    </a>
                    <a
                      href={project.github}
                      className="flex items-center gap-2 text-gray-600 hover:text-gray-700 font-medium"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-4">Travaillons ensemble</h2>
          <p className="text-xl text-gray-300 mb-8">
            Prêt à transformer votre projet ? Discutons-en.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="mailto:your.email@example.com"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center gap-2 justify-center"
            >
              <Mail className="w-5 h-5" />
              Envoyer un email
            </a>
            <a
              href="https://linkedin.com/in/yourprofile"
              className="border-2 border-gray-600 text-white px-8 py-4 rounded-xl font-bold hover:border-blue-600 hover:text-blue-400 transition-colors flex items-center gap-2 justify-center"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a
              href="https://github.com/yourusername"
              className="border-2 border-gray-600 text-white px-8 py-4 rounded-xl font-bold hover:border-gray-500 hover:text-gray-300 transition-colors flex items-center gap-2 justify-center"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
          </div>

          <div className="text-gray-400">
            <p>Disponible pour des projets freelance et collaborations</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 Portfolio. Conçu avec passion et créativité.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;