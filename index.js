import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import cors from "cors";
import Router from "./src/routes/route.js";

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// // Connect to MongoDB
connectDB();

// Middleware to parse JSON requests
app.use(express.json());

app.use(
  cors({
    origin: "*",
  })
);

// app.use("/", (req, res, next) => {
//     return res.status(200).json({ message: "Welcome to the application. No such api" });
// });
app.use('/', Router)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use((req, res,) => {
    res.status(200).json("Welcome to the application. No such api")
})
