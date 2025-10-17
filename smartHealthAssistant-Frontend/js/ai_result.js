document.addEventListener("DOMContentLoaded", () => {
  const resultsContainer = document.getElementById("results");
  const resultData = JSON.parse(localStorage.getItem("aiResults"));

  if (!resultData || !resultData.top_predictions) {
    resultsContainer.innerHTML = `
      <div class="p-6 bg-red-50 text-red-700 rounded-lg border border-red-300 text-center col-span-full">
        ❌ No result found. Please go back and submit the health form again.
      </div>
    `;
    return;
  }

  const predictions = resultData.top_predictions;

  resultsContainer.innerHTML = `
    ${predictions
      .map(
        (p) => `
      <div class="bg-white border border-surface-200 rounded-xl shadow-md p-6 hover:shadow-lg transition">
        <h3 class="text-xl font-semibold text-primary mb-2">${p.disease}</h3>
        <p class="text-text-secondary"><strong>Match Score:</strong> ${(p.match_score)}</p>
        <p class="text-text-secondary"><strong>Probability:</strong> ${p.probability}</p>
        <p class="text-text-secondary"><strong>Reported Cases:</strong> ${p.reported_cases.toLocaleString()}</p>
        <p class="mt-3 text-text-primary leading-relaxed"><strong>Suggestion:</strong> ${p.suggestion}</p>
      </div>
    `
      )
      .join("")}

    <div class="col-span-full mt-10 p-5 bg-yellow-50 border border-yellow-300 rounded-lg text-yellow-800 text-center">
  ⚠️ <strong>Note:</strong>You should consult with a doctor for proper advice and treatment.
</div>

  `;
});
