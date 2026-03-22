import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
app.use(cors());

const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:4321",
        methods: ["GET", "POST"]
    }
});

const usuarios = {};

app.get("/", (req, res) => {
    res.send("Servidor de chat activo");
});

io.on("connection", (socket) => {
    console.log("🔌 Nuevo usuario conectado:", socket.id);

    socket.on("entrar-chat", (nombre) => {
        usuarios[socket.id] = nombre;

        io.emit("notificacion", ` ${nombre} ha entrado al chat`);
        io.emit("lista-usuarios", Object.values(usuarios));
    });

    // Cuando alguien envía un mensaje
    socket.on("enviar-mensaje", (texto) => {
        const nombre = usuarios[socket.id] || "Anónimo";

        const mensaje = {
            usuario: nombre,
            texto: texto,
            hora: new Date().toLocaleTimeString("es-ES", {
                hour: "2-digit",
                minute: "2-digit"
            })
        };

        io.emit("mensaje-recibido", mensaje);
    });

    // Indicador de "está escribiendo"
    socket.on("escribiendo", () => {
        const nombre = usuarios[socket.id];
        if (nombre) {
            socket.broadcast.emit("usuario-escribiendo", `️ ${nombre} está escribiendo...`);
        }
    });

    // Cuando alguien se desconecta
    socket.on("disconnect", () => {
        const nombre = usuarios[socket.id];

        if (nombre) {
            delete usuarios[socket.id];

            io.emit("notificacion", ` ${nombre} ha salido del chat`);
            io.emit("lista-usuarios", Object.values(usuarios));
        }

        console.log(" Usuario desconectado:", socket.id);
    });
});

// Levantar servidor
const PORT = 3000;

httpServer.listen(PORT, () => {
    console.log(` Servidor funcionando en http://localhost:${PORT}`);
});