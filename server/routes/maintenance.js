const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET maintenance
router.get("/", (req, res) => {
  db.all("SELECT * FROM maintenance", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
// CREATE maintenance
router.post("/add", (req, res) => {
  const { property_id, issue, status, created_at } = req.body;

  const sql = `
  INSERT INTO maintenance (property_id, issue, status, created_at)
  VALUES (?, ?, ?, ?)
`;

db.run(
  sql,
  [property_id, issue, status, created_at],
  function (err) {
    if (err) {
      console.error("Maintenance Insert Error:", err.message);
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Maintenance added successfully",
      id: this.lastID,
    });
  }
);
    res.json({
      message: "Maintenance added successfully",
      id: this.lastID,
    });
  });

module.exports = router;