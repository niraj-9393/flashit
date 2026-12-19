
import express from "express";

import { getAllCategory, getAllProductByCategory } from "../controllers/category.controller";

const router = express.Router();


router.get("/", getAllCategory);
router.get("/:categoryId", getAllProductByCategory);


export default router;
