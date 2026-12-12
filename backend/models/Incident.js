const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
  {
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    severity: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Investigating', 'Identified', 'Monitoring', 'Resolved'],
      default: 'Investigating',
    },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Incident', incidentSchema);
