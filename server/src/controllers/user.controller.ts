import { Request, Response } from "express";
import User from "../models/user.model";
import Order from "../models/order.model";

//userProfile
export const userProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;

    const existingUser = await User.findById(userId).select("-password");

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
      error: error instanceof Error ? error.message : "Unknown error",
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

//delete address
export const deleteAddresses = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;
    const { addressId } = req.params;
    if (!addressId) {
      return res.status(400).json({
        success: false,
        message: "Not a valid address",
      });
    }
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $pull: {
          address: { _id: addressId },
        },
      },
      { new: true },
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Address deleted successfully",
      addresses: updatedUser.address,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "something went wrong while deleting address ",
      error: error instanceof Error ? error.message : "unkown error",
    });
  }
};

//edit address
export const editAddresses = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;
    const { addressId } = req.params;

    if (!addressId) {
      return res.status(400).json({
        success: false,
        message: "Address ID is required",
      });
    }

    const { fullName, phone, addressLine, landmark, city, state, pincode } =
      req.body;

    if (!fullName || !phone || !addressLine || !city || !state || !pincode) {
      return res.status(400).json({
        success: false,
        message: "All required fields are mandatory",
      });
    }

    const editUser = await User.findOneAndUpdate(
      {
        _id: userId,
        "address._id": addressId,
      },
      {
        $set: {
          "address.$.fullName": fullName,
          "address.$.phone": phone,
          "address.$.addressLine": addressLine,
          "address.$.landmark": landmark,
          "address.$.city": city,
          "address.$.state": state,
          "address.$.pincode": pincode,
        },
      },
      { new: true, runValidators: true },
    );

    if (!editUser) {
      return res.status(404).json({
        success: false,
        message: "User or address not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Address edited successfully",
      addresses: editUser.address,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to edit address",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

//select address
export const selectAddresses = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;
    const { addressId } = req.params;

    if (!addressId) {
      return res.status(400).json({
        success: false,
        message: "Address ID is required",
      });
    }

    const user = await User.findOne({
      _id: userId,
      "address._id": addressId,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User or address not found",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          "address.$[].isDefault": false,
          "address.$[selected].isDefault": true,
        },
      },
      {
        arrayFilters: [{ "selected._id": addressId }],
        new: true,
        runValidators: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: "Default address selected successfully",
      addresses: updatedUser?.address,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to select default address",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
