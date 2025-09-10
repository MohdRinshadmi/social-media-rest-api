// Import jsonwebtoken for verifying JWT tokens
import jwt from "jsonwebtoken";
// Import User model to check if user exists in DB
import User from "../models/user.js";


// Middleware to verify JWT token and authenticate user
const authVerify = async (req, res, next) => {
    console.log('auth request', req.headers);
    
  // Check if the Authorization header is present
  if (!req.headers.authorization) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  // Extract the token from the Authorization header (format: 'Bearer <token>')
  const token = req.headers.authorization.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  try {
    // Verify the token using the JWT secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decoded", decoded); // Log the decoded payload for debugging

    // Find the user in the database using the userId from the token payload
    const user = await User.findById(decoded.userId);
    if (!user) {
      // If user does not exist, return unauthorized
      return res.status(401).json({ message: "User not found" });
    }

    // Attach the decoded user info to the request object for use in next middleware/routes
    req.user = decoded;
    next(); // Proceed to the next middleware or route handler
  } catch (error) {
    // If token is invalid or verification fails, return unauthorized
    return res.status(401).json({ message: "Invalid token" });
    next(error); // Pass the error to the next middleware (if any)
  }
};

export default authVerify;
