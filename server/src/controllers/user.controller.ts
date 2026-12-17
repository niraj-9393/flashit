import { Request, Response } from "express";
import User from "../models/user.model";
import Order from "../models/order.model";
import Address from "../models/address.model";
import mongoose from "mongoose";

//userProfile
export const userProfile = async (req: Request, res: Response) => {
  try {
     const userId = (req as Request & { userId: string }).userId;

    const existingUser = await User.findById(userId)
      .select("-password");

    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const userOrder = await Order.find({
      user: userId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Fetched user profile successfully",
      data: {
        userInfo: existingUser,
        order: userOrder,
      },
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch user profile",
      error: error instanceof Error
        ? error.message
        : "Unknown error",
    });
  }
};

// add an address

export const addAddresses = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;

    const { fullName, phone, addressLine, landmark, city, state, pincode } =
      req.body;

    if (!fullName || !phone || !addressLine || !city || !state || !pincode) {
      return res.status(400).json({
        success: false,
        message: "All required fields are mandatory",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $push: {
          address: {
            fullName,
            phone,
            addressLine,
            landmark,
            city,
            state,
            pincode,
          },
        },
      },
      {
        new: true,
        runValidators: true,
      },
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Address added successfully",
      addresses: updatedUser.address,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to add address",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
export const deleteAddresses = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "try again to see your profile",
      error: error instanceof Error ? error.message : "unkown error",
    });
  }
};
export const editAddresses = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "try again to see your profile",
      error: error instanceof Error ? error.message : "unkown error",
    });
  }
};
export const selectAddresses = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "try again to see your profile",
      error: error instanceof Error ? error.message : "unkown error",
    });
  }
};
