const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE LEASE
router.post("/", (req, res) => {
  const { user_id, property_id, start_date, end_date, rent_amount } = req.body;

  db.run(
    `INSERT INTO lease_agreements 
    (user_id, property_id, start_date, end_date, rent_amount)
    VALUES (?, ?, ?, ?, ?)`,
    [user_id, property_id, start_date, end_date, rent_amount],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ message: "Lease created" });
    }
  );
});

// GET LEASES
router.get("/", (req, res) => {
  db.all("SELECT * FROM lease_agreements", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

module.exports = router;