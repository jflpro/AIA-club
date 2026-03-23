import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Code, Zap, Shield, Sparkles, Scroll, Mountain, Skull, Menu, X, ArrowRight, Swords, Heart, Star, Cpu, Database, Server, Network } from 'lucide-react';

const Index = () => {
  const [showAnimation, setShowAnimation] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [playerLife, setPlayerLife] = useState(20);
  const [enemyLife, setEnemyLife] = useState(20);
  const [playerMana, setPlayerMana] = useState({ white: 0, blue: 0, black: 0, red: 0, green: 0 });
  const [hand, setHand] = useState([]);
  const [battleLog, setBattleLog] = useState([]);
  const [playerCreatures, setPlayerCreatures] = useState([]);
  const [enemyCreatures, setEnemyCreatures] = useState([]);
  const [turn, setTurn] = useState('player');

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

  // Cartes MTG avec effets réels contre le bot
  const mtgCards = [
    {
      id: 'junior-dev',
      name: 'Junior Developer',
      cost: { blue: 1 },
      type: 'Creature - Dev',
      power: 1,
      toughness: 1,
      color: 'blue',
      ability: 'Dev +1/+1: When this enters, scry 1 (look at top card of deck)',
      flavor: '"Learning the codebase, one commit at a time"',
      effect: 'creature',
      buff: { power: 1, toughness: 1 }
    },
    {
      id: 'senior-dev',
      name: 'Senior Developer',
      cost: { blue: 2, colorless: 1 },
      type: 'Creature - Dev',
      power: 3,
      toughness: 3,
      color: 'blue',
      ability: 'Dev +3/+3: When this enters, draw a card',
      flavor: '"I\'ve seen this bug before..."',
      effect: 'creature',
      buff: { power: 3, toughness: 3 }
    },
    {
      id: 'tech-lead',
      name: 'Tech Lead',
      cost: { blue: 1, white: 2 },
      type: 'Creature - Dev Lord',
      power: 4,
      toughness: 4,
      color: 'blue',
      ability: 'Dev +4/+4, Other Dev creatures you control get +1/+1',
      flavor: '"Let me review that PR"',
      effect: 'lord',
      buff: { power: 4, toughness: 4 }
    },
    {
      id: 'system-admin',
      name: 'System Administrator',
      cost: { white: 1, green: 1 },
      type: 'Creature - Admin',
      power: 2,
      toughness: 4,
      color: 'white',
      ability: 'Admin +2/+4, Vigilance (can attack and block)',
      flavor: '"Have you tried turning it off and on again?"',
      effect: 'creature',
      buff: { power: 2, toughness: 4 }
    },
    {
      id: 'devops-engineer',
      name: 'DevOps Engineer',
      cost: { red: 1, green: 1 },
      type: 'Creature - DevOps',
      power: 3,
      toughness: 2,
      color: 'red',
      ability: 'DevOps +3/+2, Haste (can attack immediately)',
      flavor: '"It works on my machine, let me containerize it"',
      effect: 'creature',
      buff: { power: 3, toughness: 2 }
    },
    {
      id: 'database-admin',
      name: 'Database Administrator',
      cost: { black: 2 },
      type: 'Creature - DBA',
      power: 2,
      toughness: 5,
      color: 'black',
      ability: 'DBA +2/+5, When this enters, destroy target artifact (enemy artifact)',
      flavor: '"SELECT * FROM users WHERE clue > 0"',
      effect: 'removal',
      buff: { power: 2, toughness: 5 }
    },
    {
      id: 'kubernetes-pod',
      name: 'Kubernetes Pod',
      cost: { green: 2 },
      type: 'Artifact Creature - Pod',
      power: 2,
      toughness: 2,
      color: 'green',
      ability: 'Pod +2/+2, When this enters, create a 1/1 Service token',
      flavor: '"Auto-scaling in progress"',
      effect: 'token',
      buff: { power: 2, toughness: 2 }
    },
    {
      id: 'rabbitmq-queue',
      name: 'RabbitMQ Queue',
      cost: { colorless: 3 },
      type: 'Artifact',
      power: 0,
      toughness: 4,
      color: 'colorless',
      ability: 'Queue: Tap to add one mana of any color for messaging',
      flavor: '"Message received, processing..."',
      effect: 'mana',
      buff: { power: 0, toughness: 4 }
    },
    {
      id: 'code-review',
      name: 'Code Review',
      cost: { blue: 1, white: 1 },
      type: 'Instant',
      power: 0,
      toughness: 0,
      color: 'blue',
      ability: 'Counter target spell (block enemy action), draw a card',
      flavor: '"This needs more tests"',
      effect: 'counter',
      buff: { power: 0, toughness: 0 }
    },
    {
      id: 'deployment',
      name: 'Deployment',
      cost: { green: 1, red: 1 },
      type: 'Sorcery',
      power: 0,
      toughness: 0,
      color: 'green',
      ability: 'Deploy: Put a +1/+1 counter on each creature you control',
      flavor: '"Deploying to production"',
      effect: 'buff_all',
      buff: { power: 1, toughness: 1 }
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
    setHand(mtgCards.slice(0, 4));
    addToLog("🎮 Combat initié ! Affrontez le bot Cardmarket !");
  };

  const addToLog = (message) => {
    setBattleLog(prev => [...prev.slice(-4), message]);
  };

  const playCard = (card) => {
    if (turn !== 'player') {
      addToLog("⏳ Ce n'est pas votre tour !");
      return;
    }

    // Vérifier le coût en mana (simplifié)
    const totalCost = Object.values(card.cost).reduce((a, b) => a + b, 0);
    if (totalCost > 5) { // Système de mana simplifié
      addToLog("💧 Pas assez de mana !");
      return;
    }

    // Jouer la carte
    setHand(prev => prev.filter(c => c.id !== card.id));
    
    if (card.effect === 'creature' || card.effect === 'lord') {
      setPlayerCreatures(prev => [...prev, card]);
      addToLog(`🗡️ ${card.name} entre en jeu (${card.power}/${card.toughness}) !`);
      
      // Attaquer automatiquement
      setTimeout(() => {
        attackWithCreature(card);
      }, 1000);
    } else if (card.effect === 'removal') {
      // Détruire une créature ennemie
      if (enemyCreatures.length > 0) {
        const destroyed = enemyCreatures[0];
        setEnemyCreatures(prev => prev.slice(1));
        setEnemyLife(prev => prev - 2);
        addToLog(`💥 ${card.name} détruit ${destroyed.name} !`);
      } else {
        setEnemyLife(prev => prev - 3);
        addToLog(`💥 ${card.name} inflige 3 dégâts directs !`);
      }
    } else if (card.effect === 'token') {
      setPlayerCreatures(prev => [...prev, card]);
      addToLog(`🚀 ${card.name} crée un token 1/1 !`);
      setTimeout(() => {
        attackWithCreature(card);
      }, 1000);
    } else if (card.effect === 'buff_all') {
      setPlayerCreatures(prev => prev.map(c => ({
        ...c,
        power: c.power + 1,
        toughness: c.toughness + 1
      })));
      addToLog(`⚡ Toutes vos créatures gagnent +1/+1 !`);
    } else if (card.effect === 'counter') {
      addToLog(`🛡️ ${card.name} contre une action ennemie !`);
    }

    // Passer au tour du bot
    setTimeout(() => {
      botTurn();
    }, 2000);
  };

  const attackWithCreature = (creature) => {
    const damage = creature.power;
    
    // Choisir la cible (créature ennemie ou joueur)
    if (enemyCreatures.length > 0) {
      // Attaquer une créature ennemie
      const target = enemyCreatures[0];
      const newEnemyCreatures = enemyCreatures.slice(1);
      setEnemyCreatures(newEnemyCreatures);
      addToLog(`⚔️ ${creature.name} attaque ${target.name} !`);
      
      // Retour de combat
      if (creature.toughness <= target.power) {
        setPlayerCreatures(prev => prev.filter(c => c.id !== creature.id));
        addToLog(`💀 ${creature.name} est détruit par ${target.name} !`);
      }
    } else {
      // Attaquer directement le joueur
      setEnemyLife(prev => Math.max(0, prev - damage));
      addToLog(`🎯 ${creature.name} inflige ${damage} dégâts au bot !`);
    }
  };

  const botTurn = () => {
    setTurn('enemy');
    addToLog("🤖 Tour du bot Cardmarket...");
    
    setTimeout(() => {
      // Le bot joue une carte aléatoire
      const botCards = [
        { name: 'Legacy PHP Code', power: 2, toughness: 2, effect: 'creature' },
        { name: 'Monolithic Architecture', power: 3, toughness: 3, effect: 'creature' },
        { name: 'Technical Debt', power: 1, toughness: 4, effect: 'creature' },
        { name: 'Database Lock', power: 0, effect: 'removal' }
      ];
      
      const botCard = botCards[Math.floor(Math.random() * botCards.length)];
      
      if (botCard.effect === 'creature') {
        setEnemyCreatures(prev => [...prev, botCard]);
        addToLog(`🤖 Bot joue ${botCard.name} (${botCard.power}/${botCard.toughness}) !`);
        
        // Attaque du bot
        setTimeout(() => {
          const damage = botCard.power;
          setPlayerLife(prev => Math.max(0, prev - damage));
          addToLog(`🤖 ${botCard.name} vous inflige ${damage} dégâts !`);
          
          setTurn('player');
          addToLog("🎯 C'est votre tour !");
        }, 1500);
      } else {
        addToLog(`🤖 Bot utilise ${botCard.name} !`);
        setTurn('player');
        addToLog("🎯 C'est votre tour !");
      }
    }, 1500);
  };

  const drawCard = () => {
    const remainingCards = mtgCards.filter(c => !hand.find(h => h.id === c.id));
    if (remainingCards.length > 0) {
      setHand(prev => [...prev, remainingCards[0]]);
      addToLog("🃏 Vous piochez une carte !");
    } else {
      addToLog("📚 Plus de cartes dans le deck !");
    }
  };

  // Vérifier la fin du jeu
  useEffect(() => {
    if (playerLife <= 0) {
      addToLog("💀 Défaite ! Le bot Cardmarket vous a vaincu !");
      setGameStarted(false);
    } else if (enemyLife <= 0) {
      addToLog("🎉 Victoire ! Vous avez vaincu le bot Cardmarket !");
      setGameStarted(false);
    }
  }, [playerLife, enemyLife]);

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
              Combattez le bot Cardmarket avec vos compétences techniques !
            </p>
          </div>

          {!gameStarted ? (
            <div className="text-center">
              <button
                onClick={startGame}
                className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-12 py-6 rounded-2xl font-black text-2xl hover:from-blue-700 hover:to-green-700 transition-all shadow-2xl"
              >
                Affronter le Bot Cardmarket
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Zone de combat principale */}
              <div className="lg:col-span-3">
                {/* Zone de combat créatures */}
                <div className="bg-gray-800 rounded-2xl p-6 mb-6">
                  <h3 className="text-xl font-black text-gray-200 mb-4">Champ de Bataille</h3>
                  
                  {/* Créatures ennemies */}
                  <div className="mb-6">
                    <h4 className="text-red-400 font-bold mb-3">Créatures du Bot ({enemyCreatures.length})</h4>
                    <div className="flex gap-3 flex-wrap">
                      {enemyCreatures.map((creature, index) => (
                        <div key={index} className="bg-red-900/50 border border-red-500/30 rounded-lg p-3">
                          <div className="text-sm font-bold text-red-200">{creature.name}</div>
                          <div className="text-xs text-red-300">{creature.power}/{creature.toughness}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Créatures alliées */}
                  <div>
                    <h4 className="text-blue-400 font-bold mb-3">Vos Créatures ({playerCreatures.length})</h4>
                    <div className="flex gap-3 flex-wrap">
                      {playerCreatures.map((creature, index) => (
                        <div key={index} className="bg-blue-900/50 border border-blue-500/30 rounded-lg p-3">
                          <div className="text-sm font-bold text-blue-200">{creature.name}</div>
                          <div className="text-xs text-blue-300">{creature.power}/{creature.toughness}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Vie et mana */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div className="bg-gray-800 rounded-2xl p-6">
                    <h4 className="text-red-400 font-bold mb-2">Bot Cardmarket</h4>
                    <div className="text-3xl font-black text-red-400">{enemyLife}</div>
                    <div className="text-sm text-gray-400">Points de vie</div>
                  </div>
                  
                  <div className="bg-gray-800 rounded-2xl p-6">
                    <h4 className="text-green-400 font-bold mb-2">Vous</h4>
                    <div className="text-3xl font-black text-green-400">{playerLife}</div>
                    <div className="text-sm text-gray-400">Points de vie</div>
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
                        <p className="text-xs mb-2 text-yellow-300 font-bold">{card.ability}</p>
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

              {/* Journal de combat */}
              <div className="bg-gray-800 rounded-2xl p-6">
                <h3 className="text-xl font-black text-gray-200 mb-4">Journal de Combat</h3>
                <div className="space-y-2 h-32 overflow-y-auto">
                  {battleLog.map((log, index) => (
                    <div key={index} className="text-sm text-gray-300 font-mono">
                      {log}
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-xs text-gray-500">
                  Tour: {turn === 'player' ? 'Votre tour' : 'Tour du bot'}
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