import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Index from './pages/Index'
import Dashboard from './pages/Dashboard'
import ModuleTraining from './pages/ModuleTraining'
import Quest from './pages/Quest'
import Header from './components/Header'
import { LanguageProvider } from './context/LanguageContext'
import { AnonymousStorageService } from './services/anonymousStorage'

function App() {
  // Check if user has session for protected routes
  const hasSession = () => {
    return AnonymousStorageService.getCurrentSession() !== null
  }

  return (
    <LanguageProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route 
            path="/dashboard" 
            element={hasSession() ? <Dashboard /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/module/:moduleId" 
            element={hasSession() ? <ModuleTraining /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/quest" 
            element={hasSession() ? <Quest /> : <Navigate to="/" replace />} 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App