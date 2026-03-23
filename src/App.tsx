"use client";

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import ModuleTraining from './pages/ModuleTraining';
import Quest from './pages/Quest';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/module/:moduleId" element={<ModuleTraining />} />
          <Route path="/quest" element={<Quest />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;