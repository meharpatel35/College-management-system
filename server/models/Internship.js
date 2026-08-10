const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  role: { type: String, required: true },
  duration: { type: String, required: true },
  stipend: { type: String, required: true },
  deadline: { type: Date, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ['Active', 'Closed'], default: 'Active' }
}, { timestamps: true });

module.exports = mongoose.model('Internship', internshipSchema);
