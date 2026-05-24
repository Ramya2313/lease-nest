import db from "../db.js";
import { sendNotification } from "../utils/notification.js";

// CREATE BOOKING (ALL RULES HERE)
export const createBooking = (req, res) => {
  const { property_id, tenant_id, start_date, end_date } = req.body;

  // RULE 1: Double booking check
  db.get(
    `SELECT * FROM bookings 
     WHERE property_id = ? 
     AND status IN ('Requested','Approved','Active')`,
    [property_id],
    (err, existing) => {
      if (existing) {
        return res.status(400).json({
          message: "Property already booked or in process"
        });
      }

      // RULE 2: Active tenant check
      db.get(
        `SELECT * FROM bookings 
         WHERE property_id = ? AND status = 'Active'`,
        [property_id],
        (err2, active) => {
          if (active) {
            return res.status(400).json({
              message: "Property already occupied"
            });
          }

          // CREATE BOOKING
          db.run(
            `INSERT INTO bookings (property_id, tenant_id, status, start_date, end_date)
             VALUES (?, ?, 'Requested', ?, ?)`,
            [property_id, tenant_id, start_date, end_date],
            function () {
              sendNotification(
                tenant_id,
                "Booking Requested Successfully",
                "BOOKING"
              );

              res.json({
                message: "Booking request created",
                bookingId: this.lastID
              });
            }
          );
        }
      );
    }
  );
};

// UPDATE STATUS
export const updateBookingStatus = (req, res) => {
  const { id, status, tenant_id } = req.body;

  db.run(
    `UPDATE bookings SET status = ? WHERE id = ?`,
    [status, id],
    () => {
      sendNotification(
        tenant_id,
        `Booking status updated to ${status}`,
        "BOOKING_UPDATE"
      );

      res.json({ message: "Status updated" });
    }
  );
};

export const createBooking = (req, res) => {
  const { property_id, tenant_id, start_date, end_date } = req.body;

  db.get(
    `SELECT * FROM bookings 
     WHERE property_id = ? AND status IN ('Approved','Active')`,
    [property_id],
    (err, existing) => {

      if (existing) {
        return res.status(400).json({
          message: "Property already booked"
        });
      }

      db.run(
        `INSERT INTO bookings (property_id, tenant_id, status, start_date, end_date)
         VALUES (?, ?, 'Requested', ?, ?)`,
        [property_id, tenant_id, start_date, end_date],
        function (err) {
          if (err) return res.status(500).json(err);

          res.json({
            message: "Booking Requested",
            bookingId: this.lastID
          });
        }
      );
    }
  );
};

// 🟢 UPDATE STATUS (generic)
export const updateBookingStatus = (req, res) => {
  const { id, status } = req.body;

  db.run(
    `UPDATE bookings SET status = ? WHERE id = ?`,
    [status, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Status Updated" });
    }
  );
};

// 🟢 APPROVE
export const approveBooking = (req, res) => {
  db.run(
    `UPDATE bookings SET status='Approved' WHERE id=?`,
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Approved" });
    }
  );
};

// 🟢 ACTIVATE
export const activateBooking = (req, res) => {
  db.run(
    `UPDATE bookings SET status='Active' WHERE id=?`,
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Activated" });
    }
  );
};

// 🟢 CANCEL
export const cancelBooking = (req, res) => {
  db.run(
    `UPDATE bookings SET status='Cancelled' WHERE id=?`,
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Cancelled" });
    }
  );
};