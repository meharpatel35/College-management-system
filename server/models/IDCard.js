const mongoose = require('mongoose');

const idCardSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  enrollmentNumber: { type: String, required: true, unique: true },
  issueDate: { type: Date, default: Date.now },
  validUntil: { type: String, required: true },
  qrData: { type: String, required: true },
  cardStatus: { type: String, enum: ['Active', 'Expired', 'Revoked'], default: 'Active' }
}, { timestamps: true });

module.exports = mongoose.model('IDCard', idCardSchema);
