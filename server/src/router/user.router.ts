import express from "express"
import { userProfile } from "../controllers/user.controller";


const router = express.Router();

router.get('/user-profile',userProfile);


export default router;