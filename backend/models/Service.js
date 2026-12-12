const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    category: { type: String, default: 'API' },
    status: {
      type: String,
      enum: ['Operational', 'Degraded', 'Down'],
      default: 'Operational',
    },
    responseTime: { type: Number, default: 0 },
    uptimePercentage: { type: Number, default: 100 },
    lastChecked: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
