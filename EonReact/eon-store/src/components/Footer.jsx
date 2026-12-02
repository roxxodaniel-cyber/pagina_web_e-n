import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="barra-beneficios">
        <div className="item-beneficio">
          <div className="icono-beneficio">
            <img src="/img/envio.png" alt="Envío gratis" />
          </div>
          <div>
            <h4>Envío gratis</h4>
            <p>En compras sobre $49.990</p>
          </div>
        </div>
        <div className="item-beneficio">
          <div className="icono-beneficio">
            <img src="/img/seguridad.png" alt="Compra segura" />
          </div>
          <div>
            <h4>Compra segura</h4>
            <p>Datos cifrados SSL 256-bit</p>
          </div>
        </div>
        <div className="item-beneficio">
          <div className="icono-beneficio">
            <img src="/img/devolucion.png" alt="Devolución 30 días" />
          </div>
          <div>
            <h4>Devolución 30 días</h4>
            <p>Sin preguntas, sin costo</p>
          </div>
        </div>
        <div className="item-beneficio">
          <div className="icono-beneficio">
            <img src="/img/soporte.png" alt="Soporte 24/7" />
          </div>
          <div>
            <h4>Soporte 24/7</h4>
            <p>Equipo siempre disponible</p>
          </div>
        </div>
      </div>

      <div className="pie-principal">
        <div className="pie-marca">
          <div className="logo">
            <img src="/img/logo.png" alt="logo" />
            <span className="texto-logo">EÓN</span>
          </div>
          <p className="descripcion-marca">
            Moda editorial de primer nivel. Prendas diseñadas para quienes valoran la elegancia y la calidad sin concesiones.
          </p>

          <div className="boletin">
            <label>NEWSLETTER</label>
            <form className="formulario-boletin" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="tu@email.com" required />
              <button type="submit">
                <img src="/img/flecha.png" alt="flecha" />
              </button>
            </form>
          </div>
        </div>

        <div className="pie-enlaces">
          <div>
            <h5>EMPRESA</h5>
            <Link to="#">Nosotros</Link>
            <Link to="/contacto">Contacto</Link>
            <Link to="#">FAQ</Link>
            <Link to="#">Trabaja con nosotros</Link>
          </div>

          <div>
            <h5>AYUDA</h5>
            <Link to="#">Envíos</Link>
            <Link to="#">Devoluciones</Link>
            <Link to="#">Garantía</Link>
            <Link to="#">Rastrear pedido</Link>
          </div>

          <div>
            <h5>LEGAL</h5>
            <Link to="#">Privacidad</Link>
            <Link to="#">Términos</Link>
            <Link to="#">Cookies</Link>
          </div>
        </div>
      </div>

      <div className="pie-inferior">
        <p>© 2026 EÓN. Todos los derechos reservados.</p>
        <div className="metodos-pago">
          <span>VISA</span>
          <span>MC</span>
          <span>AMEX</span>
          <span>PP</span>
          <span>TC</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;