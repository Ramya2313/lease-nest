module.exports = (db) => {
  const express = require("express");
  const router = express.Router();

  // 🟢 CREATE RENTAL REQUEST
  router.post("/", (req, res) => {
    const { property_id, tenant_id, start_date, end_date } = req.body;

    // check double booking
    db.get(
      `SELECT * FROM rentals 
       WHERE property_id=? AND status IN ('Approved','Active')`,
      [property_id],
      (err, existing) => {
        if (existing) {
          return res.status(400).json({ message: "Already rented" });
        }

        db.run(
          `INSERT INTO rentals (property_id, tenant_id, status, start_date, end_date)
           VALUES (?, ?, 'Requested', ?, ?)`,
          [property_id, tenant_id, start_date, end_date],
          function (err) {
            if (err) return res.status(500).json(err);

            res.json({ message: "Rental Requested", id: this.lastID });
          }
        );
      }
    );
  });

  // 🟡 GET ALL RENTALS
  router.get("/", (req, res) => {
    db.all("SELECT * FROM rentals", [], (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    });
  });

  // 🟠 UPDATE STATUS
  router.put("/:id/status", (req, res) => {
    const { status } = req.body;

    db.run(
      `UPDATE rentals SET status=? WHERE id=?`,
      [status, req.params.id],
      function (err) {
        if (err) return res.status(500).json(err);

        res.json({ message: "Status updated" });
      }
    );
  });

  return router;
};