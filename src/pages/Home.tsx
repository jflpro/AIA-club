import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Shield, Users, Award, TrendingUp, Play, Info, ChevronRight } from 'lucide-react'
import { AnonymousStorageService } from '../services/anonymousStorage'
import VigilanceMeter from '../components/games/VigilanceMeter'

export default function Home() {
  const [hasSession, setHasSession] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const session = AnonymousStorageService.getCurrentSession()
    setHasSession(!!session)
  }, [])

  const startNewSession = () => {
    AnonymousStorageService.createSession()
    navigate('/dashboard')
  }

  const features = [
    {
      icon: <Shield className="w-10 h-10 text-blue-600" />,
      title: '100% Anonyme',
      description: 'Aucune donnée personnelle collectée, conforme RGPD par conception.'
    },
    {
      icon: <Users className="w-10 h-10 text-indigo-600" />,
      title: '15 Modules',
      description: 'De la détection du phishing aux techniques d\'ingénierie sociale.'
    },
    {
      icon: <Award className="w-10 h-10 text-purple-600" />,
      title: 'Gamification',
      description: 'Progression interactive, badges et défis immersifs.'
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-emerald-600" />,
      title: 'Métriques',
      description: 'Suivi anonyme de la progression et du niveau de vigilance.'
    }
  ]

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center group cursor-pointer">
              <div className="bg-blue-600 p-2 rounded-xl mr-3 group-hover:rotate-12 transition-transform">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-black text-gray-900 tracking-tight">Human Firewall</h1>
            </div>
            <nav className="flex items-center space-x-6">
              <Link to="/admin" className="text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors">
                Admin
              </Link>
              {hasSession && (
                <Link to="/dashboard" className="bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-gray-800 transition-all">
                  Mon Dashboard
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-8 animate-bounce">
            <Shield className="w-4 h-4 mr-2" />
            Formation Cybersécurité 2024
          </div>
          <h2 className="text-6xl lg:text-8xl font-black text-gray-900 mb-8 tracking-tighter leading-none">
            Devenez un <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Human Firewall
            </span>
          </h2>
          <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
            Maîtrisez l'art de la détection des menaces avec notre formation interactive. 
            15 modules immersifs, 100% anonyme, conçu pour protéger l'humain.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            {hasSession ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="group bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 flex items-center"
              >
                <Play className="w-6 h-6 mr-3 fill-current" />
                Continuer la formation
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={startNewSession}
                className="group bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 flex items-center"
              >
                <Play className="w-6 h-6 mr-3 fill-current" />
                Commencer maintenant
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
            
            <Link
              to="/info"
              className="text-gray-900 font-bold text-lg hover:text-blue-600 transition-colors flex items-center"
            >
              En savoir plus
              <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h3 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">
              Pourquoi nous choisir ?
            </h3>
            <p className="text-gray-500 font-medium">Une approche moderne de la sensibilisation à la sécurité.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="mb-6 inline-block p-4 bg-gray-50 rounded-2xl">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h4>
                <p className="text-gray-500 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vigilance Meter Demo */}
      {hasSession && (
        <section className="py-32 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-black text-gray-900 mb-4">
                Votre progression actuelle
              </h3>
            </div>
            <VigilanceMeter />
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-8 md:mb-0">
              <Shield className="w-8 h-8 text-blue-500 mr-3" />
              <span className="text-2xl font-black tracking-tight">Human Firewall</span>
            </div>
            <p className="text-gray-400 font-medium">
              © 2024 Human Firewall - Formation cybersécurité 100% anonyme
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}