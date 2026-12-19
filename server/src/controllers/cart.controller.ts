import { Request, Response } from "express";
import Cart from "../models/cart.model";
import Product from "../models/product.model";

export const addToCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;
    const { productId } = req.params;

    const product = await Product.findById(productId);

    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: "Product not found or unavailable",
      });
    }

    if (product.stock < 1) {
      return res.status(400).json({
        success: false,
        message: "Product is out of stock",
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      const newCart = await Cart.create({
        user: userId,
        items: [
          {
            product: productId,
            quantity: 1,
          },
        ],
      });

      return res.status(201).json({
        success: true,
        message: "Cart created and product added",
        cart: newCart,
      });
    }
    let existingItem = cart.items.find((item) => {
      return item.product.toString() === productId;
    });

    if (existingItem) {
      if (existingItem.quantity + 1 > product.stock) {
        return res.status(400).json({
          success: false,
          message: "Requested quantity exceeds available stock",
        });
      }
      existingItem.quantity += 1;
    } else {
      cart.items.push({
        product: productId,
        quantity: 1,
      });
    }

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Product added to cart",
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while adding product to cart",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const getCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;

    const cart = await Cart.findOne({ user: userId }).populate("items.product");

    if (!cart) {
      return res.status(200).json({
        success: true,
        message: "Your cart is empty",
        data: {
          items: [],
        },
      });
    }

    return res.status(200).json({
      success: true,
      message: "Cart fetched successfully",
      data: cart,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching cart",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};


export const updateCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;
    const { productId } = req.params;
    const { operation } = req.body;

    if (operation !== "inc" && operation !== "dec") {
      return res.status(400).json({
        success: false,
        message: "Invalid operation. Use inc or dec",
      });
    }

    const cart = await Cart.findOne({
      user: userId,
      "items.product": productId
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (!existingItem) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    if (operation === "inc") {
      const product = await Product.findById(productId);

      if (!product || !product.isActive) {
        return res.status(404).json({
          success: false,
          message: "Product unavailable",
        });
      }

      if (existingItem.quantity + 1 > product.stock) {
        return res.status(400).json({
          success: false,
          message: "Not enough stock available",
        });
      }

      existingItem.quantity += 1;
    } else {
      if (existingItem.quantity === 1) {
        cart.items.pull({ product: productId });
      } else {
        existingItem.quantity -= 1;
      }
    }

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      data: cart.items,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating cart",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const removeProduct = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;
    const { productId } = req.params;
    const cart = await Cart.findOne({
      user: userId,
    });
    if (!cart) {
      return res.status(404).json({
        success: true,
        message: "cart not found",
      });
    }
    let existingProduct = cart.items.find(
      (item) => item.product.toString() === productId,
    );
    if (!existingProduct) {
      return res.status(404).json({
        success: true,
        message: "product not found",
      });
    }
    cart.items = cart.items.pull({ product: productId });

    await cart.save();
    return res.status(200).json({
      sucesss: true,
      message: "product removed",
      data: cart.items,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching categories",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const deleteCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as Request & { userId: string }).userId;

    const cart = await Cart.findOneAndDelete({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Cart deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while deleting cart",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
