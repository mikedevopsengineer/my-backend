const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

// --------------------
// Middleware
// --------------------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --------------------
// Auto-create upload directories
// --------------------
const uploadPaths = [
  path.join(__dirname, "uploads"),
  path.join(__dirname, "uploads/videos"),
  path.join(__dirname, "uploads/testimonials")
];

uploadPaths.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log("Created missing folder:", dir);
  }
});

// --------------------
// Static file serving
// --------------------
app.use("/uploads/videos", express.static(path.join(__dirname, "uploads/videos")));
app.use("/uploads/testimonials", express.static(path.join(__dirname, "uploads/testimonials")));
app.use(express.static(path.join(__dirname, "frontend")));

// --------------------
// API Routes
// --------------------
const videosRoutes = require("./routes/videos");
app.use("/api/videos", videosRoutes);

const testimonialsRoutes = require("./routes/testimonials");
app.use("/api/testimonials", testimonialsRoutes);

// --------------------
// Admin routes (optional)
// If you have admin HTML pages under frontend/admin
// --------------------
app.use("/admin", express.static(path.join(__dirname, "frontend/admin")));

// --------------------
// SPA Fallback (must come after API routes)
// --------------------
app.get("/*", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

// --------------------
// Start server
// --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
