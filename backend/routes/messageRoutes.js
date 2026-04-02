const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  sendMessage,
  getMessages,
} = require("../controllers/messageController");

// send message

router.post("/", protect, sendMessage);

// get chat history

router.get("/:receiverId", protect, getMessages);

module.exports = router;
