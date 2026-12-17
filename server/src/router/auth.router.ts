import express from "express"
import {userSignIn, userSignOut, userSignUp } from "../controllers/auth.controller";

const router = express.Router();

router.post('/user-signup',userSignUp);
router.post('/user-signin',userSignIn);
router.post('/user-logout',userSignOut);

export default router;