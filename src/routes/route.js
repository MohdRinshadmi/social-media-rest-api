import express from "express";
import { registerUser } from "../controller/user.controller.js";
// import authVerify from "../middleware/auth.js";
import authenticateUser from "../controller/auth.controller.js";

const Router = express.Router();

Router.post("/register-user", registerUser);
Router.post("/verify-user", authenticateUser)

export default Router;