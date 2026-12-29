
import { Request, Response } from "express";
import Product from "../models/product.model";
import mongoose from "mongoose";

// Fetch all active products
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await Product.find({
      isActive: true,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      total: products.length,
      data: products,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching products",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};


// Fetch product by ID
export const getProductById = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: product,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching the product",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};


// Fetch similar products based on categories
export const getSimilarProducts = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;

   
    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const categoryIds = product.categories;

    
    const similarProducts = await Product.find({
      categories: {
        $in: categoryIds,
      },
      isActive: true,
      _id: {
        $ne: product._id,
      },
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      message: "Similar products fetched successfully",
      total: similarProducts.length,
      data: similarProducts,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching similar products",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};


// admin sections

