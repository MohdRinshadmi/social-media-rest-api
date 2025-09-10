import User from "../models/user.js";

export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const user = new User({ name, email, password });
        await user.save();
        res.status(201).json({ message: "User registered successfully", user });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const userId = req.user.userId;
        const user = await User.findById(userId);
        const userName = user.name;

        res.json({ name: `Welcome ${userName}` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}