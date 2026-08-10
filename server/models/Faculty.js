const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  designation: { type: String, required: true },
  department: { type: String, required: true },
  qualification: { type: String, required: true },
  graduationDetails: { type: String, required: true },
  experience: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  emailAddress: { type: String, required: true, lowercase: true, trim: true },
  officeLocation: { type: String, required: true },
  specialization: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Faculty', facultySchema);
