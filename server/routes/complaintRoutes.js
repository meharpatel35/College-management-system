const express = require('express');
const router = express.Router();
const { submitComplaint, getComplaints, updateComplaint, getStudentComplaints } = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', authorize('student'), submitComplaint);
router.get('/', authorize('admin'), getComplaints);
router.put('/:id', authorize('admin'), updateComplaint);
router.get('/my-complaints', authorize('student'), getStudentComplaints);

module.exports = router;
