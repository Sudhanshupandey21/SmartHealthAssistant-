const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  doctorId: { type: String, unique: true, required: true }, // custom ID
  specialization: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  experience: { type: Number }, // in years
  clinicAddress: { type: String },
  aboutme:{ type: String },
});

module.exports = mongoose.model("Doctor", doctorSchema);
