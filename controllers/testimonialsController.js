// controllers/testimonialsController.js
const pool = require("../db");

// GET all testimonials
exports.getTestimonials = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM testimonials ORDER BY created_at DESC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch testimonials" });
  }
};

// CREATE a new testimonial
exports.createTestimonial = async (req, res) => {
  const { name, message, rating } = req.body;

  if (!name || !message || !rating) {
    return res
      .status(400)
      .json({ error: "Name, message, and rating are required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO testimonials (name, message, rating) VALUES ($1, $2, $3) RETURNING *",
      [name, message, rating]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create testimonial" });
  }
};

// DELETE testimonial by ID
exports.deleteTestimonial = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM testimonials WHERE id=$1", [id]);
    res.json({ message: "Testimonial deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete testimonial" });
  }
};
