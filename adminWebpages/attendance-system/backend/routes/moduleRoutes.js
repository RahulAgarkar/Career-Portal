const express = require("express");
const router = express.Router();
const Module = require("../models/Module");

// Add Module
router.post("/add", async (req, res) => {
    try {
        const { description, dateTime, hours, moduleNumber, keyOutcomes, resourcePerson } = req.body;
        const newModule = new Module({ description, dateTime, hours, moduleNumber, keyOutcomes, resourcePerson });
        await newModule.save();
        res.json({ message: "Module added successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get All Modules
router.get("/all", async (req, res) => {
    try {
        const modules = await Module.find();
        res.json(modules);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});




module.exports = router;
