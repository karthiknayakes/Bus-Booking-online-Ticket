const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/userModel');
const Route = require('../models/routeModel');
const Bus = require('../models/busModel');
const Booking = require('../models/bookingModel');
const Payment = require('../models/paymentModel');

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    await Booking.deleteMany();
    await Payment.deleteMany();
    await Bus.deleteMany();
    await Route.deleteMany();
    await User.deleteMany();

    const adminPassword = await bcrypt.hash('Admin@123', 10);
    const userPassword = await bcrypt.hash('User@123', 10);

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@busbook.com',
      password: adminPassword,
      mobile: '9876543210',
      role: 'admin'
    });

    const regularUser = await User.create({
      name: 'Demo User',
      email: 'user@busbook.com',
      password: userPassword,
      mobile: '9123456780'
    });

    const routes = await Route.insertMany([
      { fromCity: 'Mumbai', toCity: 'Pune', distance: 150, duration: '3h 15m' },
      { fromCity: 'Delhi', toCity: 'Agra', distance: 234, duration: '4h 10m' },
      { fromCity: 'Bengaluru', toCity: 'Mysore', distance: 145, duration: '3h 30m' },
      { fromCity: 'Hyderabad', toCity: 'Vijayawada', distance: 275, duration: '5h 20m' }
    ]);

    const seatLayout = Array.from({ length: 32 }, (_, idx) => ({
      number: `${idx + 1}`,
      status: idx % 8 === 0 ? 'booked' : 'available'
    }));

    await Bus.insertMany([
      {
        name: 'Swift Travels',
        type: 'AC',
        route: routes[0]._id,
        departureTime: '06:00 AM',
        arrivalTime: '09:15 AM',
        duration: '3h 15m',
        availableSeats: 24,
        seatLayout,
        fare: 799,
        operator: 'Swift Express'
      },
      {
        name: 'Royal Cruiser',
        type: 'Sleeper',
        route: routes[1]._id,
        departureTime: '08:30 AM',
        arrivalTime: '12:40 PM',
        duration: '4h 10m',
        availableSeats: 18,
        seatLayout,
        fare: 950,
        operator: 'Royal Lines'
      },
      {
        name: 'City Star',
        type: 'Seater',
        route: routes[2]._id,
        departureTime: '10:00 AM',
        arrivalTime: '01:30 PM',
        duration: '3h 30m',
        availableSeats: 28,
        seatLayout,
        fare: 450,
        operator: 'City Wheels'
      },
      {
        name: 'Express Cruiser',
        type: 'Non-AC',
        route: routes[3]._id,
        departureTime: '05:00 PM',
        arrivalTime: '10:20 PM',
        duration: '5h 20m',
        availableSeats: 20,
        seatLayout,
        fare: 699,
        operator: 'Express Line'
      }
    ]);

    console.log('Seed data imported successfully');
    console.log('Admin user -> email: admin@busbook.com, password: Admin@123');
    console.log('Demo user  -> email: user@busbook.com, password: User@123');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
