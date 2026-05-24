import { createNotification } from "../controllers/notificationController.js";

export default (db) => {

  // 🟢 RENT REMINDER (DAILY)
  const sendRentReminders = () => {
    db.all(
      `SELECT * FROM bookings WHERE status='Active'`,
      (err, rows) => {

        rows.forEach((b) => {
          createNotification(
            b.tenant_id,
            "💰 Rent payment due soon",
            "rent_reminder"
          );
        });

      }
    );
  };

  // 🟢 LEASE EXPIRY ALERT
  const leaseExpiry = () => {
    db.all(
      `SELECT * FROM bookings WHERE status='Active'`,
      (err, rows) => {

        rows.forEach((b) => {
          createNotification(
            b.tenant_id,
            "⚠️ Your lease is expiring soon",
            "lease_expiry"
          );
        });

      }
    );
  };

  // RUN DAILY
  setInterval(sendRentReminders, 86400000);

  // RUN DAILY
  setInterval(leaseExpiry, 86400000);
};