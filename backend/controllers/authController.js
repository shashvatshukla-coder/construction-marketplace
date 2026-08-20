const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

function generateToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

async function createUser(req, res, forcedRole) {
  try {
    const {
      name,
      email,
      password,
      phone = "",
      address = "",
      city = "",
      pincode = "",
      businessName = "",
      gstNumber = "",
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    const role = forcedRole || "customer";
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role,
      phone,
      address,
      city,
      pincode,
      businessName,
      gstNumber,
      approved: role === "seller" ? false : true,
    });

    const response = {
      success: true,
      message:
        role === "seller"
          ? "Seller application submitted for owner approval"
          : "Account created successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        approved: user.approved,
      },
    };

    if (role !== "seller") {
      response.token = generateToken(user);
    }

    return res.status(201).json(response);
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

const register = (req, res) => createUser(req, res, "customer");
const registerCustomer = (req, res) => createUser(req, res, "customer");
const registerSeller = (req, res) => createUser(req, res, "seller");

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (user.role === "seller" && !user.approved) {
      return res.status(403).json({
        success: false,
        message: "Your seller account is waiting for owner approval",
      });
    }

    return res.json({
      success: true,
      message: "Login successful",
      token: generateToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        approved: user.approved,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { register, registerCustomer, registerSeller, login };
