const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true }, // Technical, Cultural, Sports, Workshop, Seminar
  date: { type: Date, required: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  organizer: { type: String, required: true },
  isPublished: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
