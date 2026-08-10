const Complaint = require('../models/Complaint');
const Student = require('../models/Student');

// @desc    Submit new complaint (Student)
// @route   POST /api/complaints
// @access  Private (Student)
const submitComplaint = async (req, res) => {
  try {
    const { category, title, description } = req.body;

    const student = await Student.findOne({ email: req.user.email });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student record not found' });
    }

    const complaint = await Complaint.create({
      studentId: student._id,
      studentName: student.fullName,
      enrollmentNumber: student.enrollmentNumber,
      category,
      title,
      description,
      status: 'Pending'
    });

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully. Admin will review soon.',
      data: complaint
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all complaints (Admin)
// @route   GET /api/complaints
// @access  Private (Admin)
const getComplaints = async (req, res) => {
  try {
    const { status, category, search } = req.query;
    let query = {};

    if (status) query.status = status;
    if (category) query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { studentName: { $regex: search, $options: 'i' } },
        { enrollmentNumber: { $regex: search, $options: 'i' } }
      ];
    }

    const complaints = await Complaint.find(query).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: complaints.length, data: complaints });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update complaint status & response (Admin)
// @route   PUT /api/complaints/:id
// @access  Private (Admin)
const updateComplaint = async (req, res) => {
  try {
    const { status, adminResponse } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    if (status) complaint.status = status;
    if (adminResponse !== undefined) complaint.adminResponse = adminResponse;

    await complaint.save();

    res.status(200).json({
      success: true,
      message: 'Complaint status updated successfully',
      data: complaint
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get logged-in student complaints
// @route   GET /api/complaints/my-complaints
// @access  Private (Student)
const getStudentComplaints = async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.user.email });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student record not found' });
    }

    const complaints = await Complaint.find({ studentId: student._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: complaints.length, data: complaints });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  submitComplaint,
  getComplaints,
  updateComplaint,
  getStudentComplaints
};
