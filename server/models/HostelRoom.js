const mongoose = require('mongoose');

const hostelRoomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  blockName: { type: String, required: true },
  capacity: { type: Number, required: true, default: 2 },
  occupied: { type: Number, default: 0 },
  feePerSemester: { type: Number, required: true },
  status: { type: String, enum: ['Available', 'Full', 'Maintenance'], default: 'Available' }
}, { timestamps: true });

module.exports = mongoose.model('HostelRoom', hostelRoomSchema);
