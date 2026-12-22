const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  company: { type: String, required: [true, 'Company is required'], trim: true },
  role: { type: String, required: [true, 'Role is required'], trim: true },
  status: {
    type: String,
    enum: ['applied', 'assessment', 'interview', 'offer', 'rejected'],
    default: 'applied'
  },
  appliedDate: { type: Date, default: Date.now },
  deadline: Date,
  notes: { type: String, maxlength: 500 }
}, { timestamps: true });

module.exports = mongoose.model('Application', schema);