const express = require('express');
const router = express.Router();
const { getStudentIDCard } = require('../controllers/idCardController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:studentId', protect, getStudentIDCard);

module.exports = router;
