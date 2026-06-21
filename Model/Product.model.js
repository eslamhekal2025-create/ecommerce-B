 import mongoose from "mongoose";
const ProductSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true,
  },

  description: {
    type: String,
  },

  price: {
    type: Number,
    required: true,
  },

  category: {
    type: String,
  },

  images: [
    {
      type: String,
    }
  ],

  stock: {
    type: Number,
    default: 0,
  },

  rating: {
    type: Number,
    default: 0,
  },

  numReviews: {
    type: Number,
    default: 0,
  },
},
{ timestamps: true }
);

export const ProductModel = mongoose.model("Product", ProductSchema);