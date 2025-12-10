const express = require("express");
const router = express.Router();
const { getBookings, createBooking, deleteBooking } = require("../controllers/bookingsController");

// GET all bookings
router.get("/", getBookings);

// POST a new booking
router.post("/", createBooking);

// DELETE a booking by ID
router.delete("/:id", deleteBooking);

module.exports = router;
