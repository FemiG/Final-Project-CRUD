const mongoose = require('mongoose');

const tourAvailableSchema = new mongoose.Schema({
  tourId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tour', required: true },
  dateTime: { type: Date, required: true },
  bookedSlots: { type: Number, default: 0 },
  capacity: { type: Number, required: true }
});


module.exports = mongoose.model('TourAvailable', tourAvailableSchema);