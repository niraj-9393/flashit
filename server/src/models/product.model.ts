import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  descriptions: {
    type: String,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
  rating: {
    type: Number,
    default: 0.0,
  },
  isActive: {
    type: Boolean,
    default: false,
  },
  images: {
    type: [String],
    required: [true, "At least one image is required"],
    validate: {
      validator: (value: string[]) => Array.isArray(value) && value.length > 0,
      message: "At least one image is required",
    },
  },
  categories: {
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
      },
    ],
    required: true,
    validate: {
      validator: (value: mongoose.Types.ObjectId[]) => value.length > 0,
      message: "At least one category is required",
    },
  },
});

const Product = mongoose.model("Product", ProductSchema);
export default Product;
