import express from "express"
import {getMe, userSignIn, userSignOut, userSignUp } from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth.middleware";
const router = express.Router();

router.post('/signup',userSignUp);
router.post('/signin',userSignIn);
router.get('/logout',userSignOut);
router.get('/me',authMiddleware,getMe);

export default router;