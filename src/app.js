// CREAR APLICACION EXPRESS PARA CHAT DESDE CERO
import express from "express";
import { __dirname } from "./utils.js";
// IMPORTAMOS EL SOCKET.IO
import { Server } from "socket.io";
import viewsRouter from "./routes/views.router.js";
import { engine } from "express-handlebars";

const app = express();

app.use(express.static(__dirname + "/public"));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

app.use("/", viewsRouter);

// GUARDAMOS LA REFERENCIA DEL SERVER HTTP
const httpServer = app.listen(3000, () => {
    console.log("server en puerto 3000");
});

// INICIAMOS EL SOCKET
const socketServer = new Server(httpServer);

socketServer.on("connection", (clientSocket) => {
    clientSocket.broadcast.emit("new-user-connected", clientSocket.id);
    clientSocket.on("send-message", (message) => {
        // los invito a explorar estos metodos en profundidad
        // clientSocket.emit()
        // socketServer.emit()
        // clientSocket.broadcast.emit()
        socketServer.emit("new-message", { id: clientSocket.id, message })
    })
})