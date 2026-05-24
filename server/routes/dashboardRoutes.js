import express from "express";
import sqlite3 from "sqlite3";

const router = express.Router();
const db = new sqlite3.Database("./database.sqlite");

// 📊 Dashboard summary
router.get("/summary", (req, res) => {
  const data = {};

  db.get("SELECT COUNT(*) AS totalProperties FROM properties", (err, row1) => {
    data.totalProperties = row1.totalProperties;

    db.get("SELECT COUNT(*) AS totalTenants FROM tenants", (err, row2) => {
      data.totalTenants = row2.totalTenants;

      db.get("SELECT SUM(amount) AS revenue FROM payments", (err, row3) => {
        data.revenue = row3.revenue || 0;

        res.json(data);
      });
    });
  });
});

export default router;