import Product from "../Models/prodectModels.js";

export const getProduct = (req, res, next) => {
  res.status(200).json({
    success: true,
    message: "this route will show all products in database",
  });
};


// CreateProduct
export const newProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

