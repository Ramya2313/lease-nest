import db from "../db.js";
import { sendNotification } from "../utils/notification.js";

export const makePayment = (req, res) => {
  const { booking_id, tenant_id, amount } = req.body;

  db.run(
    `INSERT INTO payments (booking_id, tenant_id, amount, status, due_date)
     VALUES (?, ?, ?, 'Paid', date('now'))`,
    [booking_id, tenant_id, amount],
    function () {
      sendNotification(
        tenant_id,
        "Payment Successful",
        "PAYMENT"
      );

      res.json({ message: "Payment completed" });
    }
  );
};