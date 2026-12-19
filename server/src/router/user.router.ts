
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

router.post("/address/:addressId", authMiddleware, deleteAddresses);

router.post("/address/:addressId", authMiddleware, editAddresses);

router.post("/address/:addressId/default", authMiddleware, selectAddresses);

export default router;
