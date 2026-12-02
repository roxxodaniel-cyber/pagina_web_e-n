const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const rutaDB = path.join(__dirname, "db.json");

const db = JSON.parse(
    fs.readFileSync(rutaDB, "utf8")
);

const correoAdmin = "admin@eon.com";

const existeAdmin = db.users.some(
    user => user.correo === correoAdmin
);

if (!existeAdmin) {

    const passwordHash = bcrypt.hashSync(
        "AdminSpa2026!",
        10
    );

    const fechaRegistro = new Date().toISOString();

    db.users.push({
        id_usuario: 1,
        nombre: "Administrador Eón",
        correo: correoAdmin,
        contrasena: passwordHash,
        fecha_registro: fechaRegistro,
        id_rol: 1,
        activo: true
    });

    fs.writeFileSync(
        rutaDB,
        JSON.stringify(db, null, 2)
    );

    console.log(`Administrador inicial creado el: ${fechaRegistro}`);

} else {
      

    const adminExistente = db.users.find(user => user.correo === correoAdmin);
    console.log(`El administrador ya existe. Registrado el: ${adminExistente.fecha_registro}`);

}