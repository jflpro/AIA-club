import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Users, Award, TrendingUp, Play, Info, ChevronRight, RefreshCcw } from 'lucide-react'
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

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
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
              {hasSession && (
                <Link
                  to="/dashboard"
                  className="bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-gray-800 transition-all"
                >
                  Mon Dashboard
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-8">
            <Shield className="w-4 h-4 mr-2" />
            Formation Cybersécurité 100% Anonyme
          </div>
          <h2 className="text-6xl lg:text-8xl font-black text-gray-900 mb-8 tracking-tighter leading-none">
            Devenez un <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Human Firewall
            </span>
          </h2>
          <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
            Testez vos réflexes face aux menaces réelles. 
            15 modules immersifs pour protéger votre entreprise.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={startNewSession}
              className="group bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 flex items-center"
            >
              <Play className="w-6 h-6 mr-3 fill-current" />
              {hasSession ? 'Recommencer à zéro' : 'Commencer la formation'}
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            
            {hasSession && (
              <Link
                to="/dashboard"
                className="text-gray-900 font-bold text-lg hover:text-blue-600 transition-colors flex items-center"
              >
                Continuer ma session
                <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="mb-6 inline-block p-4 bg-blue-50 rounded-2xl">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Impact Réel</h4>
              <p className="text-gray-500 font-medium">Chaque module explique les conséquences directes pour votre entreprise.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="mb-6 inline-block p-4 bg-indigo-50 rounded-2xl">
                <RefreshCcw className="w-8 h-8 text-indigo-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Droit à l'erreur</h4>
              <p className="text-gray-500 font-medium">Une erreur vous fait reculer pour mieux ancrer les bons réflexes.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="mb-6 inline-block p-4 bg-emerald-50 rounded-2xl">
                <Award className="w-8 h-8 text-emerald-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Certification</h4>
              <p className="text-gray-500 font-medium">Atteignez 100% de vigilance pour devenir un rempart humain.</p>
            </div>
          </div>
        </div>
      </section>

      {hasSession && (
        <section className="py-32 bg-gray-50">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Votre progression
            </h3>
            <VigilanceMeter />
          </div>
        </section>
      )}
    </div>
  )
}