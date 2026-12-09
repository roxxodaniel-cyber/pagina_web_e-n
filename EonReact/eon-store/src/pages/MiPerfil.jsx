import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const MiPerfil = () => {
  const usuarioStorage = JSON.parse(localStorage.getItem('usuarioEon') || 'null');
  const navigate = useNavigate();

  const [cargando, setCargando] = useState(true);
  const [usuariosDb, setUsuariosDb] = useState([]);
  const [rolesDb, setRolesDb] = useState([]);
  const [compradoresDb, setCompradoresDb] = useState([]);
  const [direccionesDb, setDireccionesDb] = useState([]);
  const [pedidosDb, setPedidosDb] = useState([]);
  const [favoritosDb, setFavoritosDb] = useState([]);
  const [carritosDb, setCarritosDb] = useState([]);

  // Usuario seleccionado para visualizar/editar (por defecto el logueado o daniel ID 15)
  const [idUsuarioActivo, setIdUsuarioActivo] = useState(
    usuarioStorage?.id_usuario || 15
  );

  // Estados del formulario editable
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensajeGuardado, setMensajeGuardado] = useState('');

  // Estados para agregar nueva dirección
  const [nuevaCalle, setNuevaCalle] = useState('');
  const [nuevaCiudad, setNuevaCiudad] = useState('Bogotá');
  const [nuevoCodigoPostal, setNuevoCodigoPostal] = useState('');

  const cerrarSesion = () => {
    localStorage.removeItem('usuarioEon');
    window.dispatchEvent(new Event('usuarioEonActualizado'));
    navigate('/');
  };

  useEffect(() => {
    const cargarDatosPerfil = async () => {
      try {
        const [
          resUsers,
          resRoles,
          resComp,
          resDir,
          resPedidos,
          resFav,
          resCarritos
        ] = await Promise.all([
          fetch('http://localhost:3000/users'),
          fetch('http://localhost:3000/roles'),
          fetch('http://localhost:3000/compradores'),
          fetch('http://localhost:3000/direcciones'),
          fetch('http://localhost:3000/pedidos'),
          fetch('http://localhost:3000/favoritos'),
          fetch('http://localhost:3000/carrito')
        ]);

        const users = await resUsers.json();
        const roles = await resRoles.json();
        const compradores = await resComp.json();
        const direcciones = await resDir.json();
        const pedidos = await resPedidos.json();
        const favoritos = await resFav.json();
        const carritos = await resCarritos.json();

        setUsuariosDb(users);
        setRolesDb(roles);
        setCompradoresDb(compradores);
        setDireccionesDb(direcciones);
        setPedidosDb(pedidos);
        setFavoritosDb(favoritos);
        setCarritosDb(carritos);
      } catch (error) {
        console.error('Error al cargar los datos del perfil:', error);
      } finally {
        setCargando(false);
      }
    };

    cargarDatosPerfil();
  }, []);

  // Sincronizar campos del formulario cuando cambia el usuario activo
  useEffect(() => {
    if (usuariosDb.length === 0) return;

    const userEncontrado =
      usuariosDb.find((u) => Number(u.id_usuario) === Number(idUsuarioActivo)) ||
      usuariosDb[usuariosDb.length - 1];

    if (userEncontrado) {
      const compEncontrado = compradoresDb.find(
        (c) => Number(c.id_usuario) === Number(userEncontrado.id_usuario)
      );

      setNombre(userEncontrado.nombre || '');
      setApellido(compEncontrado?.apellido || '');
      setCorreo(userEncontrado.correo || '');
      setMensajeGuardado('');
    }
  }, [idUsuarioActivo, usuariosDb, compradoresDb]);

  const usuarioPerfil =
    usuariosDb.find((u) => Number(u.id_usuario) === Number(idUsuarioActivo)) || null;

  const rolUsuario = usuarioPerfil
    ? rolesDb.find((r) => Number(r.id_rol) === Number(usuarioPerfil.id_rol))
    : null;

  const compradorPerfil = usuarioPerfil
    ? compradoresDb.find(
        (c) => Number(c.id_usuario) === Number(usuarioPerfil.id_usuario)
      )
    : null;

  const direccionesUsuario = usuarioPerfil
    ? direccionesDb.filter(
        (d) => Number(d.id_usuario) === Number(usuarioPerfil.id_usuario)
      )
    : [];

  // Estadísticas enlazadas por llaves foráneas
  const totalPedidosUsuario = compradorPerfil
    ? pedidosDb.filter(
        (p) => Number(p.id_comprador) === Number(compradorPerfil.id_comprador)
      ).length
    : 0;

  const totalFavoritosUsuario = compradorPerfil
    ? favoritosDb.filter(
        (f) => Number(f.id_comprador) === Number(compradorPerfil.id_comprador)
      ).length
    : 0;

  const totalCarritosUsuario = compradorPerfil
    ? carritosDb.filter(
        (c) => Number(c.id_comprador) === Number(compradorPerfil.id_comprador)
      ).length
    : 0;

  // Guardar cambios del perfil en db.json
  const guardarCambiosPerfil = async (e) => {
    e.preventDefault();
    if (!usuarioPerfil) return;

    const actualizadoLocal = usuariosDb.map((u) =>
      Number(u.id_usuario) === Number(usuarioPerfil.id_usuario)
        ? { ...u, nombre, correo }
        : u
    );
    setUsuariosDb(actualizadoLocal);

    if (compradorPerfil) {
      setCompradoresDb((prev) =>
        prev.map((c) =>
          Number(c.id_comprador) === Number(compradorPerfil.id_comprador)
            ? { ...c, apellido }
            : c
        )
      );
    }

    // Si es el usuario logueado en localStorage, actualizar también su sesión
    if (
      usuarioStorage &&
      Number(usuarioStorage.id_usuario) === Number(usuarioPerfil.id_usuario)
    ) {
      const nuevaSesion = { ...usuarioStorage, nombre, correo };
      localStorage.setItem('usuarioEon', JSON.stringify(nuevaSesion));
      window.dispatchEvent(new Event('usuarioEonActualizado'));
    }

    // Persistir en json-server si el registro tiene propiedad "id"
    if (usuarioPerfil.id) {
      try {
        await fetch(`http://localhost:3000/users/${usuarioPerfil.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombre, correo })
        });
      } catch (error) {
        console.error('Error al actualizar usuario en db.json:', error);
      }
    }

    setMensajeGuardado('¡Datos del perfil actualizados correctamente!');
  };

  // Agregar nueva dirección asociada por id_usuario
  const agregarDireccion = async (e) => {
    e.preventDefault();
    if (!nuevaCalle.trim() || !usuarioPerfil) return;

    const nuevoRegistroDir = {
      id_direccion: direccionesDb.length + 1,
      id_usuario: usuarioPerfil.id_usuario,
      calle: nuevaCalle.trim(),
      ciudad: nuevaCiudad.trim() || 'Bogotá',
      codigo_postal: nuevoCodigoPostal.trim() || '110111',
      pais: 'Colombia'
    };

    setDireccionesDb((prev) => [...prev, nuevoRegistroDir]);
    setNuevaCalle('');
    setNuevoCodigoPostal('');

    try {
      await fetch('http://localhost:3000/direcciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoRegistroDir)
      });
    } catch (error) {
      console.error('Error al guardar la dirección en db.json:', error);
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
          <Link to="/favoritos">
            <i className="fa-solid fa-heart"></i> Favoritos
          </Link>
          {/* PESTAÑA MI PERFIL EN AMARILLO / DORADO */}
          <Link to="/perfil" className="activo">
            <i className="fa-solid fa-user"></i> Mi perfil
          </Link>
        </nav>

        <div className="menu-inferior">
          <div className="usuario-info">
            <strong>{usuarioPerfil?.nombre || usuarioStorage?.nombre || 'daniel'}</strong>
            <span>{usuarioPerfil?.correo || usuarioStorage?.correo || 'roxxodaniel@gmail.com'}</span>
          </div>
          <Link to="/" className="volver-tienda">
            <i className="fa-solid fa-house"></i> Ir a la tienda
          </Link>
          <button onClick={cerrarSesion} className="cerrar-sesion">
            <i className="fa-solid fa-arrow-right-from-bracket"></i> Cerrar sesión
          </button>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL DE MI PERFIL */}
      <main className="contenido-comprador">

        {cargando || !usuarioPerfil ? (
          <div className="estado-favoritos-vacio">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <p>Cargando información del perfil desde la base de datos...</p>
          </div>
        ) : (
          <div className="distribucion-perfil">
            {/* TARJETA IZQUIERDA: IDENTIDAD Y LLAVES FORÁNEAS */}
            <aside className="tarjeta-identidad-perfil">
              <div className="contenedor-avatar-perfil">
                {usuarioPerfil.imagen ? (
                  <img
                    src={usuarioPerfil.imagen}
                    alt={usuarioPerfil.nombre}
                    className="avatar-grande-perfil"
                  />
                ) : (
                  <div className="avatar-placeholder-perfil">
                    <i className="fa-solid fa-user"></i>
                  </div>
                )}
              </div>

              <h2>
                {nombre} {apellido}
              </h2>
              <span className="correo-identidad-perfil">{correo}</span>

              <div className="etiquetas-rol-perfil">
                <span className="badge-rol-dorado">
                  <i className="fa-solid fa-shield-halved"></i>{' '}
                  {rolUsuario ? rolUsuario.name.toUpperCase() : 'CLIENTE'}
                </span>
                <span className="badge-estado-activo">
                  <i className="fa-solid fa-circle-check"></i>{' '}
                  {usuarioPerfil.activo ? 'Cuenta Activa' : 'Inactiva'}
                </span>
              </div>

              <div className="detalles-foraneas-perfil">
                <div className="fila-meta-perfil">
                  <span>ID Usuario</span>
                  <strong>#{usuarioPerfil.id_usuario}</strong>
                </div>
                <div className="fila-meta-perfil">
                  <span>ID Comprador</span>
                  <strong>
                    {compradorPerfil ? `#${compradorPerfil.id_comprador}` : 'No asignado'}
                  </strong>
                </div>
                <div className="fila-meta-perfil">
                  <span>ID Rol</span>
                  <strong>#{usuarioPerfil.id_rol}</strong>
                </div>
                <div className="fila-meta-perfil">
                  <span>Registro</span>
                  <strong>
                    {new Date(usuarioPerfil.fecha_registro).toLocaleDateString('es-CO')}
                  </strong>
                </div>
              </div>

              {/* MINI RESUMEN DE ACTIVIDAD DEL COMPRADOR */}
              <div className="mini-estadisticas-perfil">
                <div className="mini-stat-box">
                  <strong>{totalPedidosUsuario}</strong>
                  <span>Pedidos</span>
                </div>
                <div className="mini-stat-box">
                  <strong>{totalFavoritosUsuario}</strong>
                  <span>Favoritos</span>
                </div>
                <div className="mini-stat-box">
                  <strong>{totalCarritosUsuario}</strong>
                  <span>Carritos</span>
                </div>
              </div>
            </aside>

            {/* COLUMNA DERECHA: FORMULARIO DE EDICIÓN + DIRECCIONES */}
            <div className="columna-formularios-perfil">
              <section className="bloque-formulario-perfil">
                <h3>
                  <i className="fa-solid fa-pen-to-square"></i> Información Personal
                </h3>

                <form onSubmit={guardarCambiosPerfil} className="form-datos-perfil">
                  <div className="fila-doble-perfil">
                    <div className="campo-perfil">
                      <label>NOMBRE</label>
                      <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                      />
                    </div>

                    <div className="campo-perfil">
                      <label>APELLIDO (TABLA COMPRADORES)</label>
                      <input
                        type="text"
                        placeholder="Sin apellido registrado"
                        value={apellido}
                        onChange={(e) => setApellido(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="campo-perfil">
                    <label>CORREO ELECTRÓNICO</label>
                    <input
                      type="email"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      required
                    />
                  </div>

                  <div className="acciones-form-perfil">
                    <button type="submit" className="btn-guardar-perfil">
                      <i className="fa-solid fa-floppy-disk"></i> Guardar cambios
                    </button>

                    {mensajeGuardado && (
                      <span className="mensaje-exito-perfil">
                        <i className="fa-solid fa-circle-check"></i> {mensajeGuardado}
                      </span>
                    )}
                  </div>
                </form>
              </section>

              {/* SECCIÓN DE DIRECCIONES CONECTADAS POR id_usuario */}
              <section className="bloque-formulario-perfil">
                <h3>
                  <i className="fa-solid fa-location-dot"></i> Mis Direcciones de Entrega (
                  {direccionesUsuario.length})
                </h3>

                {direccionesUsuario.length === 0 ? (
                  <p className="sin-direcciones-texto">
                    Este usuario aún no tiene direcciones registradas en <code>direcciones</code>.
                  </p>
                ) : (
                  <div className="lista-direcciones-perfil">
                    {direccionesUsuario.map((dir, index) => (
                      <div key={`${dir.id_direccion}-${index}`} className="tarjeta-direccion-perfil">
                        <div className="icono-direccion-perfil">
                          <i className="fa-solid fa-house-chimney"></i>
                        </div>
                        <div className="texto-direccion-perfil">
                          <strong>
                            {dir.calle} · <span className="tag-dir-id">Dir #{dir.id_direccion}</span>
                          </strong>
                          <span>
                            {dir.ciudad}, {dir.pais} · CP: {dir.codigo_postal}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={agregarDireccion} className="form-nueva-direccion-perfil">
                  <h4>Agregar nueva dirección</h4>
                  <div className="grid-nueva-direccion">
                    <input
                      type="text"
                      placeholder="Dirección (Ej: Cra 10 # 20-30)"
                      value={nuevaCalle}
                      onChange={(e) => setNuevaCalle(e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Ciudad"
                      value={nuevaCiudad}
                      onChange={(e) => setNuevaCiudad(e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Código postal"
                      value={nuevoCodigoPostal}
                      onChange={(e) => setNuevoCodigoPostal(e.target.value)}
                    />
                    <button type="submit" className="btn-agregar-direccion-perfil">
                      <i className="fa-solid fa-plus"></i> Añadir
                    </button>
                  </div>
                </form>
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default MiPerfil;