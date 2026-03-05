const User = require("./models/User");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// MongoDB
// ===== MongoDB Atlas Connection =====
mongoose.connect("mongodb+srv://lizizsangtam6009_db_user:liziz12345@hbhenterprise777.ww9nzyq.mongodb.net/?appName=HBHEnterprise777")
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log("Connection error:", err));

// Login user
app.post("/login", async (req, res) => {
    try {
        const email = req.body.email;
        const password = req.body.password;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        const user = await User.findOne({ email: email });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        if (user.password !== password) {
            return res.status(400).json({ message: "Incorrect password" });
        }

        return res.json({ name: user.name });

    } catch (error) {
        console.log("LOGIN ERROR:", error);
        return res.status(500).json({ message: "Server error" });
    }
});
app.post("/forgot-password", async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        if (!email || !newPassword) {
            return res.status(400).json({ message: "Email and new password required" });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        user.password = newPassword;
        await user.save();

        res.json({ message: "Password updated successfully ✅" });

    } catch (error) {
        console.log("Forgot password error:", error);
        res.status(500).json({ message: "Server error" });
    }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});