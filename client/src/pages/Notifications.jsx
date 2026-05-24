import db from "../db.js";

export const sendNotification = (userId, message, type) => {
  db.run(
    `INSERT INTO notifications (user_id, message, type, is_read)
     VALUES (?, ?, ?, 0)`,
    [userId, message, type]
  );
};