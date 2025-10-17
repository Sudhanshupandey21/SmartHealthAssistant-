const express = require("express");
const { getDiagnosis } = require("../controllers/aiControllers");
const router = express.Router();

router.post("/diagnosis", getDiagnosis);

module.exports = router;
