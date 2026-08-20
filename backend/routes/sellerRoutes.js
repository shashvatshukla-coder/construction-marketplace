const express = require("express");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/profile", protect, (req, res) => {
  if (req.user.role !== "seller") {
    return res.status(403).json({ success: false, message: "Seller access only" });
  }

  return res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
    businessName: req.user.businessName,
    phone: req.user.phone,
    address: req.user.address,
    city: req.user.city,
    pincode: req.user.pincode,
    gstNumber: req.user.gstNumber,
    approved: req.user.approved,
  });
});

module.exports = router;
