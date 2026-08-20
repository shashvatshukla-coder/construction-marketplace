const express = require("express");
const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

function ownerOnly(req, res, next) {
  if (req.user.role !== "owner") {
    return res.status(403).json({ success: false, message: "Owner access only" });
  }
  next();
}

router.get("/stats", protect, ownerOnly, async (req, res) => {
  const [customers, sellers, pendingSellers] = await Promise.all([
    User.countDocuments({ role: "customer" }),
    User.countDocuments({ role: "seller" }),
    User.countDocuments({ role: "seller", approved: false }),
  ]);

  res.json({ customers, sellers, pendingSellers, users: customers + sellers + 1 });
});

router.get("/sellers/pending", protect, ownerOnly, async (req, res) => {
  const sellers = await User.find({ role: "seller", approved: false })
    .select("-password")
    .sort({ createdAt: -1 });
  res.json(sellers);
});

router.patch("/sellers/:id/approve", protect, ownerOnly, async (req, res) => {
  const seller = await User.findOneAndUpdate(
    { _id: req.params.id, role: "seller" },
    { approved: true },
    { new: true }
  ).select("-password");

  if (!seller) {
    return res.status(404).json({ success: false, message: "Seller not found" });
  }

  res.json({ success: true, seller });
});

module.exports = router;
