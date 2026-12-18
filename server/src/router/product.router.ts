
import express from "express";



import { authMiddleware } from "../middleware/auth.middleware";
import { getAllProducts, getProductById, getSimilarProducts } from "../controllers/product.controller";

const router = express.Router();


router.get("/products", getAllProducts);

router.get("/products/similar/:productId", getSimilarProducts);

router.get("/products/:productId", getProductById);



export default router;
