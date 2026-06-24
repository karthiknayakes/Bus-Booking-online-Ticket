const mongoose = require('mongoose');

const routeSchema = mongoose.Schema(
  {
    fromCity: { type: String, required: true },
    toCity: { type: String, required: true },
    distance: { type: Number, required: true },
    duration: { type: String, required: true }
  },
  { timestamps: true }
);

const Route = mongoose.model('Route', routeSchema);
module.exports = Route;
