import { Request, Response } from "express";
import User from "../models/user.model";
// @ts-ignore bcrypt does not include TypeScript declarations in this project.
import bcrypt from "bcrypt";
import jwtToken from "../util/jwtToken";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000
};

function sanitizeUser(user: {
  _id?: unknown;
  id?: string;
  name: string;
  email: string;
  phoneNumber: string;
}) {
  return {
    id: user.id ?? String(user._id),
    name: user.name,
    email: user.email,
    phoneNumber: user.phoneNumber,
  };
}

export const userSignUp = async (req: Request, res: Response) => {
  try {
    const { name, email, phoneNumber, password } = req.body;

    if (!name || !email || !phoneNumber || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
    if (!isValidEmail) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    const existingUser = await User.findOne({
      $or: [
        { email: normalizedEmail },
        { phoneNumber: String(phoneNumber).trim() },
      ],
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email or phone number already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      phoneNumber: String(phoneNumber).trim(),
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: sanitizeUser(newUser),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while registering customer",
      error:
        process.env.NODE_ENV === "development" && error instanceof Error
          ? error.message
          : undefined,
    });
  }
};

export const userSignIn = async (req: Request, res: Response) => {
  try {
    const { userName, password } = req.body;

    if (!userName || !password) {
      return res.status(400).json({
        success: false,
        message: "Username (email or phone number) and password are required",
      });
    }

    const trimmedInput = String(userName).trim();
    const isEmail = trimmedInput.includes("@");

    const existingCustomer = isEmail
      ? await User.findOne({ email: trimmedInput.toLowerCase() })
      : await User.findOne({ phoneNumber: trimmedInput });

    if (!existingCustomer) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, existingCustomer.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwtToken(existingCustomer.id);

    res.cookie("jwt_token", token, cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      token,
      data: sanitizeUser(existingCustomer),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while signing in customer",
      error:
        process.env.NODE_ENV === "development" && error instanceof Error
          ? error.message
          : undefined,
    });
  }
};

export const userSignOut = async (req: Request, res: Response) => {
  try {
    const { maxAge, ...clearOptions } = cookieOptions;
    res.clearCookie("jwt_token", clearOptions);

    return res.status(200).json({
      success: true,
      message: "Signed out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while signing out customer",
      error:
        process.env.NODE_ENV === "development" && error instanceof Error
          ? error.message
          : undefined,
    });
  }
};  

export const getMe = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const user = await User.findById(userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching user",
      error:
        process.env.NODE_ENV === "development" &&
        error instanceof Error
          ? error.message
          : undefined,
    });
  }
};

