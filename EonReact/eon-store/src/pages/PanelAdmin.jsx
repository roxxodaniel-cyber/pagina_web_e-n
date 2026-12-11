import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const PanelAdmin = () => {
  const usuario = JSON.parse(localStorage.getItem('usuarioEon') || 'null');
  const navigate = useNavigate();

  const [cargando, setCargando] = useState(true);
  const [pestanaActiva, setPestanaActiva] = useState('resumen');

  // Estados de tablas de db.json
  const [usuarios, setUsuarios] = useState([]);
  const [roles, setRoles] = useState([]);
  const [vendedores, setVendedores] = useState([]);
  const [compradores, setCompradores] = useState([]);
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [inventario, setInventario] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [detallesPedido, setDetallesPedido] = useState([]);
  const [carritos, setCarritos] = useState([]);
  const [detallesCarrito, setDetallesCarrito] = useState([]);
  const [cupones, setCupones] = useState([]);

  // Filtros de búsqueda
  const [busquedaUsuario, setBusquedaUsuario] = useState('');
  const [busquedaProducto, setBusquedaProducto] = useState('');

  // Formulario nuevo cupón
  const [nuevoCodigoCupon, setNuevoCodigoCupon] = useState('');
  const [nuevoDescuentoCupon, setNuevoDescuentoCupon] = useState(15);

  const cerrarSesion = () => {
    localStorage.removeItem('usuarioEon');
    window.dispatchEvent(new Event('usuarioEonActualizado'));
    navigate('/');
  };

  useEffect(() => {
    // Protección básica de rol admin (id_rol === 1)
    if (!usuario || Number(usuario.id_rol) !== 1) {
      navigate('/iniciar-sesion');
      return;
    }

    const cargarDatosGlobales = async () => {
      try {
        const [
          resUsers,
          resRoles,
          resVendedores,
          resCompradores,
          resProductos,
          resCategorias,
          resInventario,
          resPedidos,
          resDetallesPed,
          resCarritos,
          resDetallesCar,
          resCupones
        ] = await Promise.all([
          fetch('http://localhost:3000/users'),
          fetch('http://localhost:3000/roles'),
          fetch('http://localhost:3000/vendedores'),
          fetch('http://localhost:3000/compradores'),
          fetch('http://localhost:3000/productos'),
          fetch('http://localhost:3000/categoria'),
          fetch('http://localhost:3000/inventario'),
          fetch('http://localhost:3000/pedidos'),
          fetch('http://localhost:3000/detalles_pedido'),
          fetch('http://localhost:3000/carrito'),
          fetch('http://localhost:3000/carrito_detalles'),
          fetch('http://localhost:3000/cupones')
        ]);

        setUsuarios(await resUsers.json());
        setRoles(await resRoles.json());
        setVendedores(await resVendedores.json());
        setCompradores(await resCompradores.json());
        setProductos(await resProductos.json());
        setCategorias(await resCategorias.json());
        setInventario(await resInventario.json());
        setPedidos(await resPedidos.json());
        setDetallesPedido(await resDetallesPed.json());
        setCarritos(await resCarritos.json());
        setDetallesCarrito(await resDetallesCar.json());
        setCupones(await resCupones.json());
      } catch (error) {
        console.error('Error al cargar datos globales de administración:', error);
      } finally {
        setCargando(false);
      }
    };

    cargarDatosGlobales();
  }, []);

  // --- ACCIONES DE ADMINISTRADOR ---

  // 1. Cambiar estado activo/inactivo de un usuario
  const alternarEstadoUsuario = async (userItem) => {
    const nuevoEstado = !userItem.activo;
    setUsuarios((prev) =>
      prev.map((u) =>
        u.id_usuario === userItem.id_usuario ? { ...u, activo: nuevoEstado } : u
      )
    );

    if (userItem.id) {
      try {
        await fetch(`http://localhost:3000/users/${userItem.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ activo: nuevoEstado })
        });
      } catch (error) {
        console.error('Error al actualizar estado del usuario:', error);
      }
    }
  };

  // 2. Cambiar rol de un usuario
  const cambiarRolUsuario = async (userItem, nuevoIdRol) => {
    const rolNum = Number(nuevoIdRol);
    setUsuarios((prev) =>
      prev.map((u) =>
        u.id_usuario === userItem.id_usuario ? { ...u, id_rol: rolNum } : u
      )
    );

    if (userItem.id) {
      try {
        await fetch(`http://localhost:3000/users/${userItem.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id_rol: rolNum })
        });
      } catch (error) {
        console.error('Error al actualizar rol del usuario:', error);
      }
    }
  };

  // 3. Eliminar producto del catálogo global
  const eliminarProducto = async (prodItem) => {
    if (!window.confirm(`¿Eliminar "${prodItem.nombre_producto}" del catálogo?`)) return;

    setProductos((prev) =>
      prev.filter((p) => p.id_producto !== prodItem.id_producto)
    );

    if (prodItem.id) {
      try {
        await fetch(`http://localhost:3000/productos/${prodItem.id}`, {
          method: 'DELETE'
        });
      } catch (error) {
        console.error('Error al eliminar producto:', error);
      }
    }
  };

  // 4. Cambiar estado de un pedido global
  const cambiarEstadoPedido = async (pedidoItem, nuevoEstado) => {
    setPedidos((prev) =>
      prev.map((p) =>
        p.id_pedido === pedidoItem.id_pedido ? { ...p, estado: nuevoEstado } : p
      )
    );

    if (pedidoItem.id) {
      try {
        await fetch(`http://localhost:3000/pedidos/${pedidoItem.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ estado: nuevoEstado })
        });
      } catch (error) {
        console.error('Error al actualizar estado del pedido:', error);
      }
    }
  };

  // 5. Activar/Desactivar cupón
  const alternarEstadoCupon = async (cuponItem) => {
    const nuevoActivo = Number(cuponItem.activo) === 1 ? 0 : 1;
    setCupones((prev) =>
      prev.map((c) =>
        c.id_cupon === cuponItem.id_cupon ? { ...c, activo: nuevoActivo } : c
      )
    );

    if (cuponItem.id) {
      try {
        await fetch(`http://localhost:3000/cupones/${cuponItem.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ activo: nuevoActivo })
        });
      } catch (error) {
        console.error('Error al actualizar cupón:', error);
      }
    }
  };

  // 6. Crear nuevo cupón
  const crearCupon = async (e) => {
    e.preventDefault();
    const codigoLimpio = nuevoCodigoCupon.trim().toUpperCase();
    if (!codigoLimpio) return;

    const nuevoId =
      cupones.reduce((max, c) => Math.max(max, Number(c.id_cupon || 0)), 0) + 1;

    const nuevoRegistro = {
      id: nuevoId,
      id_cupon: nuevoId,
      codigo: codigoLimpio,
      descuento_porcentaje: Number(nuevoDescuentoCupon),
      activo: 1,
      banner:
        'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iODAiPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iODAiIHJ4PSI4IiBmaWxsPSIjMjU2M2ViIi8+PHRleHQgeD0iMTAwIiB5PSI0OCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5PRkY8L3RleHQ+PC9zdmc+'
    };

    setCupones((prev) => [...prev, nuevoRegistro]);
    setNuevoCodigoCupon('');

    try {
      await fetch('http://localhost:3000/cupones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoRegistro)
      });
    } catch (error) {
      console.error('Error al crear cupón:', error);
    }
  };

  // --- CÁLCULOS Y CRUCES DE DATOS ---
  const ingresosTotales = pedidos.reduce(
    (acc, p) => acc + Number(p.total || 0),
    0
  );

  const usuariosFiltrados = usuarios.filter(
    (u) =>
      u.nombre?.toLowerCase().includes(busquedaUsuario.toLowerCase()) ||
      u.correo?.toLowerCase().includes(busquedaUsuario.toLowerCase())
  );

  const productosFiltrados = productos.filter((p) =>
    p.nombre_producto?.toLowerCase().includes(busquedaProducto.toLowerCase())
  );

  const obtenerNombreComprador = (idComprador) => {
    const comp = compradores.find(
      (c) => Number(c.id_comprador) === Number(idComprador)
    );
    if (!comp) return `Comprador #${idComprador}`;
    const user = usuarios.find(
      (u) => Number(u.id_usuario) === Number(comp.id_usuario)
    );
    return user ? `${user.nombre} ${comp.apellido || ''}`.trim() : `Comprador #${idComprador}`;
  };

  return (
    <div className="panel-comprador">
      {/* MENÚ LATERAL IZQUIERDO ADMINISTRADOR */}
      <aside className="menu-comprador">
        <div className="titulo-menu">
          <span>ADMINISTRACIÓN</span>
          <h2>Panel Eón</h2>
        </div>

        <nav>
          <button
            type="button"
            className={`btn-nav-admin ${pestanaActiva === 'resumen' ? 'activo' : ''}`}
            onClick={() => setPestanaActiva('resumen')}
          >
            <i className="fa-solid fa-chart-line"></i> Resumen global
          </button>

          <button
            type="button"
            className={`btn-nav-admin ${pestanaActiva === 'usuarios' ? 'activo' : ''}`}
            onClick={() => setPestanaActiva('usuarios')}
          >
            <i className="fa-solid fa-users"></i> Usuarios ({usuarios.length})
          </button>

          <button
            type="button"
            className={`btn-nav-admin ${pestanaActiva === 'productos' ? 'activo' : ''}`}
            onClick={() => setPestanaActiva('productos')}
          >
            <i className="fa-solid fa-shirt"></i> Productos ({productos.length})
          </button>

          <button
            type="button"
            className={`btn-nav-admin ${pestanaActiva === 'pedidos' ? 'activo' : ''}`}
            onClick={() => setPestanaActiva('pedidos')}
          >
            <i className="fa-solid fa-truck-fast"></i> Pedidos y Carritos
          </button>

          <button
            type="button"
            className={`btn-nav-admin ${pestanaActiva === 'cupones' ? 'activo' : ''}`}
            onClick={() => setPestanaActiva('cupones')}
          >
            <i className="fa-solid fa-ticket"></i> Cupones ({cupones.length})
          </button>
        </nav>

        <div className="menu-inferior">
          <div className="usuario-info">
            <strong>{usuario?.nombre || 'Administrador Eón'}</strong>
            <span>{usuario?.correo || 'admin@eon.com'}</span>
          </div>
          <Link to="/" className="volver-tienda">
            <i className="fa-solid fa-house"></i> Ir a la tienda
          </Link>
          <button onClick={cerrarSesion} className="cerrar-sesion">
            <i className="fa-solid fa-arrow-right-from-bracket"></i> Cerrar sesión
          </button>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL DEL ADMINISTRADOR */}
      <main className="contenido-comprador">
        <section className="encabezado-favoritos">
          <div className="encabezado-favoritos-texto">
            <span className="etiqueta-dorada-favoritos">CONTROL CENTRAL · ROL ADMIN</span>
            <h1>Administración de Plataforma</h1>
            <p>
              Supervisa usuarios, emprendimientos, catálogo de prendas, pedidos globales y cupones activos.
            </p>
          </div>

          <div className="resumen-encabezado-favoritos">
            <div className="contador-favoritos-badge">
              <i className="fa-solid fa-shield-halved"></i>
              <span>Acceso Total</span>
            </div>
          </div>
        </section>

        {cargando ? (
          <div className="estado-favoritos-vacio">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <p>Cargando métricas y registros de la plataforma...</p>
          </div>
        ) : (
          <>
            {/* PESTAÑA 1: RESUMEN GLOBAL */}
            {pestanaActiva === 'resumen' && (
              <div className="admin-seccion-contenido">
                <div className="grid-kpis-admin">
                  <div className="tarjeta-kpi-admin">
                    <i className="fa-solid fa-sack-dollar"></i>
                    <div>
                      <span>VENTAS TOTALES</span>
                      <strong>${ingresosTotales.toFixed(2)}</strong>
                    </div>
                  </div>

                  <div className="tarjeta-kpi-admin">
                    <i className="fa-solid fa-users"></i>
                    <div>
                      <span>USUARIOS REGISTRADOS</span>
                      <strong>{usuarios.length}</strong>
                    </div>
                  </div>

                  <div className="tarjeta-kpi-admin">
                    <i className="fa-solid fa-store"></i>
                    <div>
                      <span>EMPRENDIMIENTOS</span>
                      <strong>{vendedores.length}</strong>
                    </div>
                  </div>

                  <div className="tarjeta-kpi-admin">
                    <i className="fa-solid fa-box-open"></i>
                    <div>
                      <span>PEDIDOS PROCESADOS</span>
                      <strong>{pedidos.length}</strong>
                    </div>
                  </div>
                </div>

                {/* TIENDAS / EMPRENDIMIENTOS REGISTRADOS */}
                <div className="bloque-admin-tabla">
                  <h3>
                    <i className="fa-solid fa-store"></i> Emprendimientos Activos ({vendedores.length})
                  </h3>
                  <div className="tabla-responsive-admin">
                    <table className="tabla-admin">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Tienda</th>
                          <th>Propietario</th>
                          <th>Teléfono</th>
                          <th>Productos</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vendedores.map((v) => {
                          const prop = usuarios.find(
                            (u) => Number(u.id_usuario) === Number(v.id_usuario)
                          );
                          const cantProds = productos.filter(
                            (p) => Number(p.id_vendedor) === Number(v.id_vendedor)
                          ).length;

                          return (
                            <tr key={v.id_vendedor}>
                              <td>#{v.id_vendedor}</td>
                              <td>
                                <div className="celda-con-img-admin">
                                  <img src={v.logo} alt={v.nombre_emprendimiento} />
                                  <strong>{v.nombre_emprendimiento}</strong>
                                </div>
                              </td>
                              <td>{prop ? `${prop.nombre} (${prop.correo})` : `Usuario #${v.id_usuario}`}</td>
                              <td>{v.telefono}</td>
                              <td>
                                <span className="badge-rol-dorado">{cantProds} prendas</span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* PESTAÑA 2: GESTIÓN DE USUARIOS */}
            {pestanaActiva === 'usuarios' && (
              <div className="bloque-admin-tabla">
                <div className="cabecera-tabla-admin">
                  <h3>
                    <i className="fa-solid fa-users"></i> Gestión de Usuarios y Roles
                  </h3>
                  <input
                    type="text"
                    className="buscador-admin"
                    placeholder="Buscar por nombre o correo..."
                    value={busquedaUsuario}
                    onChange={(e) => setBusquedaUsuario(e.target.value)}
                  />
                </div>

                <div className="tabla-responsive-admin">
                  <table className="tabla-admin">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Usuario</th>
                        <th>Correo</th>
                        <th>Rol</th>
                        <th>Estado</th>
                        <th>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {usuariosFiltrados.map((u) => (
                        <tr key={u.id_usuario}>
                          <td>#{u.id_usuario}</td>
                          <td>
                            <div className="celda-con-img-admin">
                              <img src={u.imagen} alt={u.nombre} className="avatar-tabla-admin" />
                              <strong>{u.nombre}</strong>
                            </div>
                          </td>
                          <td>{u.correo}</td>
                          <td>
                            <select
                              className="select-admin"
                              value={u.id_rol}
                              onChange={(e) => cambiarRolUsuario(u, e.target.value)}
                            >
                              {roles.map((r) => (
                                <option key={r.id_rol} value={r.id_rol}>
                                  {r.name.toUpperCase()}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <span
                              className={
                                u.activo ? 'badge-estado-activo' : 'badge-estado-inactivo'
                              }
                            >
                              {u.activo ? 'Activo' : 'Suspendido'}
                            </span>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn-accion-tabla-admin"
                              onClick={() => alternarEstadoUsuario(u)}
                            >
                              {u.activo ? 'Suspender' : 'Activar'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* PESTAÑA 3: CATÁLOGO GLOBAL DE PRODUCTOS */}
            {pestanaActiva === 'productos' && (
              <div className="bloque-admin-tabla">
                <div className="cabecera-tabla-admin">
                  <h3>
                    <i className="fa-solid fa-shirt"></i> Catálogo Global de Prendas
                  </h3>
                  <input
                    type="text"
                    className="buscador-admin"
                    placeholder="Filtrar producto..."
                    value={busquedaProducto}
                    onChange={(e) => setBusquedaProducto(e.target.value)}
                  />
                </div>

                <div className="tabla-responsive-admin">
                  <table className="tabla-admin">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Prenda</th>
                        <th>Categoría</th>
                        <th>Tienda</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productosFiltrados.map((prod) => {
                        const cat = categorias.find(
                          (c) => Number(c.id_categoria) === Number(prod.id_categoria)
                        );
                        const vend = vendedores.find(
                          (v) => Number(v.id_vendedor) === Number(prod.id_vendedor)
                        );
                        const inv = inventario.find(
                          (i) => Number(i.id_producto) === Number(prod.id_producto)
                        );

                        return (
                          <tr key={prod.id_producto}>
                            <td>#{prod.id_producto}</td>
                            <td>
                              <div className="celda-con-img-admin">
                                <img src={prod.imagen} alt={prod.nombre_producto} />
                                <strong>{prod.nombre_producto}</strong>
                              </div>
                            </td>
                            <td>{cat?.nombre_categoria || 'General'}</td>
                            <td>{vend?.nombre_emprendimiento || `Tienda #${prod.id_vendedor}`}</td>
                            <td className="texto-dorado-admin">
                              ${Number(prod.precio).toFixed(2)}
                            </td>
                            <td>{inv?.stock ?? 0} uds.</td>
                            <td>
                              <button
                                type="button"
                                className="btn-eliminar-item-carrito"
                                onClick={() => eliminarProducto(prod)}
                              >
                                <i className="fa-solid fa-trash"></i>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* PESTAÑA 4: PEDIDOS Y CARRITOS DE TODOS LOS USUARIOS */}
            {pestanaActiva === 'pedidos' && (
              <div className="admin-seccion-contenido">
                <div className="bloque-admin-tabla" style={{ marginBottom: '24px' }}>
                  <h3>
                    <i className="fa-solid fa-box"></i> Todos los Pedidos ({pedidos.length})
                  </h3>
                  <div className="tabla-responsive-admin">
                    <table className="tabla-admin">
                      <thead>
                        <tr>
                          <th>Pedido</th>
                          <th>Comprador</th>
                          <th>Fecha</th>
                          <th>Items</th>
                          <th>Total</th>
                          <th>Estado</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pedidos.map((ped) => {
                          const cantItems = detallesPedido
                            .filter((d) => Number(d.id_pedido) === Number(ped.id_pedido))
                            .reduce((acc, d) => acc + Number(d.cantidad), 0);

                          return (
                            <tr key={ped.id_pedido}>
                              <td>
                                <strong>#{ped.id_pedido}</strong>
                              </td>
                              <td>{obtenerNombreComprador(ped.id_comprador)}</td>
                              <td>{ped.fecha_pedido}</td>
                              <td>{cantItems} prod.</td>
                              <td className="texto-dorado-admin">
                                ${Number(ped.total).toFixed(2)}
                              </td>
                              <td>
                                <select
                                  className="select-admin"
                                  value={ped.estado}
                                  onChange={(e) =>
                                    cambiarEstadoPedido(ped, e.target.value)
                                  }
                                >
                                  <option value="Pendiente">Pendiente</option>
                                  <option value="En camino">En camino</option>
                                  <option value="Entregado">Entregado</option>
                                  <option value="Cancelado">Cancelado</option>
                                </select>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* SUPERVISIÓN GLOBAL DE CARRITOS ACTIVOS */}
                <div className="bloque-admin-tabla">
                  <h3>
                    <i className="fa-solid fa-cart-shopping"></i> Carritos Activos por Comprador ({carritos.length})
                  </h3>
                  <div className="tabla-responsive-admin">
                    <table className="tabla-admin">
                      <thead>
                        <tr>
                          <th>ID Carrito</th>
                          <th>Comprador</th>
                          <th>Creación</th>
                          <th>Unidades</th>
                          <th>Valor Estimado</th>
                        </tr>
                      </thead>
                      <tbody>
                        {carritos.map((car) => {
                          const dets = detallesCarrito.filter(
                            (dc) => Number(dc.id_carrito) === Number(car.id_carrito)
                          );
                          const unidades = dets.reduce(
                            (acc, d) => acc + Number(d.cantidad),
                            0
                          );
                          const valor = dets.reduce((acc, d) => {
                            const pr = productos.find(
                              (p) => Number(p.id_producto) === Number(d.id_producto)
                            );
                            return acc + (pr ? Number(pr.precio) * Number(d.cantidad) : 0);
                          }, 0);

                          return (
                            <tr key={car.id_carrito}>
                              <td>#{car.id_carrito}</td>
                              <td>{obtenerNombreComprador(car.id_comprador)}</td>
                              <td>{car.fecha_creacion}</td>
                              <td>{unidades} uds.</td>
                              <td className="texto-dorado-admin">${valor.toFixed(2)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* PESTAÑA 5: CUPONES PROMOCIONALES */}
            {pestanaActiva === 'cupones' && (
              <div className="bloque-admin-tabla">
                <h3>
                  <i className="fa-solid fa-ticket"></i> Gestión de Cupones de Descuento
                </h3>

                <form onSubmit={crearCupon} className="form-nuevo-cupon-admin">
                  <input
                    type="text"
                    placeholder="Código (Ej: EON20)"
                    value={nuevoCodigoCupon}
                    onChange={(e) => setNuevoCodigoCupon(e.target.value)}
                    required
                  />
                  <input
                    type="number"
                    min="1"
                    max="90"
                    value={nuevoDescuentoCupon}
                    onChange={(e) => setNuevoDescuentoCupon(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn-guardar-perfil">
                    <i className="fa-solid fa-plus"></i> Crear cupón
                  </button>
                </form>

                <div className="tabla-responsive-admin">
                  <table className="tabla-admin">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Código</th>
                        <th>Descuento</th>
                        <th>Estado</th>
                        <th>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cupones.map((cup) => (
                        <tr key={cup.id_cupon}>
                          <td>#{cup.id_cupon}</td>
                          <td>
                            <strong className="texto-dorado-admin">{cup.codigo}</strong>
                          </td>
                          <td>{cup.descuento_porcentaje}% OFF</td>
                          <td>
                            <span
                              className={
                                Number(cup.activo) === 1
                                  ? 'badge-estado-activo'
                                  : 'badge-estado-inactivo'
                              }
                            >
                              {Number(cup.activo) === 1 ? 'Activo' : 'Inactivo'}
                            </span>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn-accion-tabla-admin"
                              onClick={() => alternarEstadoCupon(cup)}
                            >
                              {Number(cup.activo) === 1 ? 'Desactivar' : 'Activar'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default PanelAdmin;