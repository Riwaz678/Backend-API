const express = require('express');
const dotenv = require('dotenv');
const db = require('./config/db');

dotenv.config();

// Connect to database
db.connect();

const app = express();
app.use(express.json());

// Simple test route
app.get('/', (req, res) => {
  res.send('Server is running and DB is connected!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
