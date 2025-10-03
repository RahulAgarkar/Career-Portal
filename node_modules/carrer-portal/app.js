const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const app = express();
const port = 2001;
const cors = require("cors");

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/mydatabase')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Middleware to parse incoming form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors({ origin: "*" })); 

// Define Student Schema
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    ssc: { type: String },
    hsc: { type: String },
    sem1: { type: String },
    sem2: { type: String },
    sem3: { type: String },
    sem4: { type: String },
    sem5: { type: String },
    sem6: { type: String },
    message: { type: String }
});


// Create Student model
const Student = mongoose.model('Student', studentSchema);

// File upload handling
const upload = multer({ dest: 'uploads/' });

// Route to handle form submission
app.post('/submit-profile', upload.fields([
    { name: 'ssc' }, { name: 'hsc' }, { name: 'sem1' }, { name: 'sem2' },
    { name: 'sem3' }, { name: 'sem4' }, { name: 'sem5' }, { name: 'sem6' }
]), (req, res) => {
    const newStudent = new Student({
        name: req.body.name,
        email: req.body.email,
        ssc: req.files['ssc'] ? req.files['ssc'][0].path : null,
        hsc: req.files['hsc'] ? req.files['hsc'][0].path : null,
        sem1: req.files['sem1'] ? req.files['sem1'][0].path : null,
        sem2: req.files['sem2'] ? req.files['sem2'][0].path : null,
        sem3: req.files['sem3'] ? req.files['sem3'][0].path : null,
        sem4: req.files['sem4'] ? req.files['sem4'][0].path : null,
        sem5: req.files['sem5'] ? req.files['sem5'][0].path : null,
        sem6: req.files['sem6'] ? req.files['sem6'][0].path : null,
        message: req.body.message
    });

    newStudent.save()
        .then(() => {
            console.log('Student profile saved successfully:', newStudent);
            res.send('Profile submitted successfully!');
        })
        .catch(err => {
            console.error('Error saving profile:', err);
            res.status(500).send('Error saving profile: ' + err);
        });
});

// Route to fetch all student profiles
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find(); // Fetch all students from the database
        res.json(students);
    } catch (err) {
        console.error('Error fetching students:', err);
        res.status(500).send('Error fetching student data');
    }
});


// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
