import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './globals.css'
import { AnonymousStorageService } from './services/anonymousStorage'

// Initialize session on app load
const initializeApp = () => {
  // Check if user has existing session
  const existingSession = AnonymousStorageService.getCurrentSession()
  
  if (!existingSession) {
    // Create new session for first-time visitors
    AnonymousStorageService.createSession()
  }
}

// Initialize the app
initializeApp()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)