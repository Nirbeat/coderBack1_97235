import { Router, json, urlencoded } from "express";
import ProductManager from "../dao/ProductManager.js";
import { uploader } from "../utils.js";

const router = Router();

// ESTO EN REALIDAD ACA ESTA MAL PUESTO, REVISAR MAS ADELANTE
router.use(json(),
    urlencoded({ extended: true })
);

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
router.post("/",
    uploader.array("thumbnail"),
    async (req, res, next) => {
        try {
            if (req.body.status == "on") {
                req.body.status = true
            } else {
                req.body.status = false
            }
            const thumbnails = req.files.map(file => {
                return file.path
            })
            const newProduct = await ProductManager.createProduct({ ...req.body, thumbnails });
            res.status(201).json(newProduct);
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