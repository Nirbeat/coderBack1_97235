import { Router, json, urlencoded } from "express";
import ProductManager from "../dao/ProductManager.js";

const router = Router();

// ESTO EN REALIDAD ACA ESTA MAL PUESTO, REVISAR MAS ADELANTE
router.use(json(), urlencoded({ extended: true }));

router.get("/", async (req, res, next) => {
    try {
        const products = await ProductManager.getProducts();
        res.status(202).json(products);
    } catch (error) {
        next(error);
    }
});

router.get("/:pid", async (req, res, next) => {
    try {
        const { pid } = req.params;
        const requiredProduct = await ProductManager.getProductById(pid);
        res.status(202).json(requiredProduct);
    } catch (error) {
        next(error);
    }
});
// create
router.post("/", async (req, res, next) => {
    try {
        console.log(req.body);
    } catch (error) {
        next(error);
    }
});

// update
router.put("/:pid", async (req, res, next) => {

});

// delete
router.delete("/pid", async (req, res, next) => {

});
export default router;