const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const crypto = require('crypto');
const Url = require('./models/Url'); // Import the URL schema model

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // built-in body parser

// MongoDB connection string
const mongoURI = 'mongodb://localhost:27017/urlshortenerdb';

// Connect to MongoDB
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Helper function to generate a random 6-character short code
function generateShortCode() {
  return crypto.randomBytes(3).toString('hex');
}

// POST /api/shorten - accepts long URL and returns short URL
app.post('/api/shorten', async (req, res) => {
  const { originalUrl } = req.body;

  // Basic URL validation
  try {
    new URL(originalUrl);
  } catch (_) {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  try {
    // Check if URL already shortened
    let urlDoc = await Url.findOne({ originalUrl });
    if (urlDoc) {
      return res.json({ shortUrl: `http://localhost:${PORT}/${urlDoc.shortCode}` });
    }

    // Generate unique short code
    let shortCode;
    let exists = true;
    while (exists) {
      shortCode = generateShortCode();
      const existing = await Url.findOne({ shortCode });
      if (!existing) exists = false;
    }

    // Save new URL document
    urlDoc = new Url({ originalUrl, shortCode });
    await urlDoc.save();

    res.json({ shortUrl: `http://localhost:${PORT}/${shortCode}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /:shortCode - redirect to original URL
app.get('/:shortCode', async (req, res) => {
  const { shortCode } = req.params;

  try {
    const urlDoc = await Url.findOne({ shortCode });

    if (urlDoc) {
      urlDoc.visitCount += 1;
      await urlDoc.save();
      // Redirect to the original long URL
      return res.redirect(urlDoc.originalUrl);
    } else {
      return res.status(404).send('URL not found');
    }
  } catch (err) {
    console.error(err);
    return res.status(500).send('Server error');
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
