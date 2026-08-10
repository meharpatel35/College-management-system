const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema({
  seqName: { type: String, required: true, unique: true },
  seqValue: { type: Number, default: 0 }
});

module.exports = mongoose.model('Counter', counterSchema);
