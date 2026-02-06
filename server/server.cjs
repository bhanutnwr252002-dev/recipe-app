const express = require("express");
const cors = require("cors");

console.log("Starting server...");

const app = express();
app.use(cors());

app.get("/__test", (req, res) => {
  res.json({ running: "THIS IS SERVER.CJS", time: new Date().toISOString() });
});

const APP_ID = "831f4a2f";
const APP_KEY = "d8d576a99fbb8a9f381a7b87c84c117d";

app.get("/api/recipes", async (req, res) => {
  try {
    const query = req.query.q || "chicken";

    console.log("Fetching recipes for:", query);

    const response = await fetch(
      `https://api.edamam.com/api/recipes/v2?type=public&q=${query}&app_id=${APP_ID}&app_key=${APP_KEY}`
    );

    console.log("Edamam status:", response.status);

    if (!response.ok) {
      throw new Error(`Edamam error: ${response.status}`);
    }

    const data = await response.json();
    res.json({ hits: data.hits });

  } catch (err) {
    console.error("Backend error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});