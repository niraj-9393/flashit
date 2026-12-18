
import express from "express";

import {
  addAddresses,
  deleteAddresses,
  editAddresses,
  selectAddresses,
  userProfile,
} from "../controllers/user.controller";

import { authMiddleware } from "../middleware/auth.middleware";

const router = express.Router();


router.get("/profile", authMiddleware, userProfile);

router.post("/address", authMiddleware, addAddresses);

router.delete("/address/:addressId", authMiddleware, deleteAddresses);

router.put("/address/:addressId", authMiddleware, editAddresses);

router.patch("/address/:addressId/default", authMiddleware, selectAddresses);

export default router;
