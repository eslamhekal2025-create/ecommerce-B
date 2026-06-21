import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        quantity: Number,
        price: Number, 
      },
    ],

    totalAmount: {
      type: Number,
      required: true,
    },

    shippingAddress: {
      address: String,
      city: String,
      phone: String,
    },

    paymentMethod: {
      type: String,
      enum: ["cash", "card"],
      default: "cash",
    },

    status: {
      type: String,
      enum: ["confirmed", "paid", "shipped", "delivered"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const OrderModel = mongoose.model("Order", OrderSchema);