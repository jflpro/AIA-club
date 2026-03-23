import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Code, Zap, Shield, Sparkles, Scroll, Mountain, Skull, Menu, X, ArrowRight, Swords, Heart, Star } from 'lucide-react';

const Index = () => {
  const [showAnimation, setShowAnimation] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [playerLife, setPlayerLife] = useState(20);
  const [enemyLife, setEnemyLife] = useState(20);
  const [playerMana, setPlayerMana] = useState({ white: 0, blue: 0, black: 0, red: 0, green: 0 });
  const [hand, setHand] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAnimation(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  // Couleurs MTG authentiques
  const mtgColors = {
    white: '#F8FAFC',
    blue: '#2563EB', 
    black: '#1F2937',
    red: '#DC2626',
    green: '#059669'
  };

  // Cartes MTG basées sur les compétences réelles
  const mtgCards = [
    {
      id: 'go-microservice',
      name: 'Go Microservice',
      cost: { blue: 1, colorless: 1 },
      type: 'Creature - Service',
      power: 2,
      toughness: 2,
      color: 'blue',
      ability: 'Event-Driven: When this enters, draw a card for each RabbitMQ queue',
      flavor: '"Scalable by design, resilient by nature"'
    },
    {
      id: 'rabbitmq-queue',
      name: 'RabbitMQ Queue',
      cost: { colorless: 2 },
      type: 'Artifact',
      power: 0,
      toughness: 3,
      color: 'colorless',
      ability: 'Tap: Add one mana of any color for event processing',
      flavor: '"The messenger between microservices"'
    },
    {
      id: 'kubernetes-pod',
      name: 'Kubernetes Pod',
      cost: { green: 1, blue: 1 },
      type: 'Creature - Deployment',
      power: 3,
      toughness: 3,
      color: 'green',
      ability: 'Auto-scale: This gets +1/+1 for each deployed service',
      flavor: '"Orchestrating containers at scale"'
    },
    {
      id: 'mysql-database',
      name: 'MySQL Database',
      cost: { white: 1, colorless: 1 },
      type: 'Artifact',
      power: 0,
      toughness: 4,
      color: 'white',
      ability: 'Defender, Relational: Store data with ACID compliance',
      flavor: '"Reliable transactions since 1995"'
    },
    {
      id: 'ddd-strategy',
      name: 'DDD Strategy',
      cost: { black: 2 },
      type: 'Sorcery',
      power: 0,
      toughness: 0,
      color: 'black',
      ability: 'Search your library for a domain entity and put it into your hand',
      flavor: '"Bounded contexts define the battlefield"'
    },
    {
      id: 'event-driven',
      name: 'Event-Driven Architecture',
      cost: { red: 1, blue: 1 },
      type: 'Enchantment',
      power: 0,
      toughness: 0,
      color: 'red',
      ability: 'Asynchronous: All your spells have flash',
      flavor: '"Decoupled systems, maximum flexibility"'
    }
  ];

  // Animation d'intro - Carte de base MTG
  const introCard = {
    name: "Jean-François Langlois",
    type: "Legendary Creature - Go Developer",
    cost: "{U}{G}{C}",
    power: 3,
    toughness: 3,
    color: "from-blue-900 via-green-900 to-gray-900",
    ability: "When Jean-François enters, transform any monolith into microservices",
    flavor: "\"Greatness, at any cost - especially technical debt\""
  };

  const startGame = () => {
    setGameStarted(true);
    setHand(mtgCards.slice(0, 3));
  };

  const playCard = (card) => {
    if (card.type.includes('Creature')) {
      setEnemyLife(prev => Math.max(0, prev - card.power));
    }
    // Remove card from hand
    setHand(prev => prev.filter(c => c.id !== card.id));
  };

  const drawCard = () => {
    const remainingCards = mtgCards.filter(c => !hand.find(h => h.id === c.id));
    if (remainingCards.length > 0) {
      setHand(prev => [...prev, remainingCards[0]]);
    }
  };

  if (showAnimation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-green-900 flex items-center justify-center overflow-hidden">
        {/* Mana symbols flottants */}
        <div className="absolute inset-0">
          {Object.entries(mtgColors).map(([color, hex], i) => (
            <motion.div
              key={color}
              className="absolute w-6 h-6 rounded-full border-2"
              style={{
                backgroundColor: hex,
                borderColor: color === 'white' ? '#000' : hex,
                left: `${20 + i * 15}%`,
                top: `${10 + i * 10}%`
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Carte d'intro MTG */}
        <motion.div
          className={`w-96 h-[500px] bg-gradient-to-br ${introCard.color} rounded-lg p-6 shadow-2xl border-4 border-yellow-400 relative overflow-hidden`}
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 2, type: "spring" }}
        >
          {/* Effet de brume arcane */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Header MTG */}
          <div className="relative z-10 mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-yellow-300 text-sm font-bold">{introCard.cost}</span>
              <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                <Star className="w-4 h-4 text-black" />
              </div>
            </div>
            <h3 className="text-white font-black text-xl mb-1">{introCard.name}</h3>
            <p className="text-yellow-300 text-xs">{introCard.type}</p>
          </div>

          {/* Art de la carte */}
          <motion.div 
            className="bg-gradient-to-b from-blue-600/30 to-green-600/30 rounded h-40 mb-4 flex items-center justify-center relative z-10 border-2 border-yellow-400/50"
            animate={{ 
              boxShadow: ["0 0 20px rgba(59, 130, 246, 0.4)", "0 0 40px rgba(34, 197, 94, 0.6)", "0 0 20px rgba(59, 130, 246, 0.4)"]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div className="text-center">
              <Code className="w-16 h-16 text-white mx-auto mb-2" />
              <div className="text-white text-sm font-bold">Microservices Architect</div>
            </div>
          </motion.div>

          {/* Texte de carte */}
          <div className="relative z-10 flex-1">
            <p className="text-white text-sm mb-3 leading-tight">{introCard.ability}</p>
            <p className="text-yellow-200 text-xs italic">"{introCard.flavor}"</p>
          </div>

          {/* Stats */}
          <div className="relative z-10 flex justify-between items-center mt-4 pt-2 border-t border-yellow-400/50">
            <div className="flex items-center gap-2">
              <Swords className="w-4 h-4 text-red-400" />
              <span className="text-red-400 font-bold">{introCard.power}</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-bold">{introCard.toughness}</span>
            </div>
          </div>
        </motion.div>

        {/* Transformation */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5, duration: 1 }}
        >
          <h2 className="text-4xl font-black text-white mb-2">
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              TRANSFORMING MONOLITHS
            </span>
          </h2>
          <p className="text-lg text-blue-200">Into Scalable Microservices</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <Code className="w-4 h-4 text-white" />
              </div>
              <span className="ml-3 font-black text-blue-300">Go Engineer</span>
            </div>

            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-300 hover:text-blue-400 transition-colors font-bold">Accueil</a>
              <a href="#about" className="text-gray-300 hover:text-blue-400 transition-colors font-bold">Compétences</a>
              <a href="#game" className="text-gray-300 hover:text-blue-400 transition-colors font-bold">Mini-Jeu</a>
              <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors font-bold">Contact</a>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-800"
            >
              {isMenuOpen ? <X className="w-6 h-6 text-gray-300" /> : <Menu className="w-6 h-6 text-gray-300" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-12 px-6 lg:px-8 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl lg:text-8xl font-black mb-6 leading-none"
            >
              <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                Go Software
              </span>
              <br />
              <span className="text-gray-200">
                Engineer
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl text-gray-300 mb-8 max-w-3xl mx-auto font-medium"
            >
              Spécialiste en microservices et architectures événementielles
              <br />
              1+ ans d'expérience Go • RabbitMQ • MySQL • Kubernetes
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="#game"
                className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:from-blue-700 hover:to-green-700 transition-all flex items-center gap-3 shadow-lg"
              >
                Jouer au Mini-Jeu MTG
                <ArrowRight className="w-6 h-6" />
              </a>
              <a
                href="#contact"
                className="border-2 border-blue-500 text-blue-300 px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-900/50 hover:border-blue-400 transition-all"
              >
                Me contacter
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mini Jeu MTG */}
      <section id="game" className="py-20 px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black text-blue-300 mb-4">Mini Jeu MTG</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Combattez avec des cartes basées sur mes compétences réelles
            </p>
          </div>

          {!gameStarted ? (
            <div className="text-center">
              <button
                onClick={startGame}
                className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-12 py-6 rounded-2xl font-black text-2xl hover:from-blue-700 hover:to-green-700 transition-all shadow-2xl"
              >
                Commencer le Combat
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Zone de combat */}
              <div className="lg:col-span-2">
                <div className="bg-gray-800 rounded-2xl p-6 mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-black text-red-400">{enemyLife}</div>
                      <div className="text-sm text-gray-400">Ennemi</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-black text-green-400">{playerLife}</div>
                      <div className="text-sm text-gray-400">Vous</div>
                    </div>
                  </div>
                  
                  {/* Mana Pool */}
                  <div className="flex justify-center gap-4 mb-6">
                    {Object.entries(mtgColors).map(([color, hex]) => (
                      <div key={color} className="text-center">
                        <div 
                          className="w-8 h-8 rounded-full border-2 flex items-center justify-center"
                          style={{ backgroundColor: hex, borderColor: color === 'white' ? '#000' : hex }}
                        >
                          <span className="text-xs font-bold">{playerMana[color]}</span>
                        </div>
                        <span className="text-xs text-gray-400 capitalize">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main (Hand) */}
                <div className="bg-gray-800 rounded-2xl p-6">
                  <h3 className="text-xl font-black text-gray-200 mb-4">Votre Main</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {hand.map((card) => (
                      <motion.div
                        key={card.id}
                        className={`bg-gradient-to-br ${card.color === 'blue' ? 'from-blue-900 to-blue-800' : 
                          card.color === 'green' ? 'from-green-900 to-green-800' :
                          card.color === 'white' ? 'from-gray-100 to-gray-200 text-black' :
                          card.color === 'red' ? 'from-red-900 to-red-800' :
                          card.color === 'black' ? 'from-gray-900 to-black' :
                          'from-gray-700 to-gray-800'} rounded-lg p-4 border-2 cursor-pointer hover:scale-105 transition-transform`}
                        onClick={() => playCard(card)}
                        whileHover={{ y: -5 }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold">
                            {Object.entries(card.cost).map(([color, amount]) => 
                              color !== 'colorless' ? `${amount}${color[0].toUpperCase()} ` : `${amount} `
                            )}
                          </span>
                          <div className={`w-6 h-6 rounded-full border ${card.color === 'white' ? 'bg-white border-black' : `bg-${card.color}-500 border-${card.color}-600`}`} />
                        </div>
                        <h4 className="font-black text-sm mb-1">{card.name}</h4>
                        <p className="text-xs mb-2 opacity-80">{card.type}</p>
                        <p className="text-xs mb-2">{card.ability}</p>
                        {card.power > 0 && (
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-red-400">{card.power}/{card.toughness}</span>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                  
                  <button
                    onClick={drawCard}
                    className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-purple-700 transition-colors"
                  >
                    Piocher une carte
                  </button>
                </div>
              </div>

              {/* Compétences liées */}
              <div className="bg-gray-800 rounded-2xl p-6">
                <h3 className="text-xl font-black text-gray-200 mb-4">Compétences Cardmarket</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    <span className="text-gray-300">Go 1.23+</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                    <span className="text-gray-300">RabbitMQ 4</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-white border border-gray-400 rounded-full" />
                    <span className="text-gray-300">MySQL 8</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-purple-500 rounded-full" />
                    <span className="text-gray-300">Kubernetes</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-gray-600 rounded-full" />
                    <span className="text-gray-300">Docker</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-blue-300 mb-4">Prêt pour Cardmarket ?</h2>
          <p className="text-xl text-gray-300 mb-12">
            Transformons ensemble l'architecture de trading de cartes
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.a
              href="mailto:jeanfrancois.langlois@example.com"
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-6 rounded-2xl font-bold hover:from-blue-700 hover:to-cyan-700 transition-all flex flex-col items-center gap-3 shadow-lg"
            >
              <Mail className="w-8 h-8" />
              <span>Email</span>
            </motion.a>
            
            <motion.a
              href="https://linkedin.com/in/jeanfrancoislanglois"
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 rounded-2xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all flex flex-col items-center gap-3 shadow-lg"
            >
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-blue-600 font-black text-xs">in</span>
              </div>
              <span>LinkedIn</span>
            </motion.a>
            
            <motion.a
              href="https://github.com/jeanfrancoislanglois"
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-600 to-gray-800 text-white p-6 rounded-2xl font-bold hover:from-gray-700 hover:to-gray-900 transition-all flex flex-col items-center gap-3 shadow-lg"
            >
              <Github className="w-8 h-8" />
              <span>GitHub</span>
            </motion.a>
          </div>

          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
            <h3 className="text-2xl font-black text-blue-300 mb-4">Spécialités Cardmarket</h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <h4 className="font-bold text-green-400 mb-2">Transformation Monolith → Microservices</h4>
                <p className="text-gray-300 text-sm">Migration PHP vers Go avec RabbitMQ pour la communication asynchrone</p>
              </div>
              <div>
                <h4 className="font-bold text-blue-400 mb-2">Event-Driven Architecture</h4>
                <p className="text-gray-300 text-sm">Systèmes événementiels pour le trading de cartes en temps réel</p>
              </div>
              <div>
                <h4 className="font-bold text-purple-400 mb-2">Domain-Driven Design</h4>
                <p className="text-gray-300 text-sm">Conception centrée sur le domaine métier des cartes de collection</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-400 mb-2">Kubernetes & Docker</h4>
                <p className="text-gray-300 text-sm">Orchestration de conteneurs pour la scalabilité</p>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-700">
              <div className="flex justify-center gap-4 text-sm">
                <span className="px-4 py-2 bg-gray-700 rounded-lg text-gray-300">32-40h/semaine</span>
                <span className="px-4 py-2 bg-gray-700 rounded-lg text-gray-300">Présence Berlin</span>
                <span className="px-4 py-2 bg-gray-700 rounded-lg text-gray-300">Hybrid Work</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © 2024 - Go Software Engineer spécialisé en microservices
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Prêt à transformer Cardmarket en architecture microservices
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;