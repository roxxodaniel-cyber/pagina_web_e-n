import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Favoritos = () => {
  const usuario = JSON.parse(localStorage.getItem('usuarioEon') || 'null');
  const navigate = useNavigate();

  const [cargando, setCargando] = useState(true);
  const [favoritosUsuario, setFavoritosUsuario] = useState([]);
  const [idCompradorPrincipal, setIdCompradorPrincipal] = useState(null);
  const [mensajeAccion, setMensajeAccion] = useState('');

  const cerrarSesion = () => {
    localStorage.removeItem('usuarioEon');
    window.dispatchEvent(new Event('usuarioEonActualizado'));
    navigate('/');
  };

  useEffect(() => {
    const cargarFavoritosCuenta = async () => {
      if (!usuario) {
        setCargando(false);
        return;
      }

      try {
        const [
          resUsers,
          resCompradores,
          resFavoritos,
          resProductos,
          resCategorias,
          resVendedores,
          resInventario
        ] = await Promise.all([
          fetch('http://localhost:3000/users'),
          fetch('http://localhost:3000/compradores'),
          fetch('http://localhost:3000/favoritos'),
          fetch('http://localhost:3000/productos'),
          fetch('http://localhost:3000/categoria'),
          fetch('http://localhost:3000/vendedores'),
          fetch('http://localhost:3000/inventario')
        ]);

        const users = await resUsers.json();
        const compradores = await resCompradores.json();
        const favoritos = await resFavoritos.json();
        const productos = await resProductos.json();
        const categorias = await resCategorias.json();
        const vendedores = await resVendedores.json();
        const inventario = await resInventario.json();

        // 1. Identificar el id_usuario real de la sesión actual
        let idUsuarioReal = Number(usuario.id_usuario || usuario.id);
        if (!idUsuarioReal && usuario.correo) {
          const userDb = users.find(
            (u) => u.correo?.toLowerCase() === usuario.correo.toLowerCase()
          );
          if (userDb) idUsuarioReal = Number(userDb.id_usuario || userDb.id);
        }

        // 2. Obtener únicamente los id_comprador vinculados a esta cuenta
        const idsCompradorCuenta = compradores
          .filter((c) => Number(c.id_usuario) === idUsuarioReal)
          .map((c) => Number(c.id_comprador));

        if (idsCompradorCuenta.length === 0) {
          setFavoritosUsuario([]);
          setCargando(false);
          return;
        }

        setIdCompradorPrincipal(idsCompradorCuenta[0]);

        // 3. Filtrar exclusivamente los favoritos de este comprador
        const misFavoritosFiltrados = favoritos.filter((f) =>
          idsCompradorCuenta.includes(Number(f.id_comprador))
        );

        // 4. Enriquecer cada favorito con producto, categoría, vendedor y stock
        const favoritosCompletos = misFavoritosFiltrados
          .map((fav) => {
            const producto = productos.find(
              (p) => Number(p.id_producto) === Number(fav.id_producto)
            );
            if (!producto) return null;

            const categoria = categorias.find(
              (cat) => Number(cat.id_categoria) === Number(producto.id_categoria)
            );
            const vendedor = vendedores.find(
              (v) => Number(v.id_vendedor) === Number(producto.id_vendedor)
            );
            const stockInfo = inventario.find(
              (inv) => Number(inv.id_producto) === Number(producto.id_producto)
            );

            return {
              ...fav,
              producto,
              nombreCategoria: categoria?.nombre_categoria || 'General',
              vendedor,
              stockDisponible: stockInfo?.stock ?? 0
            };
          })
          .filter(Boolean);

        setFavoritosUsuario(favoritosCompletos);
      } catch (error) {
        console.error('Error al cargar los favoritos del usuario:', error);
      } finally {
        setCargando(false);
      }
    };

    cargarFavoritosCuenta();
  }, [usuario?.id_usuario, usuario?.id, usuario?.correo]);

  // Quitar producto de favoritos
  const quitarDeFavoritos = async (favItem) => {
    setFavoritosUsuario((prev) =>
      prev.filter((el) => el.id_favorito !== favItem.id_favorito)
    );

    if (favItem.id) {
      try {
        await fetch(`http://localhost:3000/favoritos/${favItem.id}`, {
          method: 'DELETE'
        });
        window.dispatchEvent(new Event('usuarioEonActualizado'));
      } catch (error) {
        console.error('Error al eliminar favorito:', error);
      }
    }
  };

  // Agregar producto favorito al carrito del usuario
  const agregarAlCarrito = async (favItem) => {
    if (!idCompradorPrincipal) return;

    try {
      const [resCarritos, resDetalles] = await Promise.all([
        fetch('http://localhost:3000/carrito'),
        fetch('http://localhost:3000/carrito_detalles')
      ]);

      const carritos = await resCarritos.json();
      const detalles = await resDetalles.json();

      // Buscar o crear el carrito del comprador
      let carritoUsuario = carritos.find(
        (c) => Number(c.id_comprador) === Number(idCompradorPrincipal)
      );

      if (!carritoUsuario) {
        const nuevoIdCarrito =
          carritos.reduce((max, c) => Math.max(max, Number(c.id_carrito || 0)), 0) + 1;

        const nuevoCarrito = {
          id: nuevoIdCarrito,
          id_carrito: nuevoIdCarrito,
          id_comprador: idCompradorPrincipal,
          fecha_creacion: new Date().toISOString().slice(0, 19).replace('T', ' ')
        };

        const resCrear = await fetch('http://localhost:3000/carrito', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(nuevoCarrito)
        });
        carritoUsuario = await resCrear.json();
      }

      // Verificar si el producto ya está en el carrito
      const detalleExistente = detalles.find(
        (d) =>
          Number(d.id_carrito) === Number(carritoUsuario.id_carrito) &&
          Number(d.id_producto) === Number(favItem.id_producto)
      );

      if (detalleExistente && detalleExistente.id) {
        await fetch(`http://localhost:3000/carrito_detalles/${detalleExistente.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cantidad: Number(detalleExistente.cantidad) + 1 })
        });
      } else {
        const nuevoIdDetalle =
          detalles.reduce(
            (max, d) => Math.max(max, Number(d.id_detalle_carrito || 0)),
            0
          ) + 1;

        await fetch('http://localhost:3000/carrito_detalles', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: nuevoIdDetalle,
            id_detalle_carrito: nuevoIdDetalle,
            id_carrito: carritoUsuario.id_carrito,
            id_producto: favItem.id_producto,
            cantidad: 1
          })
        });
      }

      window.dispatchEvent(new Event('usuarioEonActualizado'));
      setMensajeAccion(`"${favItem.producto.nombre_producto}" se agregó a tu carrito.`);
      setTimeout(() => setMensajeAccion(''), 3000);
    } catch (error) {
      console.error('Error al agregar favorito al carrito:', error);
    }
  };

  return (
    <div className="panel-comprador">
      {/* MENÚ LATERAL IZQUIERDO */}
      <aside className="menu-comprador">
        <div className="titulo-menu">
          <span>MI CUENTA</span>
          <h2>Mi espacio</h2>
        </div>

        <nav>
          <Link to="/panel-comprador">
            <i className="fa-solid fa-house"></i> Inicio
          </Link>
          <Link to="/carrito">
            <i className="fa-solid fa-cart-shopping"></i> Mi carrito
          </Link>
          <Link to="/mis-pedidos">
            <i className="fa-solid fa-box"></i> Mis pedidos
          </Link>
          <Link to="/favoritos" className="activo">
            <i className="fa-solid fa-heart"></i> Favoritos
          </Link>
          <Link to="/perfil">
            <i className="fa-solid fa-user"></i> Mi perfil
          </Link>
        </nav>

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

      {/* CONTENIDO PRINCIPAL DE FAVORITOS */}
      <main className="contenido-comprador">

        {mensajeAccion && (
          <div className="alerta-compra-confirmada" style={{ marginBottom: '20px' }}>
            <i className="fa-solid fa-circle-check"></i>
            <span>
              {mensajeAccion} <Link to="/carrito">Ver carrito</Link>
            </span>
          </div>
        )}

        {cargando ? (
          <div className="estado-favoritos-vacio">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <p>Cargando tus productos guardados...</p>
          </div>
        ) : favoritosUsuario.length === 0 ? (
          <div className="estado-favoritos-vacio">
            <i className="fa-regular fa-heart"></i>
            <h3>Aún no tienes productos favoritos</h3>
            <p>Explora el catálogo y guarda las prendas que te interesen.</p>
            <Link to="/categorias" className="boton-dorado">
              Explorar catálogo <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        ) : (
          <div className="grid-favoritos">
            {favoritosUsuario.map((fav) => (
              <article key={fav.id_favorito} className="tarjeta-favorito">
                <div className="imagen-favorito">
                  <img
                    src={fav.producto.imagen}
                    alt={fav.producto.nombre_producto}
                  />
                  <button
                    type="button"
                    className="btn-quitar-favorito"
                    onClick={() => quitarDeFavoritos(fav)}
                    title="Quitar de favoritos"
                  >
                    <i className="fa-solid fa-heart-crack"></i>
                  </button>
                </div>

                <div className="cuerpo-favorito">
                  <span className="categoria-favorito">{fav.nombreCategoria}</span>
                  <h3>{fav.producto.nombre_producto}</h3>
                  <p className="descripcion-favorito">{fav.producto.descripcion}</p>

                  {fav.vendedor && (
                    <div className="tienda-favorito">
                      <img
                        src={fav.vendedor.logo}
                        alt={fav.vendedor.nombre_emprendimiento}
                      />
                      <span>{fav.vendedor.nombre_emprendimiento}</span>
                    </div>
                  )}

                  <div className="pie-favorito">
                    <div className="precio-stock-favorito">
                      <strong>${Number(fav.producto.precio).toFixed(2)}</strong>
                      <span>
                        {fav.stockDisponible > 0
                          ? `Disponible (${fav.stockDisponible})`
                          : 'Agotado'}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn-mover-carrito-favorito"
                      onClick={() => agregarAlCarrito(fav)}
                      disabled={fav.stockDisponible <= 0}
                    >
                      <i className="fa-solid fa-cart-plus"></i> Agregar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favoritos;