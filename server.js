
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const jobs = {};

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    project: "CINEMATIC AI",
    message: "Backend connected successfully!"
  });
});

app.post("/api/movies", (req, res) => {
  const { prompt, title, runtime } = req.body;

  if (!prompt) {
    return res.status(400).json({
      error: "Please provide a movie prompt."
    });
  }

  const jobId = Date.now().toString();

  jobs[jobId] = {
    id: jobId,
    title: title || "Untitled Movie",
    prompt,
    runtime: runtime || 151,
    status: "queued",
    progress: 0,
    message: "Movie request received. Video generation is not connected yet.",
    videoUrl: null
  };

  res.json(jobs[jobId]);
});

app.get("/api/movies/:jobId", (req, res) => {
  const job = jobs[req.params.jobId];

  if (!job) {
    return res.status(404).json({
      error: "Movie job not found."
    });
  }

  res.json(job);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`CINEMATIC AI backend running on port ${PORT}`);
});
