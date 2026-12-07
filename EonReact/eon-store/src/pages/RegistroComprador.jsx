import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const RegistroComprador = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: '', apellido: '', correo: '', contrasena: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: formData.nombre,
          correo: formData.correo,
          contrasena: formData.contrasena,
          id_rol: 3, 
          datosExtra: { apellido: formData.apellido }
        })
      });
      const data = await response.json();
      if (response.ok) {
        alert('¡Registro exitoso! Ya puedes iniciar sesión.');
        navigate('/iniciar-sesion');
      } else {
        alert(data.error);
      }
    } catch (error) {
      alert('Error de conexión con el servidor');
    }
  };

  return (
    <div className="pagina-registro-standalone">
      <main className="contenedor-registro">
        <div className="header-registro">
          <Link to="/"><img src="/img/logo.png" alt="Logo Eón" className="logo-registro" /></Link>
          <Link to="/" className="volver-tienda"><i className="fa-solid fa-arrow-left"></i> Volver al inicio</Link>
        </div>

        <div className="titulos-registro">
          <h1>Crear cuenta</h1>
          <p>Únete a la comunidad EÓN</p>
        </div>

        <section className="tarjeta-formulario">
          <form onSubmit={handleSubmit}>
            <div className="fila-campos">
              <div className="campo-registro">
                <label>NOMBRE</label>
                <input type="text" name="nombre" placeholder="María" onChange={handleChange} required />
              </div>
              <div className="campo-registro">
                <label>APELLIDO</label>
                <input type="text" name="apellido" placeholder="García" onChange={handleChange} required />
              </div>
            </div>

            <div className="campo-registro">
              <label>CORREO ELECTRÓNICO</label>
              <input type="email" name="correo" placeholder="tu@email.com" onChange={handleChange} required />
            </div>

            <div className="campo-registro">
              <label>CONTRASEÑA</label>
              <div className="input-password">
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="contrasena" 
                  placeholder="Mínimo 6 caracteres" 
                  onChange={handleChange} required 
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                  <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            <button className="boton-crear" type="submit">Crear cuenta</button>
          </form>
        </section>

        <div className="footer-registro">
          <Link to="/elegir-registro" className="cambiar-cuenta"><i className="fa-solid fa-arrow-left"></i> Cambiar tipo de cuenta</Link>
          <p>¿Ya tienes cuenta? <Link to="/iniciar-sesion">Ingresar</Link></p>
        </div>
      </main>
    </div>
  );
};

export default RegistroComprador;