import express from "express";
import sqlite3 from "sqlite3";

const router = express.Router();
const db = new sqlite3.Database("./database.sqlite");

// ===============================
// GET ALL BOOKINGS
// ===============================
router.get("/", (req, res) => {
  const sql = "SELECT * FROM bookings ORDER BY id DESC";

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// ===============================
// CREATE BOOKING
// ===============================
router.post("/", (req, res) => {
  const { property_id, tenant_name, start_date, end_date } = req.body;

  const sql =
    "INSERT INTO bookings (property_id, tenant_name, start_date, end_date, status) VALUES (?, ?, ?, ?, 'pending')";

  db.run(
    sql,
    [property_id, tenant_name, start_date, end_date],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        message: "Booking created successfully",
        id: this.lastID,
      });
    }
  );
});

// ===============================
// UPDATE STATUS (APPROVE/REJECT)
// ===============================
router.put("/:id/status", (req, res) => {
  const { status } = req.body;

  const sql = "UPDATE bookings SET status=? WHERE id=?";

  db.run(sql, [status, req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "Booking status updated" });
  });
});

// ===============================
// DELETE BOOKING
// ===============================
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM bookings WHERE id=?";

  db.run(sql, [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "Booking deleted" });
  });
});

export default router;