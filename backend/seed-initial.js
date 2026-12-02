import { readFile, writeFile } from "node:fs/promises";
import bcrypt from "bcryptjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, "db.json");

const cuentasIniciales = [
  {
    id_usuario: 2,
    nombre: "María",
    correo: "emaria@eon.com",
    contrasena: "Estetica123*",
    id_rol: 2,
    activo: true,
    perfilVendedor: {
      id_vendedor: 1,
      nombre_emprendimiento: "Estética Eón María",
      telefono: "+573001112233"
    },
    direccion: {
      id_direccion: 1,
      calle: "Calle 85 # 15-40, Local 201",
      ciudad: "Bogotá",
      codigo_postal: "110221",
      pais: "Colombia"
    }
  },
  {
    id_usuario: 3,
    nombre: "Laura",
    correo: "claurag@eon.com",
    contrasena: "Cliente123*",
    id_rol: 3,  
    activo: true,
    perfilComprador: {
      id_comprador: 1,
      apellido: "Gómez"
    },
    direccion: {
      id_direccion: 2,
      calle: "Carrera 43A # 1-50, Apto 402",
      ciudad: "Medellín",
      codigo_postal: "050021",
      pais: "Colombia"
    }
  }
];

async function crearCuentasIniciales() {
  try {
    const contenido = await readFile(DB_PATH, "utf8");
    const db = JSON.parse(contenido);

    db.users = db.users || [];
    db.vendedores = db.vendedores || [];
    db.compradores = db.compradores || [];
    db.direcciones = db.direcciones || [];

    for (const cuenta of cuentasIniciales) {
      const existeCorreo = db.users.some(
        usuario => usuario.correo.toLowerCase() === cuenta.correo.toLowerCase()
      );

      if (existeCorreo) {
        console.log(`La cuenta ${cuenta.correo} ya existe.`);
        continue;
      }

      const existeId = db.users.some(
        usuario => Number(usuario.id_usuario) === cuenta.id_usuario
      );

      if (existeId) {
        throw new Error(
          `El ID ${cuenta.id_usuario} ya está ocupado. Revisa la colección users.`
        );
      }

      const passwordHash = await bcrypt.hash(cuenta.contrasena, 10);
      const fechaRegistro = new Date().toISOString();

      db.users.push({
        id_usuario: cuenta.id_usuario,
        nombre: cuenta.nombre,
        correo: cuenta.correo,
        contrasena: passwordHash,
        fecha_registro: fechaRegistro,
        id_rol: cuenta.id_rol,
        activo: cuenta.activo
      });

      if (cuenta.perfilVendedor) {
        db.vendedores.push({
          id_vendedor: cuenta.perfilVendedor.id_vendedor,
          id_usuario: cuenta.id_usuario,
          nombre_emprendimiento: cuenta.perfilVendedor.nombre_emprendimiento,
          telefono: cuenta.perfilVendedor.telefono
        });
      }

      if (cuenta.perfilComprador) {
        db.compradores.push({
          id_comprador: cuenta.perfilComprador.id_comprador,
          id_usuario: cuenta.id_usuario,
          apellido: cuenta.perfilComprador.apellido
        });
      }

      if (cuenta.direccion) {
        db.direcciones.push({
          id_direccion: cuenta.direccion.id_direccion,
          id_usuario: cuenta.id_usuario,
          calle: cuenta.direccion.calle,
          ciudad: cuenta.direccion.ciudad,
          codigo_postal: cuenta.direccion.codigo_postal,
          pais: cuenta.direccion.pais
        });
      }

      console.log(`Cuenta y perfil creados: ${cuenta.correo} (${fechaRegistro})`);
    }

    await writeFile(
      DB_PATH,
      JSON.stringify(db, null, 2),
      "utf8"
    );

    console.log("Cuentas iniciales procesadas correctamente.");

  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  }
}

crearCuentasIniciales();