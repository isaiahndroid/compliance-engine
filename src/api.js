const express = require("express");
const { evaluateRules } = require("./engine");

const app = express();
app.use(express.json());

app.post("/api/v1/compliance/check", (req, res) => {
  const { region, age } = req.body;

  if (!region || age === undefined) {
    return res.status(400).json({
      error: "Invalid request body"
    });
  }

  const result = evaluateRules(req.body);

  res.status(200).json(result);
});

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;