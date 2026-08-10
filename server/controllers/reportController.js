const Student = require('../models/Student');
const Faculty = require('../models/Faculty');
const Admission = require('../models/Admission');
const Course = require('../models/Course');
const Attendance = require('../models/Attendance');
const Fee = require('../models/Fee');
const PlacementDrive = require('../models/PlacementDrive');

// @desc    Generate consolidated report data from MongoDB
// @route   GET /api/reports/data
// @access  Private (Admin)
const getReportData = async (req, res) => {
  try {
    const { reportType } = req.query;

    let reportPayload = {};

    switch (reportType) {
      case 'students':
        reportPayload = await Student.find().sort({ enrollmentNumber: 1 });
        break;
      case 'faculty':
        reportPayload = await Faculty.find().sort({ department: 1, fullName: 1 });
        break;
      case 'admissions':
        reportPayload = await Admission.find().sort({ createdAt: -1 });
        break;
      case 'courses':
        reportPayload = await Course.find().sort({ level: 1, courseCode: 1 });
        break;
      case 'attendance':
        reportPayload = await Attendance.find().sort({ date: -1 }).limit(200);
        break;
      case 'fees':
        reportPayload = await Fee.find().sort({ pendingAmount: -1 });
        break;
      case 'placements':
        reportPayload = await PlacementDrive.find().sort({ driveDate: -1 });
        break;
      default:
        reportPayload = {
          totalStudents: await Student.countDocuments(),
          totalFaculty: await Faculty.countDocuments(),
          totalAdmissions: await Admission.countDocuments(),
          totalCourses: await Course.countDocuments()
        };
    }

    res.status(200).json({
      success: true,
      type: reportType || 'summary',
      generatedAt: new Date(),
      data: reportPayload
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getReportData };
