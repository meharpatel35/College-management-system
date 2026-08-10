const Student = require('../models/Student');
const Faculty = require('../models/Faculty');
const Department = require('../models/Department');
const Course = require('../models/Course');
const Admission = require('../models/Admission');
const User = require('../models/User');
const PlacementDrive = require('../models/PlacementDrive');
const Event = require('../models/Event');
const Notice = require('../models/Notice');

// @desc    Get real-time aggregate dashboard statistics directly from MongoDB
// @route   GET /api/dashboard/statistics
// @access  Private (Admin/Faculty)
const getStatistics = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalFaculty = await Faculty.countDocuments();
    const totalDepartments = await Department.countDocuments();
    const totalCourses = await Course.countDocuments();
    const totalPlacements = await PlacementDrive.countDocuments();

    const pendingAdmissions = await Admission.countDocuments({ status: 'Pending' });
    const approvedAdmissions = await Admission.countDocuments({ status: 'Approved' });
    const rejectedAdmissions = await Admission.countDocuments({ status: 'Rejected' });
    const totalAdmissions = await Admission.countDocuments();

    const activeUsers = await User.countDocuments({ isActive: true });
    const upcomingEventsCount = await Event.countDocuments({ date: { $gte: new Date() } });

    // Recent items
    const recentAdmissions = await Admission.find().sort({ createdAt: -1 }).limit(5);
    const recentStudents = await Student.find().sort({ createdAt: -1 }).limit(5);
    const recentFaculty = await Faculty.find().sort({ createdAt: -1 }).limit(5);
    const upcomingEvents = await Event.find({ date: { $gte: new Date() } }).sort({ date: 1 }).limit(5);
    const latestNotices = await Notice.find({ isPublished: true }).sort({ createdAt: -1 }).limit(5);

    res.status(200).json({
      success: true,
      statistics: {
        totalStudents,
        totalFaculty,
        totalDepartments,
        totalCourses,
        totalPlacements,
        totalAdmissions,
        pendingAdmissions,
        approvedAdmissions,
        rejectedAdmissions,
        activeUsers,
        upcomingEventsCount
      },
      recentData: {
        recentAdmissions,
        recentStudents,
        recentFaculty,
        upcomingEvents,
        latestNotices
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getStatistics };
