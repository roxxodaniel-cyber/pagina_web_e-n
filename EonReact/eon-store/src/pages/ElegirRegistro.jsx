import React from 'react';
import { Link } from 'react-router-dom';

const ElegirRegistro = () => {
  return (
    <div className="pagina-elegir-registro">
      <main className="seleccion-registro">
        <section className="contenido-registro">
          
          <div className="header-registro-centrado">
            <Link to="/">
              <img src="/img/logo.png" alt="Logo Eón" className="logo-registro-img" />
            </Link>
            <Link to="/" className="volver-tienda">
              <i className="fa-solid fa-arrow-left"></i> Volver al inicio
            </Link>
          </div>

          <h1>Crear cuenta</h1>
          <p className="introduccion-registro">¿Cómo quieres unirte a EÓN?</p>

          <div className="opciones-registro">
            <Link className="opcion-registro vendedor" to="/registro-vendedor">
              <div className="icono-registro">
                <i className="fa-solid fa-store"></i>
              </div>
              <h2>Vendedor</h2>
              <p>Vende tus prendas en la plataforma EÓN</p>
              <span className="accion-registro">
                Registrarme como vendedor <i className="fa-solid fa-arrow-right"></i>
              </span>
            </Link>

   
            <Link className="opcion-registro cliente" to="/registro-comprador">
              <div className="icono-registro">
                <i className="fa-solid fa-user"></i>
              </div>
              <h2>Cliente</h2>
              <p>Compra las mejores prendas de moda</p>
              <span className="accion-registro">
                Registrarme como cliente <i className="fa-solid fa-arrow-right"></i>
              </span>
            </Link>
          </div>

          <p className="login-registro" style={{ marginTop: '40px' }}>
            ¿Ya tienes cuenta? <Link to="/iniciar-sesion">Ingresar</Link>
          </p>

        </section>
      </main>
    </div>
  );
};

export default ElegirRegistro;