import { Request, Response } from "express";
import mongoose from "mongoose";
import Category from "../models/category.model";
import Product from "../models/product.model";

// Fetch all categories
export const getAllCategory = async (req: Request, res: Response) => {
  try {
    const categories = await Category.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      message: "Categories fetched successfully",
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching categories",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

// fetch all active products belonging to a category
export const getAllProductByCategory = async (req: Request, res: Response) => {
  try {
    const { categoryId } = req.params;

    if (typeof categoryId !== "string" || !mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    const existingCategory = await Category.findById(categoryId);

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }
//new mongoose.Types.ObjectId(categoryId) previouly i used then 
    const products = await Product.find({
      categories: categoryId,
      isActive: true,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      count: products.length,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching category products",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
