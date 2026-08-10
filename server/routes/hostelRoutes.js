const express = require('express');
const router = express.Router();
const { getRooms, addRoom, updateRoom, deleteRoom } = require('../controllers/hostelController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getRooms);
router.post('/', protect, authorize('admin'), addRoom);
router.put('/:id', protect, authorize('admin'), updateRoom);
router.delete('/:id', protect, authorize('admin'), deleteRoom);

module.exports = router;
