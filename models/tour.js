const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  location: String,
  price: Number,
  duration: String,
  isActive: { type: Boolean, default: true },
  capacity: Number
});

module.exports = mongoose.model('Tour', tourSchema);
