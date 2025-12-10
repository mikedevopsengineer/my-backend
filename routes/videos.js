const express = require("express");
const router = express.Router();
const videosController = require("../controllers/videosController");

// GET all videos
router.get("/", videosController.getVideos);

// POST new video (via URL)
router.post("/", videosController.createVideo);

// DELETE a video
router.delete("/:id", videosController.deleteVideo);

module.exports = router;
