import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Contacto = () => {
  
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setEnviado(true);   
  };

  return (
    <main>
      <section className="seccion-contacto">
        <div className="contacto-contenedor">
          <span className="contacto-etiqueta">EÓN</span>
          <h2 className="contacto-titulo">Contacto</h2>
          <div className="linea-dorada"></div>

      
          {!enviado ? (
            <form className="formulario-contacto" onSubmit={handleSubmit}>
              <div className="campo-grupo">
                <label htmlFor="nombre">NOMBRE</label>
                <input type="text" id="nombre" placeholder="Escribe tu nombre" required />
              </div>

              <div className="campo-grupo">
                <label htmlFor="email">EMAIL</label>
                <input type="email" id="email" placeholder="Ingresa tu correo electrónico" required />
              </div>

              <div className="campo-grupo">
                <label htmlFor="mensaje">MENSAJE</label>
                <textarea id="mensaje" rows="6" placeholder="¿En qué podemos ayudarte?" required></textarea>
              </div>

              <button type="submit" className="btn-enviar">
                <i className="fa-regular fa-paper-plane"></i> Enviar mensaje
              </button>
            </form>
          ) : (
    
            <div className="mensaje-exito">
              <div className="icono-exito">
                <i className="fa-solid fa-paper-plane"></i>
              </div>
              <h3>¡Mensaje enviado!</h3>
              <p>Te responderemos en menos de 24 horas hábiles.</p>
              
              <Link to="/" className="btn-volver">
                Volver al inicio <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Contacto;