// const express = require('express');
// const { exec } = require('child_process');
// const bodyParser = require('body-parser');
// const app = express();

// app.use(bodyParser.urlencoded({ extended: true }));

// app.get('/', (req, res) => {
//     res.send(`
//         <form method="POST" action="/scrape">
//             Job Role: <input type="text" name="job_role"><br>
//             Location: <input type="text" name="location"><br>
//             Company Name: <input type="text" name="company_name"><br>
//             <input type="submit" value="Scrape Jobs">
//         </form>
//     `);
// });

// app.post('/scrape', (req, res) => {
//     const jobRole = req.body.job_role || 'data-science';
//     const location = req.body.location || 'India';
//     const companyName = req.body.company_name || '';
    
//     // Wrap the entire path in quotes
//     const command = `python "C:\\SSGMCE HUB\\Carrer Portal\\job_scraper\\backend\\naukri_scraper.py" "${jobRole}" "${location}" "${companyName}"`;
    
//     exec(command, (error, stdout, stderr) => {
//         if (error) {
//             console.error(`exec error: ${error}`);
//             return res.status(500).send('Error occurred while scraping.');
//         }
//         res.send('Scraping completed. Check the CSV file for results.');
//     });
// });

// app.listen(4000, () => {
//     console.log('Server is running at http://localhost:4000');
// });



// server.js - Backend Server
const express = require('express');
const { exec } = require('child_process');
const path = require('path');

const app = express();
const PORT = 4000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'views')));

// Route to render the HTML form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Route to handle job search requests
app.post('/search', (req, res) => {
    const { title, location, experience } = req.body;

    // Wrap the path to the Python script in quotes
    const pythonScriptPath = `"${path.join(__dirname, 'job_scraper.py')}"`;

    // Execute the Python scraper with form input, wrapping arguments in quotes
    exec(`python ${pythonScriptPath} "${title}" "${location}" "${experience}"`, (error, stdout, stderr) => {
        if (error) {
            console.error(`exec error: ${error.message}`);
            return res.status(500).send("Error occurred during scraping.");
        }

        // Parse the output data from the Python script
        const results = JSON.parse(stdout);
        res.render('results', { jobs: results }); // Pass the results to results.html
    });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
