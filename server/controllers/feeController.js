const Fee = require('../models/Fee');
const Student = require('../models/Student');

// @desc    Get all fee records (Admin)
// @route   GET /api/fees
// @access  Private (Admin)
const getFees = async (req, res) => {
  try {
    const { search, paymentStatus, branch } = req.query;
    let query = {};

    if (paymentStatus) query.paymentStatus = paymentStatus;
    if (branch) query.branch = branch;
    if (search) {
      query.$or = [
        { studentName: { $regex: search, $options: 'i' } },
        { enrollmentNumber: { $regex: search, $options: 'i' } }
      ];
    }

    const fees = await Fee.find(query).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: fees.length, data: fees });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create or update fee structure for student (Admin)
// @route   POST /api/fees
// @access  Private (Admin)
const upsertFee = async (req, res) => {
  try {
    const { studentId, academicYear, totalFee, paidAmount, dueDate } = req.body;

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    const calculatedPaid = Number(paidAmount) || 0;
    const calculatedTotal = Number(totalFee) || 75000;
    const pendingAmount = Math.max(0, calculatedTotal - calculatedPaid);

    let status = 'Pending';
    if (pendingAmount === 0) status = 'Paid';
    else if (calculatedPaid > 0) status = 'Partial';

    let feeRecord = await Fee.findOne({ studentId, academicYear: academicYear || '2024 - 2025' });

    if (feeRecord) {
      feeRecord.totalFee = calculatedTotal;
      feeRecord.paidAmount = calculatedPaid;
      feeRecord.pendingAmount = pendingAmount;
      feeRecord.paymentStatus = status;
      if (dueDate) feeRecord.dueDate = dueDate;
      await feeRecord.save();
    } else {
      feeRecord = await Fee.create({
        studentId: student._id,
        studentName: student.fullName,
        enrollmentNumber: student.enrollmentNumber,
        course: student.course,
        branch: student.branch,
        academicYear: academicYear || '2024 - 2025',
        totalFee: calculatedTotal,
        paidAmount: calculatedPaid,
        pendingAmount,
        dueDate: dueDate || new Date('2026-10-31'),
        paymentStatus: status
      });
    }

    res.status(200).json({
      success: true,
      message: 'Fee record saved successfully',
      data: feeRecord
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Record a new payment for student
// @route   POST /api/fees/:id/payment
// @access  Private (Admin/Student)
const recordPayment = async (req, res) => {
  try {
    const { amount, paymentMode, transactionId } = req.body;
    const feeRecord = await Fee.findById(req.params.id);

    if (!feeRecord) {
      return res.status(404).json({ success: false, message: 'Fee record not found' });
    }

    const paymentVal = Number(amount);
    if (isNaN(paymentVal) || paymentVal <= 0) {
      return res.status(400).json({ success: false, message: 'Please enter a valid payment amount' });
    }

    const receiptNo = `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    feeRecord.paidAmount += paymentVal;
    feeRecord.pendingAmount = Math.max(0, feeRecord.totalFee - feeRecord.paidAmount);

    if (feeRecord.pendingAmount === 0) {
      feeRecord.paymentStatus = 'Paid';
    } else {
      feeRecord.paymentStatus = 'Partial';
    }

    feeRecord.paymentHistory.push({
      amount: paymentVal,
      paymentDate: new Date(),
      paymentMode: paymentMode || 'Online Payment',
      transactionId: transactionId || `TXN${Date.now()}`,
      receiptNo
    });

    await feeRecord.save();

    res.status(200).json({
      success: true,
      message: `Payment of ₹${paymentVal.toLocaleString()} recorded successfully! Receipt: ${receiptNo}`,
      data: feeRecord
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get logged-in student's fee details
// @route   GET /api/fees/my-fee
// @access  Private (Student)
const getStudentFee = async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.user.email });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student record not found' });
    }

    let feeRecord = await Fee.findOne({ studentId: student._id });

    // Auto-create fee record if not exists yet
    if (!feeRecord) {
      feeRecord = await Fee.create({
        studentId: student._id,
        studentName: student.fullName,
        enrollmentNumber: student.enrollmentNumber,
        course: student.course,
        branch: student.branch,
        academicYear: '2024 - 2025',
        totalFee: 95000,
        paidAmount: 50000,
        pendingAmount: 45000,
        dueDate: new Date('2026-10-31'),
        paymentStatus: 'Partial'
      });
    }

    res.status(200).json({ success: true, data: feeRecord });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getFees,
  upsertFee,
  recordPayment,
  getStudentFee
};
