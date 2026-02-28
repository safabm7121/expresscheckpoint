const express = require('express');
const path = require('path');
const workingHours = require('./middleware/workingHours');

const app = express();
const port = 3006;

// Middleware
app.use(workingHours);
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});