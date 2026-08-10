const mongoose = require('mongoose');

const libraryBookSchema = new mongoose.Schema({
  bookTitle: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  isbn: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  totalCopies: { type: Number, required: true, min: 1 },
  availableCopies: { type: Number, required: true, min: 0 },
  rackNumber: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('LibraryBook', libraryBookSchema);
