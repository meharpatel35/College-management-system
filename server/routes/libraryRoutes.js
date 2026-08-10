const express = require('express');
const router = express.Router();
const { getBooks, addBook, updateBook, deleteBook } = require('../controllers/libraryController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getBooks);
router.post('/', protect, authorize('admin'), addBook);
router.put('/:id', protect, authorize('admin'), updateBook);
router.delete('/:id', protect, authorize('admin'), deleteBook);

module.exports = router;
