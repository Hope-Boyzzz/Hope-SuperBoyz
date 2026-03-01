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
mongoose.connect("mongodb+srv://lizizsangtam6009_db_user:hbhboyzzz123@hbhenterprise777.ww9nzyq.mongodb.net/?appName=HBHEnterprise777")
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log("Connection error:", err));

// Register user
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const newUser = new User({
            name,
            email,
            password
        });

        await newUser.save();

        res.json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error saving user" });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port" + PORT);
});