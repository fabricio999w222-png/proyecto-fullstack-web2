const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const PORT = 3001;

// MIDDLEWARES
app.use(cors());
app.use(express.json());

// CONEXIÓN MYSQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "smartai",
    port: 3306
});

// CONECTAR MYSQL
db.connect((err) => {

    if (err) {
        console.log("❌ Error al conectar MySQL:", err);
    } else {
        console.log("✅ MySQL conectado correctamente");
    }

});

// RUTA PRINCIPAL
app.get("/", (req, res) => {

    res.json({
        mensaje: "✅ API SmartAI funcionando correctamente"
    });

});

// RUTA API
app.get("/api", (req, res) => {

    res.json({
        mensaje: "✅ API SmartAI activa"
    });

});

// MOSTRAR TODOS LOS USUARIOS
app.get("/api/usuarios", (req, res) => {

    const sql = "SELECT * FROM usuarios";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                mensaje: "❌ Error al obtener usuarios",
                error: err.message
            });
        }

        res.json(result);

    });

});

// BUSCAR USUARIO POR ID
app.get("/api/usuarios/:id", (req, res) => {

    const { id } = req.params;

    const sql = "SELECT * FROM usuarios WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                mensaje: "❌ Error al buscar usuario",
                error: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                mensaje: "❌ Usuario no encontrado"
            });
        }

        res.json(result[0]);

    });

});

// AGREGAR USUARIO
app.post("/api/usuarios", (req, res) => {

    const { nombre, correo } = req.body;

    // VALIDACIÓN
    if (!nombre || !correo) {

        return res.status(400).json({
            mensaje: "❌ Debes enviar nombre y correo"
        });

    }

    const sql =
        "INSERT INTO usuarios(nombre, correo) VALUES (?, ?)";

    db.query(sql, [nombre, correo], (err, result) => {

        if (err) {
            return res.status(500).json({
                mensaje: "❌ Error al agregar usuario",
                error: err.message
            });
        }

        res.json({
            mensaje: "✅ Usuario agregado correctamente",
            id: result.insertId,
            usuario: {
                nombre,
                correo
            }
        });

    });

});

// ACTUALIZAR USUARIO
app.put("/api/usuarios/:id", (req, res) => {

    const { id } = req.params;
    const { nombre, correo } = req.body;

    if (!nombre || !correo) {

        return res.status(400).json({
            mensaje: "❌ Debes enviar nombre y correo"
        });

    }

    const sql =
        "UPDATE usuarios SET nombre = ?, correo = ? WHERE id = ?";

    db.query(sql, [nombre, correo, id], (err, result) => {

        if (err) {
            return res.status(500).json({
                mensaje: "❌ Error al actualizar usuario",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {

            return res.status(404).json({
                mensaje: "❌ Usuario no encontrado"
            });

        }

        res.json({
            mensaje: "✅ Usuario actualizado correctamente"
        });

    });

});

// ELIMINAR USUARIO
app.delete("/api/usuarios/:id", (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM usuarios WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                mensaje: "❌ Error al eliminar usuario",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {

            return res.status(404).json({
                mensaje: "❌ Usuario no encontrado"
            });

        }

        res.json({
            mensaje: "✅ Usuario eliminado correctamente"
        });

    });

});

// SERVIDOR
app.listen(PORT, () => {

    console.log(`🚀 Servidor SmartAI corriendo en http://localhost:${PORT}`);
    console.log(`📡 API disponible en http://localhost:${PORT}/api`);

});