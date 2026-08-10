const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
  applicationId: { type: String, required: true, unique: true },
  fullName: { type: String, required: true, trim: true },
  gender: { type: String, required: true, enum: ['Male', 'Female', 'Other'] },
  dateOfBirth: { type: Date, required: true },
  course: { type: String, required: true },
  branch: { type: String, required: true },
  admissionDate: { type: Date, default: Date.now },
  courseValidity: { type: String, required: true },
  permanentAddress: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  studentEmail: { type: String, required: true, lowercase: true, trim: true },
  parentName: { type: String, required: true },
  parentMobileNumber: { type: String, required: true },
  parentEmail: { type: String, lowercase: true, trim: true },
  aadhaarNumber: { type: String },
  bloodGroup: { type: String },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  rejectionReason: { type: String, default: '' },
  enrollmentNumber: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Admission', admissionSchema);
