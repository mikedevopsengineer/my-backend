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
const uploadBase = path.join(__dirname, "../uploads"); // default outside backend
const uploadPaths = [
  path.join(uploadBase, "videos"),
  path.join(uploadBase, "testimonials")
];

uploadPaths.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log("Created missing folder:", dir);
  }
});

// Serve uploads
app.use("/uploads/videos", express.static(uploadPaths[0]));
app.use("/uploads/testimonials", express.static(uploadPaths[1]));

// --------------------
// Auto-detect frontend folder
// --------------------
let frontendPath = path.join(__dirname, "frontend");      // backend/frontend
if (!fs.existsSync(frontendPath)) {
  frontendPath = path.join(__dirname, "../frontend");     // ../frontend
}
if (!fs.existsSync(frontendPath)) {
  console.error("Error: frontend folder not found!");
  process.exit(1);
}

// Serve frontend static files
app.use(express.static(frontendPath));

// Optional: admin folder inside frontend
const adminPath = path.join(frontendPath, "admin");
if (fs.existsSync(adminPath)) {
  app.use("/admin", express.static(adminPath));
}

// --------------------
// API Routes
// --------------------
try {
  const videosRoutes = require("./routes/videos");
  app.use("/api/videos", videosRoutes);
} catch (err) {
  console.warn("No videos routes found:", err.message);
}

try {
  const testimonialsRoutes = require("./routes/testimonials");
  app.use("/api/testimonials", testimonialsRoutes);
} catch (err) {
  console.warn("No testimonials routes found:", err.message);
}

// --------------------
// SPA Fallback
// --------------------
app.get("/*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// --------------------
// Start server
// --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Serving frontend from: ${frontendPath}`);
});
