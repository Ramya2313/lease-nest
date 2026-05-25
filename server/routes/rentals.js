const express = require("express");
const router = express.Router();
const db = require("../config/db");

// STATUS UPDATE
router.put("/rentals/:id/status", (req, res) => {
  const { status } = req.body;

  db.run(
    "UPDATE rentals SET status = ? WHERE id = ?",
    [status, req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ message: "Status updated" });
    }
  );
});

// CREATE BOOKING (PREVENT DOUBLE BOOKING)
router.post("/rentals", (req, res) => {
  const { property_id, tenant_name } = req.body;

  db.get(
    `SELECT * FROM rentals 
     WHERE property_id = ? 
     AND status IN ('Requested','Approved','Active')`,
    [property_id],
    (err, row) => {
      if (row) {
        return res.json({ message: "Property already booked" });
      }

      db.run(
        `INSERT INTO rentals (property_id, tenant_name, status)
         VALUES (?, ?, ?)`,
        [property_id, tenant_name, "Requested"],
        function (err) {
          if (err) return res.status(500).json(err);
          res.json({ message: "Booking created" });
        }
      );
    }
  );
});

// GET BOOKINGS
router.get("/rentals", (req, res) => {
  db.all("SELECT * FROM rentals", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

module.exports = router;