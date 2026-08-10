const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  courseCode: { type: String, required: true, unique: true, uppercase: true, trim: true },
  courseName: { type: String, required: true, trim: true },
  level: { type: String, enum: ['Engineering', 'Postgraduate'], required: true },
  branch: { type: String, required: true },
  duration: { type: String, required: true },
  eligibility: { type: String, required: true },
  intake: { type: Number, required: true },
  description: { type: String },
  careerOpportunities: { type: String },
  totalFeePerYear: { type: Number, default: 75000 }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
