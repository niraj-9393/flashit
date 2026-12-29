import dotenv from "dotenv";
dotenv.config();
export const mongodb_url = process.env.DB_URL!
export const port = process.env.PORT || 3001;
export const jwtSecret = process.env.JWT_SECRET;
export const adminEmail = process.env.ADMIN_EMAIL;
export const adminPhoneNumber = process.env.ADMIN_PHONENUMBER;
export const adminPassword = process.env.ADMIN_PASSWORD;
export const privateKeyImageKit = process.env.PRIVATE_KEY_IMAGEKIT;