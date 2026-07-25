const express = require("express");
const router = express.Router();

const { login } = require("../controllers/authController");

router.get("/login", (req, res) => {
    const jwt = require("jsonwebtoken");

    const user = { id: 1, email: "test@gmail.com" };

    const token = jwt.sign(user, process.env.JWT_SECRET, {
        expiresIn: "1h"
    });

    res.json({ token });
});

module.exports = router;