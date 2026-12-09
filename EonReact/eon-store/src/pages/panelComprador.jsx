import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const PanelComprador = () => {
  const usuario = JSON.parse(localStorage.getItem('usuarioEon') || 'null');
  const navigate = useNavigate();

  const [conteos, setConteos] = useState({
    pedidos: 0,
    carrito: 0,
    favoritos: 0
  });

  const cerrarSesion = () => {
    localStorage.removeItem('usuarioEon');
    window.dispatchEvent(new Event('usuarioEonActualizado'));
    navigate('/');
  };

  useEffect(() => {
    const cargarConteosCuenta = async () => {
      if (!usuario) return;

      try {
        const [
          resUsers,
          resCompradores,
          resPedidos,
          resCarritos,
          resCarritoDetalles,
          resFavoritos
        ] = await Promise.all([
          fetch('http://localhost:3000/users'),
          fetch('http://localhost:3000/compradores'),
          fetch('http://localhost:3000/pedidos'),
          fetch('http://localhost:3000/carrito'),
          fetch('http://localhost:3000/carrito_detalles'),
          fetch('http://localhost:3000/favoritos')
        ]);

        const users = await resUsers.json();
        const compradores = await resCompradores.json();
        const pedidos = await resPedidos.json();
        const carritos = await resCarritos.json();
        const carritoDetalles = await resCarritoDetalles.json();
        const favoritos = await resFavoritos.json();

        // 1. Resolver el id_usuario real (soporta id_usuario, id, o búsqueda por correo)
        let idUsuarioReal = Number(usuario.id_usuario || usuario.id);
        if (!idUsuarioReal && usuario.correo) {
          const userDb = users.find(
            (u) => u.correo?.toLowerCase() === usuario.correo.toLowerCase()
          );
          if (userDb) idUsuarioReal = Number(userDb.id_usuario || userDb.id);
        }

        // 2. Obtener TODOS los id_comprador vinculados a ese id_usuario
        const idsCompradorUsuario = compradores
          .filter((c) => Number(c.id_usuario) === idUsuarioReal)
          .map((c) => Number(c.id_comprador));

        if (idsCompradorUsuario.length === 0) {
          setConteos({ pedidos: 0, carrito: 0, favoritos: 0 });
          return;
        }

        // 3. Contar todos los pedidos de esos perfiles de comprador
        const totalPedidos = pedidos.filter((p) =>
          idsCompradorUsuario.includes(Number(p.id_comprador))
        ).length;

        // 4. Contar todas las unidades en los carritos de esos perfiles de comprador
        const idsCarritosUsuario = carritos
          .filter((c) => idsCompradorUsuario.includes(Number(c.id_comprador)))
          .map((c) => Number(c.id_carrito));

        const totalProductosCarrito = carritoDetalles
          .filter((det) => idsCarritosUsuario.includes(Number(det.id_carrito)))
          .reduce((acum, det) => acum + Number(det.cantidad || 1), 0);

        // 5. Contar todos los favoritos de esos perfiles de comprador
        const totalFavoritos = favoritos.filter((f) =>
          idsCompradorUsuario.includes(Number(f.id_comprador))
        ).length;

        setConteos({
          pedidos: totalPedidos,
          carrito: totalProductosCarrito,
          favoritos: totalFavoritos
        });
      } catch (error) {
        console.error('Error al cargar los conteos del comprador:', error);
      }
    };

    cargarConteosCuenta();
    window.addEventListener('usuarioEonActualizado', cargarConteosCuenta);
    return () => {
      window.removeEventListener('usuarioEonActualizado', cargarConteosCuenta);
    };
  }, [usuario?.id_usuario, usuario?.id, usuario?.correo]);

  return (
    <div className="panel-comprador">
      {/* MENU LATERAL */}
      <aside className="menu-comprador">
        <div className="titulo-menu">
          <span>MI CUENTA</span>
          <h2>Mi espacio</h2>
        </div>

        <nav>
          <Link to="/panel-comprador" className="activo">
            <i className="fa-solid fa-house"></i> Inicio
          </Link>
          <Link to="/carrito">
            <i className="fa-solid fa-cart-shopping"></i> Mi carrito
          </Link>
          <Link to="/mis-pedidos">
            <i className="fa-solid fa-box"></i> Mis pedidos
          </Link>
          <Link to="/favoritos">
            <i className="fa-solid fa-heart"></i> Favoritos
          </Link>
          <Link to="/perfil">
            <i className="fa-solid fa-user"></i> Mi perfil
          </Link>
        </nav>

        {/* BOTÓN DE CERRAR SESIÓN */}
        <div className="menu-inferior">
          <div className="usuario-info">
            <strong>{usuario?.nombre || 'Comprador'}</strong>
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
      <main className="contenido-comprador">
        <section className="bienvenida-comprador">
          <span>BIENVENIDO A EÓN</span>
          <h1>Descubre y gestiona tus compras</h1>
          <p>
            {usuario?.nombre
              ? `Bienvenido nuevamente, ${usuario.nombre}. Encuentra productos únicos de los emprendimientos locales de Bogotá.`
              : "Encuentra productos únicos de los emprendimientos locales de Bogotá."}
          </p>
          <Link to="/categorias" className="boton-dorado">
            Explorar productos <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </section>

        <section className="resumen-comprador">
          <div className="resumen-card">
            <div className="resumen-icono"><i className="fa-solid fa-box"></i></div>
            <h3>Mis pedidos</h3>
            <p>{conteos.pedidos}</p>
            <span>Pedidos realizados</span>
          </div>

          <div className="resumen-card">
            <div className="resumen-icono"><i className="fa-solid fa-cart-shopping"></i></div>
            <h3>Mi carrito</h3>
            <p>{conteos.carrito}</p>
            <span>Productos agregados</span>
          </div>

          <div className="resumen-card">
            <div className="resumen-icono"><i className="fa-solid fa-heart"></i></div>
            <h3>Favoritos</h3>
            <p>{conteos.favoritos}</p>
            <span>Productos guardados</span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PanelComprador;