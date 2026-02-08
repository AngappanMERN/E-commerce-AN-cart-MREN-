import express from "express";
import { getProduct, newProduct } from "../Controllers/productController.js";

const router = express.Router();

router.route("/products").get(getProduct);
router.route("/products/new").post(newProduct);

export default router;
