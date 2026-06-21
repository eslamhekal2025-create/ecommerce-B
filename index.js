import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";


import { connectDB } from "./dbConnection/dbConnection.js";
import productRouter from "./src/product/product.routes.js";
import userRouter from "./src/user/user.routes.js";
import CartRouter from "./src/Cart/cart.routes.js";
import orderRouter from "./src/order/order.routes.js";

// 📦 CONFIG
dotenv.config();
connectDB();

const app = express();

// 🔗 MIDDLEWARES
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

const allowedOrigins = [
  'http://localhost:3000',
  "http://localhost:5173",
  "https://ecommerce-front-flax-ten.vercel.app"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));

app.use(morgan("dev"));

app.use(userRouter);
app.use(productRouter);
app.use(CartRouter);
app.use(orderRouter);

app.get('/', (req, res) => {
  res.send('🚀 Welcome to the Ecommerce API!');
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
