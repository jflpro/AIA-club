import React from 'react'
import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'
import { LanguageSelector } from './LanguageSelector'
import { useLanguage } from '../context/LanguageContext'

export default function Header() {
  const { t } = useLanguage()

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-sm border-b border-matrix-green/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-2 bg-matrix-green rounded-lg group-hover:rotate-12 transition-transform">
              <Zap className="w-6 h-6 text-black" />
            </div>
            <h1 className="text-xl font-black text-matrix-green tracking-tight">
              AIA CLUB
            </h1>
          </Link>
          
          <nav className="flex items-center space-x-6">
            <Link to="/dashboard" className="text-gray-400 hover:text-matrix-green transition-colors font-medium">
              {t('dashboard')}
            </Link>
            <Link to="/quest" className="text-gray-400 hover:text-matrix-green transition-colors font-medium">
              Quest
            </Link>
            <LanguageSelector />
          </nav>
        </div>
      </div>
    </header>
  )
}