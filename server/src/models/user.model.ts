import mongoose from "mongoose";
import { addressSchema } from "./address.model";
export type UserRole = "customer" | "admin";
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["customer", "admin"],
      default: "customer",
    },
    profileImage: {
      type: String,
      default:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW9Iwd4nwuyk02aUcJpfX_-mpzqlnuOaHLdhHK7GeCww&s=10",
    },

    address: {
      type: [addressSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

 const User = mongoose.model("user",userSchema);
 export default User;