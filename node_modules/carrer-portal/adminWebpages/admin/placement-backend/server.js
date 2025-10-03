const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3004;

// Middleware
app.use(cors());
app.use(bodyParser.json());

let placementDataStore = []; // In-memory array for simplicity

// POST endpoint to receive form data
app.post('/api/placement', (req, res) => {
  const formData = req.body;

  // Add to store
  placementDataStore.push(formData);

  res.status(200).json({ message: 'Data received successfully', data: formData });
});

// GET endpoint to retrieve submitted entries
app.get('/api/placement', (req, res) => {
  res.json({ entries: placementDataStore });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
