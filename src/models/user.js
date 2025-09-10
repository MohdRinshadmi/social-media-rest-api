// Import mongoose for MongoDB object modeling
import mongoose from "mongoose";
// Import bcrypt for password hashing
import bcrypt from "bcrypt";

// Define the User schema
const userSchema = new mongoose.Schema({
  // User's name
  name: {
    type: String, // Name is a string
    required: true, // Name is required
    trim: true, // Remove whitespace from both ends
  },
  // User's password
  password: {
    type: String, // Password is a string
    required: true, // Password is required
    minlength: 6, // Minimum length for password
  },
  // User's email address
  email: {
    type: String, // Email is a string
    required: true, // Email is required
    unique: true, // Email must be unique
  },
  // Array of references to Post model (user's posts)
  post: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Post" }, // Reference to Post model
  ],
});

// Pre-save hook to hash password before saving the user document
userSchema.pre("save", async function (next) {
  const user = this; // Reference to the user document
  // Only hash the password if it is new or has been modified
  if (!this.isModified("password") || user.isNew) {
    try {
      // Hash the user's password with a salt round of 10
      const hash = await bcrypt.hash(user.password, 10);
      // Replace the plain password with the hashed password
      user.password = hash;
      return next(); // Proceed to save
    } catch (error) {
      // Pass any error to the next middleware
      return next(error);
    }
  }
  next();
  // If password is not modified, continue without hashing
});

// Create the User model from the schema
const User = mongoose.model("User", userSchema);

export default User; // Export the User model
