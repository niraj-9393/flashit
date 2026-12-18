
import express from "express";

import { getAllCategory, getAllProductByCategory } from "../controllers/category.controller";

const router = express.Router();


router.get("/category", getAllCategory);
router.get("/category/:categoryId", getAllProductByCategory);


export default router;
