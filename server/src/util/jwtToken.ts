import jwt from "jsonwebtoken";
import { jwtSecret } from "../constants";

const jwtToken = (userId: string) => {
  if (!jwtSecret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign(
    { userId },
    jwtSecret,
    {
      algorithm: "HS256",
      expiresIn: "7d",
    }
  );
};

export default jwtToken;