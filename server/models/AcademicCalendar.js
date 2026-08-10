const mongoose = require('mongoose');

const academicCalendarSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  eventType: { type: String, enum: ['Exam', 'Holiday', 'Admission', 'Semester Start', 'Event', 'Other'], required: true },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('AcademicCalendar', academicCalendarSchema);
