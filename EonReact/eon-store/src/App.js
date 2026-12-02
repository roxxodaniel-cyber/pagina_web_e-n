import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import Contacto from './pages/Contacto';
import Carrito from './pages/Carrito';

import Ofertas from './pages/Ofertas'; 
import Categorias from './pages/Categorias';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#121212' }}>
        <Header />
        
        <main style={{ flex: 1 }}> 
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/contacto" element={<Contacto />} />
           
            <Route path="/ofertas" element={<Ofertas />} />
            <Route path="/categorias" element={<Categorias />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;