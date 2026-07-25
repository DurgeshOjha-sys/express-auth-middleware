const jwt = require("jsonwebtoken");

exports.login = (req, res) => {
    const { email, password } = req.body;

    // Dummy user (real app me DB check hoga)
    if (email === "test@gmail.com" && password === "1234") {
        const user = { id: 1, email };

        const token = jwt.sign(user, process.env.JWT_SECRET, {
            expiresIn: "1h"
        });

        return res.json({ token });
    }

    res.status(400).json({ message: "Invalid credentials" });
};