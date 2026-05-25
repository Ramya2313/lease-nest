const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* =========================
   GET ALL PROPERTIES
   + FILTER + PAGINATION
========================= */
router.get("/", (req, res) => {
  const { city, type, limit = 10, offset = 0 } = req.query;

  let query = "SELECT * FROM properties WHERE 1=1";
  let params = [];

  if (city) {
    query += " AND location = ?";
    params.push(city);
  }

  if (type) {
    query += " AND status = ?";
    params.push(type);
  }

  query += " LIMIT ? OFFSET ?";
  params.push(Number(limit), Number(offset));

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

/* =========================
   GET PROPERTY BY ID
========================= */
router.get("/:id", (req, res) => {
  db.get(
    "SELECT * FROM properties WHERE id = ?",
    [req.params.id],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(row);
    }
  );
});

/* =========================
   ADD PROPERTY
========================= */
router.post("/", (req, res) => {
  const { title, location, price, beds, baths, sqft, image, status } =
    req.body;

  db.run(
    `INSERT INTO properties 
    (title, location, price, beds, baths, sqft, image, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title,
      location,
      price,
      beds,
      baths,
      sqft,
      image,
      status || "Available",
    ],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.json({
        message: "Property Added Successfully",
        id: this.lastID,
      });
    }
  );
});

/* =========================
   UPDATE PROPERTY
========================= */
router.put("/:id", (req, res) => {
  const { title, location, price, beds, baths, sqft, image, status } =
    req.body;

  db.run(
    `UPDATE properties SET
      title = ?,
      location = ?,
      price = ?,
      beds = ?,
      baths = ?,
      sqft = ?,
      image = ?,
      status = ?
    WHERE id = ?`,
    [
      title,
      location,
      price,
      beds,
      baths,
      sqft,
      image,
      status,
      req.params.id,
    ],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.json({ message: "Property Updated Successfully" });
    }
  );
});

/* =========================
   DELETE PROPERTY
========================= */
router.delete("/:id", (req, res) => {
  db.run(
    "DELETE FROM properties WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.json({ message: "Property Deleted Successfully" });
    }
  );
});

module.exports = router;