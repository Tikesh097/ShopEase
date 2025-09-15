const express = require("express");
const router = express.Router();
const Subscriber = require("../models/Subscriber");

// POST /api/subscribe
// Subscribe to newsletter
router.post("/", async (req, res) => {
  const { email } = req.body;

  if (!email || !email.trim()) {
    return res.status(400).json({ message: "Email is required!" });
  }

  const cleanedEmail = email.trim().toLowerCase();

  try {
    const existing = await Subscriber.findOne({ email: cleanedEmail });
    if (existing) {
      return res.status(409).json({ message: "Email is already subscribed!" });
    }

    const newSubscriber = new Subscriber({ email: cleanedEmail });
    await newSubscriber.save();

    res.status(201).json({ message: "Successfully subscribed to the newsletter." });
  } catch (error) {
    console.error("Error subscribing:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
