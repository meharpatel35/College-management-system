const Admission = require('../models/Admission');
const Student = require('../models/Student');
const User = require('../models/User');
const { generateEnrollmentNumber, generateApplicationId } = require('../utils/enrollmentGenerator');

// @desc    Submit public/online admission application
// @route   POST /api/admissions
// @access  Public
const submitAdmission = async (req, res) => {
  try {
    const {
      fullName, gender, dateOfBirth, course, branch,
      courseValidity, permanentAddress, mobileNumber, studentEmail,
      parentName, parentMobileNumber, parentEmail, aadhaarNumber, bloodGroup
    } = req.body;

    // Check duplicate admission application by email or phone
    const existing = await Admission.findOne({
      $or: [
        { studentEmail: studentEmail.toLowerCase().trim() },
        { mobileNumber: mobileNumber.trim() }
      ],
      status: { $in: ['Pending', 'Approved'] }
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'An active admission application or student record already exists for this email or phone number.'
      });
    }

    const applicationId = generateApplicationId();

    const admission = await Admission.create({
      applicationId,
      fullName,
      gender,
      dateOfBirth,
      course,
      branch,
      admissionDate: new Date(),
      courseValidity: courseValidity || `${new Date().getFullYear()} - ${new Date().getFullYear() + 4}`,
      permanentAddress,
      mobileNumber,
      studentEmail: studentEmail.toLowerCase().trim(),
      parentName,
      parentMobileNumber,
      parentEmail,
      aadhaarNumber,
      bloodGroup,
      status: 'Pending'
    });

    res.status(201).json({
      success: true,
      message: 'Admission application submitted successfully!',
      data: admission
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all admissions (Admin)
// @route   GET /api/admissions
// @access  Private (Admin)
const getAdmissions = async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = {};

    if (status) query.status = status;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { applicationId: { $regex: search, $options: 'i' } },
        { studentEmail: { $regex: search, $options: 'i' } },
        { mobileNumber: { $regex: search, $options: 'i' } }
      ];
    }

    const admissions = await Admission.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: admissions.length,
      data: admissions
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Approve admission (Admin)
// @route   PATCH /api/admissions/:id/approve
// @access  Private (Admin)
const approveAdmission = async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id);

    if (!admission) {
      return res.status(404).json({ success: false, message: 'Admission application not found' });
    }

    if (admission.status === 'Approved') {
      return res.status(400).json({ success: false, message: 'Admission is already approved' });
    }

    // Generate unique enrollment number
    const enrollmentNumber = await generateEnrollmentNumber(admission.branch, admission.course);

    // Create user account if doesn't exist
    let user = await User.findOne({ email: admission.studentEmail });
    if (!user) {
      user = await User.create({
        fullName: admission.fullName,
        email: admission.studentEmail,
        phone: admission.mobileNumber,
        password: 'Student@123456',
        role: 'student'
      });
    }

    // Create Official Student Record
    const student = await Student.create({
      fullName: admission.fullName,
      gender: admission.gender,
      dateOfBirth: admission.dateOfBirth,
      enrollmentNumber,
      course: admission.course,
      branch: admission.branch,
      admissionDate: admission.admissionDate || new Date(),
      courseValidity: admission.courseValidity,
      permanentAddress: admission.permanentAddress,
      mobileNumber: admission.mobileNumber,
      email: admission.studentEmail,
      parentName: admission.parentName,
      parentMobileNumber: admission.parentMobileNumber,
      parentEmail: admission.parentEmail,
      aadhaarNumber: admission.aadhaarNumber,
      bloodGroup: admission.bloodGroup,
      status: 'Approved',
      userId: user._id
    });

    // Update Admission status in DB
    admission.status = 'Approved';
    admission.enrollmentNumber = enrollmentNumber;
    await admission.save();

    res.status(200).json({
      success: true,
      message: `Admission approved! Student assigned Enrollment No: ${enrollmentNumber}`,
      data: {
        admission,
        student
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Reject admission (Admin)
// @route   PATCH /api/admissions/:id/reject
// @access  Private (Admin)
const rejectAdmission = async (req, res) => {
  try {
    const { rejectionReason } = req.body;
    const admission = await Admission.findById(req.params.id);

    if (!admission) {
      return res.status(404).json({ success: false, message: 'Admission application not found' });
    }

    admission.status = 'Rejected';
    admission.rejectionReason = rejectionReason || 'Requirements not met';
    await admission.save();

    res.status(200).json({
      success: true,
      message: 'Admission application rejected',
      data: admission
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  submitAdmission,
  getAdmissions,
  approveAdmission,
  rejectAdmission
};
