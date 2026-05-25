const sqlite3 = require("sqlite3").verbose();

// IMPORTANT: use SAME DB as your server
const db = new sqlite3.Database("./database.sqlite"); 

db.all("PRAGMA table_info(maintenance);", [], (err, rows) => {
  if (err) {
    console.log("ERROR:", err.message);
  } else {
    console.log("TABLE STRUCTURE:");
    console.log(rows);
  }
});