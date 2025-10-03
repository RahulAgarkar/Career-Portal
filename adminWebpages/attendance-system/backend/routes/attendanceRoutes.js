const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");

// Mark Attendance
router.post("/mark", async (req, res) => {
    try {
        const { studentName, date, status } = req.body;
        const newAttendance = new Attendance({ studentName, date, status });
        await newAttendance.save();
        res.json({ message: "Attendance marked successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get Attendance Percentage
router.get("/percentage", async (req, res) => {
    try {
        const totalClasses = await Attendance.countDocuments();
        const presentCount = await Attendance.countDocuments({ status: "Present" });

        const percentage = totalClasses === 0 ? 0 : (presentCount / totalClasses) * 100;
        res.json({ percentage: percentage.toFixed(2) });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
