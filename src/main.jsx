/**
 * main.jsx
 * 
 * Entry point for the Viren & Dinaz React application
 * Sets up React rendering and imports global styles
 * 
 * @author Claude Code
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Render the React application
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);