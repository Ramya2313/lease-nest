const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE PAYMENT
router.post("/", (req, res) => {
  const { user_id, amount, property, status, date } = req.body;

  db.run(
    `INSERT INTO payments (user_id, amount, property, status, date)
     VALUES (?, ?, ?, ?, ?)`,
    [user_id, amount, property, status, date],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ message: "Payment added" });
    }
  );
});

// GET PAYMENT HISTORY (USER WISE)
router.get("/:user_id", (req, res) => {
  db.all(
    "SELECT * FROM payments WHERE user_id = ?",
    [req.params.user_id],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});

module.exports = router;