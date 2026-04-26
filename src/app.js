import express from "express";
import ProductManager from "./dao/ProductManager.js";

const app = express();

app.listen(3000, () => {
    console.log("server levantado");
});

app.use(express.json(), express.urlencoded({ extended: true }));

app.get("/",
    async (req, res, next) => {
        req.saludo = "hola";
        next();
    },
    async (req, res, next) => {
        try {
            throw new Error("error de prueba");
        } catch (error) {
            next(error)
        }
    },
    async (err, req, res, next) => {
        console.log(req.saludo);
        res.json(err.message);
    }
)

// CRUD => create, read, update, delete
// read
// obtener todos los productos
app.get("/api/products", async (req, res, next) => {
    try {
        const products = await ProductManager.getProducts();
        res.status(202).json(products);
    } catch (error) {
        next(error);
    }
});
// obtener un producto por id
app.get("/api/products/:pid", async (req, res, next) => {
    try {
        const { pid } = req.params;
        const requiredProduct = await ProductManager.getProductById(pid);
        res.status(202).json(requiredProduct);
    } catch (error) {
        next(error);
    }
});
// create
app.post("/api/products", async (req, res, next) => {
    try {
        console.log(req.body);
    } catch (error) {
        next(error);
    }
});

// update
app.put("/api/products", async (req, res, next) => {

});

// delete
app.delete("/api/products", async (req, res, next) => {

});

// aca caen los next que estan "huerfanos" en las rutas
app.use(async (err, req, res, next) => {
    res.status(404).json({ error: err.message })
});