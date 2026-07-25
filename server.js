require("dotenv").config();
const express = require("express");
const app = express();


app.use(express.json());

// Routes import karo
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");

// Routes use karo
app.use("/api/auth", authRoutes);
app.use("/api", protectedRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});