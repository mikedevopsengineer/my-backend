const express = require("express");
const router = express.Router();
const { getMessages, sendMessage, deleteMessage } = require("../controllers/contactController");

// GET all contact messages
router.get("/", getMessages);

// POST a new message
router.post("/", sendMessage);

// DELETE a message by ID
router.delete("/:id", deleteMessage);

module.exports = router;
