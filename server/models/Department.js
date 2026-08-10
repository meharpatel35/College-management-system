const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  deptCode: { type: String, required: true, unique: true, uppercase: true, trim: true },
  deptName: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  headOfDepartment: { type: String, required: true },
  contactEmail: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Department', departmentSchema);
