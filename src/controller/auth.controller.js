// Import the User model to interact with the users collection in MongoDB
import User from "../models/user.js";
// Import jsonwebtoken for creating and verifying JWT tokens
import jwt from "jsonwebtoken";
// Import bcrypt for hashing and comparing passwords
import bcrypt from "bcrypt";



// Optimized controller function to authenticate a user (login)
export const authenticateUser = async (req, res) => {
  try {
    // Safely extract email and password from the request body
    const { email, password } = req.body ?? {};

    // Validate input in a single check
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Find the user in the database by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Compare the provided password with the hashed password in the database
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Generate a JWT token containing the user's ID, valid for 1 hour
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    // Respond with the generated token
    return res.status(200).json({ token });
  } catch (error) {
    // Log any unexpected errors to the console
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Export the authenticateUser function as default
export default authenticateUser;