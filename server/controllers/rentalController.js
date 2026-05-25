const db = require("../config/db");


// GET ALL RENTALS
exports.getRentals = (req, res) => {
  db.all("SELECT * FROM bookings", [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json(rows);
  });
};


// ADD RENTAL
exports.addRental = (req, res) => {
  const {
    property_id,
    tenant_name,
    start_date,
    end_date,
    status,
  } = req.body;

  db.run(
    `INSERT INTO bookings
    (property_id, tenant_name, start_date, end_date, status)
    VALUES (?, ?, ?, ?, ?)`,
    [
      property_id,
      tenant_name,
      start_date,
      end_date,
      status || "pending",
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "Rental Added Successfully",
        id: this.lastID,
      });
    }
  );
};