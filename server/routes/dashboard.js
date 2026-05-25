const express = require("express");
const router = express.Router();
const db = require("../config/db");

// RENTAL STATUS ANALYTICS
router.get("/rentals", (req, res) => {
  db.all(
    `SELECT status, COUNT(*) as count 
     FROM rentals 
     GROUP BY status`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});

module.exports = router;