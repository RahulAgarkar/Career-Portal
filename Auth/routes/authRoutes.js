const express = require("express");
const { register, login } = require("../controllers/authController");

const router = express.Router();

router.post("/register", register);
router.post("/login", (req, res) => {
    console.log("Login API hit"); // Debugging statement
    login(req, res);
});
module.exports = router;