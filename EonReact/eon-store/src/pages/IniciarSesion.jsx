
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const IniciarSesion = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          correo: email,
          contrasena: password
        })
      });

      const data = await response.json();

     if (response.ok) {
        localStorage.setItem('usuarioEon', JSON.stringify(data));
        window.dispatchEvent(new Event('usuarioEonActualizado'));
        alert(`Bienvenido/a, ${data.nombre}`);

        // --- LÓGICA DE REDIRECCIÓN POR ROL ---
        if (data.id_rol === 1) {
          navigate('/admin');
        } else if (data.id_rol === 2) {
          navigate('/panel-vendedor');
        } else if (data.id_rol === 3) {
          navigate('/panel-comprador');
        } else {
          navigate('/');
        }
        // -------------------------------------
      } else {
        alert(data.error);
      }

    } catch (error) {
      console.error(error);
      alert('Error de conexión con el servidor');
    }
  };

  return (
    <main className="pagina-login">
      <section className="tarjeta-login">

        <div className="login-icono">
          <i className="fa-solid fa-user"></i>
        </div>

        <span className="login-etiqueta">BIENVENIDO/A A EÓN</span>

        <h2>Inicia sesión</h2>

        <p className="login-descripcion">
          Ingresa a tu cuenta para continuar disfrutando de nuestra selección.
        </p>

        <form className="formulario-login" onSubmit={handleSubmit}>

          <div className="campo-login">
            <label htmlFor="email">Correo electrónico</label>
            <input
              type="email"
              id="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="campo-login">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              placeholder="Ingresa tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="opciones-login">
            <label className="recordarme">
              <input type="checkbox" /> Recordarme
            </label>

            <span className="btn-recuperar">
              ¿Olvidaste tu contraseña?
            </span>
          </div>

          <button className="boton-login" type="submit">
            <span>Iniciar sesión</span>
            <i className="fa-solid fa-arrow-right"></i>
          </button>

        </form>

        <p className="login-registro">
          ¿Aún no tienes cuenta?{' '}
          <Link to="/elegir-registro">Registrarse</Link>
        </p>

      </section>
    </main>
  );
};

export default IniciarSesion;
