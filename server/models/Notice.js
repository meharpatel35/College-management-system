const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true }, // Academic, Examination, Admission, General, Placement
  targetAudience: { type: String, enum: ['All', 'Students', 'Faculty'], default: 'All' },
  content: { type: String, required: true },
  isPublished: { type: Boolean, default: true },
  publishedBy: { type: String, default: 'Admin Office' },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Notice', noticeSchema);
