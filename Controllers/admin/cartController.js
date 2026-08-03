import Cart from "../../Models/Cart.js";
import Product from "../../Models/Product.js";

// ADD TO CART
export const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = await Cart.create({
        user: userId,
        items: [
          {
            productId: product._id,
            title: product.title,
            image: product.image,
            price: product.price,
            qty: 1,
          },
        ],
      });

      return res.json({ message: "Added to cart", cart });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].qty += 1;
    } else {
      cart.items.push({
        productId: product._id,
        title: product.title,
        image: product.image,
        price: product.price,
        qty: 1,
      });
    }

    await cart.save();
    res.json({ message: "Added to cart", cart });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET CART
export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    res.json(cart ? cart.items : []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
