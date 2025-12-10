const db = require("../db");

// Get all videos
exports.getVideos = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM videos ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Create a new video (via URL)
exports.createVideo = async (req, res) => {
  try {
    const { title, url, description } = req.body;

    if (!title || !url) {
      return res.status(400).json({ message: "Title and URL are required" });
    }

    const result = await db.query(
      "INSERT INTO videos (title, url, description) VALUES ($1, $2, $3) RETURNING *",
      [title, url, description || ""]
    );

    res.status(201).json({ message: `Video "${title}" added successfully!`, video: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete a video by ID
exports.deleteVideo = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query("DELETE FROM videos WHERE id = $1 RETURNING *", [id]);

    if (!result.rows.length) {
      return res.status(404).json({ message: "Video not found" });
    }

    res.json({ message: `Video "${result.rows[0].title}" deleted successfully!` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
