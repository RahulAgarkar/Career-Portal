const mongoose = require("mongoose");

const ModuleSchema = new mongoose.Schema({
    description: String,
    dateTime: String,
    hours: Number,
    moduleNumber: String,
    keyOutcomes: String,
    resourcePerson: String,
});

module.exports = mongoose.model("Module", ModuleSchema);
