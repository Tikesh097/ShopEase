const express = require("express");
const User = require("../models/Users");
const jwt = require("jsonwebtoken");
const { protect } = require("../middleware/authmiddleware");

const router = express.Router();

// @route   POST /api/users/register
// @desc    Register new user
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password });

    const payload = { user: { id: user._id, role: user.role } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(201).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.error("Error in POST /api/users/register:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// @route   POST /api/users/login
// @desc    Login user & return token
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const payload = { user: { id: user._id, role: user.role } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.error("Error in POST /api/users/login:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// @route   GET /api/users/profile
// @desc    Get logged-in user profile
router.get("/profile", protect, async (req, res) => {
  res.json(req.user);
});

module.exports = router;
