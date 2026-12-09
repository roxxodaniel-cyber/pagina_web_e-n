import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const MisPedidos = () => {
  const usuario = JSON.parse(localStorage.getItem('usuarioEon') || 'null');
  const navigate = useNavigate();

  const [cargando, setCargando] = useState(true);
  const [pedidosUsuario, setPedidosUsuario] = useState([]);
  const [facturaAbiertaId, setFacturaAbiertaId] = useState(null);

  const cerrarSesion = () => {
    localStorage.removeItem('usuarioEon');
    window.dispatchEvent(new Event('usuarioEonActualizado'));
    navigate('/');
  };

  useEffect(() => {
    const cargarPedidosCuenta = async () => {
      if (!usuario) {
        setCargando(false);
        return;
      }

      try {
        const [
          resUsers,
          resCompradores,
          resPedidos,
          resDetalles,
          resProductos,
          resEnvios,
          resPagos,
          resMetodos,
          resDirecciones,
          resFacturas
        ] = await Promise.all([
          fetch('http://localhost:3000/users'),
          fetch('http://localhost:3000/compradores'),
          fetch('http://localhost:3000/pedidos'),
          fetch('http://localhost:3000/detalles_pedido'),
          fetch('http://localhost:3000/productos'),
          fetch('http://localhost:3000/envios'),
          fetch('http://localhost:3000/historial_pagos'),
          fetch('http://localhost:3000/metodos_pago'),
          fetch('http://localhost:3000/direcciones'),
          fetch('http://localhost:3000/facturas')
        ]);

        const users = await resUsers.json();
        const compradores = await resCompradores.json();
        const pedidos = await resPedidos.json();
        const detalles = await resDetalles.json();
        const productos = await resProductos.json();
        const envios = await resEnvios.json();
        const pagos = await resPagos.json();
        const metodos = await resMetodos.json();
        const direcciones = await resDirecciones.json();
        const facturas = await resFacturas.json();

        // 1. Resolver el id_usuario real de la sesión actual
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
          setPedidosUsuario([]);
          setCargando(false);
          return;
        }

        // 3. Filtrar exclusivamente los pedidos de este comprador
        const misPedidosFiltrados = pedidos.filter((p) =>
          idsCompradorCuenta.includes(Number(p.id_comprador))
        );

        // 4. Enriquecer cada pedido con sus productos, envío, pago, dirección y factura
        const pedidosCompletos = misPedidosFiltrados.map((pedido) => {
          const items = detalles
            .filter((d) => Number(d.id_pedido) === Number(pedido.id_pedido))
            .map((d) => {
              const prod = productos.find(
                (pr) => Number(pr.id_producto) === Number(d.id_producto)
              );
              return {
                ...d,
                producto: prod || null
              };
            });

          const envio = envios.find(
            (e) => Number(e.id_pedido) === Number(pedido.id_pedido)
          );

          const pago = pagos.find(
            (pg) => Number(pg.id_pedido) === Number(pedido.id_pedido)
          );

          const metodoPago = pago
            ? metodos.find((m) => Number(m.id_metodo) === Number(pago.id_metodo))
            : null;

          const direccion = direcciones.find(
            (dir) => Number(dir.id_direccion) === Number(pedido.id_direccion)
          );

          const factura = facturas.find(
            (f) => Number(f.id_pedido) === Number(pedido.id_pedido)
          );

          return {
            ...pedido,
            items,
            envio,
            pago,
            metodoPago,
            direccion,
            factura
          };
        });

        setPedidosUsuario(pedidosCompletos);
      } catch (error) {
        console.error('Error al cargar los pedidos del usuario:', error);
      } finally {
        setCargando(false);
      }
    };

    cargarPedidosCuenta();
  }, [usuario?.id_usuario, usuario?.id, usuario?.correo]);

  const alternarFactura = (idPedido) => {
    setFacturaAbiertaId((prev) => (prev === idPedido ? null : idPedido));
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
          <Link to="/mis-pedidos" className="activo">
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

      {/* CONTENIDO PRINCIPAL DE MIS PEDIDOS */}
      <main className="contenido-comprador">
        
        {cargando ? (
          <div className="estado-favoritos-vacio">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <p>Cargando tu historial de pedidos...</p>
          </div>
        ) : pedidosUsuario.length === 0 ? (
          <div className="estado-favoritos-vacio">
            <i className="fa-solid fa-box-open"></i>
            <h3>Aún no tienes pedidos realizados</h3>
            <p>Cuando completes tu primera compra en Eón, podrás hacer seguimiento aquí.</p>
            <Link to="/categorias" className="boton-dorado">
              Explorar catálogo <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        ) : (
          <div className="lista-pedidos-comprador">
            {pedidosUsuario.map((pedido) => {
              const facturaVisible = facturaAbiertaId === pedido.id_pedido;

              return (
                <article
                  key={pedido.id_pedido}
                  className="tarjeta-pedido-comprador"
                >
                  {/* CABECERA DEL PEDIDO */}
                  <div className="cabecera-pedido-comprador">
                    <div className="meta-pedido-principal">
                      <span className="numero-orden-pedido">
                        Pedido #{pedido.id_pedido}
                      </span>
                      <span className="fecha-orden-pedido">
                        <i className="fa-regular fa-calendar"></i> {pedido.fecha_pedido}
                      </span>
                    </div>

                    <div className="estado-y-total-pedido">
                      <span
                        className={`badge-estado-pedido ${
                          pedido.estado?.toLowerCase() === 'entregado'
                            ? 'entregado'
                            : 'en-camino'
                        }`}
                      >
                        {pedido.estado}
                      </span>
                      <strong className="monto-orden-pedido">
                        ${Number(pedido.total).toFixed(2)}
                      </strong>
                    </div>
                  </div>

                  {/* PRODUCTOS INCLUIDOS EN EL PEDIDO */}
                  <div className="items-pedido-comprador">
                    {pedido.items.map((item) => (
                      <div
                        key={item.id_detalle_pedido}
                        className="fila-producto-pedido"
                      >
                        {item.producto?.imagen && (
                          <img
                            src={item.producto.imagen}
                            alt={item.producto.nombre_producto}
                          />
                        )}
                        <div className="info-producto-pedido">
                          <strong>
                            {item.producto?.nombre_producto || `Producto #${item.id_producto}`}
                          </strong>
                          <span>
                            Cantidad: {item.cantidad} · Precio unitario: $
                            {Number(item.precio_unitario).toFixed(2)}
                          </span>
                        </div>
                        <span className="subtotal-producto-pedido">
                          ${(Number(item.cantidad) * Number(item.precio_unitario)).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* INFORMACIÓN DE ENVÍO, DIRECCIÓN Y PAGO */}
                  <div className="detalles-logisticos-pedido">
                    <div className="bloque-logistico">
                      <label>ENVÍO Y GUÍA</label>
                      {pedido.envio ? (
                        <p>
                          <strong>{pedido.envio.empresa_envio}</strong> · Guía:{' '}
                          <code>{pedido.envio.numero_guia}</code> ({pedido.envio.estado_envio})
                        </p>
                      ) : (
                        <p>Pendiente de despacho</p>
                      )}
                    </div>

                    <div className="bloque-logistico">
                      <label>DIRECCIÓN DE ENTREGA</label>
                      {pedido.direccion ? (
                        <p>
                          {pedido.direccion.calle}, {pedido.direccion.ciudad}
                        </p>
                      ) : (
                        <p>Dirección registrada en cuenta</p>
                      )}
                    </div>

                    <div className="bloque-logistico">
                      <label>PAGO</label>
                      {pedido.pago ? (
                        <p>
                          {pedido.metodoPago?.nombre_metodo || 'Pago electrónico'} ·{' '}
                          <span className="estado-pago-ok">{pedido.pago.estado_pago}</span>
                        </p>
                      ) : (
                        <p>Confirmado</p>
                      )}
                    </div>
                  </div>

                  {/* BOTÓN Y DESPLEGABLE DE FACTURA ELECTRÓNICA */}
                  {pedido.factura && (
                    <div className="pie-factura-pedido">
                      <button
                        type="button"
                        className="btn-ver-factura-pedido"
                        onClick={() => alternarFactura(pedido.id_pedido)}
                      >
                        <i className="fa-solid fa-file-invoice-dollar"></i>{' '}
                        {facturaVisible ? 'Ocultar factura' : 'Ver factura electrónica'}
                      </button>

                      {facturaVisible && (
                        <div className="bloque-factura-pedido">
                          <div className="datos-factura-pedido">
                            <h4>Factura Electrónica #{pedido.factura.id_factura}</h4>
                            <p>
                              <strong>Fecha de emisión:</strong> {pedido.factura.fecha_emision}
                            </p>
                            <p>
                              <strong>Monto facturado:</strong> $
                              {Number(pedido.factura.monto_total).toFixed(2)}
                            </p>
                            <p>
                              <strong>Cliente:</strong> {usuario?.nombre} ({usuario?.correo})
                            </p>
                          </div>

                          {pedido.factura.codigo_qr && (
                            <div className="qr-factura-pedido">
                              <img
                                src={pedido.factura.codigo_qr}
                                alt={`QR Factura #${pedido.factura.id_factura}`}
                              />
                              <span>Validación DIAN</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default MisPedidos;