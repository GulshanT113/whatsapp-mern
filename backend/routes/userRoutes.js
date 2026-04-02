const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const { getMyProfile, getAllUsers } = require("../controllers/userController");

// logged-in user profile

router.get("/me", protect, getMyProfile);

// get users list (sidebar contacts)

router.get("/", protect, getAllUsers);

module.exports = router;
