const db = require("./config/db");

db.serialize(() => {
  db.run(`INSERT OR IGNORE INTO payments VALUES 
  (1,'Ramya','Flat A','10000','2025-01-01','Paid')`);

  db.run(`INSERT OR IGNORE INTO bookings VALUES 
  (1,1,'Ramya','pending','2025-01-01','2025-06-01')`);

  db.run(`INSERT OR IGNORE INTO maintenance VALUES 
  (1,1,'Leak issue','Pending')`);
});

console.log("Seed data inserted");