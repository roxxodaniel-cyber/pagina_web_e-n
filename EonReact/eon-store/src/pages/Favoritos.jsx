import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Favoritos = () => {
  const usuario = JSON.parse(localStorage.getItem('usuarioEon') || 'null');
  const navigate = useNavigate();

  const [favoritosCompletos, setFavoritosCompletos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [filtroVista, setFiltroVista] = useState('todos');
  const [compradorActual, setCompradorActual] = useState(null);

  const cerrarSesion = () => {
    localStorage.removeItem('usuarioEon');
    window.dispatchEvent(new Event('usuarioEonActualizado'));
    navigate('/');
  };

  useEffect(() => {
    const cargarDatosFavoritos = async () => {
      try {
        const [
          resFav,
          resProd,
          resCat,
          resComp,
          resUsers,
          resVend
        ] = await Promise.all([
          fetch('http://localhost:3000/favoritos'),
          fetch('http://localhost:3000/productos'),
          fetch('http://localhost:3000/categoria'),
          fetch('http://localhost:3000/compradores'),
          fetch('http://localhost:3000/users'),
          fetch('http://localhost:3000/vendedores')
        ]);

        const favoritos = await resFav.json();
        const productos = await resProd.json();
        const categorias = await resCat.json();
        const compradores = await resComp.json();
        const usuarios = await resUsers.json();
        const vendedores = await resVend.json();

        if (usuario?.id_usuario) {
          const compEncontrado = compradores.find(
            (c) => Number(c.id_usuario) === Number(usuario.id_usuario)
          );
          setCompradorActual(compEncontrado || null);
        }

        const datosUnidos = favoritos.map((fav) => {
          const producto = productos.find(
            (p) => Number(p.id_producto) === Number(fav.id_producto)
          );

          const categoria = producto
            ? categorias.find(
                (cat) => Number(cat.id_categoria) === Number(producto.id_categoria)
              )
            : null;

          const vendedor = producto
            ? vendedores.find(
                (v) => Number(v.id_vendedor) === Number(producto.id_vendedor)
              )
            : null;

          const comprador = compradores.find(
            (c) => Number(c.id_comprador) === Number(fav.id_comprador)
          );

          const infoUsuarioComprador = comprador
            ? usuarios.find(
                (u) => Number(u.id_usuario) === Number(comprador.id_usuario)
              )
            : null;

          return {
            ...fav,
            producto: producto || {
              nombre_producto: 'Producto no disponible',
              descripcion: 'Sin descripción registrada en la base de datos.',
              precio: 0,
              imagen: null
            },
            nombre_categoria: categoria ? categoria.nombre_categoria : 'Sin categoría',
            imagen_categoria: categoria?.imagen || null,
            nombre_emprendimiento: vendedor?.nombre_emprendimiento || 'Emprendimiento EÓN',
            logo_vendedor: vendedor?.logo || null,
            nombre_comprador: infoUsuarioComprador
              ? `${infoUsuarioComprador.nombre} ${comprador?.apellido || ''}`.trim()
              : `Comprador #${fav.id_comprador}`,
            avatar_comprador: infoUsuarioComprador?.imagen || null
          };
        });

        setFavoritosCompletos(datosUnidos);
      } catch (error) {
        console.error('Error al cargar los favoritos desde db.json:', error);
      } finally {
        setCargando(false);
      }
    };

    cargarDatosFavoritos();
  }, [usuario?.id_usuario]);

  const eliminarFavorito = async (fav) => {
    const idRecurso = fav.id || fav.id_favorito;
    try {
      await fetch(`http://localhost:3000/favoritos/${idRecurso}`, {
        method: 'DELETE'
      });
      setFavoritosCompletos((prev) =>
        prev.filter((item) => item.id_favorito !== fav.id_favorito)
      );
    } catch (error) {
      console.error('No se pudo eliminar el favorito:', error);
    }
  };

  const listaVisible =
    filtroVista === 'mios' && compradorActual
      ? favoritosCompletos.filter(
          (f) => Number(f.id_comprador) === Number(compradorActual.id_comprador)
        )
      : favoritosCompletos;

  return (
    <div className="panel-comprador">
      {/* MENÚ LATERAL (IZQUIERDA) */}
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
            <strong>{usuario?.nombre || 'daniel'}</strong>
            <span>{usuario?.correo || 'roxxodaniel@gmail.com'}</span>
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
        <section className="encabezado-favoritos">
          <div className="encabezado-favoritos-texto">
            <span className="etiqueta-dorada-favoritos">LISTA DE DESEOS · BASE DE DATOS</span>
            <h1>Mis Productos Favoritos</h1>
            <p>
              Consulta todos los productos guardados y conectados desde{' '}
              <code>db.json</code> mediante llaves foráneas.
            </p>
          </div>

          <div className="controles-favoritos">
            <span className="contador-favoritos">
              <i className="fa-solid fa-heart"></i> {listaVisible.length} guardados
            </span>

            {compradorActual && (
              <div className="filtros-favoritos">
                <button
                  type="button"
                  className={`btn-filtro-fav ${filtroVista === 'todos' ? 'activo' : ''}`}
                  onClick={() => setFiltroVista('todos')}
                >
                  Todos ({favoritosCompletos.length})
                </button>
                <button
                  type="button"
                  className={`btn-filtro-fav ${filtroVista === 'mios' ? 'activo' : ''}`}
                  onClick={() => setFiltroVista('mios')}
                >
                  Solo míos
                </button>
              </div>
            )}
          </div>
        </section>

        {cargando ? (
          <div className="estado-favoritos-vacio">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <p>Cargando productos favoritos desde la base de datos...</p>
          </div>
        ) : listaVisible.length === 0 ? (
          <div className="estado-favoritos-vacio">
            <i className="fa-regular fa-heart"></i>
            <h3>Aún no hay productos favoritos</h3>
            <p>Explora el catálogo de emprendimientos locales y guarda los que más te gusten.</p>
            <Link to="/categorias" className="boton-dorado">
              Explorar catálogo <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        ) : (
          <section className="rejilla-favoritos">
            {listaVisible.map((item) => (
              <article key={item.id_favorito} className="tarjeta-favorito">
                <div className="tarjeta-favorito-superior">
                  <span className="etiqueta-categoria-fav">
                    {item.imagen_categoria && (
                      <img
                        src={item.imagen_categoria}
                        alt={item.nombre_categoria}
                        className="icono-categoria-fav"
                      />
                    )}
                    {item.nombre_categoria}
                  </span>

                  <button
                    type="button"
                    className="btn-quitar-favorito"
                    title="Quitar de favoritos"
                    onClick={() => eliminarFavorito(item)}
                  >
                    <i className="fa-solid fa-heart"></i>
                  </button>
                </div>

                {/* IMAGEN BASE64 DEL PRODUCTO */}
                <div className="tarjeta-favorito-visual">
                  {item.producto.imagen ? (
                    <img
                      src={item.producto.imagen}
                      alt={item.producto.nombre_producto}
                      className="imagen-producto-fav"
                    />
                  ) : (
                    <div className="placeholder-imagen-fav">
                      <i className="fa-solid fa-bag-shopping"></i>
                      <span>ID Producto #{item.id_producto}</span>
                    </div>
                  )}
                </div>

                <div className="tarjeta-favorito-cuerpo">
                  {/* LOGO BASE64 DEL VENDEDOR */}
                  <span className="tienda-favorito">
                    {item.logo_vendedor ? (
                      <img
                        src={item.logo_vendedor}
                        alt={item.nombre_emprendimiento}
                        className="logo-tienda-fav"
                      />
                    ) : (
                      <i className="fa-solid fa-store"></i>
                    )}
                    {item.nombre_emprendimiento}
                  </span>

                  <h3>{item.producto.nombre_producto}</h3>
                  <p className="descripcion-favorito">{item.producto.descripcion}</p>

                  {/* AVATAR BASE64 Y LLAVES FORÁNEAS DEL COMPRADOR */}
                  <div className="metadatos-foraneas-fav">
                    {item.avatar_comprador && (
                      <img
                        src={item.avatar_comprador}
                        alt={item.nombre_comprador}
                        className="avatar-comprador-fav"
                      />
                    )}
                    <span>
                      <strong>Fav #{item.id_favorito}</strong> · {item.nombre_comprador} (ID:{' '}
                      {item.id_comprador})
                    </span>
                  </div>

                  <div className="tarjeta-favorito-pie">
                    <div className="precio-favorito">
                      <span>Precio</span>
                      <strong>${Number(item.producto.precio).toFixed(2)}</strong>
                    </div>

                    <Link to="/carrito" className="btn-agregar-carrito-fav">
                      <i className="fa-solid fa-cart-plus"></i> Agregar
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
};

export default Favoritos;