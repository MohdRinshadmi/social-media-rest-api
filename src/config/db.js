import mongoose from "mongoose";

const connectDB = async (url) => {
  try {
    const mongoUrl = process.env.MONGO_URL;
    await mongoose.connect(mongoUrl); // Connect to MongoDB
    console.log("Connected DB Successfully"); // Success message
  } catch (error) { // Error handling
    console.log("Database connection error:", error); // Log the error
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
