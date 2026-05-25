const db = require("../config/db");


// GET ALL USERS
const getUsers = (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    res.json(rows);
  });
};


// ADD USER
const addUser = (req, res) => {
  const {
    name,
    email,
    password,
    role,
  } = req.body;

  db.run(
    `INSERT INTO users
    (name, email, password, role)
    VALUES (?, ?, ?, ?)`,
    [
      name,
      email,
      password,
      role || "tenant",
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "User Added Successfully",
        id: this.lastID,
      });
    }
  );
};


module.exports = {
  getUsers,
  addUser,
};