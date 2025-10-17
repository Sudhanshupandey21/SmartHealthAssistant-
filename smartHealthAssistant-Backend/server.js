const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const otpRoutes = require("./route/otpRoute");
const authRoutes = require("./route/authRoutes");
const doctorRoutes = require("./route/doctorRoute");
const appointmentRoutes = require("./route/appointmentRoute");
const healthAssessmentRoutes = require("./route/healthAssessmentRoutes");
const aiRoutes = require("./route/aiRoute");
const path = require("path");
dotenv.config();
const sosRoute = require("./route/sosRoute");

const app = express();
app.use(express.json());
app.use(cors());
// require("dotenv").config();
// console.log("DEBUG EMAIL_USER:", process.env.EMAIL_USER);
// console.log("DEBUG EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded" : "Missing");

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/otp", otpRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/assessments", healthAssessmentRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/ai", aiRoutes);
app.use("/api/sos", sosRoute);



mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(" MongoDB Connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => console.log(err));
