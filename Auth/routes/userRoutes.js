const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const authorizeRoles = require("../middlewares/roleMiddleware");

const router = express.Router();

// Only Admin Access
router.get("/admin", verifyToken, authorizeRoles("admin"), (req, res) => {
    res.json({ message: "Welcome Admin" });
});

// Admin & Faculty Access
router.get("/faculty", verifyToken, authorizeRoles("admin", "faculty"), (req, res) => {
    res.json({ message: "Welcome Faculty" });
});

// All Users Access
router.get("/student", verifyToken, authorizeRoles("admin", "faculty", "student"), (req, res) => {
    res.json({ message: "Welcome Student" });
});

module.exports = router;
