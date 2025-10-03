require("dotenv").config(); // Load environment variables
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser"); // ✅ Import cookie-parser
const dbConnect = require("./config/dbConnect");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

// ✅ Middleware
app.use(express.json()); // Parses JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded request bodies
app.use(cors({ credentials: true, origin: process.env.CLIENT_URL || "*" })); // Enables CORS with credentials
app.use(cookieParser()); // ✅ Use cookie-parser

// ✅ Database Connection
dbConnect()
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// ✅ Default route
app.get("/", (req, res) => {
    res.send("🚀 API is running...");
});

// ✅ Error handling middleware
app.use((err, req, res, next) => {
    console.error("🔥 Error:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
});

const PORT = process.env.PORT || 7002;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
