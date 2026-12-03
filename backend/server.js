
import express from "express";
import cors from "cors";
import { readFile, writeFile } from "node:fs/promises";
import bcrypt from "bcryptjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "db.json");

const app = express();
app.use(cors()); 
app.use(express.json()); 


app.post("/api/registro", async (req, res) => {
    try {
        const { nombre, correo, contrasena, id_rol, datosExtra } = req.body;
        const contenido = await readFile(DB_PATH, "utf8");
        const db = JSON.parse(contenido);


        if (db.users.some(u => u.correo.toLowerCase() === correo.toLowerCase())) {
            return res.status(400).json({ error: "El correo ya está registrado" });
        }

      
        const nuevoId = db.users.length > 0 ? Math.max(...db.users.map(u => u.id_usuario)) + 1 : 1;
        const passwordHash = await bcrypt.hash(contrasena, 10);

        
        db.users.push({
            id_usuario: nuevoId,
            nombre: nombre,
            correo: correo,
            contrasena: passwordHash,
            fecha_registro: new Date().toISOString(),
            id_rol: id_rol,
            activo: true
        });


        if (id_rol === 2) { 
            db.vendedores.push({
                id_vendedor: db.vendedores.length + 1,
                id_usuario: nuevoId,
                nombre_emprendimiento: datosExtra.nombre_emprendimiento,
                telefono: datosExtra.telefono
            });
            db.direcciones.push({
                id_direccion: db.direcciones.length + 1,
                id_usuario: nuevoId,
                calle: datosExtra.calle, 
                ciudad: "Por definir", 
                codigo_postal: "000000",
                pais: "Colombia"
            });
        } else if (id_rol === 3) { 
            db.compradores.push({
                id_comprador: db.compradores.length + 1,
                id_usuario: nuevoId,
                apellido: datosExtra.apellido
            });
        }

      
        await writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf8");
        res.status(201).json({ mensaje: "Usuario registrado con éxito" });

    } catch (error) {
        res.status(500).json({ error: "Error en el servidor" });
    }
});


app.post("/api/login", async (req, res) => {
    try {
        const { correo, contrasena } = req.body;
        const contenido = await readFile(DB_PATH, "utf8");
        const db = JSON.parse(contenido);

        const user = db.users.find(u => u.correo.toLowerCase() === correo.toLowerCase());

        if (!user) {
            return res.status(401).json({ error: "Credenciales incorrectas" });
        }

        
        const passwordValida = await bcrypt.compare(contrasena, user.contrasena);
        if (!passwordValida) {
            return res.status(401).json({ error: "Credenciales incorrectas" });
        }

        
        res.json({
            id_usuario: user.id_usuario,
            nombre: user.nombre,
            correo: user.correo,
            id_rol: user.id_rol
        });

    } catch (error) {
        res.status(500).json({ error: "Error en el servidor" });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});