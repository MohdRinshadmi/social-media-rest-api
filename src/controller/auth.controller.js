import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";


export const authenticateUser = async (req, res) => {
  try {
    // Destructure email and password from request body
    const { email, password } = req.body || {};
    console.log('email, password', req.body);

    // Check if email and password are provided
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }
    if (!password) {
      return res.status(400).json({ error: "Password is required" });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Compare provided password with hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid password" });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    return res.status(200).json({ token });
  } catch (error) {
    // Handle unexpected errors
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export default authenticateUser;