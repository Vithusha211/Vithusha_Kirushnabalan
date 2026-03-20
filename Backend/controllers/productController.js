import Product from "../models/Product.js";


// CREATE product
export const createProduct = async (req, res) => {
  try {
    const productData = { ...req.body };

    console.log("createProduct req.body", req.body);
    console.log("createProduct req.file", req.file);

    if (req.file) {
      const serverUrl = `${req.protocol}://${req.get("host")}`;
      productData.image = `${serverUrl}/uploads/${req.file.filename}`;
    }

    // required fields validation
    if (!productData.name || !productData.category || !productData.price || !productData.stock) {
      return res.status(400).json({ message: "name, category, price and stock are required" });
    }

    productData.price = Number(productData.price);
    productData.stock = Number(productData.stock);

    const product = await Product.create(productData);
    res.status(201).json(product);
  } catch (err) {
    console.error("createProduct error", err);
    res.status(500).json({ message: err.message });
  }
};


// READ all products
export const getProducts = async (req, res) => {
  try {
    const { search, category } = req.query;

    let query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (category) {
      query.category = category;
    }

    const products = await Product.find(query);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// READ single product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// UPDATE product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// DELETE product
export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};