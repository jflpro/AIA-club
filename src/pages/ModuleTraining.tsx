import React from 'react';
import { Link, useParams } from 'react-router-dom';

export default function ModuleTraining() {
  const { moduleId } = useParams();

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-black text-matrix-green mb-8">
          MODULE {moduleId}
        </h1>
        <p className="text-xl mb-8">
          Training module content here
        </p>
        <Link 
          to="/dashboard" 
          className="bg-matrix-green text-black px-8 py-4 rounded-lg font-black hover:bg-green-400 transition-colors"
        >
          BACK TO DASHBOARD
        </Link>
      </div>
    </div>
  );
}