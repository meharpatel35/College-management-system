const express = require('express');
const router = express.Router();
const { getFees, upsertFee, recordPayment, getStudentFee } = require('../controllers/feeController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', authorize('admin'), getFees);
router.post('/', authorize('admin'), upsertFee);
router.post('/:id/payment', recordPayment);
router.get('/my-fee', authorize('student'), getStudentFee);

module.exports = router;
