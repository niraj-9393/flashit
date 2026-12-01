
import express, { Request, Response } from "express"
import { port } from "./src/constants";
import dbConnect from "./src/config/dbConnect";


const app = express();

app.use(express.json());


app.get("/health",(req:Request,res:Response)=>{
    res.json({message:"server is healthy!!"});
})
 dbConnect();
app.listen(port,()=>{
    console.log(`server is running on the port ${port}`)
});