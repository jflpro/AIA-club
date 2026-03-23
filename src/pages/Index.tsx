"use client";

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CyberpunkInterface from '../components/CyberpunkInterface';

const Index = () => {
  const navigate = useNavigate();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleStartFormation = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className={`transition-all duration-1000 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
      <CyberpunkInterface onStart={handleStartFormation} />
    </div>
  );
};

export default Index;