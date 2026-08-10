const express = require('express');
const router = express.Router();
const { getRoutes, addRoute, updateRoute, deleteRoute } = require('../controllers/transportController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getRoutes);
router.post('/', protect, authorize('admin'), addRoute);
router.put('/:id', protect, authorize('admin'), updateRoute);
router.delete('/:id', protect, authorize('admin'), deleteRoute);

module.exports = router;
