const mongoose = require('mongoose');

const placementDriveSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  jobRole: { type: String, required: true },
  packageOffered: { type: String, required: true }, // e.g. "12 LPA"
  eligibilityCriteria: { type: String, required: true },
  driveDate: { type: Date, required: true },
  location: { type: String, required: true },
  status: { type: String, enum: ['Upcoming', 'Ongoing', 'Completed'], default: 'Upcoming' },
  selectedStudentsCount: { type: Number, default: 0 },
  selectedStudents: [{
    studentName: String,
    enrollmentNumber: String,
    branch: String,
    package: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('PlacementDrive', placementDriveSchema);
