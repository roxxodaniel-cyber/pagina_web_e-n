import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import styles from './PanelVendedor.module.css'; 

const PanelVendedor = () => {
  const usuario = JSON.parse(localStorage.getItem('usuarioEon') || 'null');
  const navigate = useNavigate();
  const location = useLocation();

  const cerrarSesion = () => {
    localStorage.removeItem('usuarioEon');
    window.dispatchEvent(new Event('usuarioEonActualizado'));
    navigate('/');
  };


  const isActive = (path) => location.pathname === path ? styles.activo : '';


  const renderContenido = () => {
    switch (location.pathname) {
      case '/panel-vendedor':
        return (
          <>
            <header className={styles.headerPanel}>
              <div>
                <h1>Dashboard</h1>
                <p>Resumen de tu actividad en EÓN</p>
              </div>
            </header>

            <section className={styles.estadisticas}>
              <div className={styles.cardEstadistica}>
                <div className={styles.cardIcono}><i className="fa-solid fa-box"></i></div>
                <div className={styles.cardInfo}>
                  <h3>Productos Publicados</h3>
                  <p className={styles.numero}>45</p>
                </div>
                <span className={styles.tendenciaPositiva}>+3 esta semana</span>
              </div>

              <div className={styles.cardEstadistica}>
                <div className={styles.cardIcono}><i className="fa-solid fa-chart-line"></i></div>
                <div className={styles.cardInfo}>
                  <h3>Visitas (Mes)</h3>
                  <p className={styles.numero}>8,420</p>
                </div>
                <span className={styles.tendenciaPositiva}>+5.2%</span>
              </div>

              <div className={`${styles.cardEstadistica} ${styles.alerta}`}>
                <div className={styles.cardIcono}><i className="fa-solid fa-exclamation-circle"></i></div>
                <div className={styles.cardInfo}>
                  <h3>Agotados</h3>
                  <p className={styles.numero}>3</p>
                </div>
                <span className={styles.tendenciaNegativa}>Requiere atención</span>
              </div>
            </section>

            <div className={styles.seccionInferior}>
              <section className={styles.ultimosPedidos}>
                <h2>Últimos Pedidos</h2>
                <table>
                  <thead>
                    <tr><th>PEDIDO</th><th>CLIENTE</th><th>FECHA</th><th>MONTO</th><th>ESTADO</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>#ORD-092</td><td>Ana García</td><td>Hoy, 10:42 AM</td><td>$45,900</td><td><span className={`${styles.badgeEstado} ${styles.pendiente}`}>Pendiente</span></td></tr>
                    <tr><td>#ORD-091</td><td>Carlos Ruiz</td><td>Ayer, 15:30 PM</td><td>$120,500</td><td><span className={`${styles.badgeEstado} ${styles.enviado}`}>Enviado</span></td></tr>
                    <tr><td>#ORD-090</td><td>María Paz</td><td>Ayer, 09:15 AM</td><td>$89,900</td><td><span className={`${styles.badgeEstado} ${styles.entregado}`}>Entregado</span></td></tr>
                  </tbody>
                </table>
              </section>

              <section className={styles.notificacionesRecientes}>
                <h2>Notificaciones Recientes</h2>
                <div className={styles.notificacionItem}><span className={styles.puntoAmarillo}></span><div><p>Nuevo pedido #ORD-092</p><span>Hace 2 horas</span></div></div>
                <div className={styles.notificacionItem}><span className={styles.puntoRojo}></span><div><p>Inventario bajo: Gabardina Trench</p><span>Hace 5 horas</span></div></div>
                <div className={styles.notificacionItem}><span className={styles.puntoVerde}></span><div><p>Pago transferido a tu cuenta</p><span>Ayer</span></div></div>
                <button className={styles.btnVerTodas}>Ver todas</button>
              </section>
            </div>
          </>
        );

      case '/panel-vendedor/productos':
        return (
          <div>
            <header className={styles.headerPanel}>
              <div><h1>Mis Productos</h1><p>Gestiona tu catálogo de productos</p></div>
              <button className={styles.btnPrimario}><i className="fa-solid fa-plus"></i> Agregar Producto</button>
            </header>
            
            <div className={styles.barraFiltros}>
              <div className={styles.buscadorPanel}>
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" placeholder="Buscar producto por nombre..." />
              </div>
              <select className={styles.filtroCategoria}>
                <option>Todas las categorías</option>
                <option>Abrigos</option>
                <option>Chaquetas</option>
              </select>
            </div>

            <div className={styles.gridProductos}>
              <article className={styles.productoVendedor}>
                <div className={styles.productoImagen}>
                  <span className={`${styles.estado} ${styles.activo}`}>Activo</span>
                  <img src="/img/abrigo.png" alt="Gabardina" />
                </div>
                <div className={styles.productoDetalles}>
                  <h3>Gabardina Trench Élite</h3>
                  <p className={styles.categoria}>Abrigos</p>
                  <div className={styles.precioStock}>
                    <span className={styles.precio}>$289.900</span>
                    <span className={styles.stock}>Stock: 25</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        );

     
      case '/panel-vendedor/pedidos':
        return (
          <div>
            <header className={styles.headerPanel}>
              <div><h1>Pedidos</h1><p>Administra los pedidos de tus clientes</p></div>
            </header>
            <div className={styles.contenidoPlaceholder}>
              <p>No tienes pedidos aún</p>
            </div>
          </div>
        );

      case '/panel-vendedor/mensajes':
        return (
          <div>
            <header className={styles.headerPanel}>
              <div><h1>Mensajes</h1><p>Comunicación con tus clientes</p></div>
            </header>
            <div className={styles.contenidoPlaceholder}>
              <p>Sin mensajes aún</p>
            </div>
          </div>
        );

      case '/panel-vendedor/clientes':
        return (
          <div>
            <header className={styles.headerPanel}>
              <div><h1>Clientes</h1><p>Directorio de tus compradores</p></div>
            </header>
            <div className={styles.contenidoPlaceholder}>
              <p>Slista de clientes.</p>
            </div>
          </div>
        );

      case '/panel-vendedor/notificaciones':
        return (
          <div>
            <header className={styles.headerPanel}>
              <div><h1>Notificaciones</h1><p>Mantente al tanto de tu negocio</p></div>
            </header>
            <div className={styles.contenidoPlaceholder}>
              <p>No tienes notificaciones aún</p>
            </div>
          </div>
        );

      case '/panel-vendedor/perfil':
        return (
          <div>
            <header className={styles.headerPanel}>
              <div><h1>Perfil de la Tienda</h1><p>Administra tu información pública</p></div>
            </header>
            <div className={styles.contenidoPlaceholder}>
              <p>formulario de perfil</p>
            </div>
          </div>
        );

      default:
        return <p style={{ color: '#fff' }}>Selecciona una opción del menú.</p>;
    }
  };

  return (
    <div className={styles.panelVendedor}>
      <aside className={styles.menuVendedor}>
        <div className={styles.marcaPanel}>
          <img src="/img/logo.png" alt="Logo Eón" />
          <div><h2>EÓN</h2><span>Seller Panel</span></div>
        </div>

        <nav>
          <Link to="/panel-vendedor" className={isActive('/panel-vendedor')}><i className="fa-solid fa-chart-pie"></i> Dashboard</Link>
          <Link to="/panel-vendedor/productos" className={isActive('/panel-vendedor/productos')}><i className="fa-solid fa-box"></i> Mis Productos</Link>
          <Link to="/panel-vendedor/pedidos" className={isActive('/panel-vendedor/pedidos')}><i className="fa-solid fa-clipboard-list"></i> Pedidos</Link>
          <Link to="/panel-vendedor/mensajes" className={isActive('/panel-vendedor/mensajes')}><i className="fa-solid fa-envelope"></i> Mensajes</Link>
          <Link to="/panel-vendedor/clientes" className={isActive('/panel-vendedor/clientes')}><i className="fa-solid fa-users"></i> Clientes</Link>
          <Link to="/panel-vendedor/notificaciones" className={isActive('/panel-vendedor/notificaciones')}><i className="fa-solid fa-bell"></i> Notificaciones</Link>
          <Link to="/panel-vendedor/perfil" className={isActive('/panel-vendedor/perfil')}><i className="fa-solid fa-gear"></i> Perfil</Link>
        </nav>

        <div className={styles.menuInferior}>
          <div className={styles.usuarioInfo}>
            <strong>{usuario?.nombre || 'Vendedor'}</strong>
            <span>{usuario?.correo || 'correo@eon.com'}</span>
          </div>
          <Link to="/" className={styles.volverTienda}><i className="fa-solid fa-house"></i> Ir a la tienda</Link>
          <button onClick={cerrarSesion} className={styles.cerrarSesion}><i className="fa-solid fa-arrow-right-from-bracket"></i> Cerrar sesión</button>
        </div>
      </aside>

      <main className={styles.contenidoVendedor}>
        {renderContenido()}
      </main>
    </div>
  );
};

export default PanelVendedor;