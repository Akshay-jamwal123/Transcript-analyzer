import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {
  const { transcript } = req.body;

  if (!transcript) {
    return res.status(400).json({ error: "Transcript is required" });
  }

  const prompt = `
You are a psychology evaluation assistant.

Analyze the transcript and return STRICT JSON ONLY.

Format:
{
  "evidence": [
    { "quote": "...", "tag": "positive/negative/neutral" }
  ],
  "score": {
    "value": 1-10,
    "justification": "..."
  },
  "kpi_mapping": ["..."],
  "gaps": ["..."],
  "follow_up_questions": ["..."]
}

Rules:
- Output ONLY valid JSON
- No markdown
- No explanation outside JSON
- Always include all fields

Transcript:
${transcript}
`;

  try {
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama3.2",
        prompt,
        stream: false
      })
    });

    const data = await response.json();

    let parsed;
    try {
      parsed = JSON.parse(data.response);
    } catch (err) {
      return res.json({
        error: "Parsing failed",
        raw: data.response
      });
    }

    res.json(parsed);

  } catch (error) {
    res.status(500).json({
      error: "Server error. Is Ollama running?"
    });
  }
});

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});