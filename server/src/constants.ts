import dotenv from "dotenv";
dotenv.config();
export const mongodb_url = process.env.DB_URL!
export const port = process.env.PORT! || 5000;
export const jwtSecret = process.env.JWT_SECRET;
