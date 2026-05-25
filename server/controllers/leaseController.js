const db = require("../config/db");


// GET ALL LEASES
const getLeases = (req, res) => {
  db.all("SELECT * FROM bookings", [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json(rows);
  });
};


// ADD LEASE
const addLease = (req, res) => {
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
        message: "Lease Added Successfully",
        id: this.lastID,
      });
    }
  );
};


module.exports = {
  getLeases,
  addLease,
};