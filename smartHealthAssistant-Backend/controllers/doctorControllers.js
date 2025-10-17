const Doctor = require("../models/doctor");

const generateDoctorId = async () => {
  const lastDoctor = await Doctor.findOne().sort({ _id: -1 }); // latest added
  if (!lastDoctor) return "AIDR101";
  
  // Extract number from last doctorId
  const lastIdNum = parseInt(lastDoctor.doctorId.replace("AIDR", ""));
  const newIdNum = lastIdNum + 1;
  
  return `AIDR${newIdNum}`;
};

// Get all doctors
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch doctors", error: error.message });
  }
};

// Get doctor by ID
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: "Error fetching doctor", error: error.message });
  }
};

// Add new doctor
const addDoctor = async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.json({ message: "Doctor added successfully", doctor });
  } catch (error) {
    res.status(500).json({ message: "Failed to add doctor", error: error.message });
  }
};

module.exports = { getAllDoctors, getDoctorById, addDoctor };
