const express = require('express');
const asyncHandler = require('express-async-handler');
const Route = require('../models/routeModel');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(asyncHandler(async (req, res) => {
  const routes = await Route.find({});
  res.json(routes);
})).post(protect, admin, asyncHandler(async (req, res) => {
  const { fromCity, toCity, distance, duration } = req.body;
  const route = await Route.create({ fromCity, toCity, distance, duration });
  res.status(201).json(route);
}));

router.route('/:id').put(protect, admin, asyncHandler(async (req, res) => {
  const route = await Route.findById(req.params.id);
  if (!route) {
    res.status(404);
    throw new Error('Route not found');
  }
  route.fromCity = req.body.fromCity || route.fromCity;
  route.toCity = req.body.toCity || route.toCity;
  route.distance = req.body.distance || route.distance;
  route.duration = req.body.duration || route.duration;
  const updatedRoute = await route.save();
  res.json(updatedRoute);
})).delete(protect, admin, asyncHandler(async (req, res) => {
  const route = await Route.findById(req.params.id);
  if (!route) {
    res.status(404);
    throw new Error('Route not found');
  }
  await route.remove();
  res.json({ message: 'Route removed' });
}));

module.exports = router;
