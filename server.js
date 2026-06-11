import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/api/edit", async (req, res) => {
  try {
    const { prompt, system } = req.body;

    // TEMP RESPONSE (replace with Gemini later)
    res.json({
      result: JSON.stringify({
        brightness: 10,
        contrast: 5,
        blur: 0,
        description: "Mock response"
      })
    });

  } catch (err) {
    res.status(500).json({ error: "Server crash" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
