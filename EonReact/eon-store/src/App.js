import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import Contacto from './pages/Contacto';
import Ofertas from './pages/Ofertas';
import Categorias from './pages/Categorias';
import Carrito from './pages/Carrito';
import IniciarSesion from './pages/IniciarSesion';
import ElegirRegistro from './pages/ElegirRegistro';
import RegistroVendedor from './pages/RegistroVendedor';
import RegistroComprador from './pages/RegistroComprador';
import './App.css';
import PanelComprador from './pages/panelComprador';
import PanelVendedor from './pages/PanelVendedor';
import Favoritos from './pages/Favoritos';
import MisPedidos from './pages/MisPedidos.jsx';
import MiPerfil from './pages/MiPerfil';
import PanelAdmin from './pages/PanelAdmin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#121212' }}>
            <Header />
            <main style={{ flex: 1 }}><Inicio /></main>
            <Footer />
          </div>
        } />

        <Route path="/ofertas" element={
          <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#121212' }}>
            <Header /><main style={{ flex: 1 }}><Ofertas /></main><Footer />
          </div>
        } />

        <Route path="/contacto" element={
          <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#121212' }}>
            <Header /><main style={{ flex: 1 }}><Contacto /></main><Footer />
          </div>
        } />

        <Route path="/categorias" element={
          <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#121212' }}>
            <Header /><main style={{ flex: 1 }}><Categorias /></main><Footer />
          </div>
        } />

        <Route path="/carrito" element={
          <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#121212' }}>
            <Header /><main style={{ flex: 1 }}><Carrito /></main><Footer />
          </div>
        } />

        <Route path="/iniciar-sesion" element={
          <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#121212' }}>
            <Header /><main style={{ flex: 1 }}><IniciarSesion /></main>
          </div>
        } />

        <Route path="/panel-comprador" element={
          <div className="App" style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            backgroundColor: '#121212'
            }}>
              <Header />
              <main style={{ flex: 1 }}>
                <PanelComprador />
                </main>
                <Footer />
                </div>
} />
<Route path="/panel-vendedor/*" element={
  <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#121212' }}>
    <Header />
    <main style={{ flex: 1 }}><PanelVendedor /></main>
  </div>
} />

        <Route path="/favoritos" element={
          <div className="App" style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            backgroundColor: '#121212'
            }}>
              <Header />
              <main style={{ flex: 1 }}>
                <Favoritos />
                </main>
                <Footer />
                </div>
          } />

        <Route path="/mis-pedidos" element={
            <div className="App" style={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '100vh',
              backgroundColor: '#121212'
            }}>
              <Header />
              <main style={{ flex: 1 }}>
                <MisPedidos />
              </main>
              <Footer />
            </div>
          } />

        <Route path="/perfil" element={
            <div className="App" style={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '100vh',
              backgroundColor: '#121212'
            }}>
              <Header />
              <main style={{ flex: 1 }}>
                <MiPerfil />
              </main>
              <Footer />
            </div>
          } />

          <Route path="/admin" element={<PanelAdmin />} />

        <Route path="/elegir-registro" element={<ElegirRegistro />} />
        <Route path="/registro" element={<ElegirRegistro />} />
        <Route path="/registro-vendedor" element={<RegistroVendedor />} />
        <Route path="/registro-comprador" element={<RegistroComprador />} />

      </Routes>
    </Router>
  );
}

export default App;