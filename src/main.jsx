// main.jsx — Entry point of the React application
// React 18 uses createRoot instead of ReactDOM.render

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './App.css'; // Import global styles

// Mount the App component into the #root div in index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
