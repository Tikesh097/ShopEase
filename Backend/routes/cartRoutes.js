const express = require("express");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { protect } = require("../middleware/authmiddleware");

const router = express.Router();

// Helper: find Cart by user or guest
const getCart = async (userId, guestId) => {
  if (userId) return await Cart.findOne({ user: userId });
  if (guestId) return await Cart.findOne({ guestId });
  return null;
};

const calculateTotalPrice = (products) =>
  products.reduce((acc, item) => acc + item.price * item.quantity, 0);

// Add to Cart
router.post("/", async (req, res) => {
  const { productId, quantity, size, color, guestId, userId } = req.body;

  if (!productId || !quantity || !size || !color) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product Not Found!" });

    const parsedQuantity = parseInt(quantity);
    if (isNaN(parsedQuantity) || parsedQuantity <= 0) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    let cart = await getCart(userId, guestId);

    const productData = {
      productId,
      name: product.name,
      image: product.images?.[0]?.url || "",
      price: product.price,
      size,
      color,
      quantity: parsedQuantity,
    };

    if (cart) {
      const index = cart.products.findIndex(
        (p) => p.productId.toString() === productId && p.size === size && p.color === color
      );
      if (index > -1) {
        cart.products[index].quantity += parsedQuantity;
      } else {
        cart.products.push(productData);
      }
      cart.totalPrice = calculateTotalPrice(cart.products);
      await cart.save();
      res.status(200).json(cart);
    } else {
      const newCart = await Cart.create({
        user: userId || undefined,
        guestId: guestId || `guest_${Date.now()}`,
        products: [productData],
        totalPrice: product.price * parsedQuantity,
      });
      res.status(201).json(newCart);
    }
  } catch (error) {
    console.error("Error in POST /api/cart:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// Update quantity
router.put("/", async (req, res) => {
  const { productId, quantity, size, color, guestId, userId } = req.body;

  if (!productId || !size || !color) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const cart = await getCart(userId, guestId);
    if (!cart) return res.status(404).json({ message: "Cart Not Found" });

    const index = cart.products.findIndex(
      (p) => p.productId.toString() === productId && p.size === size && p.color === color
    );

    if (index > -1) {
      const parsedQuantity = parseInt(quantity);
      if (isNaN(parsedQuantity)) return res.status(400).json({ message: "Invalid quantity" });

      if (parsedQuantity > 0) {
        cart.products[index].quantity = parsedQuantity;
      } else {
        cart.products.splice(index, 1);
      }

      cart.totalPrice = calculateTotalPrice(cart.products);
      await cart.save();
      res.status(200).json(cart);
    } else {
      res.status(404).json({ message: "Product Not Found in Cart" });
    }
  } catch (error) {
    console.error("Error in PUT /api/cart:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// Remove item
router.delete("/", async (req, res) => {
  const { productId, size, color, guestId, userId } = req.body;

  if (!productId || !size || !color) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const cart = await getCart(userId, guestId);
    if (!cart) return res.status(404).json({ message: "Cart Not Found" });

    const index = cart.products.findIndex(
      (p) => p.productId.toString() === productId && p.size === size && p.color === color
    );

    if (index > -1) {
      cart.products.splice(index, 1);
      cart.totalPrice = calculateTotalPrice(cart.products);
      await cart.save();
      res.status(200).json(cart);
    } else {
      res.status(404).json({ message: "Product Not Found in Cart" });
    }
  } catch (error) {
    console.error("Error in DELETE /api/cart:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// Get Cart
router.get("/", async (req, res) => {
  const { userId, guestId } = req.query;

  if (!userId && !guestId) {
    return res.status(400).json({ message: "Missing userId or guestId" });
  }

  try {
    const cart = await getCart(userId, guestId);
    if (cart) res.json(cart);
    else res.status(404).json({ message: "Cart Not Found" });
  } catch (error) {
    console.error("Error in GET /api/cart:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// Merge guest cart into user cart
router.post("/merge", protect, async (req, res) => {
  const { guestId } = req.body;

  if (!guestId) {
    return res.status(400).json({ message: "guestId is required" });
  }

  try {
    const guestCart = await Cart.findOne({ guestId });
    const userCart = await Cart.findOne({ user: req.user._id });

    if (guestCart) {
      if (guestCart.products.length === 0) {
        return res.status(400).json({ message: "Guest Cart is Empty" });
      }

      if (userCart) {
        guestCart.products.forEach((guestItem) => {
          const index = userCart.products.findIndex(
            (item) =>
              item.productId.toString() === guestItem.productId.toString() &&
              item.size === guestItem.size &&
              item.color === guestItem.color
          );

          if (index > -1) {
            userCart.products[index].quantity += guestItem.quantity;
          } else {
            userCart.products.push(guestItem);
          }
        });

        userCart.totalPrice = calculateTotalPrice(userCart.products);
        await userCart.save();

        await Cart.findOneAndDelete({ guestId });

        res.status(200).json(userCart);
      } else {
        guestCart.user = req.user._id;
        guestCart.guestId = undefined;
        await guestCart.save();
        res.status(200).json(guestCart);
      }
    } else {
      if (userCart) {
        return res.status(200).json(userCart);
      }
      res.status(404).json({ message: "Guest Cart Not Found" });
    }
  } catch (error) {
    console.error("Error in POST /api/cart/merge:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
