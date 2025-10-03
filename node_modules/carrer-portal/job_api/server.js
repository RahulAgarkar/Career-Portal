// server.js
const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");
const config = require("./config");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("index", { jobs: [], error: null });
});

app.post("/search", async (req, res) => {
    const { keyword, location, salary } = req.body;
    try {
        const results = await searchJobs(keyword, location, salary);
        res.render("index", { jobs: results, error: null });
    } catch (error) {
        res.render("index", { jobs: [], error: "Error retrieving jobs: " + error.message });
    }
});

async function searchJobs(keyword, location, salary) {
    const indeedURL = `${config.jobAPIs.indeed.baseURL}?q=${encodeURIComponent(keyword)}&l=${encodeURIComponent(location)}&salary=${encodeURIComponent(salary)}&publisher=${config.jobAPIs.indeed.params.publisher}&format=json&v=2`;
    
    const response = await axios.get(indeedURL);
    return response.data.results; // Adjust based on the API response structure
}

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
