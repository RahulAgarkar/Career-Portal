const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

// Use the auth routes
app.use("/api/auth", require("./routes/auth"));

const PORT = process.env.PORT || 7002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));