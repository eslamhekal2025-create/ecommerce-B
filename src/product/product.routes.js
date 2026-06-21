import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  deleteAllProduct,
  aggregateProduct,
  getProductByCat
} from "./product.controller.js";
  import { upload } from "../../MiddleWare/uploadImages.js";


const productRouter = express.Router();


// add product with images
productRouter.post(
  "/addProduct",
  upload.array("images",5),
  createProduct
);


// get all products
productRouter.get(
  "/products",
  getProducts
);


// get single product
productRouter.get(
  "/product/:id",
  getProductById
);

// get per category

productRouter.get(
  "/oneCategory",
  aggregateProduct
);

productRouter.get(
  "/oneCategory",
  aggregateProduct
);


productRouter.get("/products-by-category", getProductByCat);

// update product
productRouter.put(
  "productUpdate/:id",
  upload.array("images",5),
  updateProduct
);


productRouter.delete(
  "/productDel/:id",
  deleteProduct
);

productRouter.delete(
  "/deleteAllProduct",
  deleteAllProduct
);





export default productRouter;