const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const db = require("../config/db");


// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  try {

    // CHECK EMAIL
    db.get(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, user) => {

        if (user) {
          return res.status(400).json({
            message: "Email already exists",
          });
        }

        // HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        // INSERT USER
        db.run(
          `INSERT INTO users
          (name, email, password, role)
          VALUES (?, ?, ?, ?)`,
          [
            name,
            email,
            hashedPassword,
            role || "tenant",
          ],
          function (err) {

            if (err) {
              return res.status(500).json({
                error: err.message,
              });
            }

            res.json({
              message: "User Registered Successfully",
            });
          }
        );
      }
    );

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
});


// LOGIN
router.post("/login", (req, res) => {

  const { email, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, user) => {

      if (!user) {
        return res.status(400).json({
          message: "Invalid Email",
        });
      }

      // COMPARE PASSWORD
      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      if (!isMatch) {
        return res.status(400).json({
          message: "Invalid Password",
        });
      }

      // JWT TOKEN
      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
        },
        "secretkey",
        {
          expiresIn: "1d",
        }
      );

      res.json({
        message: "Login Successful",
        token,
        user,
      });

    }
  );

});


module.exports = router;