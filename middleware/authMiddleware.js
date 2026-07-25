const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        // 1. Token get karo header se
        const token = req.header("Authorization");

        if (!token) {
            return res.status(401).json({ message: "No token, access denied" });
        }

        // 2. "Bearer TOKEN" format hota hai → split karo
        const actualToken = token.split(" ")[1];

        // 3. Token verify karo
        const decoded = jwt.verify(actualToken, "your_secret_key");

        // 4. User data request me attach karo
        req.user = decoded;

        // 5. Next middleware call karo
        next();

    } catch (error) {
        res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = authMiddleware;