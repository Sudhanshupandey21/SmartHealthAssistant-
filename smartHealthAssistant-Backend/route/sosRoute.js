// ✅ route/sosRoute.js

const express = require("express");
const { triggerSOS } = require("../controllers/sosController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// 🔥 Correct syntax — middlewares aur handler dono functions hain
router.post("/trigger", authMiddleware, triggerSOS);

module.exports = router;
