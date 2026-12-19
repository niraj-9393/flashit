
import express, { Request, Response, urlencoded } from "express"
import { port } from "./src/constants";
import dbConnect from "./src/config/dbConnect";
import apiRouter from "./src/router/master.router"
const app = express();

app.use(express.json());
app.use(urlencoded());
app.use('/api',apiRouter)

app.get("/health",(req:Request,res:Response)=>{
    res.json({message:"server is healthy!!"});
})
 dbConnect();
app.listen(port,()=>{
    console.log(`server is running on the port ${port}`)
});