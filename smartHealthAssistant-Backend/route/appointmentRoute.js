const express = require("express");
const { bookAppointment, getUserAppointments } = require("../controllers/appointmentController");

const router = express.Router();

// Routes
router.post("/book", bookAppointment);
router.get("/user/:email", getUserAppointments);

module.exports = router;
