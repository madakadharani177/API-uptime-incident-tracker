const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');

// GET all incidents (with service info)
router.get('/', async (req, res) => {
  try {
    const incidents = await Incident.find()
      .populate('serviceId', 'name url status')
      .sort({ createdAt: -1 });
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create a new incident
router.post('/', async (req, res) => {
  try {
    const { serviceId, title, description, severity } = req.body;
    const incident = new Incident({ serviceId, title, description, severity });
    const saved = await incident.save();
    const populated = await saved.populate('serviceId', 'name url status');
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH update incident status
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const updateData = { status };
    if (status === 'Resolved') {
      updateData.resolvedAt = new Date();
    }
    const updated = await Incident.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    }).populate('serviceId', 'name url status');

    if (!updated) return res.status(404).json({ message: 'Incident not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;