const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  studentName: { type: String, required: true },
  enrollmentNumber: { type: String, required: true },
  course: { type: String, required: true },
  branch: { type: String, required: true },
  academicYear: { type: String, required: true },
  totalFee: { type: Number, required: true },
  paidAmount: { type: Number, default: 0 },
  pendingAmount: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  paymentStatus: { type: String, enum: ['Paid', 'Pending', 'Partial'], default: 'Pending' },
  paymentHistory: [{
    amount: Number,
    paymentDate: { type: Date, default: Date.now },
    paymentMode: String,
    transactionId: String,
    receiptNo: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Fee', feeSchema);
