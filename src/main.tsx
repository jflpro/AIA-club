import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './globals.css';

console.log('Main.tsx loading...');
console.log('Root element:', document.getElementById('root'));

const root = ReactDOM.createRoot(document.getElementById('root')!);
console.log('Root created:', root);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

console.log('App rendered');