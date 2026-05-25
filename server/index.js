const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const app = express();


// DATABASE
require("./config/db");


// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// STATIC FOLDER
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// ROUTES
const authRoutes = require("./routes/auth");
const propertyRoutes = require("./routes/properties");
const rentalRoutes = require("./routes/rentals");
const leaseRoutes = require("./routes/leases");
const userRoutes = require("./routes/users");
const notificationRoutes = require("./routes/notificationsRoutes");
const bookingRoutes = require("./routes/bookings");
const maintenanceRoutes = require("./routes/maintenance");
const paymentRoutes = require("./routes/paymentRoutes");

// API ROUTES
app.use("/api/auth", authRoutes);

app.use("/api/properties", propertyRoutes);

app.use("/api/rentals", rentalRoutes);

app.use("/api/payments", paymentRoutes);

app.use("/api/leases", leaseRoutes);

app.use("/api/users", userRoutes);

app.use("/api/notifications", notificationRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/maintenance", maintenanceRoutes);


app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
// HOME ROUTE
app.get("/", (req, res) => {
  res.send("LeaseNest Server Running Successfully");
});


// ERROR HANDLER
const errorHandler = require("./middleware/errorHandler");

app.use(errorHandler);


// SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});