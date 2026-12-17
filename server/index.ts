
import express, { Request, Response } from "express"
import { port } from "./src/constants";
import dbConnect from "./src/config/dbConnect";
import authRouter from "./src/router/auth.router"
import uesrRouter from "./src/router/user.router"
const app = express();


app.use(express.json());
app.use('/api/auth',authRouter);
app.use('/api',uesrRouter);

app.get("/health",(req:Request,res:Response)=>{
    res.json({message:"server is healthy!!"});
})
 dbConnect();
app.listen(port,()=>{
    console.log(`server is running on the port ${port}`)
});