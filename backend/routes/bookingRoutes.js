const express = require('express');
const asyncHandler = require('express-async-handler');
const Booking = require('../models/bookingModel');
const Bus = require('../models/busModel');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

const generatePNR = () => `PNR${Math.random().toString().slice(2, 10)}`;
const generateTicket = () => `TCK${Math.random().toString().slice(2, 10)}`;

router.post('/', protect, asyncHandler(async (req, res) => {
  const { busId, routeId, seats, passenger, journeyDate, totalFare } = req.body;
  const bus = await Bus.findById(busId);
  if (!bus) {
    res.status(404);
    throw new Error('Bus not found');
  }

  const booking = await Booking.create({
    user: req.user._id,
    bus: busId,
    route: routeId,
    seats,
    passenger,
    totalFare,
    journeyDate,
    pnr: generatePNR(),
    ticketNumber: generateTicket()
  });

  bus.availableSeats = Math.max(0, bus.availableSeats - seats.length);
  await bus.save();

  res.status(201).json(booking);
}));

router.get('/history', protect, asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate('bus route');
  res.json(bookings);
}));

router.get('/:id', protect, asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate('bus route');
  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }
  res.json(booking);
}));

router.put('/:id/cancel', protect, asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }
  booking.bookingStatus = 'cancelled';
  await booking.save();
  res.json({ message: 'Booking cancelled' });
}));

router.get('/', protect, admin, asyncHandler(async (req, res) => {
  const bookings = await Booking.find({}).populate('user bus route');
  res.json(bookings);
}));

module.exports = router;
