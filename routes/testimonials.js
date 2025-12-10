// routes/testimonials.js
const express = require("express");
const router = express.Router();
const {
  getTestimonials,
  createTestimonial,
  deleteTestimonial,
} = require("../controllers/testimonialsController");

// GET all testimonials
router.get("/", getTestimonials);

// POST a new testimonial
router.post("/", createTestimonial);

// DELETE testimonial by ID
router.delete("/:id", deleteTestimonial);

module.exports = router;
