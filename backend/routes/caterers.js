const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const Caterer = require('../middleware/catererModel');

function validateCaterer(body) {
  const errors = [];
  const { name, location, pricePerPlate, cuisines, rating, phone, whatsapp, description } = body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('name is required and must be at least 2 characters');
  }
  if (!location || typeof location !== 'string' || location.trim().length === 0) {
    errors.push('location is required');
  }
  if (pricePerPlate === undefined || pricePerPlate === null || pricePerPlate === '' || isNaN(Number(pricePerPlate)) || Number(pricePerPlate) < 0) {
    errors.push('pricePerPlate must be a non-negative number');
  }
  if (!cuisines || !Array.isArray(cuisines) || cuisines.filter(Boolean).length === 0) {
    errors.push('cuisines must be a non-empty array');
  }
  const r = Number(rating);
  if (rating === undefined || rating === null || rating === '' || isNaN(r) || r < 0 || r > 5) {
    errors.push('rating must be a number between 0 and 5');
  }
  if (!phone || typeof phone !== 'string' || !/^\d{10}$/.test(phone.trim())) {
    errors.push('phone must be a valid 10-digit Indian mobile number');
  }
  if (!whatsapp || typeof whatsapp !== 'string' || !/^\d{10}$/.test(whatsapp.trim())) {
    errors.push('whatsapp must be a valid 10-digit Indian mobile number');
  }
  if (!description || typeof description !== 'string' || description.trim().length < 10) {
    errors.push('description is required and must be at least 10 characters');
  } else if (description.trim().length > 600) {
    errors.push('description must be 600 characters or less');
  }

  return errors;
}

// GET /api/caterers
router.get('/', async (req, res) => {
  try {
    const caterers = await Caterer.find().select('-_id').sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: caterers.length, data: caterers });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to load caterers', error: err.message });
  }
});

// GET /api/caterers/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const caterer = await Caterer.findOne({ id }).select('-_id').lean();
    if (!caterer) {
      return res.status(404).json({ success: false, message: 'Caterer not found' });
    }
    res.json({ success: true, data: caterer });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// POST /api/caterers
router.post('/', async (req, res) => {
  try {
    const errors = validateCaterer(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors });
    }

    const { name, location, pricePerPlate, cuisines, rating, phone, whatsapp, description } = req.body;

    const newCaterer = await Caterer.create({
      id: 'cat-' + uuidv4().split('-')[0],
      name: name.trim(),
      location: location.trim(),
      pricePerPlate: Number(pricePerPlate),
      cuisines: cuisines.map((c) => String(c).trim()).filter(Boolean),
      rating: Number(rating),
      phone: phone.trim(),
      whatsapp: whatsapp.trim(),
      description: description.trim(),
    });

    console.log('Added caterer: "' + newCaterer.name + '" (' + newCaterer.id + ')');
    res.status(201).json({ success: true, data: newCaterer });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to add caterer', error: err.message });
  }
});

module.exports = router;
