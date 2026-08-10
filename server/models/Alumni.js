const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
  name: { type: String, required: true },
  batchYear: { type: String, required: true },
  branch: { type: String, required: true },
  currentCompany: { type: String, required: true },
  designation: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Alumni', alumniSchema);
