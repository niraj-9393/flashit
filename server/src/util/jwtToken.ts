import jwt from "jsonwebtoken"
import { jwtSecret } from "../constants"
const jwtToken = (payload:string)=>{
    return jwt.sign(payload,jwtSecret as string);
}

export default jwtToken;