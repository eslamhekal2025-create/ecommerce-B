import { CartModel } from "../../Model/Cart.model.js";
import { ProductModel } from "../../Model/Product.model.js";

const calculateTotals = (items) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalAmount = items.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  );

  return { totalItems, totalAmount };
};

// 🛒 1. GET CART
export const getCart = async (req, res) => {
  try {
    const cart = await CartModel.findOne({ user: req.userId })
      .populate("items.product");

    if (!cart) {
      return res.json({
        success: true,
        data: { items: [], totalItems: 0, totalAmount: 0 }
      });
    }

    return res.json({
      success: true,
      data: cart
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const addProductToCart = async (req, res) => {
  try {
    const { productId } = req.body;

    const product = await ProductModel.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (product.stock < 1) {
      return res.status(400).json({
        success: false,
        message: "Out of stock"
      });
    }

    let cart = await CartModel.findOne({user:req.userId });

    if (!cart) {
      cart = await CartModel.create({
        user: req.userId,
        items: [{ product: productId, quantity: 1 }]
      });
    } 
    else {
      const itemIndex = cart.items.findIndex(
        item => item.product.toString() === productId
      );

      if(itemIndex > -1) {
        
        if (cart.items[itemIndex].quantity + 1 > product.stock) {
          return res.status(400).json({
            success: false,
            message: "Max stock reached"
          });
        }

        cart.items[itemIndex].quantity += 1;
      } else {
        cart.items.push({
          product: productId,
          quantity: 1
        });
      }
    }

    // 🔥 populate + حساب
    await cart.populate("items.product");

    const { totalItems, totalAmount } = calculateTotals(cart.items);

    cart.totalItems = totalItems;
    cart.totalAmount = totalAmount;

    await cart.save();

    return res.json({
      success: true,
      message: "Product added to cart",
      data: cart
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 🛒 3. UPDATE QUANTITY


export const updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1"
      });
    }

    const cart = await CartModel.findOne({ user: req.userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    const product = await ProductModel.findById(productId);
    if (!product || product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product?.stock || 0} available`
      });
    }

    cart.items[itemIndex].quantity = quantity;
    await cart.populate("items.product");

    const { totalItems, totalAmount } = calculateTotals(cart.items);
    cart.totalItems = totalItems;
    cart.totalAmount = totalAmount;
    await cart.save();

    return res.json({
      success: true,
      message: "Cart updated",
      data: cart
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// 🛒 4. REMOVE ITEM
export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await CartModel.findOne({ user: req.userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );

    if (cart.items.length === 0) {
      await CartModel.findByIdAndDelete(cart._id);
      return res.json({
        success: true,
        message: "Cart emptied",
        data: { items: [], totalItems: 0, totalAmount: 0 }
      });
    }

    await cart.populate("items.product");

    const { totalItems, totalAmount } = calculateTotals(cart.items);

    cart.totalItems = totalItems;
    cart.totalAmount = totalAmount;

    await cart.save();

    return res.json({
      success: true,
      message: "Item removed",
      data: cart
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 🛒 5. CLEAR CART
export const clearCart = async (req, res) => {
  try {
    await CartModel.findOneAndDelete({ user: req.userId });

    return res.json({
      success: true,
      message: "Cart cleared",
      data: { items: [], totalItems: 0, totalAmount: 0 }
    });

  } 
    catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const deleteAllProductFromAllCart=async(req,res)=>{
  try {
    await CartModel.deleteMany()
    res.status(200).json({message:"all cart is deleted"})
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
  }