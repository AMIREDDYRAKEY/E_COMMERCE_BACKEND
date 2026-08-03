import Product from "../../Models/Product.js";

/* GET ALL */
export const getAllProducts = async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
};

/* GET ONE */
export const getSingleProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
};

/* CREATE */
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create({
      title: req.body.title,
      category: req.body.category,
      price: req.body.price,
      stock: req.body.stock,
      image: req.file?.filename,
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* UPDATE */
export const updateProduct = async (req, res) => {
  const updateData = {
    title: req.body.title,
    category: req.body.category,
    price: req.body.price,
    stock: req.body.stock,
  };

  if (req.file) updateData.image = req.file.filename;

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true }
  );

  res.json(product);
};

/* DELETE */
export const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};
