import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Code, Zap, Shield, Sparkles, Scroll, Mountain, Skull, Menu, X, ArrowRight, Swords, Heart, Star, Cpu, Database, Server, Network } from 'lucide-react';

const Index = () => {
  const [showAnimation, setShowAnimation] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [playerLife, setPlayerLife] = useState(20);
  const [enemyLife, setEnemyLife] = useState(20);
  const [playerMana, setPlayerMana] = useState({ white: 0, blue: 0, black: 0, red: 0, green: 0, colorless: 0 });
  const [hand, setHand] = useState([]);
  const [battleLog, setBattleLog] = useState([]);
  const [playerCreatures, setPlayerCreatures] = useState([]);
  const [enemyCreatures, setEnemyCreatures] = useState([]);
  const [turn, setTurn] = useState('player');
  const [phase, setPhase] = useState('untap');
  const [canPlayLand, setCanPlayLand] = useState(true);
  const [attackingCreatures, setAttackingCreatures] = useState([]);
  const [blockingCreatures, setBlockingCreatures] = useState([]);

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

  // Carte spéciale Jean-François - The One Ring
  const jeanFrancoisCard = {
    id: 'jeanfrancois-theonering',
    name: 'Jean-François, The One Ring',
    cost: { blue: 1, green: 1, black: 1, white: 1, red: 1 },
    type: 'Legendary Artifact Creature - Developer',
    power: 10,
    toughness: 10,
    color: 'colorless',
    ability: 'Indestructible, Hexproof. When Jean-François enters, transform all monoliths into microservices. Dev +10/+10',
    flavor: '"One Developer to rule them all, One Developer to find them, One Developer to bring them all and in the microservices bind them"',
    effect: 'legendary',
    buff: { power: 10, toughness: 10 },
    number: '001/001'
  };

  // Cartes MTG avec effets réels contre le bot
  const mtgCards = [
    jeanFrancoisCard,
    {
      id: 'go-microservice',
      name: 'Go Microservice',
      cost: { blue: 1, colorless: 1 },
      type: 'Creature - Service',
      power: 2,
      toughness: 2,
      color: 'blue',
      ability: 'Service +2/+2: Scalable architecture',
      flavor: '"Scalable by design, resilient by nature"',
      effect: 'creature',
      buff: { power: 2, toughness: 2 }
    },
    {
      id: 'rabbitmq-queue',
      name: 'RabbitMQ Queue',
      cost: { colorless: 2 },
      type: 'Artifact',
      power: 0,
      toughness: 3,
      color: 'colorless',
      ability: 'Queue +0/+3: Tap to add one mana for event processing',
      flavor: '"The messenger between microservices"',
      effect: 'mana',
      buff: { power: 0, toughness: 3 }
    },
    {
      id: 'kubernetes-pod',
      name: 'Kubernetes Pod',
      cost: { green: 2 },
      type: 'Artifact Creature - Pod',
      power: 3,
      toughness: 3,
      color: 'green',
      ability: 'Pod +3/+3: Auto-scale, create 1/1 Service token',
      flavor: '"Orchestrating containers at scale"',
      effect: 'token',
      buff: { power: 3, toughness: 3 }
    },
    {
      id: 'mysql-database',
      name: 'MySQL Database',
      cost: { white: 1, colorless: 1 },
      type: 'Artifact',
      power: 0,
      toughness: 4,
      color: 'white',
      ability: 'Database +0/+4: Relational data storage',
      flavor: '"ACID compliant since 1995"',
      effect: 'defender',
      buff: { power: 0, toughness: 4 }
    },
    {
      id: 'ddd-strategy',
      name: 'DDD Strategy',
      cost: { black: 2 },
      type: 'Sorcery',
      power: 0,
      toughness: 0,
      color: 'black',
      ability: 'Strategy: Search library for domain entity, put in hand',
      flavor: '"Bounded contexts define the battlefield"',
      effect: 'search',
      buff: { power: 0, toughness: 0 }
    },
    {
      id: 'event-driven',
      name: 'Event-Driven Architecture',
      cost: { red: 1, blue: 1 },
      type: 'Enchantment',
      power: 0,
      toughness: 0,
      color: 'red',
      ability: 'Event-Driven: All spells have flash, asynchronous',
      flavor: '"Decoupled systems, maximum flexibility"',
      effect: 'flash',
      buff: { power: 0, toughness: 0 }
    },
    {
      id: 'monolith-transformation',
      name: 'Monolith Transformation',
      cost: { blue: 2, green: 2 },
      type: 'Sorcery',
      power: 0,
      toughness: 0,
      color: 'blue',
      ability: 'Transform: Destroy target monolith, create 3 2/2 microservice tokens',
      flavor: '"Breaking down the monolith, one service at a time"',
      effect: 'transform',
      buff: { power: 0, toughness: 0 }
    },
    {
      id: 'api-gateway',
      name: 'API Gateway',
      cost: { colorless: 4 },
      type: 'Artifact',
      power: 0,
      toughness: 5,
      color: 'colorless',
      ability: 'Gateway +0/+5: All your creatures get +1/+1 and vigilance',
      flavor: '"The single entry point to rule them all"',
      effect: 'buff_lord',
      buff: { power: 0, toughness: 5 }
    }
  ];

  const startGame = () => {
    setGameStarted(true);
    setHand([jeanFrancoisCard, ...mtgCards.slice(0, 3)]);
    addToLog("🎮 Combat initié ! Affrontez le bot Cardmarket !");
    addToLog("🎯 Phase: Début de tour - Dégagement");
    setPhase('untap');
  };

  const addToLog = (message) => {
    setBattleLog(prev => [...prev.slice(-6), message]);
  };

  const nextPhase = () => {
    const phases = ['untap', 'upkeep', 'draw', 'main1', 'combat', 'main2', 'end'];
    const currentIndex = phases.indexOf(phase);
    const nextIndex = (currentIndex + 1) % phases.length;
    const nextPhaseName = phases[nextIndex];
    
    setPhase(nextPhaseName);
    
    // Actions spécifiques aux phases
    switch (nextPhaseName) {
      case 'untap':
        setCanPlayLand(true);
        setAttackingCreatures([]);
        setBlockingCreatures([]);
        addToLog("🔄 Phase: Dégagement - Toutes les cartes se dégagent");
        break;
      case 'upkeep':
        addToLog("⏰ Phase: Entretien - Effets de maintien");
        break;
      case 'draw':
        drawCard();
        break;
      case 'main1':
        addToLog("🏠 Phase: Principale 1 - Jouez des cartes");
        break;
      case 'combat':
        addToLog("⚔️ Phase: Combat - Déclarez vos attaquants");
        break;
      case 'main2':
        addToLog("🏠 Phase: Principale 2 - Dernière chance de jouer");
        break;
      case 'end':
        addToLog("🏁 Phase: Fin de tour");
        setTimeout(() => {
          setTurn('enemy');
          enemyTurn();
        }, 1000);
        break;
    }
  };

  const drawCard = () => {
    const remainingCards = mtgCards.filter(c => !hand.find(h => h.id === c.id));
    if (remainingCards.length > 0) {
      const newCard = remainingCards[Math.floor(Math.random() * remainingCards.length)];
      setHand(prev => [...prev, newCard]);
      addToLog(`🃏 Vous piochez: ${newCard.name}`);
    } else {
      addToLog("📚 Plus de cartes dans le deck !");
    }
  };

  const playCard = (card) => {
    if (turn !== 'player' || (phase !== 'main1' && phase !== 'main2')) {
      addToLog("❌ Vous ne pouvez jouer des cartes qu'en phase principale !");
      return;
    }

    // Vérifier le coût en mana
    const totalCost = Object.values(card.cost).reduce((a, b) => a + b, 0);
    const availableMana = Object.values(playerMana).reduce((a, b) => a + b, 0);
    
    if (totalCost > availableMana) {
      addToLog("💧 Pas assez de mana !");
      return;
    }

    // Dépenser le mana
    const newMana = { ...playerMana };
    Object.entries(card.cost).forEach(([color, amount]) => {
      if (color !== 'colorless') {
        newMana[color] = Math.max(0, newMana[color] - amount);
      }
    });
    setPlayerMana(newMana);

    // Jouer la carte
    setHand(prev => prev.filter(c => c.id !== card.id));
    
    if (card.effect === 'creature' || card.effect === 'lord' || card.effect === 'legendary') {
      setPlayerCreatures(prev => [...prev, card]);
      addToLog(`🗡️ ${card.name} entre en jeu (${card.power}/${card.toughness}) !`);
      
      if (card.id === 'jeanfrancois-theonering') {
        addToLog("✨ JEAN-FRANÇOIS ENTRE EN JEU ! Le One Ring est activé !");
        // Effet spécial: transformer tous les monolithes
        setEnemyCreatures(prev => prev.filter(c => !c.name.includes('Monolith')));
        setEnemyLife(prev => prev - 5);
        addToLog("💥 Transformation complète ! Les monolithes disparaissent !");
      }
    } else if (card.effect === 'removal') {
      if (enemyCreatures.length > 0) {
        const destroyed = enemyCreatures[0];
        setEnemyCreatures(prev => prev.slice(1));
        addToLog(`💥 ${card.name} détruit ${destroyed.name} !`);
      } else {
        setEnemyLife(prev => prev - 3);
        addToLog(`💥 ${card.name} inflige 3 dégâts directs !`);
      }
    } else if (card.effect === 'transform') {
      // Détruire des monolithes et créer des tokens
      const monoliths = enemyCreatures.filter(c => c.name.includes('Monolith'));
      setEnemyCreatures(prev => prev.filter(c => !c.name.includes('Monolith')));
      addToLog(`💥 ${card.name} transforme ${monoliths.length} monolithes !`);
      
      // Créer des tokens
      for (let i = 0; i < 3; i++) {
        const token = { name: 'Microservice Token', power: 2, toughness: 2, id: `token-${Date.now()}-${i}` };
        setPlayerCreatures(prev => [...prev, token]);
      }
      addToLog("🚀 3 tokens Microservice 2/2 créés !");
    } else if (card.effect === 'buff_all') {
      setPlayerCreatures(prev => prev.map(c => ({
        ...c,
        power: c.power + 1,
        toughness: c.toughness + 1
      })));
      addToLog(`⚡ ${card.name} : toutes les créatures +1/+1 !`);
    } else if (card.effect === 'search') {
      addToLog(`🔍 ${card.name} : vous cherchez une entité de domaine !`);
      drawCard();
    }
  };

  const declareAttackers = () => {
    if (phase !== 'combat') {
      addToLog("❌ Vous ne pouvez attaquer qu'en phase de combat !");
      return;
    }
    
    if (playerCreatures.length === 0) {
      addToLog("❌ Aucune créature pour attaquer !");
      return;
    }

    setAttackingCreatures(playerCreatures);
    addToLog(`⚔️ ${playerCreatures.length} créature(s) déclarent l'attaque !`);
    
    // Le bot déclare des bloqueurs
    setTimeout(() => {
      if (enemyCreatures.length > 0) {
        const blockers = enemyCreatures.slice(0, Math.min(playerCreatures.length, enemyCreatures.length));
        setBlockingCreatures(blockers);
        addToLog(`🛡️ Le bot bloque avec ${blockers.length} créature(s) !`);
        
        // Résolution du combat
        setTimeout(() => resolveCombat(), 1500);
      } else {
        // Dégâts directs
        const totalDamage = playerCreatures.reduce((sum, c) => sum + c.power, 0);
        setEnemyLife(prev => Math.max(0, prev - totalDamage));
        addToLog(`🎯 ${totalDamage} dégâts directs au bot !`);
        setAttackingCreatures([]);
      }
    }, 1000);
  };

  const resolveCombat = () => {
    // Combat simplifié : chaque attaquant combat un bloqueur
    const attacking = [...attackingCreatures];
    const blocking = [...blockingCreatures];
    
    for (let i = 0; i < Math.min(attacking.length, blocking.length); i++) {
      const attacker = attacking[i];
      const blocker = blocking[i];
      
      // L'attaquant inflige des dégâts au bloqueur
      if (blocker.toughness <= attacker.power) {
        setEnemyCreatures(prev => prev.filter(c => c.id !== blocker.id));
        addToLog(`💀 ${attacker.name} détruit ${blocker.name} !`);
      }
      
      // Le bloqueur inflige des dégâts à l'attaquant
      if (attacker.toughness <= blocker.power) {
        setPlayerCreatures(prev => prev.filter(c => c.id !== attacker.id));
        addToLog(`💀 ${blocker.name} détruit ${attacker.name} !`);
      }
    }
    
    // Dégâts non bloqués
    const unblockedDamage = attacking.slice(blocking.length).reduce((sum, c) => sum + c.power, 0);
    if (unblockedDamage > 0) {
      setEnemyLife(prev => Math.max(0, prev - unblockedDamage));
      addToLog(`🎯 ${unblockedDamage} dégâts non bloqués !`);
    }
    
    setAttackingCreatures([]);
    setBlockingCreatures([]);
  };

  const enemyTurn = () => {
    addToLog("🤖 Tour du bot Cardmarket...");
    
    // Phases simplifiées du bot
    setTimeout(() => {
      // 1. Dégagement
      addToLog("🔄 Bot: Dégagement");
      
      // 2. Pioche
      const botCards = [
        { name: 'Legacy PHP Monolith', power: 3, toughness: 3, effect: 'creature' },
        { name: 'Technical Debt', power: 2, toughness: 4, effect: 'creature' },
        { name: 'Database Lock', power: 1, toughness: 5, effect: 'creature' },
        { name: 'Outdated Dependencies', power: 4, toughness: 2, effect: 'creature' }
      ];
      
      const newCard = botCards[Math.floor(Math.random() * botCards.length)];
      addToLog(`🃏 Bot pioche: ${newCard.name}`);
      
      // 3. Jouer une carte
      setTimeout(() => {
        setEnemyCreatures(prev => [...prev, newCard]);
        addToLog(`🗡️ Bot joue ${newCard.name} (${newCard.power}/${newCard.toughness}) !`);
        
        // 4. Attaque
        setTimeout(() => {
          if (enemyCreatures.length > 0) {
            const totalPower = enemyCreatures.reduce((sum, c) => sum + c.power, 0);
            setPlayerLife(prev => Math.max(0, prev - totalPower));
            addToLog(`⚔️ Bot attaque pour ${totalPower} dégâts !`);
          }
          
          // 5. Fin du tour
          setTimeout(() => {
            setTurn('player');
            setPhase('untap');
            setCanPlayLand(true);
            addToLog("🎯 C'est votre tour !");
          }, 1500);
        }, 1500);
      }, 1000);
    }, 1000);
  };

  const drawCard = () => {
    const remainingCards = mtgCards.filter(c => !hand.find(h => h.id === c.id));
    if (remainingCards.length > 0) {
      const newCard = remainingCards[Math.floor(Math.random() * remainingCards.length)];
      setHand(prev => [...prev, newCard]);
      addToLog(`🃏 Vous piochez: ${newCard.name}`);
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
      addToLog("🏆 Jean-François, The One Ring a triomphé !");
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
          className="w-96 h-[500px] bg-gradient-to-br from-blue-900 via-green-900 to-gray-900 rounded-lg p-6 shadow-2xl border-4 border-yellow-400 relative overflow-hidden"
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
              <span className="text-yellow-300 text-sm font-bold">{jeanFrancoisCard.cost}</span>
              <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                <Star className="w-4 h-4 text-black" />
              </div>
            </div>
            <h3 className="text-white font-black text-xl mb-1">{jeanFrancoisCard.name}</h3>
            <p className="text-yellow-300 text-xs">{jeanFrancoisCard.type}</p>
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
              <div className="text-white text-sm font-bold">The One Developer</div>
            </div>
          </motion.div>

          {/* Texte de carte */}
          <div className="relative z-10 flex-1">
            <p className="text-white text-sm mb-3 leading-tight">{jeanFrancoisCard.ability}</p>
            <p className="text-yellow-200 text-xs italic">"{jeanFrancoisCard.flavor}"</p>
          </div>

          {/* Stats et numéro de collection */}
          <div className="relative z-10 flex justify-between items-center mt-4 pt-2 border-t border-yellow-400/50">
            <div className="flex items-center gap-2">
              <Swords className="w-4 h-4 text-red-400" />
              <span className="text-red-400 font-bold">{jeanFrancoisCard.power}</span>
            </div>
            <div className="text-yellow-300 text-xs font-bold">
              {jeanFrancoisCard.number}
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-bold">{jeanFrancoisCard.toughness}</span>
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
              THE ONE RING AWAKENS
            </span>
          </h2>
          <p className="text-lg text-blue-200">Jean-François, The Developer</p>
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

      {/* Mini Jeu MTG Complet */}
      <section id="game" className="py-20 px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black text-blue-300 mb-4">Mini Jeu MTG</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Combattez avec Jean-François, The One Ring (001/001) contre le bot Cardmarket !
            </p>
          </div>

          {!gameStarted ? (
            <div className="text-center">
              <button
                onClick={startGame}
                className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-12 py-6 rounded-2xl font-black text-2xl hover:from-blue-700 hover:to-green-700 transition-all shadow-2xl"
              >
                Commencer le Combat Légendaire
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Zone de combat principale */}
              <div className="lg:col-span-2 space-y-6">
                {/* Zone de combat créatures */}
                <div className="bg-gray-800 rounded-2xl p-6">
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
                        <div key={index} className={`rounded-lg p-3 border-2 ${creature.id === 'jeanfrancois-theonering' ? 'bg-yellow-900/50 border-yellow-500/50' : 'bg-blue-900/50 border-blue-500/30'}`}>
                          <div className="text-sm font-bold text-blue-200">{creature.name}</div>
                          <div className="text-xs text-blue-300">{creature.power}/{creature.toughness}</div>
                          {creature.number && <div className="text-xs text-yellow-300 font-bold">{creature.number}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Vie et phase actuelle */}
                <div className="grid grid-cols-2 gap-6">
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

                {/* Contrôles de phase */}
                <div className="bg-gray-800 rounded-2xl p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-black text-gray-200">Phase: {phase}</h3>
                    <div className="text-sm text-gray-400">Tour: {turn === 'player' ? 'Votre tour' : 'Tour du bot'}</div>
                  </div>
                  
                  <div className="flex gap-3 flex-wrap">
                    <button
                      onClick={nextPhase}
                      disabled={turn !== 'player'}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
                    >
                      Phase Suivante
                    </button>
                    
                    <button
                      onClick={declareAttackers}
                      disabled={turn !== 'player' || phase !== 'combat'}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
                    >
                      Déclarer Attaquants
                    </button>
                    
                    <button
                      onClick={drawCard}
                      disabled={turn !== 'player' || (phase !== 'main1' && phase !== 'main2')}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
                    >
                      Piocher Carte
                    </button>
                  </div>
                </div>

                {/* Main (Hand) */}
                <div className="bg-gray-800 rounded-2xl p-6">
                  <h3 className="text-xl font-black text-gray-200 mb-4">Votre Main</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {hand.map((card) => (
                      <motion.div
                        key={card.id}
                        className={`rounded-lg p-4 border-2 cursor-pointer hover:scale-105 transition-transform ${card.id === 'jeanfrancois-theonering' 
                          ? 'bg-gradient-to-br from-yellow-900 via-yellow-800 to-yellow-700 border-yellow-500/50 shadow-lg shadow-yellow-500/25' 
                          : card.color === 'blue' ? 'from-blue-900 to-blue-800' : 
                          card.color === 'green' ? 'from-green-900 to-green-800' :
                          card.color === 'white' ? 'from-gray-100 to-gray-200 text-black' :
                          card.color === 'red' ? 'from-red-900 to-red-800' :
                          card.color === 'black' ? 'from-gray-900 to-black' :
                          'from-gray-700 to-gray-800'} bg-gradient-to-br border-gray-600`}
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
                            {card.number && <span className="text-yellow-300">{card.number}</span>}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Journal de combat et infos */}
              <div className="space-y-6">
                {/* Journal de combat */}
                <div className="bg-gray-800 rounded-2xl p-6">
                  <h3 className="text-xl font-black text-gray-200 mb-4">Journal de Combat</h3>
                  <div className="space-y-2 h-48 overflow-y-auto">
                    {battleLog.map((log, index) => (
                      <div key={index} className="text-sm text-gray-300 font-mono">
                        {log}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Carte spéciale */}
                <div className="bg-gradient-to-br from-yellow-900 via-yellow-800 to-yellow-700 rounded-2xl p-6 border-2 border-yellow-500/50 shadow-lg shadow-yellow-500/25">
                  <h3 className="text-xl font-black text-yellow-200 mb-4 flex items-center gap-2">
                    <Star className="w-6 h-6 text-yellow-400" />
                    Carte Légendaire
                  </h3>
                  <div className="text-center">
                    <div className="text-2xl font-black text-yellow-100 mb-2">Jean-François</div>
                    <div className="text-lg text-yellow-200 mb-2">The One Ring</div>
                    <div className="text-sm text-yellow-300 mb-4">Legendary Artifact Creature - Developer</div>
                    <div className="text-xs text-yellow-400 mb-2">Indestructible, Hexproof</div>
                    <div className="text-xs text-yellow-400">Dev +10/+10 • 001/001</div>
                  </div>
                </div>

                {/* Compétences */}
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