const express = require('express');
const router = express.Router();
const { markAttendance, getAttendance, getStudentAttendance } = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', authorize('admin', 'faculty'), markAttendance);
router.get('/', authorize('admin', 'faculty'), getAttendance);
router.get('/my-attendance', authorize('student'), getStudentAttendance);

module.exports = router;
