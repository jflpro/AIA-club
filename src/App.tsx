import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Dashboard from './pages/Dashboard';
import ModuleTraining from './pages/ModuleTraining';
import Test from './pages/Test';

function App() {
  console.log('App component rendering');
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/test" element={<Test />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/module/:moduleId" element={<ModuleTraining />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;