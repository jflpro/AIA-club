import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-black text-matrix-green mb-8">
          WELCOME TO THE MATRIX
        </h1>
        <p className="text-xl mb-8">
          You have successfully entered the Matrix!
        </p>
        <Link 
          to="/" 
          className="bg-matrix-green text-black px-8 py-4 rounded-lg font-black hover:bg-green-400 transition-colors"
        >
          BACK TO HOME
        </Link>
      </div>
    </div>
  );
}