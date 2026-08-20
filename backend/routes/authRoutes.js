const express = require("express");
const {
  register,
  registerCustomer,
  registerSeller,
  login,
} = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/register/customer", registerCustomer);
router.post("/register/seller", registerSeller);
router.post("/login", login);
router.get("/me", protect, (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = router;
