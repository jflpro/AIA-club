import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, Target, TrendingUp, BookOpen, Zap, Star, CheckCircle } from 'lucide-react';
import { AnonymousStorageService } from '../services/anonymousStorage';
import { modules } from '../services/moduleData';
import VigilanceMeter from '../components/games/VigilanceMeter';

export default function Dashboard() {
  const [session, setSession] = useState<any>(null);
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [currentWeek, setCurrentWeek] = useState(1);

  useEffect(() => {
    const currentSession = AnonymousStorageService.getCurrentSession();
    if (!currentSession) {
      window.location.href = '/';
      return;
    }
    setSession(currentSession);
    setCompletedModules(currentSession.completedModules || []);
    
    const startDate = new Date(currentSession.startTime);
    const now = new Date();
    const weeksDiff = Math.floor((now.getTime() - startDate.getTime()) / (7 * 24 * 60 * 60 * 1000)) + 1;
    setCurrentWeek(Math.min(weeksDiff, 4));
  }, []);

  const getProgressPercentage = () => {
    if (!session) return 0;
    return (completedModules.length / modules.length) * 100;
  };

  const certificates = [
    {
      week: 1,
      title: "AI Fundamentals Certificate",
      skills: ["Prompt Engineering", "Automation Basics", "AI Tools Mastery"],
      instructor: "Dr. Sarah Chen - Ex-Google AI",
      project: "Intelligent Customer Service Chatbot"
    },
    {
      week: 2,
      title: "Advanced AI Applications Certificate",
      skills: ["Machine Learning", "Data Analysis", "API Integration"],
      instructor: "Marc Rodriguez - Former OpenAI Engineer",
      project: "Personalized Recommendation System"
    },
    {
      week: 3,
      title: "AI Business Strategy Certificate",
      skills: ["Business Intelligence", "Process Optimization", "ROI Analysis"],
      instructor: "Lisa Thompson - McKinsey AI Consultant",
      project: "Full Workflow Automation"
    },
    {
      week: 4,
      title: "Expert AI & Transformation Certificate",
      skills: ["AI Leadership", "Strategic Implementation", "Team Management"],
      instructor: "James Wilson - Former Microsoft AI Director",
      project: "Complete Company AI Transformation"
    }
  ];

  const alumniProjects = [
    {
      name: "Marie Laurent",
      role: "Marketing Manager → AI Strategist",
      project: "AI for marketing campaigns +300% ROI",
      salary: "$45k → $95k",
      company: "LVMH"
    },
    {
      name: "Alexandre Dubois",
      role: "Developer → AI Engineer",
      project: "Industrial Maintenance Prediction System",
      salary: "$55k → $120k",
      company: "Tesla"
    },
    {
      name: "Sophie Martin",
      role: "Consultant → AI Transformation Lead",
      project: "HR Process Automation 2000+ employees",
      salary: "$50k → $110k",
      company: "Accenture"
    }
  ];

  const realSkills = [
    "Automate 80% of your daily tasks",
    "Create AI apps without coding",
    "Analyze complex data in minutes",
    "Integrate AI into any workflow",
    "Develop innovative solutions",
    "Become a leader in digital transformation"
  ];

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-black/90 backdrop-blur-sm border-b border-matrix-green/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-matrix-green rounded-lg animate-pulse">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <h1 className="text-2xl font-black text-matrix-green">MATRIX AI ACADEMY</h1>
            </div>
            <nav className="flex items-center space-x-6">
              <Link to="/" className="text-gray-400 hover:text-matrix-green transition-colors font-medium">
                ← Back to Matrix
              </Link>
              <div className="text-sm text-matrix-green font-bold">
                Week {currentWeek}/4
              </div>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
              BOOST YOUR CAREER 
              <span className="text-matrix-green"> x100</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Become an AI expert in 4 weeks. Recognized certificates, world-class professors, 
              real projects, and a motivated community. Your transformation starts now.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="bg-matrix-green/20 border border-matrix-green/30 rounded-full px-6 py-3">
              <span className="text-matrix-green font-bold">4 Official Certificates</span>
            </div>
            <div className="bg-blue-500/20 border border-blue-500/30 rounded-full px-6 py-3">
              <span className="text-blue-400 font-bold">Silicon Valley Experts</span>
            </div>
            <div className="bg-purple-500/20 border border-purple-500/30 rounded-full px-6 py-3">
              <span className="text-purple-400 font-bold">Real Projects</span>
            </div>
            <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-full px-6 py-3">
              <span className="text-emerald-400 font-bold">+10k Alumni</span>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-black text-white mb-8 text-center flex items-center justify-center gap-3">
            <Award className="w-8 h-8 text-matrix-green" />
            Your 4 Official Certificates
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.week}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gray-800 rounded-2xl p-6 border-2 ${
                  currentWeek >= cert.week 
                    ? 'border-matrix-green shadow-lg shadow-matrix-green/20' 
                    : 'border-gray-600 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-matrix-green uppercase tracking-wider">
                    Week {cert.week}
                  </span>
                  {currentWeek >= cert.week && <CheckCircle className="w-5 h-5 text-matrix-green" />}
                </div>
                
                <h4 className="text-lg font-black text-white mb-3">{cert.title}</h4>
                
                <div className="space-y-2 mb-4">
                  {cert.skills.map((skill, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <Star className="w-4 h-4 text-matrix-green" />
                      {skill}
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-gray-600 pt-4">
                  <p className="text-xs text-gray-400 mb-1">Instructor:</p>
                  <p className="text-sm font-bold text-white">{cert.instructor}</p>
                </div>
                
                <div className="border-t border-gray-600 pt-4 mt-4">
                  <p className="text-xs text-gray-400 mb-1">Project completed:</p>
                  <p className="text-sm text-matrix-green font-medium">{cert.project}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Target className="w-6 h-6 text-matrix-green" />
                Your Matrix Progress
              </h3>
              
              <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-400 mb-3">
                  <span>Global Progress</span>
                  <span>{completedModules.length}/{modules.length} modules</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-matrix-green h-4 rounded-full transition-all duration-500"
                    style={{ width: `${getProgressPercentage()}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-gray-700 rounded-xl">
                  <div className="text-3xl font-black text-matrix-green mb-2">
                    {session.totalScore || 0}
                  </div>
                  <div className="text-sm text-gray-400 font-medium">Matrix Score</div>
                </div>
                <div className="text-center p-6 bg-gray-700 rounded-xl">
                  <div className="text-3xl font-black text-matrix-green mb-2">
                    {Math.round(getProgressPercentage())}%
                  </div>
                  <div className="text-sm text-gray-400 font-medium">Completion</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <VigilanceMeter />
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-black text-white mb-8 text-center flex items-center justify-center gap-3">
            <BookOpen className="w-8 h-8 text-matrix-green" />
            Real Skills Acquired
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {realSkills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex items-center gap-4"
              >
                <div className="p-3 bg-matrix-green/20 rounded-lg">
                  <Zap className="w-6 h-6 text-matrix-green" />
                </div>
                <p className="text-white font-medium">{skill}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-black text-white mb-8 text-center flex items-center justify-center gap-3">
            <TrendingUp className="w-8 h-8 text-matrix-green" />
            Alumni Results
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {alumniProjects.map((alumni, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl border border-gray-600"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-matrix-green rounded-full flex items-center justify-center text-black font-black">
                    {alumni.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{alumni.name}</h4>
                    <p className="text-sm text-gray-400">{alumni.role}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Project completed:</p>
                    <p className="text-sm text-matrix-green font-medium">{alumni.project}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Salary evolution:</p>
                    <p className="text-lg font-black text-emerald-400">{alumni.salary}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Company:</p>
                    <p className="text-sm text-white font-bold">{alumni.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-black text-white mb-8 text-center flex items-center justify-center gap-3">
            <Users className="w-8 h-8 text-matrix-green" />
            Elite Community
          </h3>
          
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-black text-matrix-green mb-2">10,000+</div>
                <p className="text-gray-400">Active Members</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-matrix-green mb-2">50+</div>
                <p className="text-gray-400">Countries Represented</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-matrix-green mb-2">24/7</div>
                <p className="text-gray-400">Support & Exchange</p>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-gray-700 rounded-xl">
              <p className="text-white text-center leading-relaxed">
                "Join a community of motivated professionals, share your projects, 
                get expert feedback, and create exceptional career opportunities."
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-matrix-green to-emerald-500 p-8 rounded-3xl text-black"
          >
            <h3 className="text-3xl font-black mb-4">Ready to Transform Your Career?</h3>
            <p className="text-lg mb-6 opacity-90">
              Join the Matrix AI Academy and become the AI expert companies are looking for.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-bold">
              <span className="bg-black/20 px-4 py-2 rounded-full">✓ Recognized Certificates</span>
              <span className="bg-black/20 px-4 py-2 rounded-full">✓ Expert Professors</span>
              <span className="bg-black/20 px-4 py-2 rounded-full">✓ Real Projects</span>
              <span className="bg-black/20 px-4 py-2 rounded-full">✓ Elite Community</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}