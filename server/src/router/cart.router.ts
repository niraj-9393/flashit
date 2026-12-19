
import express from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { addToCart, deleteCart, getCart, removeProduct, updateCart } from "../controllers/cart.controller";

const router = express.Router();

router.get("/", authMiddleware, getCart);
router.get("/delete", authMiddleware, deleteCart);
router.post("/add/:productId", authMiddleware, addToCart);
router.post("/remove/:addressId", authMiddleware, removeProduct);
router.post("/update/:productId", authMiddleware, updateCart);



export default router;
