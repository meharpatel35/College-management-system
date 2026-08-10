const Student = require('../models/Student');
const User = require('../models/User');
const { generateEnrollmentNumber } = require('../utils/enrollmentGenerator');

// @desc    Get all students (with search & branch filter)
// @route   GET /api/students
// @access  Private (Admin/Faculty)
const getStudents = async (req, res) => {
  try {
    const { search, branch, course, status } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { enrollmentNumber: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { mobileNumber: { $regex: search, $options: 'i' } }
      ];
    }

    if (branch) query.branch = branch;
    if (course) query.course = course;
    if (status) query.status = status;

    const students = await Student.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single student by ID
// @route   GET /api/students/:id
// @access  Private
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student record not found' });
    }
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add new student (Admin)
// @route   POST /api/students
// @access  Private (Admin)
const createStudent = async (req, res) => {
  try {
    const {
      fullName, gender, dateOfBirth, course, branch,
      courseValidity, permanentAddress, mobileNumber, email,
      parentName, parentMobileNumber, parentEmail, aadhaarNumber, bloodGroup
    } = req.body;

    // Check duplicate email or phone
    const existingStudent = await Student.findOne({
      $or: [{ email: email.toLowerCase().trim() }, { mobileNumber: mobileNumber.trim() }]
    });

    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'A student with this email or mobile number already exists'
      });
    }

    // Auto-generate unique enrollment number
    const enrollmentNumber = await generateEnrollmentNumber(branch, course);

    // Create User login account for student
    let user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      user = await User.create({
        fullName,
        email: email.toLowerCase().trim(),
        phone: mobileNumber.trim(),
        password: 'Student@123456', // default password
        role: 'student'
      });
    }

    const student = await Student.create({
      fullName,
      gender,
      dateOfBirth,
      enrollmentNumber,
      course,
      branch,
      admissionDate: new Date(),
      courseValidity: courseValidity || `${new Date().getFullYear()} - ${new Date().getFullYear() + 4}`,
      permanentAddress,
      mobileNumber,
      email: email.toLowerCase().trim(),
      parentName,
      parentMobileNumber,
      parentEmail,
      aadhaarNumber,
      bloodGroup,
      status: 'Approved',
      userId: user._id
    });

    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: student
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update student (Admin)
// @route   PUT /api/students/:id
// @access  Private (Admin)
const updateStudent = async (req, res) => {
  try {
    let student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student record not found' });
    }

    student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    // Sync User object if email or phone updated
    if (student.userId) {
      await User.findByIdAndUpdate(student.userId, {
        fullName: student.fullName,
        phone: student.mobileNumber
      });
    }

    res.status(200).json({
      success: true,
      message: 'Student record updated successfully',
      data: student
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete student (Admin)
// @route   DELETE /api/students/:id
// @access  Private (Admin)
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student record not found' });
    }

    // Delete associated user account if exists
    if (student.userId) {
      await User.findByIdAndDelete(student.userId);
    }

    await Student.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: `Student '${student.fullName}' (${student.enrollmentNumber}) permanently deleted`
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
