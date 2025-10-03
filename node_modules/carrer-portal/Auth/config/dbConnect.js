const mongoose = require("mongoose");

const dbConnect= async () => {

mongoose.connect('mongodb://localhost:27017/Authorization')
    .then(() => {
        console.log("MongoDB connected successfully.");
    })
    .catch((err) => {
        console.error("MongoDB connection error: ", err);
    });

};


module.exports= dbConnect; 
