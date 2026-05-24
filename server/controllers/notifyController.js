import db from "../db.js";

// 🟢 CREATE NOTIFICATION
export const createNotification = (user_id, message, type) => {
  db.run(
    `INSERT INTO notifications (user_id, message, type)
     VALUES (?, ?, ?)`,
    [user_id, message, type]
  );
};

// 🟢 GET USER NOTIFICATIONS
export const getNotifications = (req, res) => {
  const user_id = req.params.user_id;

  db.all(
    `SELECT * FROM notifications 
     WHERE user_id = ? 
     ORDER BY created_at DESC`,
    [user_id],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
};

// 🟢 MARK AS READ
export const markAsRead = (req, res) => {
  const { id } = req.params;

  db.run(
    `UPDATE notifications SET is_read = 1 WHERE id = ?`,
    [id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Marked as read" });
    }
  );
};