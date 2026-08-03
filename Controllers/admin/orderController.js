import Order from "../../Models/order.js";
import Product from "../../Models/Product.js";

// BUY NOW (single product order)
export const buyNow = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, qty } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const quantity = qty || 1;

    const totalAmount = product.price * quantity;

    const order = await Order.create({
      user: userId,
      items: [
        {
          productId: product._id,
          title: product.title,
          image: product.image,
          price: product.price,
          qty: quantity,
        },
      ],
      totalAmount,
      status: "Pending",
    });

    res.status(201).json({ message: "Order placed", order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
