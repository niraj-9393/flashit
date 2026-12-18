
import express, { Request, Response, urlencoded } from "express"
import { port } from "./src/constants";
import dbConnect from "./src/config/dbConnect";
import authRouter from "./src/router/auth.router"
import uesrRouter from "./src/router/user.router"
import categoryRouter from "./src/router/category.router"
import productRouter from "./src/router/product.router"
const app = express();

app.use(express.json());
app.use(urlencoded());

app.use('/api/auth',authRouter);
app.use('/api/user',uesrRouter);
app.use('/api',categoryRouter);
app.use('/api',productRouter);

app.get("/health",(req:Request,res:Response)=>{
    res.json({message:"server is healthy!!"});
})
 dbConnect();
app.listen(port,()=>{
    console.log(`server is running on the port ${port}`)
});