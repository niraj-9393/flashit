import express from "express"
import {userSignIn, userSignOut, userSignUp } from "../controllers/auth.controller";

const router = express.Router();

router.post('/signup',userSignUp);
router.post('/signin',userSignIn);
router.get('/logout',userSignOut);

export default router;