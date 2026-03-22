require('dotenv').config();
const express = require('express');
const path    = require('path');

const app = express();
app.use(express.json());

// Serve static site files from this directory
app.use(express.static(__dirname));

// Route /api/* to serverless-style function handlers in api/
app.post('/api/chat', require('./api/chat'));
app.post('/api/generate-proposal', require('./api/generate-proposal'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n  Ekta Sinha site → http://localhost:${PORT}\n`);
});
