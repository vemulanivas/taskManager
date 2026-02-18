import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

/**
 * Entry Point for React Application
 * 
 * This is where React "mounts" or attaches the App component to the HTML DOM
 * 
 * JavaScript/React Concepts:
 * - ReactDOM.createRoot(): Creates a root to render the React app
 * - App Component: The main component that contains all other components
 */

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
