const crypto = require("crypto");
const nodemailer = require("nodemailer");
const Otp = require("../models/otp");

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user :'sudhanshu96911@gmail.com',
        pass: 'iusk wauf eevq nwca' /// generate karna pdta hai smtp ke liye 
    }
});

// console.log("DEBUG EMAIL_USER:", process.env.EMAIL_USER);
// console.log("DEBUG EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded" : "Missing");


const sendOtp = async (req, res) => {
  try {
    const  {email} = req.body;
    // agar particular koi sa domain dalna h to 
    // // OPTIONAL: Restrict to college domain
    // if (!email.endsWith("@college.edu")) {
    //   return res.status(400).json({ message: "Only college email is allowed" });
    // }

    // Generate OTP
    const otp = crypto.randomInt(100000, 999999).toString();

    // Save OTP with 5-minute expiry
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    await Otp.findOneAndUpdate(
      { email },
      { email, otp, expiresAt },
      { upsert: true, new: true }
    );

    // Send OTP email
    await transporter.sendMail({
      from: `"Smart Health Assistant" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "OTP Code",
      text: `${otp} is your OTP to access Smart Health Assistant. OTP is confidential and valid for 5 minutes. For security reasons, DO NOT share this OTP with anyone.`,
    });

    res.json({ message: "OTP sent successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to send OTP", error: error.message });
  }
};

const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const otpRecord = await Otp.findOne({ email });
    if (!otpRecord) return res.status(400).json({ message: "OTP not found" });

    if (otpRecord.expiresAt < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    if (otpRecord.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    await Otp.deleteOne({ email }); // Remove after verification

    res.json({ message: "OTP verified successfully" });
  } catch (error) {
    res.status(500).json({ message: "OTP verification failed", error: error.message });
  }
};

module.exports = { sendOtp, verifyOtp };
