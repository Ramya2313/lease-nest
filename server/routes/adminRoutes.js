import express from "express";
import db from "../db.js";

const router = express.Router();
const express = require("express");
const router = express.Router();

const { verifyToken, allowRoles } = require("../middleware/authMiddleware");

// 🔐 ONLY ADMIN CAN ACCESS
router.get(
  "/dashboard",
  verifyToken,
  allowRoles("admin"),
  (req, res) => {

    res.json({
      message: "Admin dashboard access granted"
    });

  }
  );


// 🟢 ADMIN DASHBOARD ANALYTICS
router.get("/dashboard", (req, res) => {
  db.get(
    `
    SELECT
      (SELECT COUNT(*) FROM properties) AS totalProperties,
      (SELECT COUNT(*) FROM bookings WHERE status='Active') AS occupiedProperties,
      (SELECT COUNT(*) FROM bookings WHERE status='Requested') AS pendingBookings,
      (SELECT SUM(amount) FROM payments WHERE status='Paid') AS totalRevenue
    `,
    [],
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data);
    }
  );
});

export default router;