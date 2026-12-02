import React from 'react';
import { Link } from 'react-router-dom';

const Ofertas = () => {
  return (
    <main className="pagina-ofertas">
      <div className="header-ofertas">
        <span className="etiqueta-seccion">PROMOCIONES</span>
        <h1>Ofertas Especiales</h1>
        <div className="linea-dorada"></div>
      </div>

      <section className="banners-ofertas">
     
        <div className="banner-grande" style={{ backgroundImage: "url('/img/abrigo.png')" }}>
          <div className="banner-contenido">
            <span className="badge-dorado">HASTA 50% OFF</span>
            <h2>Hasta 50% de descuento en Abrigos</h2>
            <p>Gabardinas, abrigos de lana y más. Oferta por tiempo limitado.</p>
            <Link to="/categorias" className="btn-banner">Ver abrigos <i className="fa-solid fa-arrow-right"></i></Link>
          </div>
        </div>

      
        <div className="banners-derecha">
          <div className="banner-pequeno" style={{ backgroundImage: "url('/img/chaqueta.png')" }}>
            <div className="banner-contenido">
              <span className="badge-azul">NUEVA COLECCIÓN</span>
              <h3>Chaquetas de Temporada</h3>
              <Link to="/categorias" className="btn-banner">Explorar <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
          </div>

          <div className="banner-pequeno" style={{ backgroundImage: "url('/img/conjunto.png')" }}>
            <div className="banner-contenido">
              <span className="badge-dorado">-25% OFF</span>
              <h3>Conjuntos Coordinados</h3>
              <Link to="/categorias" className="btn-banner">Ver conjuntos <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="productos-oferta">
        <h2 className="titulo-seccion">Productos en Descuento</h2>
        
        <div className="grid-productos">
          <article className="producto-tar">
            <div className="producto-img">
              <span className="badge badge-dorado">OFERTA</span>
              <button className="btn-fav"><i className="fa-regular fa-heart"></i></button>
              <img src="/img/abrigo.png" alt="Abrigo" />
              <span className="badge-descuento">-40%</span>
            </div>
            <div className="producto-info">
              <span className="producto-categoria">ABRIGOS</span>
              <h3>Gabardina Trench Elite</h3>
              <div className="producto-precio">
                <span className="precio-actual">$289.900</span>
                <del className="precio-anterior">$389.900</del>
              </div>
            </div>
          </article>

          <article className="producto-tar">
            <div className="producto-img">
              <span className="badge badge-azul">PREMIUM</span>
              <button className="btn-fav"><i className="fa-regular fa-heart"></i></button>
              <img src="/img/chaqueta.png" alt="Chaqueta" />
              <span className="badge-descuento">-21%</span>
            </div>
            <div className="producto-info">
              <span className="producto-categoria">CHAQUETAS</span>
              <h3>Chaqueta Sequin Noir</h3>
              <div className="producto-precio">
                <span className="precio-actual">$329.900</span>
                <del className="precio-anterior">$419.900</del>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
};

export default Ofertas;