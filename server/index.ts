
import express, { Request, Response, urlencoded } from "express"
import cors from "cors";
import cookieParser from "cookie-parser";
import { port } from "./src/constants";
import dbConnect from "./src/config/dbConnect";
import apiRouter from "./src/router/master.router"
const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
}));
app.use(express.json());
app.use(urlencoded());
app.use(cookieParser());
app.use('/api',apiRouter)

app.get("/health",(req:Request,res:Response)=>{
    res.json({message:"server is healthy!!"});
})
 dbConnect();
app.listen(port,()=>{
    console.log(`server is running on the port ${port}`)
});