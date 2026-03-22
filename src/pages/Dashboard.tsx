import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <div className="bg-blue-600 p-2 rounded-xl mr-3">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-black text-gray-900">Human Firewall Dashboard</h1>
            </div>
            <Link
              to="/"
              className="flex items-center text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-4">Bienvenue dans votre formation</h2>
          <p className="text-gray-600 mb-8">Commencez votre parcours de formation à la cybersécurité</p>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Prêt à commencer ?</h3>
            <p className="text-gray-600 mb-6">Votre session de formation est anonyme et sécurisée</p>
            <Link
              to="/"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              Commencer la formation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;