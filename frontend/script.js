async function runAnalysis() {
  const transcript = document.getElementById("transcript").value;

  if (!transcript) {
    alert("Please paste a transcript first");
    return;
  }

  document.getElementById("output").innerHTML = "⏳ Running analysis...";

  try {
    const response = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ transcript })
    });

    const data = await response.json();

    if (data.error) {
      document.getElementById("output").innerHTML =
        "<h3>Error</h3><pre>" + data.raw + "</pre>";
      return;
    }

    let html = `
      <h2>⚠️ AI Suggestion — Review Carefully</h2>

      <h3>Evidence</h3>
      <ul>
        ${data.evidence.map(e => `<li>"${e.quote}" (${e.tag})</li>`).join("")}
      </ul>

      <h3>Score</h3>
      <p><strong>${data.score.value}/10</strong></p>
      <p>${data.score.justification}</p>

      <h3>KPI Mapping</h3>
      <ul>${data.kpi_mapping.map(k => `<li>${k}</li>`).join("")}</ul>

      <h3>Gaps</h3>
      <ul>${data.gaps.map(g => `<li>${g}</li>`).join("")}</ul>

      <h3>Follow-up Questions</h3>
      <ul>${data.follow_up_questions.map(q => `<li>${q}</li>`).join("")}</ul>
    `;

    document.getElementById("output").innerHTML = html;

  } catch (error) {
    document.getElementById("output").innerHTML =
      "❌ Failed to connect to backend";
  }
}