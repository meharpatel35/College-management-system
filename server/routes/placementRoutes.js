const express = require('express');
const router = express.Router();
const { getDrives, addDrive, updateDrive, deleteDrive } = require('../controllers/placementController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getDrives);
router.post('/', protect, authorize('admin'), addDrive);
router.put('/:id', protect, authorize('admin'), updateDrive);
router.delete('/:id', protect, authorize('admin'), deleteDrive);

module.exports = router;
