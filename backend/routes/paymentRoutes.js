const express = require('express');
const asyncHandler = require('express-async-handler');
const Payment = require('../models/paymentModel');
const Booking = require('../models/bookingModel');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, asyncHandler(async (req, res) => {
  const { bookingId, amount, method } = req.body;
  const booking = await Booking.findById(bookingId);
  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  const payment = await Payment.create({
    booking: bookingId,
    user: req.user._id,
    amount,
    method,
    status: 'success',
    transactionId: `TXN${Date.now()}`
  });

  res.status(201).json(payment);
}));

router.get('/', protect, asyncHandler(async (req, res) => {
  const payments = await Payment.find({ user: req.user._id }).populate('booking');
  res.json(payments);
}));

module.exports = router;
