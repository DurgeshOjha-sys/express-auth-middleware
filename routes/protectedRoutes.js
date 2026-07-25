const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

router.get("/dashboard", (req, res) => {
    const jwt = require("jsonwebtoken");

    try {
        const token = req.query.token; // 👈 URL se token le rahe hain

        if (!token) {
            return res.send("No token provided");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        res.json({
            message: "Welcome to dashboard",
            user: decoded
        });

    } catch (err) {
        res.send("Invalid token");
    }
});

module.exports = router;