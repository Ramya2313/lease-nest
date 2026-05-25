const express = require("express");

const router = express.Router();

const notificationController = require("../controllers/notificationController");


// GET NOTIFICATIONS
router.get("/", notificationController.getNotifications);


// ADD NOTIFICATION
router.post("/", notificationController.addNotification);


module.exports = router;