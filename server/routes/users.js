const express = require("express");

const router = express.Router();

const userController = require("../controllers/userController");


// GET USERS
router.get("/", userController.getUsers);


// ADD USER
router.post("/", userController.addUser);


module.exports = router;