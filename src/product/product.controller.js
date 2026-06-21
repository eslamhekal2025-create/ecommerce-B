import { ProductModel } from "../../Model/Product.model.js";

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;
    const images = req.files ? req.files.map(file => file.path) : [];
    const product = new ProductModel({
      name,
      description,
      price,
      category,
      stock,
      images
    });

    await product.save();
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProducts = async (req, res) => {
  try {
    const { category, sortBy = 'createdAt', sortOrder = -1 } = req.query;
    
    const filter = category ? { category } : {};
    const sort = { [sortBy]: parseInt(sortOrder) };

    const products = await ProductModel
      .find(filter)
      .sort(sort)
      .lean();  

    res.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await ProductModel
      .findById(req.params.id)
      .lean(); // 🔥 ممتاز!

    if (!product) {
      return res.status(404).json({ 
        success: false,
        message: "Product not found" 
      });
    }

    res.status(200).json({ 
      success: true,
      message: "Product details",
      data: product // ✅ صح!
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};
export const updateProduct=async(req,res)=>{
  try {
    const product =await ProductModel.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
    )
    if (!product) {
  return res.status(404).json({ message: "Product not found" });
}
    res.status(200).json({  message: "product updated successfully",success:true,data:product})
  } catch (error) {
        res.status(500).json({ message: error.message });

  }
}

export const deleteProduct=async(req,res)=>{

  try {
    const product=await ProductModel.findByIdAndDelete(req.params.id)
   if (!product) {
  return res.status(404).json({
    message: "Product not found",
    success: false
  });
}

res.status(200).json({
  message: "Product deleted successfully",
  success: true
});

  } catch (error) {
            res.status(500).json({ message: error.message });

  }
}


export const deleteAllProduct=async(req,res)=>{
  try {
    await ProductModel.deleteMany()
    res.status(200).json({message:"delete all products",success:true})
  } catch (error) {
                res.status(500).json({ message: error.message });

  }
}

export const aggregateProduct = async (req, res) => {
  try {
    const products = await ProductModel.aggregate([
      
      { $sort: { createdAt: -1 } },

      {
        $group: {
          _id: "$category",
          product: { $first: "$$ROOT" }
        }
      },

      {
        $replaceRoot: { newRoot: "$product" }
      }

    ]);
    
    res.json({
      success: true,
      data: products
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductByCat = async (req, res) => {
  try {
    const { category } = req.query;

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category is required",
      });
    }

    const products = await ProductModel.find({ category });

    res.status(200).json({
      message: "Products By Category",
      success: true,
      data: products,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};