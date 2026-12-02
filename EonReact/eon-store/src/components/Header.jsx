import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation(); // Para saber en qué página estamos

  return (
    <header className="fondo">
      <div className="nav-izquierda">
        <div className="logo">
      <Link to="/"><img src="/img/logo.png" alt="Logo Eón" className="logo-img" /></Link>
          <Link to="/"><h1>EÓN</h1></Link>
        </div>

        <nav className="vista_comienzo">
          <Link to="/" className={location.pathname === '/' ? 'activo' : ''}>Inicio</Link>
          <Link to="/ofertas" className={location.pathname === '/ofertas' ? 'activo' : ''}>Ofertas</Link>
          <Link to="/categorias" className={location.pathname === '/categorias' ? 'activo' : ''}>Categorías</Link>
          <Link to="/contacto" className={location.pathname === '/contacto' ? 'activo' : ''}>Contacto</Link>
        </nav>
      </div>

      <div className="Iconos">
        <div className={`barra-busqueda-desplegable ${isSearchOpen ? 'abierta' : ''}`}>
          <input type="text" placeholder="Buscar productos..." />
          <button type="button" className="cerrar-busqueda" onClick={() => setIsSearchOpen(false)}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <button 
          type="button" 
          className={`btn-icono ${isSearchOpen ? 'lupa-activa' : ''}`} 
          title="Búsqueda"
          onClick={() => setIsSearchOpen(!isSearchOpen)}
        >
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>

        <button type="button" className="btn-icono" title="Tema claro/oscuro">
          <i className="fa-solid fa-sun"></i>
        </button>
        <button type="button" className="btn-icono" title="Favoritos">
          <i className="fa-regular fa-heart"></i>
        </button>
        <Link to="/carrito" className="btn-icono" title="Carrito">
  <i className="fa-solid fa-cart-shopping"></i>
</Link>
        
        <Link to="/iniciar-sesion" className="Inicio">Iniciar Sesión</Link>
        <Link to="/registro" className="Registrarse">Registrarse</Link>
      </div>
    </header>
  );
};

export default Header;