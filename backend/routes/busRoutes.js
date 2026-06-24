const express = require('express');
const asyncHandler = require('express-async-handler');
const Bus = require('../models/busModel');
const Route = require('../models/routeModel');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  const { fromCity, toCity, journeyDate, passengers } = req.query;
  const routes = await Route.find({
    fromCity: new RegExp(fromCity || '', 'i'),
    toCity: new RegExp(toCity || '', 'i')
  });
  const routeIds = routes.map((route) => route._id);
  const buses = await Bus.find({ route: { $in: routeIds } }).populate('route');
  res.json(buses);
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const bus = await Bus.findById(req.params.id).populate('route');
  if (!bus) {
    res.status(404);
    throw new Error('Bus not found');
  }
  res.json(bus);
}));

router.post('/', protect, admin, asyncHandler(async (req, res) => {
  const { name, type, routeId, departureTime, arrivalTime, duration, availableSeats, seatLayout, fare, operator } = req.body;
  const route = await Route.findById(routeId);
  if (!route) {
    res.status(400);
    throw new Error('Invalid route');
  }
  const bus = await Bus.create({ name, type, route: routeId, departureTime, arrivalTime, duration, availableSeats, seatLayout, fare, operator });
  res.status(201).json(bus);
}));

router.put('/:id', protect, admin, asyncHandler(async (req, res) => {
  const bus = await Bus.findById(req.params.id);
  if (!bus) {
    res.status(404);
    throw new Error('Bus not found');
  }
  const { name, type, routeId, departureTime, arrivalTime, duration, availableSeats, seatLayout, fare, operator } = req.body;
  bus.name = name || bus.name;
  bus.type = type || bus.type;
  bus.route = routeId || bus.route;
  bus.departureTime = departureTime || bus.departureTime;
  bus.arrivalTime = arrivalTime || bus.arrivalTime;
  bus.duration = duration || bus.duration;
  bus.availableSeats = availableSeats || bus.availableSeats;
  bus.seatLayout = seatLayout || bus.seatLayout;
  bus.fare = fare || bus.fare;
  bus.operator = operator || bus.operator;
  const updatedBus = await bus.save();
  res.json(updatedBus);
}));

router.delete('/:id', protect, admin, asyncHandler(async (req, res) => {
  const bus = await Bus.findById(req.params.id);
  if (!bus) {
    res.status(404);
    throw new Error('Bus not found');
  }
  await bus.remove();
  res.json({ message: 'Bus removed' });
}));

module.exports = router;
