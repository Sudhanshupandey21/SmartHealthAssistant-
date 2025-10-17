// 🚨 SOS Button Logic
document.addEventListener("DOMContentLoaded", () => {
  const sosBtn = document.getElementById("sosButton"); // 👈 button id="sosButton" hona chahiye

  if (!sosBtn) return;

  sosBtn.addEventListener("click", async () => {
    try {
      // ✅ Get sessionId from localStorage
      const sessionId = localStorage.getItem("sessionId");

      if (!sessionId) {
        alert("⚠️ No active session found. Please complete your health assessment first.");
        return;
      }

      sosBtn.disabled = true;
      sosBtn.textContent = "🚨 Sending SOS...";

      const token = localStorage.getItem("token"); // 👈 user login token (authMiddleware ke liye)
      const response = await fetch("http://localhost:5000/api/sos/trigger", {

        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ sessionId }), // ✅ sending sessionId
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ SOS Alert Sent Successfully!");
      } else {
        alert(`❌ ${data.message || "Failed to send SOS alert."}`);
      }
    } catch (error) {
      console.error("SOS Error:", error);
      alert("⚠️ Something went wrong while sending SOS.");
    } finally {
      sosBtn.disabled = false;
      sosBtn.textContent = "🚨 Trigger SOS";
    }
  });
});
