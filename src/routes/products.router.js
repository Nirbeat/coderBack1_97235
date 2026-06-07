import { Router, json, urlencoded } from "express";
// import ProductManager from "../dao/ProductManager.js";
import { uploader } from "../utils.js";
import { productModel } from "../model/product.model.js";

const router = Router();

// ESTO EN REALIDAD ACA ESTA MAL PUESTO, REVISAR MAS ADELANTE
router.use(json(),
    urlencoded({ extended: true })
);

router.get("/", async (req, res, next) => {
    try {
        const products = await productModel.find({});
        res.status(202).json(products);
    } catch (error) {
        next(error);
    }
});

router.get("/:pid", async (req, res, next) => {
    try {
        const { pid } = req.params;
        const requiredProduct = await productModel.findById(pid);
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
            // if (req.body.status == "on") {
            //     req.body.status = true
            // } else {
            //     req.body.status = false
            // }
            // const thumbnails = req.files.map(file => {
            //     return file.path
            // })
            const newProduct = await productModel.create({ ...req.body });
            res.status(201).json(newProduct);
        } catch (error) {
            next(error);
        }
    });

// update
router.put("/:pid", async (req, res, next) => {
    try {
        const { pid } = req.params;
        const update = req.body;
        const product = await productModel.findByIdAndUpdate(pid, update, { new: true })
        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
});

// delete
router.delete("/:pid", async (req, res, next) => {
    try {
        const { pid } = req.params;
        const product = await productModel.findByIdAndDelete(pid)
        res.status(200).json(product);

    } catch (error) {
        next(error);
    }
});
export default router;