import express from "express";
import authRouter from "./auth.router"
import cartRouter from "./cart.router";
import categoryRouter from "./category.router";
import productRouter from "./product.router";
import userRouter from "./user.router"
const apiRoute = express.Router();

apiRoute.use('/auth',authRouter);
apiRoute.use('/cart',cartRouter);
apiRoute.use('/category',categoryRouter);
apiRoute.use('/product',productRouter);
apiRoute.use('/user',userRouter);

export default apiRoute;