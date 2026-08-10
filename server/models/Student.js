const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  gender: { type: String, required: true, enum: ['Male', 'Female', 'Other'] },
  dateOfBirth: { type: Date, required: true },
  enrollmentNumber: { type: String, required: true, unique: true },
  course: { type: String, required: true },
  branch: { type: String, required: true },
  admissionDate: { type: Date, default: Date.now },
  courseValidity: { type: String, required: true },
  permanentAddress: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  parentName: { type: String, required: true },
  parentMobileNumber: { type: String, required: true },
  parentEmail: { type: String, lowercase: true, trim: true },
  aadhaarNumber: { type: String },
  bloodGroup: { type: String },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Approved' },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
