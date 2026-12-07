import React from 'react';
import { Link } from 'react-router-dom';

const Categorias = () => {
  return (
    <main>
      <section className="explorar">
        <h2 style={{ color: '#d4af37', fontSize: '20px', marginBottom: '10px' }}>Explora</h2>
        <h1 style={{ fontSize: '30px', marginBottom: '20px', color: 'var(--texto-principal)' }}>Nuestras categorías</h1>

        <div className="categorias">
          <Link to="/productos" className="categoria-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src="/img/vestido.png" alt="Vestidos" />
            <h3>Vestidos</h3>
          </Link>
          
          <Link to="/productos" className="categoria-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src="/img/abrigo.png" alt="Abrigos" />
            <h3>Abrigos</h3>
          </Link>

          <Link to="/productos" className="categoria-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src="/img/chaqueta.png" alt="Chaquetas" />
            <h3>Chaquetas</h3>
          </Link>

          <Link to="/productos" className="categoria-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src="/img/pantalon.png" alt="Pantalones" />
            <h3>Pantalones</h3>
          </Link>

          <Link to="/productos" className="categoria-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src="/img/top.png" alt="Tops" />
            <h3>Tops</h3>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Categorias;