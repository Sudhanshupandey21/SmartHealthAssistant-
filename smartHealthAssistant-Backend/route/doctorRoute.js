const express = require("express");
const { getAllDoctors, getDoctorById, addDoctor } = require("../controllers/doctorControllers");

const router = express.Router();

// Routes
router.get("/", getAllDoctors);
router.get("/:id", getDoctorById);
router.post("/add", addDoctor); // Admin only ideally

module.exports = router;
