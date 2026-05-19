require('dotenv').config({ quiet: true });

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const catererRoutes = require('./routes/caterers');

const app = express();
const PORT = process.env.PORT || 5000;

// Open CORS - works with any frontend origin.
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/caterers', catererRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Catering Platform API is running',
    storage: 'MongoDB',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} not found` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, message: 'Internal server error', error: err.message });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`\nServer running on http://localhost:${PORT}`);
      console.log('Storage: MongoDB');
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log(`Caterers: http://localhost:${PORT}/api/caterers\n`);
    });
  })
  .catch(() => {
    process.exit(1);
  });
