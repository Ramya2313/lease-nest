module.exports = (db) => {
  const express = require("express");
  const router = express.Router();

  // 🟢 GET ALL REQUESTS
  router.get("/", (req, res) => {
    db.all("SELECT * FROM maintenance", [], (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    });
  });

  // 🟢 CREATE REQUEST (THIS IS YOUR BUTTON)
  router.post("/request", (req, res) => {
    const { property_id, tenant_id, issue } = req.body;

    if (!property_id || !tenant_id || !issue) {
      return res.status(400).json({ message: "Missing fields" });
    }

    db.run(
      `INSERT INTO maintenance (property_id, tenant_id, issue, status)
       VALUES (?, ?, ?, 'Pending')`,
      [property_id, tenant_id, issue],
      function (err) {
        if (err) return res.status(500).json(err);

        res.json({
          message: "Maintenance Request Created",
          id: this.lastID
        });
      }
    );
  });

  // 🟡 UPDATE STATUS
  router.put("/update/:id", (req, res) => {
    const { status } = req.body;

    db.run(
      `UPDATE maintenance SET status=? WHERE id=?`,
      [status, req.params.id],
      (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Updated" });
      }
    );
  });

  return router;
};