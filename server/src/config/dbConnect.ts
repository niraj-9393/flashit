import mongoose from "mongoose"
import { mongodb_url } from "../constants"

const dbConnect = async()=>{
try {
    await mongoose.connect(mongodb_url)
    console.log("database connected succesfully..... ")
} catch (error) {
    console.log("database connection error",error)
}
}
export default dbConnect;