const express = require('express');
const router = express.Router();
const { getStatistics } = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/statistics', protect, authorize('admin', 'faculty'), getStatistics);

module.exports = router;
