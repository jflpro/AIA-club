import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Shield, Users, Award, TrendingUp, Play, Info } from 'lucide-react'
import { AnonymousStorageService } from '../services/anonymousStorage'
import VigilanceMeter from '../components/games/VigilanceMeter'

export default function Home() {
  const [hasSession, setHasSession] = useState(false)

  useEffect(() => {
    const session = AnonymousStorageService.getCurrentSession()
    setHasSession(!!session)
  }, [])

  const startNewSession = () => {
    AnonymousStorageService.createSession()
    window.location.href = '/dashboard'
  }

  const features = [
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: '100% Anonyme',
      description: 'Aucune donnée personnelle collectée, conforme RGPD'
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: '15 Modules',
      description: 'De la détection du phishing aux techniques physiques'
    },
    {
      icon: <Award className="w-8 h-8 text-purple-600" />,
      title: 'Gamification',
      description: 'Progression, badges et défis interactifs'
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-orange-600" />,
      title: 'Métriques',
      description: 'Suivi anonyme de la progression'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Shield className="w-8 h-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Human Firewall</h1>
            </div>
            <nav className="flex space-x-8">
              <Link to="/admin" className="text-gray-600 hover:text-gray-900">
                Admin
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Devenez un <span className="text-blue-600">Human Firewall</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Maîtrisez la cybersécurité avec notre formation interactive. 
            15 modules, 100% anonyme, conforme RGPD.
          </p>
          
          <div className="flex justify-center space-x-4">
            {hasSession ? (
              <Link
                to="/dashboard"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center"
              >
                <Play className="w-5 h-5 mr-2" />
                Continuer la formation
              </Link>
            ) : (
              <button
                onClick={startNewSession}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center"
              >
                <Play className="w-5 h-5 mr-2" />
                Commencer la formation
              </button>
            )}
            
            <Link
              to="/info"
              className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center"
            >
              <Info className="w-5 h-5 mr-2" />
              En savoir plus
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Pourquoi Human Firewall ?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vigilance Meter Demo */}
      {hasSession && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Votre progression
            </h3>
            <VigilanceMeter />
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 Human Firewall - Formation cybersécurité 100% anonyme
          </p>
        </div>
      </footer>
    </div>
  )
}