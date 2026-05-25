const express = require("express");
const router = express.Router();
const db = require("../config/db");

//
// 🟢 FULL PAYMENT HISTORY (JOIN QUERY)
//
router.get("/", (req, res) => {
  const sql = `
    SELECT 
      p.id AS payment_id,
      u.name AS tenant,
      pr.title AS property,
      p.amount,
      p.payment_date AS date,
      p.status
    FROM payments p
    JOIN users u ON p.tenant_id = u.id
    JOIN properties pr ON p.property_id = pr.id
    ORDER BY p.id DESC
  `;

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

//
// 🟡 FILTER BY STATUS (Paid / Pending)
//
router.get("/status/:type", (req, res) => {
  const { type } = req.params;

  const sql = `
    SELECT 
      p.id AS payment_id,
      u.name AS tenant,
      pr.title AS property,
      p.amount,
      p.payment_date AS date,
      p.status
    FROM payments p
    JOIN users u ON p.tenant_id = u.id
    JOIN properties pr ON p.property_id = pr.id
    WHERE p.status = ?
    ORDER BY p.id DESC
  `;

  db.all(sql, [type], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

//
// 🟢 DASHBOARD SUMMARY (Analytics)
//
router.get("/summary", (req, res) => {
  const sql = `
    SELECT 
      SUM(CASE WHEN status = 'Paid' THEN amount ELSE 0 END) AS total_paid,
      SUM(CASE WHEN status = 'Pending' THEN amount ELSE 0 END) AS total_pending,
      SUM(amount) AS total_revenue
    FROM payments
  `;

  db.get(sql, [], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(row);
  });
});

module.exports = router;