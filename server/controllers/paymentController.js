const db = require("../config/db");


// GET ALL PAYMENTS
exports.getPayments = (req, res) => {
  db.all("SELECT * FROM payments", [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json(rows);
  });
};


// ADD PAYMENT
exports.addPayment = (req, res) => {
  const {
    tenant,
    property,
    amount,
    date,
    status,
  } = req.body;

  db.run(
    `INSERT INTO payments
    (tenant, property, amount, date, status)
    VALUES (?, ?, ?, ?, ?)`,
    [
      tenant,
      property,
      amount,
      date,
      status,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "Payment Added Successfully",
        id: this.lastID,
      });
    }
  );
};