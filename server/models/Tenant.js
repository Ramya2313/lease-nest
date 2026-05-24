const db = require('../config/db');

db.run(`CREATE TABLE IF NOT EXISTS tenants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  name TEXT,
  email TEXT,
  phone TEXT,
  property TEXT,
  rent TEXT,
  status TEXT DEFAULT 'Pending',
  joinDate TEXT
)`);

module.exports = db;