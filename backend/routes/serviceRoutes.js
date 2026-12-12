const express = require('express');
const router = express.Router();
const Service = require('../models/Service');

// GET all services
router.get('/', async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST add a new service
router.post('/', async (req, res) => {
  try {
    const { name, url, category } = req.body;
    const service = new Service({ name, url, category });
    const saved = await service.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST check live health of a service
router.post('/:id/check', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });

    const start = Date.now();
    let status = 'Operational';
    let responseTime = 0;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const response = await fetch(service.url, { signal: controller.signal });
      clearTimeout(timeout);
      responseTime = Date.now() - start;

      if (!response.ok) {
        status = response.status >= 500 ? 'Down' : 'Degraded';
      } else if (responseTime > 1500) {
        status = 'Degraded';
      }
    } catch {
      responseTime = Date.now() - start;
      status = 'Down';
    }

    service.status = status;
    service.responseTime = responseTime;
    service.lastChecked = new Date();
    const updated = await service.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE a service
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
