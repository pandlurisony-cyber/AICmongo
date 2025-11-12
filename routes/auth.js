const express = require("express");
const router = express.Router();

// ✅ Correct import of controller functions
const { createUser, loginUser } = require("../controllers/authController");

// ✅ Import verifyToken middleware
const verifyToken = require("../middleware/authMiddleware");

// ✅ Routes
router.post("/register", createUser);
router.post("/login", loginUser);

// Protected route (for testing token)
router.get("/profile", verifyToken, (req, res) => {
  res.json({ message: "Welcome to your profile!", user: req.user });
});

module.exports = router;
