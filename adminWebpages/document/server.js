const express = require("express");
const multer = require("multer");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3001;

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads")); // Serve uploaded files

mongoose.connect("mongodb://localhost:27017/ssgmceHub", {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Define Schema
const documentSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String,
    ssc: String,
    hsc: String,
    sem1: String,
    sem2: String,
    sem3: String,
    sem4: String,
    sem5: String,
    sem6: String
});

const Document = mongoose.model("Document", documentSchema);

// Configure Multer Storage
const storage = multer.diskStorage({
    destination: "./uploads",
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Route to handle file uploads
app.post("/submit-profile", upload.fields([
    { name: "ssc", maxCount: 1 },
    { name: "hsc", maxCount: 1 },
    { name: "sem1", maxCount: 1 },
    { name: "sem2", maxCount: 1 },
    { name: "sem3", maxCount: 1 },
    { name: "sem4", maxCount: 1 },
    { name: "sem5", maxCount: 1 },
    { name: "sem6", maxCount: 1 }
]), async (req, res) => {
    try {
        const newDocument = new Document({
            name: req.body.name,
            email: req.body.email,
            message: req.body.message,
            ssc: req.files["ssc"] ? "/uploads/" + req.files["ssc"][0].filename : "",
            hsc: req.files["hsc"] ? "/uploads/" + req.files["hsc"][0].filename : "",
            sem1: req.files["sem1"] ? "/uploads/" + req.files["sem1"][0].filename : "",
            sem2: req.files["sem2"] ? "/uploads/" + req.files["sem2"][0].filename : "",
            sem3: req.files["sem3"] ? "/uploads/" + req.files["sem3"][0].filename : "",
            sem4: req.files["sem4"] ? "/uploads/" + req.files["sem4"][0].filename : "",
            sem5: req.files["sem5"] ? "/uploads/" + req.files["sem5"][0].filename : "",
            sem6: req.files["sem6"] ? "/uploads/" + req.files["sem6"][0].filename : ""
        });

        await newDocument.save();
        res.status(201).json({ message: "Documents uploaded successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error uploading documents", error });
    }
});

// Route to get uploaded documents for admin panel
app.get("/get-documents", async (req, res) => {
    try {
        const documents = await Document.find();
        res.json(documents);
    } catch (error) {
        res.status(500).json({ message: "Error fetching documents", error });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});



