import React from 'react';
import { Link } from 'react-router-dom'; 
import Carrusel from '../components/Carrusel';


const Inicio = () => {
  return (
    <main>
     
      <Carrusel />

      <div className="buscador">
        <input type="text" placeholder="¿Qué estás buscando?" />
        <button>Buscar</button>
      </div>

      <section className="destacados">
        <div className="destacados-header">
          <div>
            <span className="etiqueta-seccion">SELECCION</span>
            <h2>Productos destacados</h2>
          </div>
          <Link to="/ofertas" className="ver-todos">Ver todos</Link>
        </div>

        <div className="grid-productos">
          
          <article className="producto-tar">
            <div className="producto-img">
              <span className="badge badge-dorado">OFERTA</span>
              <button className="btn-fav"><i className="fa-regular fa-heart"></i></button>
              <img src="/img/abrigo.png" alt="Abrigo" />
              <span className="badge-descuento">-20%</span>
            </div>
            <div className="producto-info">
              <span className="producto-categoria">ABRIGOS</span>
              <h3>Gabardina Trench Elite</h3>
              <div className="producto-puntaje">
                <span className="estrellas">★★★★★</span>
                <span>4.8 (142)</span>
              </div>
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
            </div>
            <div className="producto-info">
              <span className="producto-categoria">ABRIGOS</span>
              <h3>Abrigo Camel Urbano</h3>
              <div className="producto-precio">
                <span className="precio-actual">$459.900</span>
              </div>
            </div>
          </article>
          
          
        </div>
      </section>

  
     <section className="destacados">
        <div className="destacados-header">
          <div>
            <span className="etiqueta-seccion">EXPLORA</span>
            <h2>Nuestras categorías</h2>
          </div>
          <Link to="/categorias" className="ver-todos">Ver todas</Link>
        </div>

        <div className="grid-productos">
          <article className="producto-tar">
            <div className="producto-img">
              <img src="/img/vestido.png" alt="Vestidos" />
            </div>
            <div className="producto-info">
              <span className="producto-categoria">MODA FEMENINA</span>
              <h3>Vestidos</h3>
            </div>
          </article>

          <article className="producto-tar">
            <div className="producto-img">
              <img src="/img/abrigo.png" alt="Abrigos" />
            </div>
            <div className="producto-info">
              <span className="producto-categoria">MODA FEMENINA</span>
              <h3>Abrigos</h3>
            </div>
          </article>
          
      
        </div>
      </section>
    </main>
  );
};

export default Inicio;