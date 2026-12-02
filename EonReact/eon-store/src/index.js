import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css'; // <--- ASEGÚRATE DE QUE ESTÉ ESTA LÍNEA

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);