import { OrderModel } from "../../Model/Order.model.js";
import { CartModel } from "../../Model/Cart.model.js";

export const createOrder = async (req, res) => {
  try {
    const { address, city, phone, paymentMethod } = req.body;

    const cart = await CartModel.findOne({ user: req.userId }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // 🔥 تحويل الكارت ل Order Items
    const orderItems = cart.items.map(item => ({
      product: item.product._id,
      quantity: item.quantity,
      price: item.product.price,
    }));

    const order = await OrderModel.create({
      user: req.userId,
      items: orderItems,
      totalAmount: cart.totalAmount,
      shippingAddress: {
        address,
        city,
        phone,
      },
      paymentMethod,
    });

    // 🔥 امسح الكارت بعد الأوردر
    await CartModel.findOneAndDelete({ user: req.userId });

    return res.json({
      success: true,
      message: "Order placed successfully",
      data: order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const allOrders=await OrderModel.find().populate("user", "name email").populate("items.product")
      .sort({ createdAt: -1 }); 
res.status(200).json({message:"all orders",success:true,data:allOrders})
  } catch (error) {
  return res.status(500).json({
    success: false,
    message: error.message
  });
}
}

export const getMyOrders = async (req, res) => {
  try {
    const myOrders = await OrderModel
      .find({ user: req.userId })
      .populate("items.product").populate("user","name email")
      .sort({ createdAt: -1 }); 
    res.status(200).json({
      success: true,
      message: "These are my orders",
      data: myOrders
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    // ✅ allowed statuses
    const validStatuses = ["pending", "confirmed", "shipped", "delivered"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const order = await OrderModel.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }


    // 🔥 (اختياري احترافي) منع الرجوع في الحالة
   const statusFlow = {
  pending: 0,
  confirmed: 1,
  shipped: 2,
  delivered: 3,
};

    if (statusFlow[status] < statusFlow[order.status]) {
      return res.status(400).json({
        success: false,
        message: "Cannot revert order status",
      });
    }
console.log("stat",status)

    order.status = status;
    await order.save();
    return res.json({
      success: true,
      message: "Order status updated successfully",
      data: order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

