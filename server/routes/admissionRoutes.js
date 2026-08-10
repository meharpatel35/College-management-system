const express = require('express');
const router = express.Router();
const { submitAdmission, getAdmissions, approveAdmission, rejectAdmission } = require('../controllers/admissionController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', submitAdmission);
router.get('/', protect, authorize('admin'), getAdmissions);
router.patch('/:id/approve', protect, authorize('admin'), approveAdmission);
router.patch('/:id/reject', protect, authorize('admin'), rejectAdmission);

module.exports = router;
