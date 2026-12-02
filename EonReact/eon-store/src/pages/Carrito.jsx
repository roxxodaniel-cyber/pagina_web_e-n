import React from 'react';
import { Link } from 'react-router-dom';

const Carrito = () => {
  return (
    <main className="pagina-carrito">
      <section className="tarjeta-carrito">
        <div className="encabezado-carrito">
          <span className="carrito-etiqueta">TU SELECCIÓN</span>
          <h1>Mi carrito</h1>
          <p>Revisa tus productos antes de finalizar tu compra.</p>
        </div>

        <div className="productos-carrito">
          <div className="estado-carrito-vacio">
            <div className="carrito-icono" aria-hidden="true">
              <i className="fa-solid fa-cart-shopping"></i>
            </div>
            <h2>Tu carrito está vacío</h2>
            <p>Cuando encuentres algo que te guste, agrégalo aquí para continuar.</p>
            <Link to="/categorias" className="boton-carrito">
              Explorar categorías <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Carrito;