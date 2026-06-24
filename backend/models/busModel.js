const mongoose = require('mongoose');

const busSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ['AC', 'Non-AC', 'Sleeper', 'Seater'], required: true },
    route: { type: mongoose.Schema.Types.ObjectId, ref: 'Route', required: true },
    departureTime: { type: String, required: true },
    arrivalTime: { type: String, required: true },
    duration: { type: String, required: true },
    availableSeats: { type: Number, required: true },
    seatLayout: { type: Array, default: [] },
    fare: { type: Number, required: true },
    operator: { type: String, required: true }
  },
  { timestamps: true }
);

const Bus = mongoose.model('Bus', busSchema);
module.exports = Bus;
