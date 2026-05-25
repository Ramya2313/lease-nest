const db = require("../config/db");


// GET ALL NOTIFICATIONS
const getNotifications = (req, res) => {
  db.all("SELECT * FROM notifications", [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json(rows);
  });
};


// ADD NOTIFICATION
const addNotification = (req, res) => {
  const {
    title,
    message,
    status,
  } = req.body;

  db.run(
    `INSERT INTO notifications
    (title, message, status)
    VALUES (?, ?, ?)`,
    [
      title,
      message,
      status || "unread",
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "Notification Added Successfully",
        id: this.lastID,
      });
    }
  );
};


module.exports = {
  getNotifications,
  addNotification,
};