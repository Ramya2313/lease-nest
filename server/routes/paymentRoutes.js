import express from "express";
import db from "../db.js";

const router = express.Router();


// 🟢 GET PAYMENT HISTORY (ALL)
router.get("/", (req, res) => {
  db.all(
    `SELECT * FROM payments ORDER BY payment_date DESC`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});


// 🟢 GET PAYMENT BY TENANT
router.get("/tenant/:id", (req, res) => {
  db.all(
    `SELECT * FROM payments WHERE tenant_id = ?`,
    [req.params.id],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});


// 🟢 CREATE PAYMENT (RENT PAYMENT)
router.post("/pay", (req, res) => {
  const { tenant_id, property_id, amount, payment_date } = req.body;

  db.run(
    `INSERT INTO payments (tenant_id, property_id, amount, payment_date, status)
     VALUES (?, ?, ?, ?, 'Paid')`,
    [tenant_id, property_id, amount, payment_date],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Payment Successful",
        paymentId: this.lastID
      });
    }
  );
});

export default router;