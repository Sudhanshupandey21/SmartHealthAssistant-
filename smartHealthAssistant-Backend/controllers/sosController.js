const Assessment = require("../models/healthAssessment");
const nodemailer = require("nodemailer");
const PDFDocument = require("pdfkit");

const triggerSOS = async (req, res) => {
  try {
    const { sessionId } = req.body; // ✅ frontend se sessionId lena
    if (!sessionId) {
      return res.status(400).json({ message: "Session ID required!" });
    }

    const assessment = await Assessment.findOne({ sessionId });
    if (!assessment) {
      return res.status(404).json({ message: "No health record found for this session." });
    }

    // ✅ Generate PDF
    const doc = new PDFDocument();
    let chunks = [];

    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", async () => {
      const pdfBuffer = Buffer.concat(chunks);

      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: "vikaskushwaha0083@gmail.com",
        subject: `🚨 SOS Alert: ${assessment.name}`,
        text: `Emergency! Patient ${assessment.name} needs help. Health report attached.`,
        attachments: [{ filename: "Health_Report.pdf", content: pdfBuffer }],
      });

      res.status(200).json({ message: "🚑 SOS Alert Sent Successfully!" });
    });

    doc.fontSize(18).text("Smart Health Assistant - Emergency Health Report", { align: "center" });
    doc.moveDown();
    doc.fontSize(14).text(`Name: ${assessment.name}`);
    doc.text(`Age: ${assessment.age}`);
    doc.text(`Gender: ${assessment.gender}`);
    doc.text(`Blood Pressure: ${assessment.bloodPressure || "N/A"}`);
    doc.text(`Lifestyle: ${assessment.lifestyle || "N/A"}`);
    doc.moveDown();
    doc.text(`Symptoms: ${assessment.symptoms.join(", ")}`);
    doc.text(`Session ID: ${assessment.sessionId}`);
    doc.text(`Created At: ${new Date(assessment.createdAt).toLocaleString()}`);
    doc.end();
  } catch (error) {
    console.error("SOS ERROR:", error);
    res.status(500).json({ message: "Failed to trigger SOS", error: error.message });
  }
};

module.exports = { triggerSOS };
