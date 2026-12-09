import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Carrito = () => {
  const usuario = JSON.parse(localStorage.getItem('usuarioEon') || 'null');
  const navigate = useNavigate();

  const [cargando, setCargando] = useState(true);
  const [itemsCarrito, setItemsCarrito] = useState([]);
  const [metodosPago, setMetodosPago] = useState([]);
  const [cupones, setCupones] = useState([]);
  const [metodoSeleccionado, setMetodoSeleccionado] = useState(1);

  // Estados para cupón de descuento
  const [codigoCuponInput, setCodigoCuponInput] = useState('');
  const [cuponAplicado, setCuponAplicado] = useState(null);
  const [mensajeCupon, setMensajeCupon] = useState('');
  const [compraConfirmada, setCompraConfirmada] = useState(false);

  const cerrarSesion = () => {
    localStorage.removeItem('usuarioEon');
    window.dispatchEvent(new Event('usuarioEonActualizado'));
    navigate('/');
  };

  useEffect(() => {
    const cargarCarritoUsuario = async () => {
      if (!usuario) {
        setCargando(false);
        return;
      }

      try {
        const [
          resUsers,
          resCompradores,
          resCarritos,
          resDetalles,
          resProductos,
          resCategorias,
          resVendedores,
          resInventario,
          resMetodos,
          resCupones
        ] = await Promise.all([
          fetch('http://localhost:3000/users'),
          fetch('http://localhost:3000/compradores'),
          fetch('http://localhost:3000/carrito'),
          fetch('http://localhost:3000/carrito_detalles'),
          fetch('http://localhost:3000/productos'),
          fetch('http://localhost:3000/categoria'),
          fetch('http://localhost:3000/vendedores'),
          fetch('http://localhost:3000/inventario'),
          fetch('http://localhost:3000/metodos_pago'),
          fetch('http://localhost:3000/cupones')
        ]);

        const users = await resUsers.json();
        const compradores = await resCompradores.json();
        const carritos = await resCarritos.json();
        const detalles = await resDetalles.json();
        const productos = await resProductos.json();
        const categorias = await resCategorias.json();
        const vendedores = await resVendedores.json();
        const inventario = await resInventario.json();
        const metodos = await resMetodos.json();
        const cuponesDb = await resCupones.json();

        setMetodosPago(metodos);
        setCupones(cuponesDb);

        // 1. Identificar el id_usuario real de la sesión actual
        let idUsuarioReal = Number(usuario.id_usuario || usuario.id);
        if (!idUsuarioReal && usuario.correo) {
          const userDb = users.find(
            (u) => u.correo?.toLowerCase() === usuario.correo.toLowerCase()
          );
          if (userDb) idUsuarioReal = Number(userDb.id_usuario || userDb.id);
        }

        // 2. Obtener únicamente los id_comprador que pertenecen a esta cuenta
        const idsCompradorCuenta = compradores
          .filter((c) => Number(c.id_usuario) === idUsuarioReal)
          .map((c) => Number(c.id_comprador));

        if (idsCompradorCuenta.length === 0) {
          setItemsCarrito([]);
          setCargando(false);
          return;
        }

        // 3. Filtrar solo los carritos de este comprador
        const idsCarritosCuenta = carritos
          .filter((c) => idsCompradorCuenta.includes(Number(c.id_comprador)))
          .map((c) => Number(c.id_carrito));

        const detallesUsuario = detalles.filter((det) =>
          idsCarritosCuenta.includes(Number(det.id_carrito))
        );

        // 4. Cruzar detalles con productos, categorías, vendedores e inventario
        const itemsCompletos = detallesUsuario
          .map((det) => {
            const producto = productos.find(
              (p) => Number(p.id_producto) === Number(det.id_producto)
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
              ...det,
              producto,
              nombreCategoria: categoria?.nombre_categoria || 'General',
              vendedor,
              stockDisponible: stockInfo?.stock ?? 10
            };
          })
          .filter(Boolean);

        setItemsCarrito(itemsCompletos);
      } catch (error) {
        console.error('Error al cargar el carrito del usuario:', error);
      } finally {
        setCargando(false);
      }
    };

    cargarCarritoUsuario();
  }, [usuario?.id_usuario, usuario?.id, usuario?.correo]);

  // Actualizar cantidad (+ / -)
  const cambiarCantidad = async (item, delta) => {
    const nuevaCantidad = Number(item.cantidad) + delta;
    if (nuevaCantidad < 1 || nuevaCantidad > item.stockDisponible) return;

    setItemsCarrito((prev) =>
      prev.map((el) =>
        el.id_detalle_carrito === item.id_detalle_carrito
          ? { ...el, cantidad: nuevaCantidad }
          : el
      )
    );

    if (item.id) {
      try {
        await fetch(`http://localhost:3000/carrito_detalles/${item.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cantidad: nuevaCantidad })
        });
        window.dispatchEvent(new Event('usuarioEonActualizado'));
      } catch (error) {
        console.error('Error al actualizar cantidad en db.json:', error);
      }
    }
  };

  // Eliminar producto del carrito
  const eliminarItemCarrito = async (item) => {
    setItemsCarrito((prev) =>
      prev.filter((el) => el.id_detalle_carrito !== item.id_detalle_carrito)
    );

    if (item.id) {
      try {
        await fetch(`http://localhost:3000/carrito_detalles/${item.id}`, {
          method: 'DELETE'
        });
        window.dispatchEvent(new Event('usuarioEonActualizado'));
      } catch (error) {
        console.error('Error al eliminar producto del carrito:', error);
      }
    }
  };

  // Validar cupón activo
  const aplicarCupon = (e) => {
    e.preventDefault();
    const codigoLimpio = codigoCuponInput.trim().toUpperCase();
    if (!codigoLimpio) return;

    const encontrado = cupones.find(
      (c) => c.codigo.toUpperCase() === codigoLimpio && Number(c.activo) === 1
    );

    if (encontrado) {
      setCuponAplicado(encontrado);
      setMensajeCupon(
        `¡Cupón ${encontrado.codigo} aplicado (${encontrado.descuento_porcentaje}% OFF)!`
      );
    } else {
      setCuponAplicado(null);
      setMensajeCupon('Cupón inválido o expirado.');
    }
  };

  // Cálculos de totales
  const totalUnidades = itemsCarrito.reduce(
    (acc, item) => acc + Number(item.cantidad),
    0
  );

  const subtotal = itemsCarrito.reduce(
    (acc, item) => acc + Number(item.producto.precio) * Number(item.cantidad),
    0
  );

  const porcentajeDescuento = cuponAplicado
    ? Number(cuponAplicado.descuento_porcentaje)
    : 0;
  const valorDescuento = (subtotal * porcentajeDescuento) / 100;
  const totalFinal = subtotal - valorDescuento;

  const confirmarPedido = () => {
    if (itemsCarrito.length === 0) return;
    setCompraConfirmada(true);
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
          <Link to="/carrito" className="activo">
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

      {/* CONTENIDO PRINCIPAL DEL CARRITO */}
      <main className="contenido-comprador">

        {cargando ? (
          <div className="estado-favoritos-vacio">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <p>Cargando productos de tu carrito...</p>
          </div>
        ) : itemsCarrito.length === 0 ? (
          <div className="estado-favoritos-vacio">
            <i className="fa-solid fa-cart-arrow-down"></i>
            <h3>Tu carrito está vacío</h3>
            <p>Aún no has agregado prendas a tu bolsa de compras.</p>
            <Link to="/categorias" className="boton-dorado">
              Explorar catálogo <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        ) : (
          <div className="distribucion-carrito">
            {/* LISTA DE PRODUCTOS DEL USUARIO */}
            <div className="lista-items-carrito">
              {itemsCarrito.map((item) => (
                <article
                  key={item.id_detalle_carrito}
                  className="tarjeta-item-carrito"
                >
                  <div className="imagen-item-carrito">
                    <img
                      src={item.producto.imagen}
                      alt={item.producto.nombre_producto}
                    />
                  </div>

                  <div className="info-item-carrito">
                    <span className="categoria-item-carrito">
                      {item.nombreCategoria}
                    </span>
                    <h3>{item.producto.nombre_producto}</h3>

                    {item.vendedor && (
                      <div className="tienda-item-carrito">
                        <img
                          src={item.vendedor.logo}
                          alt={item.vendedor.nombre_emprendimiento}
                        />
                        <span>{item.vendedor.nombre_emprendimiento}</span>
                      </div>
                    )}

                    <div className="controles-cantidad-carrito">
                      <button
                        type="button"
                        onClick={() => cambiarCantidad(item, -1)}
                        disabled={item.cantidad <= 1}
                      >
                        -
                      </button>
                      <span>{item.cantidad}</span>
                      <button
                        type="button"
                        onClick={() => cambiarCantidad(item, 1)}
                        disabled={item.cantidad >= item.stockDisponible}
                      >
                        +
                      </button>
                      <small>Stock: {item.stockDisponible}</small>
                    </div>
                  </div>

                  <div className="acciones-precio-carrito">
                    <strong className="precio-total-item">
                      ${(Number(item.producto.precio) * Number(item.cantidad)).toFixed(2)}
                    </strong>
                    <span className="precio-unitario-item">
                      ${Number(item.producto.precio).toFixed(2)} c/u
                    </span>

                    <button
                      type="button"
                      className="btn-eliminar-item-carrito"
                      onClick={() => eliminarItemCarrito(item)}
                      title="Quitar del carrito"
                    >
                      <i className="fa-solid fa-trash"></i> Quitar
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* RESUMEN DE PAGO */}
            <aside className="resumen-pago-carrito">
              <h3>Resumen de compra</h3>

              <form onSubmit={aplicarCupon} className="form-cupon-carrito">
                <label>CUPÓN DE DESCUENTO</label>
                <div className="fila-input-cupon">
                  <input
                    type="text"
                    placeholder="Ej: BIENVENIDO10"
                    value={codigoCuponInput}
                    onChange={(e) => setCodigoCuponInput(e.target.value)}
                  />
                  <button type="submit">Aplicar</button>
                </div>
                {mensajeCupon && (
                  <p
                    className={`mensaje-cupon ${
                      cuponAplicado ? 'valido' : 'invalido'
                    }`}
                  >
                    {mensajeCupon}
                  </p>
                )}
              </form>

              <div className="metodos-pago-carrito">
                <label>MÉTODO DE PAGO</label>
                <div className="lista-metodos-pago">
                  {metodosPago.map((metodo) => (
                    <div
                      key={metodo.id_metodo}
                      className={`opcion-metodo-pago ${
                        Number(metodoSeleccionado) === Number(metodo.id_metodo)
                          ? 'seleccionado'
                          : ''
                      }`}
                      onClick={() => setMetodoSeleccionado(metodo.id_metodo)}
                    >
                      <img src={metodo.icono} alt={metodo.nombre_metodo} />
                      <div>
                        <strong>{metodo.nombre_metodo}</strong>
                        <span>{metodo.descripcion}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="desglose-totales-carrito">
                <div className="linea-total">
                  <span>Subtotal ({totalUnidades} prod.)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                {cuponAplicado && (
                  <div className="linea-total descuento">
                    <span>Descuento ({porcentajeDescuento}%)</span>
                    <span>-${valorDescuento.toFixed(2)}</span>
                  </div>
                )}

                <div className="linea-total">
                  <span>Envío</span>
                  <span>Gratis</span>
                </div>

                <div className="linea-total final">
                  <span>Total a pagar</span>
                  <strong>${totalFinal.toFixed(2)}</strong>
                </div>
              </div>

              <button
                type="button"
                className="btn-finalizar-compra"
                onClick={confirmarPedido}
              >
                <i className="fa-solid fa-lock"></i> Finalizar compra
              </button>

              {compraConfirmada && (
                <div className="alerta-compra-confirmada">
                  <i className="fa-solid fa-circle-check"></i>
                  <span>
                    ¡Pedido procesado exitosamente! Puedes consultarlo en{' '}
                    <Link to="/mis-pedidos">Mis pedidos</Link>.
                  </span>
                </div>
              )}
            </aside>
          </div>
        )}
      </main>
    </div>
  );
};

export default Carrito;