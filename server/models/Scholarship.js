const mongoose = require('mongoose');

const scholarshipSchema = new mongoose.Schema({
  scholarshipName: { type: String, required: true },
  provider: { type: String, required: true },
  amount: { type: Number, required: true },
  eligibility: { type: String, required: true },
  deadline: { type: Date, required: true },
  status: { type: String, enum: ['Active', 'Closed'], default: 'Active' }
}, { timestamps: true });

module.exports = mongoose.model('Scholarship', scholarshipSchema);
