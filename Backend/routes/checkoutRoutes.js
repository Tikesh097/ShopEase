const express = require("express");
const Checkout = require("../models/Checkout");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Order = require("../models/Order");
const { protect } = require("../middleware/authmiddleware");
const mongoose = require("mongoose");

const router = express.Router();

// Helper: calculate total price from DB prices
const calculateTotal = async (checkoutItems) => {
  let total = 0;
  for (const item of checkoutItems) {
    const product = await Product.findById(item.productId);
    if (!product) throw new Error(`Product ${item.productId} not found`);
    total += product.price * item.quantity;
  }
  return total;
};

// Create Checkout
router.post("/", protect, async (req, res) => {
  const { checkoutItems, shippingAddress, paymentMethod, totalPrice } = req.body;

  if (!checkoutItems || checkoutItems.length === 0) {
    return res.status(400).json({ message: "No Items in Checkout" });
  }

  try {
    const serverTotal = await calculateTotal(checkoutItems);

    if (Math.abs(serverTotal - totalPrice) > 1) {
      return res.status(400).json({ message: "Total price mismatch!" });
    }

    const newCheckout = await Checkout.create({
      user: req.user._id,
      checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice: serverTotal,
      paymentStatus: "Pending",
      isPaid: false,
    });

    console.log(`Checkout Created for User: ${req.user._id}`);
    res.status(201).json(newCheckout);
  } catch (error) {
    console.error("Error Creating Checkout Session:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// Mark Checkout as Paid
router.put("/:id/pay", protect, async (req, res) => {
  const { paymentStatus, paymentDetails } = req.body;

  try {
    const checkout = await Checkout.findById(req.params.id);
    if (!checkout) return res.status(404).json({ message: "Checkout Not Found" });

    if (paymentStatus.toLowerCase() === "paid") {
      checkout.isPaid = true;
      checkout.paymentStatus = "Paid";
      checkout.paymentDetails = paymentDetails;
      checkout.paidAt = Date.now();
      await checkout.save();
      res.status(200).json(checkout);
    } else {
      res.status(400).json({ message: "Invalid Payment Status" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// Finalize Checkout → Order + Delete Cart (with transaction)
router.post("/:id/finalize", protect, async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const checkout = await Checkout.findById(req.params.id);
    if (!checkout) {
      await session.abortTransaction();
      return res.status(404).json({ message: "Checkout Not Found" });
    }

    if (checkout.isPaid && !checkout.isFinalized) {
      const finalOrder = await Order.create([{
        user: checkout.user,
        orderItems: checkout.checkoutItems, // fixed field name
        shippingAddress: checkout.shippingAddress,
        paymentMethod: checkout.paymentMethod,
        totalPrice: checkout.totalPrice,
        isPaid: true,
        paidAt: checkout.paidAt,
        isDelivered: false,
        paymentStatus: "Paid",
      }], { session });

      checkout.isFinalized = true;
      checkout.finalizedAt = Date.now();
      await checkout.save({ session });

      await Cart.findOneAndDelete({ user: checkout.user }).session(session);

      await session.commitTransaction();
      res.status(201).json(finalOrder[0]);
    } else if (checkout.isFinalized) {
      await session.abortTransaction();
      res.status(400).json({ message: "Checkout Already Finalized!" });
    } else {
      await session.abortTransaction();
      res.status(400).json({ message: "Checkout is Not Paid!" });
    }
  } catch (error) {
    await session.abortTransaction();
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  } finally {
    session.endSession();
  }
});

module.exports = router;
