const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./leasenest.db', (err) => {
  if (err) console.error('DB Error:', err);
  else console.log('SQLite Connected');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'tenant'
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS properties (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT, location TEXT, price TEXT,
    beds INTEGER, baths INTEGER, sqft INTEGER,
    image TEXT, status TEXT DEFAULT 'Available'
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    property_id INTEGER, tenant_name TEXT,
    status TEXT DEFAULT 'pending',
    start_date TEXT, end_date TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tenant TEXT, property TEXT,
    amount TEXT, date TEXT, status TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS maintenance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    property_id TEXT, tenant_id TEXT,
    issue TEXT, status TEXT DEFAULT 'Pending'
  )`);

  // Sample bookings
  db.run(`INSERT OR IGNORE INTO bookings 
    (id, property_id, tenant_name, status, start_date, end_date) VALUES
    (1, 1, 'Suresh Kumar', 'pending', '2025-06-01', '2025-12-01'),
    (2, 2, 'Priya Sharma', 'approved', '2025-06-01', '2026-06-01'),
    (3, 3, 'Ravi Teja', 'pending', '2025-05-31', '2025-11-30')`);

  // Sample payments
  db.run(`INSERT OR IGNORE INTO payments
    (id, tenant, property, amount, date, status) VALUES
    (1, 'Suresh Kumar', '2BHK Apartment', '15000', '2025-06-01', 'Paid'),
    (2, 'Priya Sharma', 'Luxury Villa', '45000', '2025-06-01', 'Paid'),
    (3, 'Ravi Teja', '3BHK Flat', '25000', '2025-06-01', 'Pending')`);
});

module.exports = db;