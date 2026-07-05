const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_PATH = '/website';

// Serve static assets under /website/*
app.use(BASE_PATH + '/dist', express.static(path.join(__dirname, 'dist')));

// SPA fallback for any route under /website/*
app.get(`${BASE_PATH}/*`, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Optional: redirect root to /website/
app.get('/', (req, res) => {
  res.redirect(`${BASE_PATH}/`);
});

app.listen(PORT, () => {
  console.log(`LLE website running at http://localhost:${PORT}${BASE_PATH}/`);
});