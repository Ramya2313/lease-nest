const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const jwt = require("jsonwebtoken");

// ROUTES
const bookingRoutes = require("./routes/bookingRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const adminRoutes = require("./routes/adminRoutes");
const maintenanceRoutes = require("./routes/maintenanceRoutes");
const rentalRoutes = require("./routes/rentalRoutes");
const authRoutes = require("./routes/authRoutes");

// DB INIT
const initTables = require("./models/initTables");

const app = express();
const PORT = 5000;

// ================= JWT SECRET =================
const JWT_SECRET = "leasenest_secret_key_123";

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= DATABASE =================
const db = new sqlite3.Database("./lease.db", (err) => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("SQLite Database Connected");
  }
});

// attach db to request
app.use((req, res, next) => {
  req.db = db;
  next();
});

// ================= INIT TABLES =================
initTables(db);

// ================= ROUTES =================
// IMPORTANT: pass db ONLY ONCE STYLE
app.use("/api/bookings", bookingRoutes(db));
app.use("/api/notifications", notificationRoutes(db));
app.use("/api/payments", paymentRoutes(db));
app.use("/api/admin", adminRoutes(db));
app.use("/api/maintenance", maintenanceRoutes(db));
app.use("/api/rentals", rentalRoutes(db));
app.use("/api/auth", authRoutes);
// ================= SAMPLE DATA =================
db.get("SELECT COUNT(*) AS count FROM properties", (err, row) => {
  if (!err && row.count === 0) {
    db.run(`
      INSERT INTO properties (title, location, price, beds, baths, sqft)
      VALUES ('2BHK Apartment', 'Hyderabad', '15000', 2, 2, 1200)
    `);
  }
});

// ================= BASIC APIs =================
app.get("/properties", (req, res) => {
  db.all("SELECT * FROM properties", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get("/api/payments", (req, res) => {
  db.all(`
    SELECT * FROM payments ORDER BY id DESC
  `, [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// ================= LOGIN API (JWT) =================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, user) => {
      if (err) return res.status(500).json(err);

      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        token,
        user: {
          id: user.id,
          role: user.role,
          email: user.email
        }
      });
    }
  );
});
db.run(`
  INSERT INTO payments (tenant_id, property_id, amount, payment_date, status)
  VALUES (1, 1, '15000', '2026-05-24', 'Paid')
`);
app.get("/api/admin/dashboard", (req, res) => {
  db.get(
    `
    SELECT
      (SELECT COUNT(*) FROM properties) AS totalProperties,
      (SELECT COUNT(*) FROM bookings WHERE status='Active') AS occupiedProperties,
      (SELECT COUNT(*) FROM bookings WHERE status='Requested') AS pendingBookings,
      (SELECT IFNULL(SUM(amount),0) FROM payments WHERE status='Paid') AS totalRevenue
    `,
    [],
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data);
    }
  );
});
app.get("/api/dashboard/rentals", (req, res) => {
  db.get(
    `
    SELECT
      (SELECT COUNT(*) FROM properties) AS totalProperties,
      (SELECT COUNT(*) FROM rentals WHERE status='Active') AS activeRentals,
      (SELECT COUNT(*) FROM rentals WHERE status='Requested') AS pendingRequests,
      (SELECT IFNULL(SUM(amount),0) FROM payments WHERE status='Paid') AS totalRevenue
    `,
    [],
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data);
    }
  );
});
app.post("/api/properties", (req, res) => {
  const { title, location, price, beds, baths, sqft } = req.body;

  if (!title || !location || !price) {
    return res.status(400).json({ message: "Missing fields" });
  }

  db.run(
    `INSERT INTO properties (title, location, price, beds, baths, sqft)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [title, location, price, beds, baths, sqft],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({ message: "Property added", id: this.lastID });
    }
  );
});
app.get("/api/properties", (req, res) => {
  db.all("SELECT * FROM properties", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});
app.post("/api/rentals", (req, res) => {
  const { property_id, tenant_id, start_date, end_date } = req.body;

  db.get(
    `SELECT * FROM rentals 
     WHERE property_id=? AND status IN ('Approved','Active')`,
    [property_id],
    (err, existing) => {
      if (existing) {
        return res.status(400).json({ message: "Already rented" });
      }

      db.run(
        `INSERT INTO rentals (property_id, tenant_id, status, start_date, end_date)
         VALUES (?, ?, 'Requested', ?, ?)`,
        [property_id, tenant_id, start_date, end_date],
        function (err) {
          if (err) return res.status(500).json(err);

          res.json({
            message: "Rental Request Created",
            id: this.lastID
          });
        }
      );
    }
  );
});
app.put("/api/rentals/:id/status", (req, res) => {
  const { status } = req.body;

  const allowed = ["Requested", "Approved", "Active", "Cancelled", "Expired"];

  if (!allowed.includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  db.run(
    `UPDATE rentals SET status=? WHERE id=?`,
    [status, req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({ message: "Status updated" });
    }
  );
});
app.post("/api/payments", (req, res) => {
  const { tenant_id, property_id, amount, payment_date } = req.body;

  db.run(
    `INSERT INTO payments (tenant_id, property_id, amount, payment_date, status)
     VALUES (?, ?, ?, ?, 'Paid')`,
    [tenant_id, property_id, amount, payment_date],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Payment recorded",
        id: this.lastID
      });
    }
  );
});
app.get("/api/payments", (req, res) => {
  db.all("SELECT * FROM payments", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});
app.get("/api/dashboard/rentals", (req, res) => {
  db.get(
    `
    SELECT
      (SELECT COUNT(*) FROM properties) AS totalProperties,
      (SELECT COUNT(*) FROM rentals WHERE status='Active') AS activeRentals,
      (SELECT COUNT(*) FROM rentals WHERE status='Requested') AS pendingRequests,
      (SELECT IFNULL(SUM(amount),0) FROM payments WHERE status='Paid') AS totalRevenue
    `,
    [],
    (err, data) => {
      if (err) return res.status(500).json(err);

      res.json(data);
    }
  );
});
// ================= SERVER START =================
app.listen(PORT, () => {
  console.log(`🚀 LeaseNest Server running on http://localhost:${PORT}`);
});