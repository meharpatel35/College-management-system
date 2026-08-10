const mongoose = require('mongoose');

const transportRouteSchema = new mongoose.Schema({
  routeNumber: { type: String, required: true, unique: true },
  routeName: { type: String, required: true },
  busNumber: { type: String, required: true },
  driverName: { type: String, required: true },
  driverContact: { type: String, required: true },
  monthlyFee: { type: Number, required: true },
  totalSeats: { type: Number, required: true, default: 40 },
  availableSeats: { type: Number, required: true, default: 40 }
}, { timestamps: true });

module.exports = mongoose.model('TransportRoute', transportRouteSchema);
