const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
 
const rutaDB = path.join(__dirname, "db.json");
 
const db = JSON.parse(
    fs.readFileSync(rutaDB, "utf8")
);
 
const correoAdmin = "admin@eon.com";
 
const existeAdmin = db.users.some(
    user => user.email === correoAdmin
);
 
if (!existeAdmin) {
 
    const passwordHash = bcrypt.hashSync(
        "AdminSpa2026!",
        10
    );
 
    db.users.push({
        id: 1,
        username: "Administrador Eón",
        email: correoAdmin,
        password: passwordHash,
        id_rol: 1,
        activo: true
    });
 
    fs.writeFileSync(
        rutaDB,
        JSON.stringify(db, null, 2)
    );
 
    console.log("Administrador inicial creado.");
 
} else {
 
    console.log("El administrador ya existe.");
 
}
