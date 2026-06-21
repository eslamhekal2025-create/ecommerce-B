// routes/cart.routes.js
import express from 'express';
import { 
  getCart, 
  addProductToCart, 
  updateCartItem, 
  removeFromCart, 
  clearCart ,
  deleteAllProductFromAllCart
} from './Cart.controller.js';
import { authMiddleware } from '../../MiddleWare/MiddleWare.js';

const CartRouter = express.Router();


// 🔥 Routes متطابقة مع Frontend
CartRouter.get('/cart', authMiddleware,getCart);                   
CartRouter.post('/cart',authMiddleware,addProductToCart);                  
CartRouter.put('/cart',authMiddleware,updateCartItem);           
CartRouter.delete('/cart/:productId',authMiddleware,removeFromCart); 
CartRouter.delete('/cart/clear',authMiddleware,clearCart);
CartRouter.delete('/cart/clear',authMiddleware,clearCart);
CartRouter.delete('/deleteAllCarts',authMiddleware,deleteAllProductFromAllCart);

export default CartRouter;