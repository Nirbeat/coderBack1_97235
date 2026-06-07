import express from "express";
import { engine } from "express-handlebars";
import productsRouter from "./routes/products.router.js";
import viewsRouter from "./routes/views.routes.js"
import { root } from "./utils.js";
import { connectToMongo } from "./config/database.js";

const app = express();

app.engine("handlebars", engine({
    helpers: {
        isStock: (stock, min) => stock > min
    },
    partialsDir: root + "/views/partials"
}));
app.set("view engine", "handlebars");
app.set("views", root + "/views");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(root + "/public"));

app.use("/api/products", productsRouter);
app.use("/", viewsRouter);

app.use(async (err, req, res, next) => {
    res.status(404).json({ error: err.message })
});

app.listen(3000, () => {
    console.log("server levantado");
    // aca iria mi conexion a la base de datos
    connectToMongo().then(() => console.log("conectado a DB")
    )
});