const Appointment = require("../models/appointment");
const Doctor = require("../models/doctor");

// Book appointment
const bookAppointment = async (req, res) => {
  try {
    const { patientName, patientEmail, doctorId, date, time } = req.body;

    // Check doctor exists
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    const appointment = new Appointment({
      patientName,
      patientEmail,
      doctor: doctorId,
      date,
      time,
    });

    await appointment.save();
    res.json({ message: "Appointment booked successfully", appointment });
  } catch (error) {
    res.status(500).json({ message: "Failed to book appointment", error: error.message });
  }
};

// Get all appointments for a patient
const getUserAppointments = async (req, res) => {
  try {
    const { email } = req.params;
    const appointments = await Appointment.find({ patientEmail: email }).populate("doctor");
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch appointments", error: error.message });
  }
};

module.exports = { bookAppointment, getUserAppointments };
