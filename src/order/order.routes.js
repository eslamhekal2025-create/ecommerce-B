import express from "express";
import { authMiddleware,isAdmin } from '../../MiddleWare/MiddleWare.js';
import { createOrder, getAllOrders, getMyOrders, updateOrderStatus } from "./Order.controller.js";

const orderRouter = express.Router();

orderRouter.post("/CheckOut",authMiddleware, createOrder);
orderRouter.put("/status/:orderId", authMiddleware, isAdmin, updateOrderStatus);
orderRouter.get("/getMyOrders",authMiddleware, getMyOrders);
orderRouter.get("/getAllOrders",authMiddleware,isAdmin, getAllOrders);

export default orderRouter;