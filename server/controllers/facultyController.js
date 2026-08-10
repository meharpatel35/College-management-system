const Faculty = require('../models/Faculty');
const User = require('../models/User');

// @desc    Get all faculty members (with search & department filter)
// @route   GET /api/faculty
// @access  Public / Private
const getFaculty = async (req, res) => {
  try {
    const { search, department } = req.query;
    let query = {};

    if (department) query.department = department;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { department: { $regex: search, $options: 'i' } },
        { emailAddress: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } }
      ];
    }

    const facultyList = await Faculty.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: facultyList.length,
      data: facultyList
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single faculty member
// @route   GET /api/faculty/:id
// @access  Public / Private
const getFacultyById = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);
    if (!faculty) {
      return res.status(404).json({ success: false, message: 'Faculty member not found' });
    }
    res.status(200).json({ success: true, data: faculty });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add faculty member (Admin)
// @route   POST /api/faculty
// @access  Private (Admin)
const createFaculty = async (req, res) => {
  try {
    const {
      fullName, designation, department, qualification,
      graduationDetails, experience, phoneNumber, emailAddress,
      officeLocation, specialization
    } = req.body;

    const existing = await Faculty.findOne({ emailAddress: emailAddress.toLowerCase().trim() });
    if (existing) {
      return res.status(400).json({ success: false, message: 'A faculty member with this email address already exists' });
    }

    // Create user login account for faculty
    let user = await User.findOne({ email: emailAddress.toLowerCase().trim() });
    if (!user) {
      user = await User.create({
        fullName,
        email: emailAddress.toLowerCase().trim(),
        phone: phoneNumber.trim(),
        password: 'Faculty@123456',
        role: 'faculty'
      });
    }

    const faculty = await Faculty.create({
      fullName,
      designation,
      department,
      qualification,
      graduationDetails,
      experience,
      phoneNumber,
      emailAddress: emailAddress.toLowerCase().trim(),
      officeLocation,
      specialization,
      userId: user._id
    });

    res.status(201).json({
      success: true,
      message: 'Faculty member added successfully',
      data: faculty
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update faculty (Admin)
// @route   PUT /api/faculty/:id
// @access  Private (Admin)
const updateFaculty = async (req, res) => {
  try {
    let faculty = await Faculty.findById(req.params.id);
    if (!faculty) {
      return res.status(404).json({ success: false, message: 'Faculty member not found' });
    }

    faculty = await Faculty.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (faculty.userId) {
      await User.findByIdAndUpdate(faculty.userId, {
        fullName: faculty.fullName,
        phone: faculty.phoneNumber
      });
    }

    res.status(200).json({
      success: true,
      message: 'Faculty profile updated successfully',
      data: faculty
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete faculty (Admin)
// @route   DELETE /api/faculty/:id
// @access  Private (Admin)
const deleteFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);
    if (!faculty) {
      return res.status(404).json({ success: false, message: 'Faculty member not found' });
    }

    if (faculty.userId) {
      await User.findByIdAndDelete(faculty.userId);
    }

    await Faculty.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: `Faculty '${faculty.fullName}' permanently deleted from MongoDB`
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getFaculty,
  getFacultyById,
  createFaculty,
  updateFaculty,
  deleteFaculty
};
