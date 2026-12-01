import { readFile, writeFile } from "node:fs/promises";
import bcrypt from "bcryptjs";
import path from "node:path";
import { fileURLToPath } from "node:url";
 
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
 
const DB_PATH = path.join(__dirname, "db.json");
 
const cuentasIniciales = [
  {
    id: 2,
    username: "Maria",
    email: "emaria@eon.com",
    password: "Estetica123*",
    id_rol: 2,
    activo: true
  },
  {
    id: 3,
    username: "Carolina",
    email: "ecarolina@eon.com",
    password: "Masajes123*",
    id_rol: 3,
    activo: true
  },
  {
    id: 4,
    username: "Laura Gomez",
    email: "claurag@eon.com",
    password: "Cliente123*",
    id_rol: 3,
    activo: true
  }
];
 
async function crearCuentasIniciales() {
  try {
    const contenido = await readFile(DB_PATH, "utf8");
    const db = JSON.parse(contenido);
 
    if (!Array.isArray(db.users)) {
      throw new Error('No existe la colección "users" en db.json');
    }
 
    for (const cuenta of cuentasIniciales) {
      const existeCorreo = db.users.some(
        usuario =>
          usuario.email.toLowerCase() === cuenta.email.toLowerCase()
      );
 
      if (existeCorreo) {
        console.log(`La cuenta ${cuenta.email} ya existe.`);
        continue;
      }
 
      const existeId = db.users.some(
        usuario => Number(usuario.id) === cuenta.id
      );
 
      if (existeId) {
        throw new Error(
          `El ID ${cuenta.id} ya está ocupado. Revisa la colección users.`
        );
      }
 
      const passwordHash = await bcrypt.hash(cuenta.password, 10);
 
      db.users.push({
        id: cuenta.id,
        username: cuenta.username,
        email: cuenta.email,
        password: passwordHash,
        id_rol: cuenta.id_rol,
        activo: cuenta.activo
      });
 
      console.log(`Cuenta creada: ${cuenta.email}`);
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