import React from "react";
import { Link } from "react-router-dom";

function PanelComprador() {
  const usuario = JSON.parse(localStorage.getItem("usuarioEon") || "null");

  return (
    <div className="panel-comprador">

      <aside className="menu-comprador">
        <div className="titulo-menu">
          <span>MI CUENTA</span>
          <h2>Mi espacio</h2>
        </div>

        <nav>
          <Link to="/panel-comprador" className="activo">
            <i className="fa-solid fa-house"></i>
            Inicio
          </Link>


          <Link to="/carrito">
            <i className="fa-solid fa-cart-shopping"></i>
            Mi carrito
          </Link>

          <Link to="/mis-pedidos">
            <i className="fa-solid fa-box"></i>
            Mis pedidos
          </Link>

          <Link to="/favoritos">
            <i className="fa-solid fa-heart"></i>
            Favoritos
          </Link>

          <Link to="/perfil">
            <i className="fa-solid fa-user"></i>
            Mi perfil
          </Link>
        </nav>
      </aside>

      <main className="contenido-comprador">

        <section className="bienvenida-comprador">
          <span>BIENVENIDO A EÓN</span>

          <h1>
            Descubre y gestiona tus compras
          </h1>

          <p>
            {usuario?.nombre
              ? `Bienvenido nuevamente, ${usuario.nombre}. Encuentra productos únicos de los emprendimientos locales de Bogotá.`
              : "Encuentra productos únicos de los emprendimientos locales de Bogotá."}
          </p>

          <Link to="/categorias" className="boton-dorado">
            Explorar productos
            <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </section>

        <section className="resumen-comprador">

          <div className="resumen-card">
            <div className="resumen-icono">
              <i className="fa-solid fa-box"></i>
            </div>
            <h3>Mis pedidos</h3>
            <p>0</p>
            <span>Pedidos realizados</span>
          </div>

          <div className="resumen-card">
            <div className="resumen-icono">
              <i className="fa-solid fa-cart-shopping"></i>
            </div>
            <h3>Mi carrito</h3>
            <p>0</p>
            <span>Productos agregados</span>
          </div>

          <div className="resumen-card">
            <div className="resumen-icono">
              <i className="fa-solid fa-heart"></i>
            </div>
            <h3>Favoritos</h3>
            <p>0</p>
            <span>Productos guardados</span>
          </div>

        </section>

        

      </main>
    </div>
  );
}

export default PanelComprador;
