import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const MAX_NAME_LENGTH = 20;
const TOP_N = 10;

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

// ランキング上位を取得
app.get("/scores", (req, res) => {
  const rows = db
    .prepare(
      "SELECT name, score, created_at FROM scores ORDER BY score DESC, id ASC LIMIT ?",
    )
    .all(TOP_N);
  res.json(rows);
});

// スコアを登録
app.post("/scores", (req, res) => {
  const { name, score } = req.body;

  const trimmedName = typeof name === "string" ? name.trim() : "";
  if (!trimmedName || trimmedName.length > MAX_NAME_LENGTH) {
    return res.status(400).json({
      error: `name must be 1-${MAX_NAME_LENGTH} characters`,
    });
  }

  if (!Number.isInteger(score) || score < 0) {
    return res.status(400).json({ error: "score must be a non-negative integer" });
  }

  const result = db
    .prepare("INSERT INTO scores (name, score) VALUES (?, ?)")
    .run(trimmedName, score);

  res.status(201).json({ id: result.lastInsertRowid, name: trimmedName, score });
});

app.listen(PORT, () => {
  console.log(`Score API listening on http://localhost:${PORT}`);
});
