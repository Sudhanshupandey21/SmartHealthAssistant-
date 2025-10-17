const express = require("express");
const { createAssessment, getUserAssessments } = require("../controllers/healthAssessmentController");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", authMiddleware, createAssessment);
router.get("/", authMiddleware, getUserAssessments);

module.exports = router;
