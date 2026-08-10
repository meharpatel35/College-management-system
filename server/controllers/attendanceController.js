const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

// Mark or update batch attendance (Faculty/Admin)
const markAttendance = async (req, res) => {
  try {
    const { course, branch, subject, date, attendanceRecords } = req.body;

    if (!course || !branch || !subject || !date || !Array.isArray(attendanceRecords)) {
      return res.status(400).json({ success: false, message: 'Please provide course, branch, subject, date, and student attendance list' });
    }

    const markedBy = req.user ? req.user.fullName : 'Faculty';
    const parsedDate = new Date(date);
    parsedDate.setHours(0, 0, 0, 0);

    const operations = attendanceRecords.map(rec => ({
      updateOne: {
        filter: { studentId: rec.studentId, subject, date: parsedDate },
        update: {
          $set: {
            studentId: rec.studentId,
            studentName: rec.studentName,
            enrollmentNumber: rec.enrollmentNumber,
            course,
            branch,
            subject,
            date: parsedDate,
            status: rec.status,
            markedBy
          }
        },
        upsert: true
      }
    }));

    await Attendance.bulkWrite(operations);

    res.status(200).json({
      success: true,
      message: `Attendance marked successfully for ${attendanceRecords.length} students`
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get attendance records (Filter by branch, subject, date, studentId)
const getAttendance = async (req, res) => {
  try {
    const { branch, course, subject, date, studentId } = req.query;
    let query = {};

    if (branch) query.branch = branch;
    if (course) query.course = course;
    if (subject) query.subject = subject;
    if (studentId) query.studentId = studentId;

    if (date) {
      const targetDate = new Date(date);
      targetDate.setHours(0, 0, 0, 0);
      const nextDate = new Date(targetDate);
      nextDate.setDate(nextDate.getDate() + 1);
      query.date = { $gte: targetDate, $lt: nextDate };
    }

    const records = await Attendance.find(query).sort({ date: -1 });

    res.status(200).json({ success: true, count: records.length, data: records });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get logged-in student's attendance summary
const getStudentAttendance = async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.user.email });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student record not found' });
    }

    const records = await Attendance.find({ studentId: student._id }).sort({ date: -1 });

    const totalClasses = records.length;
    const presentClasses = records.filter(r => r.status === 'Present').length;
    const percentage = totalClasses > 0 ? ((presentClasses / totalClasses) * 100).toFixed(1) : '100.0';

    res.status(200).json({
      success: true,
      summary: {
        totalClasses,
        presentClasses,
        absentClasses: totalClasses - presentClasses,
        percentage
      },
      records
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  markAttendance,
  getAttendance,
  getStudentAttendance
};
