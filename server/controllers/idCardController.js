const Student = require('../models/Student');
const IDCard = require('../models/IDCard');

// @desc    Get or generate student ID card metadata & QR payload
// @route   GET /api/id-cards/:studentId
// @access  Private
const getStudentIDCard = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id || req.params.studentId);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student record not found' });
    }

    let card = await IDCard.findOne({ studentId: student._id });

    // Payload embedded inside QR code
    const qrDataPayload = JSON.stringify({
      institution: 'Chanakya Institute of Technology',
      studentName: student.fullName,
      enrollmentNumber: student.enrollmentNumber,
      course: student.course,
      branch: student.branch,
      validUntil: student.courseValidity || '2028',
      verifyUrl: `${process.env.CLIENT_URL || 'http://localhost:5173'}/verify-id/${student.enrollmentNumber}`
    });

    if (!card) {
      card = await IDCard.create({
        studentId: student._id,
        enrollmentNumber: student.enrollmentNumber,
        validUntil: student.courseValidity || '2028',
        qrData: qrDataPayload,
        cardStatus: 'Active'
      });
    } else {
      card.qrData = qrDataPayload;
      await card.save();
    }

    res.status(200).json({
      success: true,
      data: {
        idCard: card,
        student: {
          _id: student._id,
          fullName: student.fullName,
          enrollmentNumber: student.enrollmentNumber,
          course: student.course,
          branch: student.branch,
          mobileNumber: student.mobileNumber,
          email: student.email,
          gender: student.gender,
          dateOfBirth: student.dateOfBirth,
          admissionDate: student.admissionDate,
          courseValidity: student.courseValidity,
          permanentAddress: student.permanentAddress,
          parentName: student.parentName,
          bloodGroup: student.bloodGroup
        }
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getStudentIDCard };
