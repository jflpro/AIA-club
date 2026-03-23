import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Index from './pages/Index';
import Dashboard from './pages/Dashboard';
import ModuleTraining from './pages/ModuleTraining';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/module/:moduleId" element={<ModuleTraining />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;