// Import mongoose library for MongoDB object modeling
import mongoose from "mongoose";

// Define the schema for a Post
const postSchema = new mongoose.Schema({
  // The author field stores the ObjectId of the User who created the post
  author: {
    type: mongoose.Schema.Types.ObjectId, // MongoDB ObjectId type
    ref: "User", // Reference to User model
    required: true, // Author is required
  },
  // The title of the post
  title: {
    type: String, // Title is a string
    required: true, // Title is required
    trim: true, // Remove whitespace from both ends
  },
  // The description/content of the post
  description: {
    type: String, // Description is a string
    required: true, // Description is required
    trim: true, // Remove whitespace from both ends
  },
  // The date the post was created
  createdAt: {
    type: Date, // Date type
    default: Date.now, // Default to current date
  },
});


// Pre-save middleware to update the User's post list before saving a Post
postSchema.pre("save", async function (next) {
  try {
    // Try to find the User by the author ID and push this post's ID to their post array
    const user = await mongoose.model("User").findById(this.author, { $push: { post: this._id } }, { new: true });
    // If user is not found, pass an error to next middleware
    if (!user) {
      return next(new Error("User not found"));
    }
  } catch (error) {
    // If there is an error, pass it to next middleware
    return next(error);
  }
  // Continue with save operation
  next();
});


// Create the Post model from the schema
const Post = mongoose.model("Post", postSchema);

// Export the Post model for use in other files
export default Post;
