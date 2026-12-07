import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const PanelVendedor = () => {
  const usuario = JSON.parse(localStorage.getItem('usuarioEon') || 'null');
  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.removeItem('usuarioEon');
    window.dispatchEvent(new Event('usuarioEonActualizado'));
    navigate('/');
  };

  return (
    <div className="panel-vendedor">
      
      {/* MENU LATERAL */}
      <aside className="menu-vendedor">
        <div className="marca-panel">
          <img src="/img/logo.png" alt="Logo Eón" />
          <div>
            <h2>EÓN</h2>
            <span>Seller Panel</span>
          </div>
        </div>

        <nav>
          <Link to="/panel-vendedor" className="activo">
            <i className="fa-solid fa-chart-pie"></i> Dashboard
          </Link>
          <Link to="/vendedor/productos">
            <i className="fa-solid fa-box"></i> Mis Productos
          </Link>
          <Link to="/vendedor/pedidos">
            <i className="fa-solid fa-clipboard-list"></i> Pedidos
          </Link>
          <Link to="/vendedor/mensajes">
            <i className="fa-solid fa-envelope"></i> Mensajes
          </Link>
          <Link to="/vendedor/clientes">
            <i className="fa-solid fa-users"></i> Clientes
          </Link>
          <Link to="/vendedor/notificaciones">
            <i className="fa-solid fa-bell"></i> Notificaciones
          </Link>
          <Link to="/vendedor/perfil">
            <i className="fa-solid fa-gear"></i> Perfil
          </Link>
        </nav>

        <div className="menu-inferior">
          <div className="usuario-info">
            <strong>{usuario?.nombre || 'Vendedor'}</strong>
            <span>{usuario?.correo || 'correo@eon.com'}</span>
          </div>
          <Link to="/" className="volver-tienda">
            <i className="fa-solid fa-house"></i> Ir a la tienda
          </Link>
          <button onClick={cerrarSesion} className="cerrar-sesion">
            <i className="fa-solid fa-arrow-right-from-bracket"></i> Cerrar sesión
          </button>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="contenido-vendedor">
        <header className="header-panel">
          <div>
            <h1>Dashboard</h1>
            <p>Resumen de tu actividad en EÓN</p>
          </div>
        </header>

        {/* TARJETAS DE ESTADÍSTICAS */}
        <section className="estadisticas-vendedor">
          <div className="card-estadistica">
            <div className="card-icono"><i className="fa-solid fa-box"></i></div>
            <div className="card-info">
              <h3>Productos Publicados</h3>
              <p className="numero">45</p>
            </div>
            <span className="tendencia positiva">+3 esta semana</span>
          </div>

          <div className="card-estadistica">
            <div className="card-icono"><i className="fa-solid fa-chart-line"></i></div>
            <div className="card-info">
              <h3>Visitas (Mes)</h3>
              <p className="numero">8,420</p>
            </div>
            <span className="tendencia positiva">+5.2%</span>
          </div>

          <div className="card-estadistica alerta">
            <div className="card-icono"><i className="fa-solid fa-exclamation-circle"></i></div>
            <div className="card-info">
              <h3>Agotados</h3>
              <p className="numero">3</p>
            </div>
            <span className="tendencia negativa">Requiere atención</span>
          </div>
        </section>

        {/* PEDIDOS Y NOTIFICACIONES */}
        <div className="seccion-inferior">
          <section className="ultimos-pedidos">
            <h2>Últimos Pedidos</h2>
            <table>
              <thead>
                <tr>
                  <th>PEDIDO</th>
                  <th>CLIENTE</th>
                  <th>FECHA</th>
                  <th>MONTO</th>
                  <th>ESTADO</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#ORD-092</td>
                  <td>Ana García</td>
                  <td>Hoy, 10:42 AM</td>
                  <td>$45,900</td>
                  <td><span className="badge-estado pendiente">Pendiente</span></td>
                </tr>
                <tr>
                  <td>#ORD-091</td>
                  <td>Carlos Ruiz</td>
                  <td>Ayer, 15:30 PM</td>
                  <td>$120,500</td>
                  <td><span className="badge-estado enviado">Enviado</span></td>
                </tr>
                <tr>
                  <td>#ORD-090</td>
                  <td>María Paz</td>
                  <td>Ayer, 09:15 AM</td>
                  <td>$89,900</td>
                  <td><span className="badge-estado entregado">Entregado</span></td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="notificaciones-recientes">
            <h2>Notificaciones Recientes</h2>
            <div className="notificacion-item">
              <span className="punto-amarillo"></span>
              <div>
                <p>Nuevo pedido #ORD-092</p>
                <span>Hace 2 horas</span>
              </div>
            </div>
            <div className="notificacion-item">
              <span className="punto-rojo"></span>
              <div>
                <p>Inventario bajo: Gabardina Trench</p>
                <span>Hace 5 horas</span>
              </div>
            </div>
            <div className="notificacion-item">
              <span className="punto-verde"></span>
              <div>
                <p>Pago transferido a tu cuenta</p>
                <span>Ayer</span>
              </div>
            </div>
            <button className="btn-ver-todas">Ver todas</button>
          </section>
        </div>
      </main>
    </div>
  );
};

export default PanelVendedor;