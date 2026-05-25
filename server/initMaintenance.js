const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.sqlite"); // MUST match server DB

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS maintenance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER,
      issue TEXT,
      status TEXT,
      created_at TEXT
    )
  `);

  console.log("Maintenance table created successfully");
});