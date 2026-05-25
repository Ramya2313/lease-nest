const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./leasenest.db", (err) => {
  if (err) {
    console.error("DB Connection Error:", err.message);
  } else {
    console.log("SQLite Connected");
  }
});

// USERS
db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT
)
`);

// PROPERTIES
db.run(`
CREATE TABLE IF NOT EXISTS properties (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  location TEXT,
  rent REAL
)
`);

// TENANTS
db.run(`
CREATE TABLE IF NOT EXISTS tenants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  phone TEXT,
  property_id INTEGER,
  rent_amount REAL,
  join_date TEXT
)
`);

// PAYMENTS (FIXED)
db.run(`
CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tenant_id INTEGER,
  property_id INTEGER,
  amount REAL,
  payment_date TEXT,
  status TEXT DEFAULT 'Pending'
)
`);

// MAINTENANCE (FIXED)
db.run(`
CREATE TABLE IF NOT EXISTS maintenance (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  property_id INTEGER,
  issue TEXT,
  status TEXT,
  created_at TEXT
)
`);

module.exports = db;