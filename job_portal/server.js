
// Import necessary modules
const express = require("express");
const { scrapeStaticSites } = require("./scraper/staticScraper");
const { scrapeDynamicSites } = require("./scraper/dynamicScraper");
const bodyParser = require("body-parser");

// Initialize the app and set the port
const app = express();
const PORT = 3000;

// Middleware to parse request bodies
app.use(bodyParser.urlencoded({ extended: true }));

// Set view engine to EJS
app.set("view engine", "ejs");

// Define the route for rendering the search page
app.get("/", (req, res) => {
  res.render("index", { jobs: [], error: null });
});

// Define the search route
app.post("/search", async (req, res) => {
  const keyword = req.body.keyword;
  try {
    const staticJobs = await scrapeStaticSites(keyword);
    const dynamicJobs = await scrapeDynamicSites(keyword);
    const jobs = [...staticJobs, ...dynamicJobs];
    res.render("index", { jobs, error: null });
  } catch (error) {
    res.render("index", { jobs: null, error: "Error retrieving jobs: " + error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
