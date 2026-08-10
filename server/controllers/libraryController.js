const LibraryBook = require('../models/LibraryBook');

const getBooks = async (req, res) => {
  try {
    const { search, category } = req.query;
    let query = {};
    if (category) query.category = category;
    if (search) {
      query.$or = [
        { bookTitle: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { isbn: { $regex: search, $options: 'i' } }
      ];
    }
    const books = await LibraryBook.find(query).sort({ bookTitle: 1 });
    res.status(200).json({ success: true, count: books.length, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const addBook = async (req, res) => {
  try {
    const book = await LibraryBook.create(req.body);
    res.status(201).json({ success: true, message: 'Library book added successfully', data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const book = await LibraryBook.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.status(200).json({ success: true, message: 'Book updated successfully', data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const book = await LibraryBook.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.status(200).json({ success: true, message: `Book '${book.bookTitle}' deleted successfully` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getBooks, addBook, updateBook, deleteBook };
