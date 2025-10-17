// ✅ Smart Health Predictor JS
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("healthForm");
  const submitBtn = form.querySelector("button[type='submit']");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Disable button + show spinner
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin h-5 w-5 mr-2 inline text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg>
      Analyzing...
    `;

    // Collect values
    const age = document.querySelector("select:nth-of-type(1)").value;
    const gender = document.querySelector("select:nth-of-type(2)").value;
    const condition = document.querySelector("select:nth-of-type(3)").value;
    const habits = document.querySelector("select:nth-of-type(4)").value;
const symptoms = document.getElementById("symptomsTextarea").value
  .split(",")
  .map(s => s.trim().toLowerCase())
  .filter(s => s.length > 0);
    const heartCondition = document.getElementById("heartCondition").value;
    const heartRate = document.querySelector("input[type='number']").value || null;

    // Simple validation
    if (!age || !gender || !condition || !habits || !symptoms) {
      alert("⚠️ Please fill all the required fields before submitting.");
      submitBtn.disabled = false;
      submitBtn.textContent = "🔍 Analyze My Health";
      return;
    }

    // Build payload
    const payload = {
      age,
      gender,
      condition,
      habits,
      symptoms,
      heartCondition,
      heartRate,
    };

    try {
      // Send to Flask model
      const aiRes = await fetch("http://localhost:5001/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const aiData = await aiRes.json();

      if (aiRes.ok && aiData.top_predictions) {
        // ✅ Save AI result for next page
        localStorage.setItem("aiResults", JSON.stringify(aiData));

        // ✅ Redirect to result page
        window.location.href = "../pages/ai_result.html";
      } else {
        alert("❌ Could not fetch AI suggestions. Please try again later.");
      }
    } catch (error) {
      console.error("AI Fetch Error:", error);
      alert("⚠️ Server error. Please make sure the Flask model is running.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Analyze My Health";
    }
  });
});
// ✅ Smart Health Predictor JS
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("healthForm");
  const submitBtn = form.querySelector("button[type='submit']");

  // ✅ Session ID generator
  function generateSessionId() {
    return 'session-' + Math.random().toString(36).substr(2, 9) + Date.now();
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Disable button + show spinner
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin h-5 w-5 mr-2 inline text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg>
      Analyzing...
    `;

    // Collect values
    const age = document.querySelector("select:nth-of-type(1)").value;
    const gender = document.querySelector("select:nth-of-type(2)").value;
    const condition = document.querySelector("select:nth-of-type(3)").value;
    const habits = document.querySelector("select:nth-of-type(4)").value;
    const symptoms = document.getElementById("symptomsTextarea").value
      .split(",")
      .map(s => s.trim().toLowerCase())
      .filter(s => s.length > 0);
    const heartCondition = document.getElementById("heartCondition").value;
    const heartRate = document.querySelector("input[type='number']").value || null;

    // Simple validation
    if (!age || !gender || !condition || !habits || !symptoms.length) {
      alert("⚠️ Please fill all the required fields before submitting.");
      submitBtn.disabled = false;
      submitBtn.textContent = "🔍 Analyze My Health";
      return;
    }

    // ✅ Generate and store sessionId
    const sessionId = generateSessionId();
    localStorage.setItem("sessionId", sessionId);

    // Build payload
    const payload = {
      sessionId, // ✅ included
      age,
      gender,
      condition,
      habits,
      symptoms,
      heartCondition,
      heartRate,
    };

    try {
      // Send to Flask model
      const aiRes = await fetch("http://localhost:5001/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const aiData = await aiRes.json();

      if (aiRes.ok && aiData.top_predictions) {
        // ✅ Save AI result and sessionId for next page
        localStorage.setItem("aiResults", JSON.stringify(aiData));
        localStorage.setItem("sessionId", sessionId);

        // ✅ Redirect to result page
        window.location.href = "../pages/ai_result.html";
      } else {
        alert("Could not fetch AI suggestions. Please try again later.");
      }
    } catch (error) {
      console.error("AI Fetch Error:", error);
      alert("Server error. Please make sure the Flask model is running.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Analyze My Health";
    }
  });
});
